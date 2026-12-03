// Baut die NDP-2.0-Arbeitsdatei mapping/feld-mapping-ndp.csv und überträgt die bisherigen Entscheidungen.
//   node mapping/tools/ndp-mapping.mjs
//
// Voraussetzung: node mapping/tools/nngm-ndp.mjs (schreibt mapping/nngm-ndp/).
//
// Vorrang (NDP 2.0 ist der neuere Stand):
//   1. Entscheidungen, die schon in feld-mapping-ndp.csv stehen (Zuordnung über die NDP-Feld-Id) – bleiben bei jedem
//      erneuten Lauf und bei neuen NDP-Ständen erhalten.
//   2. sonst Übernahme aus der alten feld-mapping.csv (Schema 1.39):
//      gleich      – gleicher Bogen, gleicher Feldname
//      umgezogen   – Feld aus einem Vorgänger-Bogen (z. B. histology → tumorMaterial), ggf. umbenannt
//      neu         – kein Gegenstück, Status „offen“
//   Typ, Pflicht, Werteliste kommen immer aus NDP 2.0. Weicht etwas vom alten Stand ab, steht es in „ndp_hinweis“.
//
// Alte Felder ohne NDP-Gegenstück landen mit ihren Entscheidungen in mapping/ndp-entfallen.csv (nichts geht verloren).
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { MAPPING_DIR, readCsv, writeCsv } from './lib.mjs';

const P = (...p) => resolve(MAPPING_DIR, ...p);
if (!existsSync(P('nngm-ndp', 'felder.csv'))) throw new Error('mapping/nngm-ndp fehlt – erst node mapping/tools/nngm-ndp.mjs');
const ndp = readCsv(P('nngm-ndp', 'felder.csv'));
const ndpDict = readCsv(P('nngm-ndp', 'dictionary.csv'));
const ndpTerm = readCsv(P('nngm-ndp', 'terminologie.csv'));
const alt = readCsv(P('feld-mapping.csv'));
const altDict = readCsv(P('nngm-datensatz', 'dictionary.csv'));
const ZIEL = P('feld-mapping-ndp.csv');
const vorher = existsSync(ZIEL) ? new Map(readCsv(ZIEL).map((r) => [r.ndp_id, r])) : new Map();

const ENTSCHEIDUNG = ['kategorie', 'os_formular', 'os_datenkatalog', 'os_feld', 'os_merkmalskatalog', 'plugin', 'status', 'kommentar'];

// Vorgänger-Bögen je NDP-Bogen (Reihenfolge = Vorrang) und Umbenennungen (NDP-Feld → alter Feldname)
const VORGAENGER = {
  tumorDiagnosis: ['tumorDiagnosis', 'tumorStage'],
  tumorMaterial: ['tumorMaterial', 'histology', 'diagnosticHistology'],
  report: ['diagnosticsRequest', 'nngm-case'],
  therapyInformation: ['TherapyInformation'],
  immunohistochemistry: ['immunohistochemistry', 'preliminaryFindingsImmunohistochemistry'],
  otherExamination: ['otherExamination', 'preliminaryOtherExaminations'],
  panel: ['lungPanel', 'ngsFusion', 'liquidBiopsy', 'resistanceTesting', 'fastTrack'],
  patient: ['patient', 'healthCoverage'],
};
const UMBENANNT = {
  tumorDiagnosis: { uiccVersion: 'usedUiccVersion', tnmDate: 'date', uiccState: 'uiccStateManual' },
  report: { externalCaseId: 'nngm-case-id' },
  patient: { healthInsurance: 'name' },
  panel: { smallVariantsGene: 'name', structuralVariantGene: 'name' },
};

// Panel: Feldpräfix in NDP → Vorgänger-Bögen dieser Tabellenart
const PRAEFIX = {
  smallVariants: ['lungPanel', 'liquidBiopsy', 'resistanceTesting'],
  structuralVariant: ['ngsFusion'],
  copyNumberVariant: ['resistanceTesting', 'lungPanel'],
};

