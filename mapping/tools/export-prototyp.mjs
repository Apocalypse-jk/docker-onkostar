// Export-Prototyp: liest Testdaten aus Onkostar, übersetzt sie mit dem Mapping in das nNGM-Importformat und
// validiert das Ergebnis gegen nngm_schema/schema.xml.
//
//   node mapping/tools/export-prototyp.mjs <patient_id>
//
// Ausgabe: mapping/export-prototyp/patient-<id>.xml und patient-<id>-bericht.md (Lücken, Ableitungen, Validierung).
// Umfang des Prototyps: Patient (Stammdaten) und Bogen operationTherapy (NNGM.Operative Therapie / OS.Operative Therapie).
// Nur für fiktive Testpatienten gedacht – die Datei enthält identifizierende Daten im Klartext.
//
// Aufbau:
//   1. Je Bogen eine Funktion, die aus der Datenbank einen Werte-Baum baut ({element: wert | [einträge] | {…}}).
//   2. Ein schemagesteuerter Writer schreibt den Baum in Schema-Reihenfolge. Pflichtfelder ohne Wert werden leer
//      geschrieben und als Lücke gemeldet – genau das ist offene Frage 1.1 an das nNGM.
//   3. Validierung mit ValidateXsd.java im Onkostar-Container (dort ist Java vorhanden).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { MAPPING_DIR, REPO_DIR, query, readCsv, parseXml, kids, kid } from './lib.mjs';

const patientId = Number(process.argv[2]);
if (!Number.isInteger(patientId)) { console.error('Aufruf: node mapping/tools/export-prototyp.mjs <patient_id>'); process.exit(2); }
const OUT_DIR = resolve(MAPPING_DIR, 'export-prototyp');
const SCHEMA = resolve(REPO_DIR, 'nngm_schema', 'schema.xml');
const NS = 'http://nngm.medicalsyn.com';
const CONTAINER = 'docker-onkostar-onkostar-1';

const hinweise = [];   // {pfad, text} – Ableitungen und Annahmen, die im Bericht erscheinen
const hinweis = (pfad, text) => hinweise.push({ pfad, text });

// ---------------------------------------------------------------------------
// Werteübersetzung aus werte-mapping.csv (Richtung Onkostar → nNGM)

const werteZeilen = readCsv(resolve(MAPPING_DIR, 'werte-mapping.csv'));
/** OS-Code → nNGM-Code für ein nNGM-Feld. feld = 'bogen/…/feld' (erstes und letztes Segment werden verglichen,
 *  z. B. 'radioTherapy/therapeuticIntention'), damit gleichnamige Felder anderer Bögen nicht mitgezählt werden. */
function uebersetze(feld, osCode, pfad) {
  if (osCode === '' || osCode === undefined || osCode === null) return '';
  const [bogen, ...rest] = feld.split('/');
  const ende = rest.join('/');
  const treffer = werteZeilen.filter((z) => z.nngm_schluessel.startsWith(`${bogen}/`) && z.nngm_schluessel.endsWith(`/${ende}`)
    && z.os_code.split(',').map((c) => c.trim()).includes(osCode));
  const mitCode = treffer.filter((z) => z.nngm_code && z.nngm_code !== '*');
  if (!mitCode.length) {
    // Regelzeile mit Verweis „wie <bogen>“: dieselbe Übersetzung wie dort (z. B. Stellung zur OP wie systemicTherapy)
    const regel = werteZeilen.find((z) => z.nngm_schluessel.startsWith(`${bogen}/`) && z.nngm_schluessel.endsWith(`/${ende}`)
      && z.nngm_code === '*' && /wie (\w+)/.test(z.kommentar));
    const anderer = regel?.kommentar.match(/wie (\w+)/)[1];
    if (anderer && anderer !== bogen) return uebersetze(`${anderer}/${ende}`, osCode, pfad);
    hinweis(pfad, `Wert „${osCode}“ hat keine nNGM-Übersetzung (werte-mapping.csv) → leer`);
    return '';
  }
  if (mitCode.some((z) => z.status !== 'bestätigt' && z.status !== 'vorläufig')) hinweis(pfad, `Übersetzung „${osCode}“ → „${mitCode[0].nngm_code}“ ist ${mitCode[0].status}`);
  return mitCode[0].nngm_code;
}

