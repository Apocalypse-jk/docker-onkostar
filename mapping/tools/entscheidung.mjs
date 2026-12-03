// Trägt eine Mapping-Entscheidung in die Arbeitsdatei ein – seit E-12 in feld-mapping-ndp.csv (NDP 2.0).
//   node mapping/tools/entscheidung.mjs <schluessel> spalte=wert [spalte=wert ...]
//   node mapping/tools/entscheidung.mjs tumorDiagnosis/diagnosisList/diagnosisListEntry/diagnosisDate status=bestätigt kategorie=A
// <schluessel> = ndp_schluessel oder ndp_id aus feld-mapping-ndp.csv. Mit --alt wird stattdessen die alte
// feld-mapping.csv (Schema 1.39, nngm_schluessel) geändert.
// Erlaubte Spalten: kategorie, os_formular, os_datenkatalog, os_feld, os_merkmalskatalog, plugin, status, kommentar
import { resolve } from 'node:path';
import { MAPPING_DIR, readCsv, writeCsv } from './lib.mjs';

const COLUMNS = ['kategorie', 'os_formular', 'os_datenkatalog', 'os_feld', 'os_merkmalskatalog', 'plugin', 'status', 'kommentar'];
const STATUS = ['offen', 'bestätigt', 'vorläufig', 'unvollständig', 'ungelöst'];
const KATEGORIEN = ['A', 'B', 'C', 'D', 'X', 'Struktur'];

const args = process.argv.slice(2);
const altModus = args[0] === '--alt';
const [key, ...assignments] = altModus ? args.slice(1) : args;
if (!key || !assignments.length) throw new Error('Aufruf: entscheidung.mjs [--alt] <schluessel> spalte=wert ...');
const path = resolve(MAPPING_DIR, altModus ? 'feld-mapping.csv' : 'feld-mapping-ndp.csv');
const rows = readCsv(path);
const row = altModus ? rows.find((r) => r.nngm_schluessel === key) : rows.find((r) => r.ndp_schluessel === key || r.ndp_id === key);
if (!row) throw new Error(`Schlüssel nicht gefunden in ${altModus ? 'feld-mapping.csv' : 'feld-mapping-ndp.csv'}: ${key}`);

for (const a of assignments) {
  const i = a.indexOf('=');
  const col = a.slice(0, i), value = a.slice(i + 1);
  if (!COLUMNS.includes(col)) throw new Error(`Spalte "${col}" nicht erlaubt (${COLUMNS.join(', ')})`);
  if (col === 'status' && !STATUS.includes(value)) throw new Error(`Status "${value}" nicht erlaubt (${STATUS.join(', ')})`);
  if (col === 'kategorie' && value && !KATEGORIEN.includes(value)) throw new Error(`Kategorie "${value}" nicht erlaubt`);
  row[col] = value;
}
writeCsv(path, Object.keys(rows[0]), rows);
console.log(`${key}: ${COLUMNS.filter((c) => row[c]).map((c) => `${c}=${row[c]}`).join(' | ')}`);
