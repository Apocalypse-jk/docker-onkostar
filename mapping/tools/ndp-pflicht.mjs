// Abgleich NDP-Pflichtfelder ↔ Pflicht in Onkostar (Regel E-13: was in NDP 2.0 Pflicht ist, ist in Onkostar Pflicht).
//   node mapping/tools/ndp-pflicht.mjs
//
// Liest feld-mapping-ndp.csv (Zielformular/-feld je NDP-Feld) und die Onkostar-DB (data_form_entry.is_mandatory,
// Filter) und schreibt mapping/ndp-pflichtfelder.csv mit einer Bewertung je NDP-Pflichtfeld:
//   erfüllt            – Onkostar-Feld ist schon Pflicht (im OS- oder im abgeleiteten NNGM-Formular)
//   osPflicht          – OS-Feld ist nicht Pflicht → im abgeleiteten Formular per osPflicht setzen
//   Zusatzfeld         – Feld aus dem nNGM-Erweiterungskatalog → im Generator als Pflicht erzeugen
//   abgeleitet         – Wert wird beim Export berechnet (Kategorie D) → Pflicht greift auf die Quellfelder
//   kein Ziel          – noch kein Onkostar-Feld zugeordnet
import { resolve } from 'node:path';
import { MAPPING_DIR, readCsv, writeCsv, query } from './lib.mjs';

const felder = readCsv(resolve(MAPPING_DIR, 'feld-mapping-ndp.csv'))
  .filter((r) => r.abgleich !== 'struktur' && r.ndp_pflicht === 'ja');

// alle Formularfelder mit Pflicht und Filter (OS- und NNGM-Formulare)
const eintraege = query(`select df.name formular, e.name feld, e.is_mandatory pflicht, f.filter_condition filter
  from data_form_entry e join data_form df on df.id = e.data_form_id
  left join data_form_entry_filter f on f.id = e.filter
  where df.name like 'OS.%' or df.name like 'NNGM.%'`);
const finde = (formular, feld) => eintraege.find((e) => e.formular === formular && e.feld === feld);
const formulare = new Set(eintraege.map((e) => e.formular));
const abgeleitet = (os) => [...formulare].filter((f) => f.startsWith('NNGM.') && eintraege.some((e) => e.formular === f) && os)
  .find((f) => f === os.replace(/^OS\./, 'NNGM.'));

const zeilen = felder.map((r) => {
  const ziel = (r.os_formular.split(/\s*[(/]/)[0] || '').trim();          // erstes genanntes Formular
  // erstes Feld (ohne Erläuterung); „Datenkatalog.Feld“ (z. B. Diagnose.Diagnosedatum) → Feld
  const feld = (r.os_feld.match(/^(?:[A-Za-z]\w*\.)?([A-Za-z]\w*)/) || [])[1] ?? '';
  let bewertung; let os = ''; let nngm = ''; let filter = '';
  if (r.kategorie === 'D') bewertung = 'abgeleitet';
  else if (!ziel || !feld) bewertung = 'kein Ziel';
  else if (ziel.startsWith('NNGM.')) {
    const e = finde(ziel, feld);
    nngm = e ? e.pflicht : 'fehlt';
    filter = e?.filter ?? '';
    bewertung = e?.pflicht === '1' ? 'erfüllt' : 'Zusatzfeld';
  } else {
    const e = finde(ziel, feld);
    os = e ? e.pflicht : 'fehlt';
    filter = e?.filter ?? '';
    const n = abgeleitet(ziel);
    const en = n && finde(n, feld);
    nngm = n ? `${n}: ${en ? en.pflicht : 'fehlt'}` : '';
    bewertung = e?.pflicht === '1' || en?.pflicht === '1' ? 'erfüllt' : e ? 'osPflicht' : 'Feld nicht gefunden';
  }
  return {
    ndp_schluessel: r.ndp_schluessel, ndp_label: r.ndp_label, kann_unbekannt: r.ndp_kann_unbekannt,
    sichtbarkeitsbedingung: r.ndp_sichtbarkeitsbedingung, kategorie: r.kategorie, os_formular: r.os_formular,
    os_feld: r.os_feld, pflicht_os: os, pflicht_nngm: nngm, filter_onkostar: filter, bewertung, status: r.status,
  };
});

writeCsv(resolve(MAPPING_DIR, 'ndp-pflichtfelder.csv'), Object.keys(zeilen[0]), zeilen);
const zaehle = (fn) => zeilen.reduce((m, z) => { const k = fn(z); m[k] = (m[k] ?? 0) + 1; return m; }, {});
console.log(`NDP-Pflichtfelder: ${zeilen.length}`, zaehle((z) => z.bewertung));
const jeBogen = {};
for (const z of zeilen) { const b = z.ndp_schluessel.split('/')[0]; (jeBogen[b] ??= {})[z.bewertung] = (jeBogen[b][z.bewertung] ?? 0) + 1; }
console.table(jeBogen);