// ---------------------------------------------------------------------------
// Daten lesen

const sqlStr = (s) => `'${String(s).replace(/'/g, "''")}'`;
const einzeln = (sql) => query(sql)[0] ?? {};
const merkmale = (tabelle, id, feld) => query(`select feldwert from ${tabelle}_merkmale where eintrag_id=${id} and feldname=${sqlStr(feld)}`).map((r) => r.feldwert);
const formularEintraege = (formulare) => query(`select p.id, p.beginndatum from prozedur p join data_form df on df.id=p.data_form_id
  where p.patient_id=${patientId} and p.geloescht=0 and df.name in (${formulare.map(sqlStr).join(',')}) order by p.beginndatum, p.id`);
const datum = (wert, acc) => {   // Onkostar-Datum + Genauigkeit → nNGM MedicalDate (JJJJ-MM-TT | JJJJ-MM | JJJJ)
  if (!wert) return '';
  if (acc === 'unk_d') return wert.slice(0, 7);
  if (acc === 'unk_m') return wert.slice(0, 4);
  return wert.slice(0, 10);
};

// ---------------------------------------------------------------------------
// Bogen: Patient

function patient() {
  const p = einzeln(`select vorname, nachname, geburtsname, geburtsdatum, geschlecht, versicherungsnummer
    from patient where id=${patientId}`);
  if (!p.geburtsdatum) throw new Error(`Patient ${patientId} nicht gefunden oder ohne Geburtsdatum`);
  const [jahr, monat, tag] = p.geburtsdatum.slice(0, 10).split('-');
  hinweis('identifying-data/patient', 'Klartext-IDAT nur für den Prototyp; produktiv Mainzelliste-Token oder verschlüsselt (encrypted-patient)');
  return {
    identifying: {
      patient: {
        vorname: p.vorname, nachname: p.nachname, geburtsname: p.geburtsname || undefined,
        geburtstag: tag, geburtsmonat: monat, geburtsjahr: jahr, versicherungsnummer: p.versicherungsnummer,
      },
    },
    medical: { birthdate: p.geburtsdatum.slice(0, 10), gender: uebersetze('patient/gender', p.geschlecht, 'medical-data/patient/gender') },
  };
}

// ---------------------------------------------------------------------------
// Bogen: operationTherapy (NNGM.Operative Therapie bzw. OS.Operative Therapie)

// Ableitungen aus den OPS-Codes – VERMUTUNG, muss fachlich geprüft werden (E-5)
const RESEKTION = [
  [/^5-322\./, 'wedgeResection'], [/^5-323\./, 'segmentalResection'],
  [/^5-324\.[67ab]$|^5-325\.[0-4]$/, 'lobectomy'], [/^5-324\.[2389]$|^5-325\.[5-9]$/, 'bilobectomy'],
  [/^5-32[78]\./, 'pneumectomy'],
];
const LOKALISATION_OPS = [[/^5-3[23]/, 'Lunge'], [/^5-50/, 'Leber'], [/^5-01/, 'Gehirn'], [/^5-07/, 'Nebenniere']];
const LOKALISATION_METASTASE = { PUL: 'Lunge', HEP: 'Leber', BRA: 'Gehirn', ADR: 'Nebenniere' };   // sonst C17649 (Andere)