// Namensvergleich unabhängig von Schreibweise: klein, ohne „_“ (consent2_2… = consent22…),
// Tippfehler „anitbody“, das falsch kopierte „MET“ in ISH/FISH-Feldern anderer Gene (fishEgfrSignalCountMET)
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '').replace(/anitbody/g, 'antibody').replace(/^napsa/, 'napsina');
const ohneMet = (s) => s.replace(/(SignalCount|SignalQuotient|Mean)MET/, '$1');
/** alle Namen, unter denen eine alte Zeile gefunden werden kann */
function altNamen(r) {
  const namen = new Set([norm(r.nngm_feld), norm(ohneMet(r.nngm_feld))]);
  // IHC: Marker steht im alten Pfad (…/ALK/alkIHC/result), in NDP im Feldnamen (alkResult)
  const marker = r.nngm_schluessel.split('/').slice(0, -1).reverse().find((s) => /^[A-Z][A-Za-z0-9]+$/.test(s) && s !== 'IHC');
  if (marker) namen.add(norm(marker + r.nngm_feld));
  return namen;
}
/** Namen eines NDP-Felds für die Suche (Panel-Präfix abgetrennt) */
function ndpNamen(f) {
  const namen = [norm(f.feld)];
  const p = Object.keys(PRAEFIX).find((x) => f.feld.startsWith(x) && f.feld.length > x.length);
  if (p) namen.push(norm(f.feld.slice(p.length)));
  return { namen, praefix: p };
}

// alte Zeilen je Bogen und normalisiertem Namen (ohne Strukturzeilen)
const altNach = new Map();
for (const r of alt) {
  if (r.kategorie === 'Struktur') continue;
  for (const n of altNamen(r)) {
    const k = `${r.nngm_instrument}/${n}`;
    if (!altNach.has(k)) altNach.set(k, []);
    if (!altNach.get(k).includes(r)) altNach.get(k).push(r);
  }
}
const benutzt = new Set();

/** passende alte Zeile: gleicher Elternname bevorzugt, sonst die erste noch nicht benutzte */
function waehle(kandidaten, parent) {
  const frei = kandidaten.filter((r) => !benutzt.has(r.nngm_schluessel));
  const liste = frei.length ? frei : kandidaten;
  return liste.find((r) => r.nngm_schluessel.split('/').at(-2) === parent) ?? liste[0];
}
function findeAlt(f) {
  const { namen, praefix } = ndpNamen(f);
  const umbenannt = UMBENANNT[f.instrument]?.[f.feld];
  if (umbenannt) namen.push(norm(umbenannt));
  const boegen = [...new Set([...(praefix ? PRAEFIX[praefix] : []), ...(VORGAENGER[f.instrument] ?? [f.instrument])])];
  for (const b of boegen) {
    for (const name of namen) {
      const k = altNach.get(`${b}/${name}`);
      if (!k?.length) continue;
      const zeile = waehle(k, f.parent);
      return { zeile, abgleich: b !== f.instrument ? 'umgezogen' : zeile.nngm_feld === f.feld ? 'gleich' : 'umbenannt' };
    }
  }
  return null;
}

// Wertelisten vergleichen
const codes = (liste, typ) => new Set(liste.filter((d) => d.typ === typ).map((d) => d.code));
const ndpCodes = (f) => (f.dictionary_quelle === 'terminologie' ? new Set(ndpTerm.filter((t) => t.sammlung === f.dictionary).map((t) => t.code)) : codes(ndpDict, f.dictionary));
function werteVergleich(f, altZeile) {
  if (!f.dictionary || !altZeile.nngm_dictionary || f.dictionary_quelle === 'terminologie') return '';
  const a = codes(altDict, altZeile.nngm_dictionary);
  const n = ndpCodes(f);
  if (!a.size || !n.size) return '';
  let dazu = [...n].filter((c) => !a.has(c));
  let weg = [...a].filter((c) => !n.has(c));
  // Codes, die sich nur in Leerzeichen unterscheiden, getrennt melden (für den Export zählt die exakte Schreibweise)
  const leer = dazu.filter((c) => weg.some((w) => w.trim() === c.trim()));
  dazu = dazu.filter((c) => !leer.includes(c));
  weg = weg.filter((w) => !leer.some((c) => c.trim() === w.trim()));
  const kurz = (l) => l.slice(0, 6).join(', ') + (l.length > 6 ? ` … (+${l.length - 6})` : '');
  const teile = [];
  if (dazu.length || weg.length) teile.push(`Werteliste geändert${dazu.length ? `; neu: ${kurz(dazu)}` : ''}${weg.length ? `; entfallen: ${kurz(weg)}` : ''}`);
  if (leer.length) teile.push(`${leer.length} Wert(e) nur mit anderen Leerzeichen (${kurz(leer.map((c) => c.trim()))})`);
  return teile.join('; ');
}
const TYP_GLEICH = { Autocomplete: 'MultipleChoice', DynamicEnumeration: 'Enumeration', Icd03Morphology: 'Terminology', Icd03Topography: 'Terminology', NngmTerminologyCollection: 'Terminology', TerminologyMultipleCollection: 'Terminology' };
const typNorm = (t) => TYP_GLEICH[t] ?? t;

