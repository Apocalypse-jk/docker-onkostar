// Liest die NDP-2.0-Datensatzbeschreibung (Excel) und schreibt den Datensatz nach mapping/nngm-ndp/.
//   node mapping/tools/nngm-ndp.mjs [pfad/zur/NDP_2.0_….xlsx]
//
// Ohne Pfad wird die neueste Datei nngm_datensatz/NDP_*.xlsx genommen. NDP 2.0 ist der neuere Stand des
// nNGM-Datensatzes (Vorrang vor nngm_schema/schema.xml, siehe mapping/ndp-2.0-analyse.md).
//
// Ausgabe:
//   felder.csv        ein Feld je Zeile mit Pfadschlüssel, Typ, Pflicht, „kann unbekannt“, Werteliste …
//   dictionary.csv    Wertelisten (Blatt „Data Dictionary“)
//   terminologie.csv  große Terminologien (Blatt „Terminology“: ATC, Gene, ICD-O-3, NGS-Panels)
//   instrumente.csv   Bögen mit Visite „Meldung“ ja/nein und Feldanzahl
import { readdirSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { MAPPING_DIR, REPO_DIR, readXlsx, writeCsv } from './lib.mjs';

const ORDNER = resolve(REPO_DIR, 'nngm_datensatz');
const SRC = process.argv[2] ?? resolve(ORDNER, readdirSync(ORDNER).filter((f) => /^NDP_.*\.xlsx$/.test(f)).sort().at(-1) ?? '');
const OUT = resolve(MAPPING_DIR, 'nngm-ndp');
console.log(`Lese ${SRC} ...`);
const blaetter = readXlsx(SRC);
const blatt = (name) => {
  const zeilen = blaetter[name];
  if (!zeilen) throw new Error(`Blatt „${name}“ fehlt`);
  const kopf = zeilen.findIndex((z) => z.includes('Id') || z.includes('Data Dictionary Type') || z.includes('Collection Type'));
  const spalten = zeilen[kopf];
  return zeilen.slice(kopf + 1).filter((z) => z.some((v) => v))
    .map((z) => Object.fromEntries(spalten.map((s, i) => [s, (z[i] ?? '').trim()]).filter(([s]) => s)));
};

const STRUKTUR = new Set(['List', 'ListEntry', 'FieldGroup', 'Table', 'TableEntry']);
const MEHRFACH = new Set(['MultipleChoice', 'Autocomplete', 'TerminologyMultipleCollection']);
const ja = (v) => (v === 'yes' ? 'ja' : v === 'no' ? 'nein' : v);

// ---------------------------------------------------------------------------
// Felder

const roh = blatt('Data Fields');
const instrumente = blatt('Instruments');
const relationen = blatt('Instrument Relations');
const labelInstrument = new Map(instrumente.map((i) => [i['Internal Name'], i.Label]));
labelInstrument.set('patient', 'Stammdaten Patient');
for (const v of blatt('Visits')) labelInstrument.set(v['Internal Code'], v.Label);   // Visite „Meldung“ (report) trägt eigene Felder
const meldung = new Set(relationen.filter((r) => r['Internal Visit Name'] === 'report').map((r) => r['Internal Instrument Name']));

// Pfad über die Eltern-Kette innerhalb eines Bogens
const nachName = new Map();   // instrument/feld → Zeile
for (const r of roh) {
  const k = `${r['Internal Data Field Reference Name']}/${r['Internal Data Field Name']}`;
  if (nachName.has(k)) console.warn(`  Hinweis: Feldname doppelt im Bogen: ${k}`);
  else nachName.set(k, r);
}
const kette = (r) => {
  const teile = [r['Internal Data Field Name']];
  let p = r['Internal Parent Data Field Name'];
  const inst = r['Internal Data Field Reference Name'];
  const besucht = new Set();
  while (p && p !== '-' && !besucht.has(p)) {
    besucht.add(p);
    teile.unshift(p);
    p = nachName.get(`${inst}/${p}`)?.['Internal Parent Data Field Name'];
  }
  return teile;
};
const dictAus = (def) => (def.match(/data dictionary type:\s*([\w.-]+)/) ?? def.match(/items:\s*([\w.-]+)/) ?? def.match(/collection:\s*([\w.-]+)/))?.[1] ?? '';
const quelleAus = (def) => (/data dictionary type:|items:/.test(def) ? 'dictionary' : /collection:/.test(def) ? 'terminologie' : '');

const dictionary = blatt('Data Dictionary').map((d) => ({ typ: d['Data Dictionary Type'], code: d['Internal Code'], label: d.Label }));
const anzahlWerte = new Map();
for (const d of dictionary) anzahlWerte.set(d.typ, (anzahlWerte.get(d.typ) ?? 0) + 1);
const terminologie = blatt('Terminology').map((t) => ({ sammlung: t['Collection Type'], code: t['Internal Code'], label: t.Label, metadaten: t.Metadata ?? '' }));
const anzahlTerm = new Map();
for (const t of terminologie) anzahlTerm.set(t.sammlung, (anzahlTerm.get(t.sammlung) ?? 0) + 1);

const felder = roh.map((r, i) => {
  const inst = r['Internal Data Field Reference Name'];
  const pfad = kette(r);
  const typ = r['Data Field Type'];
  const def = (r.Definition ?? '').replace(/\s*\n\s*/g, '; ');
  const vorfahren = pfad.slice(0, -1).map((p) => nachName.get(`${inst}/${p}`)?.['Data Field Type']);
  const dict = dictAus(def);
  return {
    nr: i + 1,
    ndp_id: r.Id,
    schluessel: [inst, ...pfad].join('/'),
    referenz_typ: r['Data Field Reference Type'],
    instrument: inst,
    instrument_label: labelInstrument.get(inst) ?? r['Data Field Reference Label'],
    in_meldung: meldung.has(inst) ? 'ja' : 'nein',
    sektion: [r.Sektion, r.Instrumentengruppe].filter(Boolean).join(' / '),
    parent: r['Internal Parent Data Field Name'] === '-' ? '' : r['Internal Parent Data Field Name'],
    feld: r['Internal Data Field Name'],
    label: r['Data Field Label'],
    typ,
    struktur: STRUKTUR.has(typ) ? 'ja' : 'nein',
    wiederholbar: vorfahren.some((t) => t === 'ListEntry' || t === 'TableEntry') ? 'ja' : 'nein',
    mehrfach: MEHRFACH.has(typ) && !/selectAll:\s*no/.test(def) ? 'ja' : MEHRFACH.has(typ) ? 'unklar' : 'nein',
    pflicht: ja(r.Required),
    kann_unbekannt: ja(r['Can be unknown']),
    sichtbarkeitsbedingung: ja(r['Visibility Condition']),
    berechnet: ja(r.Calcualtion ?? r.Calculation ?? ''),
    dictionary: dict,
    dictionary_quelle: quelleAus(def),
    anzahl_werte: anzahlWerte.get(dict) ?? anzahlTerm.get(dict) ?? '',
    definition: def,
    hinweise: ja(r.Hints ?? ''),
  };
});

// ---------------------------------------------------------------------------
// Schreiben

mkdirSync(OUT, { recursive: true });
writeCsv(resolve(OUT, 'felder.csv'), Object.keys(felder[0]), felder);
writeCsv(resolve(OUT, 'dictionary.csv'), ['typ', 'code', 'label'], dictionary);
writeCsv(resolve(OUT, 'terminologie.csv'), ['sammlung', 'code', 'label', 'metadaten'], terminologie);
const instZeilen = [...new Set(felder.map((f) => f.instrument))].map((name) => ({
  name, label: labelInstrument.get(name) ?? '', in_meldung: meldung.has(name) ? 'ja' : 'nein',
  anzahl_felder: felder.filter((f) => f.instrument === name && f.struktur === 'nein').length,
  davon_pflicht: felder.filter((f) => f.instrument === name && f.struktur === 'nein' && f.pflicht === 'ja').length,
}));
writeCsv(resolve(OUT, 'instrumente.csv'), ['name', 'label', 'in_meldung', 'anzahl_felder', 'davon_pflicht'], instZeilen);

const daten = felder.filter((f) => f.struktur === 'nein');
console.log(`NDP: ${instZeilen.length} Bögen, ${daten.length} Datenfelder (${daten.filter((f) => f.pflicht === 'ja').length} Pflicht), ` +
  `${anzahlWerte.size} Wertelisten, Terminologien: ${[...anzahlTerm].map(([k, v]) => `${k} ${v}`).join(', ')}`);