function operationTherapy() {
  const eintraege = formularEintraege(['NNGM.Operative Therapie', 'OS.Operative Therapie']);
  const operationen = [];
  for (const { id } of eintraege) {
    const os = einzeln(`select * from dk_operativetherapie where id=${id}`);
    if (os.status !== 'D') { hinweis(`operation ${id}`, `Status „${os.status}“ (nicht durchgeführt) → nicht exportiert`); continue; }
    const nngm = einzeln(`select * from dk_nngmoperativetherapie where id=${id}`);   // leer bei reinem OS-Formular
    const pfad = (f) => `operation ${id}/${f}`;
    const ops = query(`select o.opscode, e.shortdesc from prozedur p join dk_ops o on o.id=p.id
      left join property_catalogue_version_entry e on e.property_version_id=o.opscode_propcat_version and e.code=o.opscode
      where p.hauptprozedur_id=${id} and p.geloescht=0`);
    const opsText = (o) => (o.shortdesc || o.opscode).split('\n').map((s) => s.trim()).join(' – ');
    const opsOps = ops.filter((o) => o.opscode.startsWith('5-'));    // nur Operationen (Kapitel 5)
    const ignoriert = ops.filter((o) => !o.opscode.startsWith('5-'));
    if (ignoriert.length) hinweis(pfad('OPS'), `Nicht-operative OPS-Codes ignoriert: ${ignoriert.map((o) => `${o.opscode} (${opsText(o)})`).join('; ')}`);

    // Resektionsart (Mehrfachauswahl) und „Sonstiges“-Freitext
    const arten = new Set(); const sonstige = [];
    for (const o of opsOps) {
      const art = RESEKTION.find(([re]) => re.test(o.opscode))?.[1];
      if (art) arten.add(art); else { arten.add('other'); sonstige.push(`${o.opscode} ${opsText(o)}`); }
    }
    if (os.metastasen === '1') arten.add('metastasectomy');
    if (!arten.size) arten.add('unknown');
    hinweis(pfad('typeOfResection'), `aus OPS/Metastasenresektion abgeleitet (VERMUTUNG): ${[...arten].join(', ')}`);

    // Lokalisation (Einfachauswahl): erst OPS-Kapitel, sonst befallenes Organ bei Metastasenresektion
    let lokalisation = ''; let lokalisationAndere = '';
    for (const o of opsOps) { const l = LOKALISATION_OPS.find(([re]) => re.test(o.opscode))?.[1]; if (l) { lokalisation = l; break; } }
    if (!lokalisation && os.metastasen === '1') {
      const organe = merkmale('dk_operativetherapie', id, 'phaemetastasen');
      lokalisation = LOKALISATION_METASTASE[organe[0]] ?? (organe.length ? 'C17649' : '');
      if (lokalisation === 'C17649') lokalisationAndere = organe.join(', ');
      if (organe.length > 1) hinweis(pfad('localisation'), `mehrere befallene Organe (${organe.join(', ')}), nNGM erlaubt nur eine Lokalisation → erstes genommen`);
    }
    if (!lokalisation) { lokalisation = 'unknown'; }
    hinweis(pfad('localisation'), `abgeleitet (VERMUTUNG): ${lokalisation}`);

    // Lymphadenektomie aus OPS-Text bzw. 5-401/5-404
    const lk = opsOps.some((o) => /mit radikaler Lymphadenektomie/i.test(o.shortdesc) || /^5-40[14]\./.test(o.opscode)) ? 'yes'
      : opsOps.some((o) => /ohne radikale Lymphadenektomie/i.test(o.shortdesc)) ? 'no' : 'unknown';
    hinweis(pfad('lymphadenectomy'), `aus OPS abgeleitet (VERMUTUNG): ${lk}`);

    hinweis(pfad('executionCenter'), 'Organisations-Id aus dem NMS-System unbekannt (offene Frage 2.2) → leer');
    operationen.push({
      id: String(id),
      executionGroup: { executionDate: datum(os.opdatum || os.datum, os.opdatum ? os.opdatum_acc : os.datum_acc), executionCenter: { organization: '' } },
      informationGroup: {
        operationIntention: uebersetze('operationTherapy/operationIntention', os.intention, pfad('operationIntention')),
        typeOfResection: { value: [...arten] },
        otherTypeOfResection: sonstige.join('; '),
        resectionStatus: uebersetze('operationTherapy/resectionStatus', os.r_klassifikation, pfad('resectionStatus')),
        outcomeDeath: uebersetze('operationTherapy/outcomeDeath', nngm.outcomedeath ?? '', pfad('outcomeDeath')),
      },
      localisationGroup: {
        localisation: lokalisation, localisationOther: lokalisationAndere,
        sideLocalisation: uebersetze('operationTherapy/sideLocalisation', os.seite, pfad('sideLocalisation')),
      },
      ectomyGroup: { lymphadenectomy: lk },
      otherInformationGroup: { note: os.bemerkung ?? '' },
    });
  }
  return operationen.length ? { operationList: { operation: operationen } } : undefined;
}