// ---------------------------------------------------------------------------

const zeilen = ndp.map((f) => {
  const z = {
    ndp_id: f.ndp_id, ndp_schluessel: f.schluessel, ndp_instrument: f.instrument, ndp_instrument_label: f.instrument_label,
    ndp_in_meldung: f.in_meldung, ndp_feld: f.feld, ndp_label: f.label, ndp_typ: f.typ, ndp_wiederholbar: f.wiederholbar,
    ndp_mehrfach: f.mehrfach, ndp_pflicht: f.pflicht, ndp_kann_unbekannt: f.kann_unbekannt,
    ndp_sichtbarkeitsbedingung: f.sichtbarkeitsbedingung, ndp_dictionary: f.dictionary, ndp_definition: f.definition,
    abgleich: '', alt_schluessel: '', ndp_hinweis: '',
  };
  const hinweise = [];
  if (f.struktur === 'ja') {
    z.abgleich = 'struktur';
  } else {
    const treffer = findeAlt(f);
    if (treffer) {
      const a = treffer.zeile;
      benutzt.add(a.nngm_schluessel);
      z.abgleich = treffer.abgleich;
      z.alt_schluessel = a.nngm_schluessel;
      for (const c of ENTSCHEIDUNG) z[c] = a[c] ?? '';
      if (treffer.abgleich === 'umgezogen') hinweise.push(`übernommen von ${a.nngm_schluessel} – prüfen`);
      if (treffer.abgleich === 'umbenannt') hinweise.push(`früher ${a.nngm_feld}`);
      if (typNorm(a.nngm_typ) !== typNorm(f.typ)) hinweise.push(`Typ ${a.nngm_typ} → ${f.typ}`);
      const w = werteVergleich(f, a);
      if (w) hinweise.push(w);
    } else {
      z.abgleich = 'neu';
    }
  }
  if (f.struktur === 'ja') z.kategorie = 'Struktur';
  // Vorrang 1: schon getroffene NDP-Entscheidungen
  const v = vorher.get(f.ndp_id);
  // (jede eingetragene Angabe zählt; nur ein reines „offen“ ohne weitere Angaben wird neu befüllt)
  if (v && ENTSCHEIDUNG.some((c) => v[c] && !(c === 'status' && v[c] === 'offen') && !(c === 'kategorie' && v[c] === 'Struktur'))) {
    for (const c of ENTSCHEIDUNG) z[c] = v[c] ?? '';
  }
  if (!z.status) z.status = z.kategorie === 'Struktur' ? 'vorläufig' : 'offen';
  z.ndp_hinweis = hinweise.join('; ');
  return z;
});

const entfallen = alt.filter((r) => r.kategorie !== 'Struktur' && !benutzt.has(r.nngm_schluessel)).map((r) => ({
  alt_schluessel: r.nngm_schluessel, instrument: r.nngm_instrument, feld: r.nngm_feld, label: r.nngm_label,
  kategorie: r.kategorie, os_formular: r.os_formular, os_feld: r.os_feld, status: r.status, kommentar: r.kommentar,
}));

writeCsv(ZIEL, Object.keys(zeilen[0]).concat(ENTSCHEIDUNG.filter((c) => !(c in zeilen[0]))), zeilen);
writeCsv(P('ndp-entfallen.csv'), ['alt_schluessel', 'instrument', 'feld', 'label', 'kategorie', 'os_formular', 'os_feld', 'status', 'kommentar'], entfallen);

// Übersicht
const daten = zeilen.filter((z) => z.abgleich !== 'struktur');
const zaehle = (fn) => daten.reduce((m, z) => { const k = fn(z); m[k] = (m[k] ?? 0) + 1; return m; }, {});
console.log('Abgleich:', zaehle((z) => z.abgleich));
console.log('Status:', zaehle((z) => z.status));
console.log(`Mit Hinweis (prüfen): ${daten.filter((z) => z.ndp_hinweis).length}`);
console.log(`Alte Felder ohne NDP-Gegenstück: ${entfallen.length} → mapping/ndp-entfallen.csv`);
const jeBogen = {};
for (const z of daten) { const b = (jeBogen[z.ndp_instrument] ??= { felder: 0, gleich: 0, umbenannt: 0, umgezogen: 0, neu: 0 }); b.felder++; b[z.abgleich]++; }
console.table(jeBogen);