// ---------------------------------------------------------------------------
// Bogen: radioTherapy (NNGM.Strahlentherapie bzw. OS.Strahlentherapie + Unterformular OS.StrahlentherapieEinzel)
//
// nNGM hat je Strahlentherapie EINE Seite, EINE Einzeldosis und EINEN Boost, Onkostar je Einzelbestrahlung
// (= je Zielgebiet). Welcher Wert gilt, ist offene Frage 3.2; der Prototyp nimmt die unten genannten Annahmen
// und meldet jeden Fall mit abweichenden Werten im Bericht.

const ZIELGEBIETE = readCsv(resolve(MAPPING_DIR, 'nngm-datensatz', 'dictionary.csv'))
  .filter((z) => z.typ === 'radiationTarget').map((z) => z.code);   // z. B. 4.10_upperAbdomen
const zahl = (s) => (s === '' || s === undefined || s === null ? null : Number(String(s).replace(',', '.')));
const dezimal = (n) => (n === null || Number.isNaN(n) ? '' : String(Math.round(n * 1000) / 1000));

function radioTherapy() {
  const strahlentherapien = [];
  for (const { id } of formularEintraege(['NNGM.Strahlentherapie', 'OS.Strahlentherapie'])) {
    const os = einzeln(`select * from dk_strahlentherapie where id=${id}`);
    if (os.status !== 'D') { hinweis(`radiotherapy ${id}`, `Status „${os.status}“ (nicht durchgeführt) → nicht exportiert`); continue; }
    const nngm = einzeln(`select * from dk_nngmstrahlentherapie where id=${id}`);   // leer bei reinem OS-Formular
    const pfad = (f) => `radiotherapy ${id}/${f}`;
    const einzel = query(`select e.* from prozedur p join dk_strahlentherapieeinzel e on e.id=p.id
      where p.hauptprozedur_id=${id} and p.geloescht=0 order by e.beginn, e.id`);
    if (!nngm.id) hinweis(pfad(''), 'reines OS.Strahlentherapie-Formular – nNGM-Zusatzfelder (Sonstiges, Dosis pro Tag) fehlen');

    // Ein Wert aus mehreren Einzelbestrahlungen: gleich → dieser Wert; verschieden → erster + Hinweis (Frage 3.2)
    const einer = (feld, spalte, werte = einzel.map((e) => e[spalte]).filter((w) => w !== '' && w !== undefined)) => {
      const verschieden = [...new Set(werte)];
      if (verschieden.length > 1) hinweis(pfad(feld), `Einzelbestrahlungen haben verschiedene Werte (${verschieden.join(' / ')}) → erster gemeldet (Frage 3.2)`);
      return verschieden[0] ?? '';
    };

    // Zielgebiete: nur das oBDS-Feld „Zielgebiet LK“ ist übersetzbar; das Hauptfeld „Zielgebiet“ nutzt CDA-Codes (E-6)
    const ziele = new Set();
    for (const e of einzel) {
      for (const code of merkmale('dk_strahlentherapieeinzel', e.id, 'zielgebietlk')) {
        const z = ZIELGEBIETE.find((c) => c.split('_')[0] === code);
        if (z) ziele.add(z); else hinweis(pfad('radiationTarget'), `oBDS-Zielgebiet „${code}“ ohne nNGM-Wert`);
      }
      if (e.zielgebiet) hinweis(pfad('radiationTarget'), `Einzelbestrahlung ${e.id}: Zielgebiet „${e.zielgebiet}“ ist ein CDA-Code, keine Übersetzung nach nNGM (E-6 Frage 1) → nicht gemeldet`);
    }

    // Seite: gleiche Werte → dieser; links + rechts → beidseits (Annahme)
    const seiten = [...new Set(einzel.map((e) => e.seite).filter(Boolean))];
    let seite = seiten.length === 2 && seiten.includes('L') && seiten.includes('R') ? 'B' : einer('radiationTargetSide', 'seite');
    if (seite === 'B' && seiten.length === 2) hinweis(pfad('radiationTargetSide'), 'links und rechts in verschiedenen Einzelbestrahlungen → beidseits (Annahme)');

    // Einzeldosis pro Tag: nNGM-Zusatzfeld; sonst Einzeldosis pro Fraktion, wenn konventionell fraktioniert (1 Fraktion/Tag)
    let tagesdosis = zahl(nngm.singledose);
    if (tagesdosis === null) {
      const fraktion = zahl(einer('singleDose', 'einzeldosisfraktion'));
      if (fraktion !== null && ['1', 'J'].includes(os.konvfraktionierung)) { tagesdosis = fraktion; hinweis(pfad('singleDose'), `aus Einzeldosis pro Fraktion (${fraktion} Gy), weil konventionell fraktioniert`); }
      else hinweis(pfad('singleDose'), 'keine Dosis pro Tag dokumentiert und nicht ableitbar (E-6 Frage 3)');
    }

    // Gesamtdosis: Feld im Hauptformular; sonst Summe „Gesamtdosis incl. Boost“ der Einzelbestrahlungen
    let gesamt = zahl(os.gesamtdosis); let gesamtMitBoost = null;
    if (gesamt === null) {
      const werte = einzel.map((e) => zahl(e.gesamtdosis)).filter((w) => w !== null);
      if (werte.length) { gesamt = werte.reduce((a, b) => a + b, 0); gesamtMitBoost = true; hinweis(pfad('totalDose'), `Hauptformular ohne Gesamtdosis → Summe „Gesamtdosis incl. Boost“ der Einzelbestrahlungen (${werte.join(' + ')} Gy)`); }
    }

    // Boost
    const boostWerte = einzel.map((e) => e.boostbestrahlung).filter((b) => b && b !== 'N');
    // ohne Boost-Angabe: „Umfang der Bestrahlung = Bestrahlung ohne Boost“ (BOB) gilt als Boost = nein
    const ohneBoost = einzel.length && einzel.every((e) => e.boostbestrahlung === 'N' || (!e.boostbestrahlung && e.umfangbestrahlung === 'BOB'));
    const boost = boostWerte.length ? einer('boostExecuted', 'boostbestrahlung', boostWerte) : (ohneBoost ? 'N' : '');
    if (!boostWerte.length && ohneBoost && einzel.some((e) => !e.boostbestrahlung)) hinweis(pfad('boostExecuted'), 'aus „Umfang der Bestrahlung = Bestrahlung ohne Boost“ → no');
    const boostDosen = einzel.map((e) => zahl(e.dosisboostappliziert)).filter((w) => w !== null);
    const boostDosis = boostDosen.length ? boostDosen[0] : null;
    if (boostDosen.length > 1) hinweis(pfad('boostDose'), `mehrere Boostdosen (${boostDosen.join(' / ')} Gy) → erste gemeldet (Frage 3.2)`);
    let boostInGesamt = '';
    if (!boostWerte.length) boostInGesamt = boost === 'N' ? 'no' : '';
    else if (gesamtMitBoost) boostInGesamt = 'yes';
    else if (gesamt !== null) {
      const ohneBoost = einzel.map((e) => zahl(e.dosisappliziert)).filter((w) => w !== null).reduce((a, b) => a + b, 0);
      boostInGesamt = Math.abs(gesamt - ohneBoost - boostDosen.reduce((a, b) => a + b, 0)) < 0.01 ? 'yes' : Math.abs(gesamt - ohneBoost) < 0.01 ? 'no' : '';
      hinweis(pfad('boostDoseInTotalDose'), boostInGesamt ? `abgeleitet durch Vergleich der Dosen: ${boostInGesamt}` : `nicht ableitbar: Gesamtdosis ${gesamt} Gy passt weder zu ${ohneBoost} Gy (ohne Boost) noch zu ${ohneBoost + boostDosen.reduce((a, b) => a + b, 0)} Gy (mit Boost)`);
    }

    // Ende der Bestrahlung (Mehrfachauswahl) aus Beendigungsstatus + Abbruchgrund + Unterbrechung
    const ende = [];
    if (os.beendigungsstatus === 'E') ende.push(os.therapieunterbrechung === '1' ? 'targetReachedWithInterruption' : 'regularEnd');
    else if (os.beendigungsstatus === 'A') ende.push({ A: 'discontinuationSideEffects', P: 'discontinuationProgress', M: 'discontinuationOther', S: 'discontinuationOther', V: 'patientRefusal', T: 'patientDeceased' }[os.grundabbruch] ?? 'discontinuationOther');
    else if (os.beendigungsstatus === 'U') ende.push('unknown');
    else if (os.beendigungsstatus) hinweis(pfad('endOfRadiotherapy'), `Beendigungsstatus „${os.beendigungsstatus}“ ohne nNGM-Wert`);

    hinweis(pfad('executionCenter'), 'Organisations-Id aus dem NMS-System unbekannt (offene Frage 2.2) → leer');
    strahlentherapien.push({
      id: String(id),
      executionGroup: {
        therapyStart: datum(os.beginn, os.beginn_acc),
        therapyEnd: datum(os.ende, os.ende_acc) || 'ongoing',
        executionCenter: { organization: '' },
      },
      informationGroup: {
        radiationTarget: { value: [...ziele] },
        radiationTargetSide: uebersetze('radioTherapy/radiationTargetSide', seite, pfad('radiationTargetSide')),
        therapeuticIntention: uebersetze('radioTherapy/therapeuticIntention', os.intention, pfad('therapeuticIntention')),
        otherTherapeuticIntention: os.intention === 'S' ? (nngm.othertherapeuticintention ?? '') : '',
        positionSurgicalTherapy: uebersetze('radioTherapy/positionSurgicalTherapy', os.relation, pfad('positionSurgicalTherapy')),
      },
      doseGroup: { singleDose: dezimal(tagesdosis), totalDose: dezimal(gesamt) },
      boostGroup: {
        boostExecuted: uebersetze('radioTherapy/boostExecuted', boost, pfad('boostExecuted')),
        boostDoseInTotalDose: boostInGesamt,
        boostDose: dezimal(boostDosis),
      },
      therapyEndGroup: { endOfRadiotherapy: { value: ende } },
      otherInformationGroup: { note: os.bemerkung ?? '' },
    });
  }
  return strahlentherapien.length ? { radiotherapyList: { radiotherapy: strahlentherapien } } : undefined;
}

// ---------------------------------------------------------------------------
// Schemagesteuerter Writer

const schema = kid(parseXml(readFileSync(SCHEMA, 'utf8')), 'schema');
const complexTypes = new Map(kids(schema, 'complexType').map((t) => [t.attrs.name, t]));
const typName = (el) => el.attrs.type?.replace(/^tns:/, '');
const kinder = (ct) => {
  const out = [];
  const walk = (n, choice) => { for (const c of n.children) { if (c.name === 'element') out.push({ el: c, choice }); else if (['sequence', 'choice', 'all', 'complexContent', 'extension'].includes(c.name)) walk(c, choice || c.name === 'choice'); } };
  walk(ct, false);
  return out;
};
const xmlEsc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const luecken = [];

function schreibe(el, wert, pfad, tiefe) {
  const name = el.attrs.name;
  const ein = '  '.repeat(tiefe);
  const ct = kid(el, 'complexType') ?? complexTypes.get(typName(el));
  if (!ct) {
    if (wert === '' || wert === undefined || wert === null) { luecken.push(pfad); return `${ein}<${name}/>\n`; }
    return `${ein}<${name}>${xmlEsc(wert)}</${name}>\n`;
  }
  let inhalt = '';
  for (const { el: k, choice } of kinder(ct)) {
    const kName = k.attrs.name;
    const kWert = wert?.[kName];
    const min = Number(k.attrs.minOccurs ?? 1);
    const liste = (k.attrs.maxOccurs ?? '1') !== '1';
    if (kWert === undefined) {
      if (choice || min === 0) continue;   // optional bzw. andere Choice-Variante gewählt
      inhalt += schreibe(k, kid(k, 'complexType') || complexTypes.has(typName(k)) ? {} : '', `${pfad}/${kName}`, tiefe + 1);
      continue;
    }
    for (const w of liste ? [].concat(kWert) : [kWert]) inhalt += schreibe(k, w, `${pfad}/${kName}`, tiefe + 1);
  }
  const attr = tiefe === 0 ? ` xmlns="${NS}"` : '';
  return inhalt ? `${ein}<${name}${attr}>\n${inhalt}${ein}</${name}>\n` : `${ein}<${name}${attr}/>\n`;
}

// ---------------------------------------------------------------------------
// Export

const p = patient();
const daten = {
  'identifying-data': p.identifying,
  'medical-data': { patient: p.medical, operationTherapy: operationTherapy(), radioTherapy: radioTherapy() },
};
const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' + schreibe(kids(schema, 'element')[0], daten, 'data', 0);

mkdirSync(OUT_DIR, { recursive: true });
const xmlDatei = resolve(OUT_DIR, `patient-${patientId}.xml`);
writeFileSync(xmlDatei, xml);

// Validierung im Onkostar-Container
let validierung;
try {
  for (const [lokal, ziel] of [[SCHEMA, '/tmp/nngm-schema.xsd'], [xmlDatei, '/tmp/nngm-export.xml'], [resolve(MAPPING_DIR, 'tools', 'ValidateXsd.java'), '/tmp/ValidateXsd.java']]) {
    execFileSync('docker', ['cp', lokal, `${CONTAINER}:${ziel}`]);
  }
  validierung = execFileSync('docker', ['exec', CONTAINER, 'java', '/tmp/ValidateXsd.java', '/tmp/nngm-schema.xsd', '/tmp/nngm-export.xml'], { encoding: 'utf8' });
} catch (e) {
  validierung = (e.stdout?.toString() ?? '') + (e.stderr?.toString() ?? '') || e.message;
}

const bericht = [
  `# Export-Prototyp: Patient ${patientId}`,
  '',
  `- Datei: \`mapping/export-prototyp/patient-${patientId}.xml\``,
  `- Umfang: Patient, operationTherapy (${daten['medical-data'].operationTherapy?.operationList.operation.length ?? 0} Operation(en)), radioTherapy (${daten['medical-data'].radioTherapy?.radiotherapyList.radiotherapy.length ?? 0} Strahlentherapie(n))`,
  `- Stand: ${new Date().toISOString().slice(0, 10)}`,
  '',
  '## Validierung gegen nngm_schema/schema.xml',
  '',
  '```', validierung.trim(), '```',
  '',
  `## Pflichtfelder ohne Wert (${luecken.length})`,
  '',
  'Leer geschrieben, weil das Schema sie verlangt (offene Frage 1.1: wie liefern?).',
  '',
  ...luecken.map((l) => `- \`${l}\``),
  '',
  `## Ableitungen und Hinweise (${hinweise.length})`,
  '',
  ...hinweise.map((h) => `- \`${h.pfad}\`: ${h.text}`),
  '',
].join('\n');
writeFileSync(resolve(OUT_DIR, `patient-${patientId}-bericht.md`), bericht);
console.log(bericht);
