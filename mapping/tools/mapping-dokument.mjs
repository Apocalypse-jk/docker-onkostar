// Erzeugt mapping/MAPPING.md – das zentrale Mapping-Dokument – aus feld-mapping-ndp.csv (NDP 2.0, führend seit
// E-12), werte-mapping.csv, ndp-entfallen.csv und entscheidungen.md. Nach jeder Änderung neu ausführen:
//   node mapping/tools/mapping-dokument.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { MAPPING_DIR, readCsv } from './lib.mjs';

const felder = readCsv(resolve(MAPPING_DIR, 'feld-mapping-ndp.csv'));
const werte = readCsv(resolve(MAPPING_DIR, 'werte-mapping.csv'));
const entfallen = readCsv(resolve(MAPPING_DIR, 'ndp-entfallen.csv'));
const instrumente = readCsv(resolve(MAPPING_DIR, 'nngm-ndp', 'instrumente.csv'));
const altInstrumente = readCsv(resolve(MAPPING_DIR, 'nngm-datensatz', 'instrumente.csv'));
const entscheidungen = readFileSync(resolve(MAPPING_DIR, 'entscheidungen.md'), 'utf8').replace(/\r\n/g, '\n');

const STATUS = ['bestätigt', 'vorläufig', 'unvollständig', 'ungelöst', 'offen'];
const STATUS_TEXT = {
  bestätigt: 'Zuordnung stimmt',
  vorläufig: 'stimmt vermutlich, Restfrage im Kommentar',
  unvollständig: 'Ziel stimmt, deckt aber nicht alle nNGM-Werte ab',
  ungelöst: 'Lösung muss noch gefunden werden',
  offen: 'noch nicht besprochen',
};
const ABGLEICH = ['gleich', 'umbenannt', 'umgezogen', 'neu'];
const ABGLEICH_TEXT = {
  gleich: 'gleicher Bogen und Feldname wie in Schema 1.39, Entscheidung übernommen',
  umbenannt: 'gleicher Bogen, neuer Feldname, Entscheidung übernommen',
  umgezogen: 'aus einem anderen Bogen übernommen (z. B. Histologie → Tumormaterial) – Entscheidung prüfen',
  neu: 'kein Vorgänger in Schema 1.39, noch nicht bearbeitet',
};
// Themengruppen: NDP-Bögen und die zugehörigen Entscheidungsabschnitte aus entscheidungen.md
const GRUPPEN = [
  { titel: 'Stammdaten, Vitalstatus und Meldung', e: ['E-7'], boegen: ['patient', 'healthCoverage', 'vitalStatus', 'smokerStatus', 'ecog', 'report'] },
  { titel: 'Diagnose und Tumormaterial', e: ['E-1', 'E-2', 'E-3'], boegen: ['tumorDiagnosis', 'tumorMaterial'] },
  { titel: 'Therapien', e: ['E-4', 'E-5', 'E-6'], boegen: ['systemicTherapy', 'operationTherapy', 'radioTherapy'] },
  { titel: 'Molekularpathologie', e: ['E-9'], boegen: ['panel', 'immunohistochemistry', 'ishFish', 'otherExamination'] },
  { titel: 'nNGM-spezifische Bögen', e: ['E-10'], boegen: ['assessment', 'therapyInformation', 'nngmPortal', 'eproAndPortalDeactivation', 'impalux', 'consents'] },
];

// ---------------------------------------------------------------------------
// Helfer

const statusOf = (r) => r.status || 'offen';
const cell = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').trim();
// wie GitHub/VS Code: Kleinbuchstaben, Satzzeichen weg, jedes Leerzeichen → '-'
const anker = (s) => s.toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, '').replace(/ /g, '-');
const zaehle = (rows) => Object.fromEntries(STATUS.map((s) => [s, rows.filter((r) => statusOf(r) === s).length]));
const label = (name) => instrumente.find((i) => i.name === name)?.label || (name === 'patient' ? 'Stammdaten Patient' : name);
const altLabel = (name) => altInstrumente.find((i) => i.name === name)?.label ?? name;
const istStruktur = (r) => r.abgleich === 'struktur' || r.kategorie === 'Struktur';
const relPfad = (r) => r.ndp_schluessel.slice(r.ndp_instrument.length + 1);
const ziel = (r) => [r.os_formular, r.os_feld && `→ ${r.os_feld}`, r.os_merkmalskatalog && `(${r.os_merkmalskatalog})`].filter(Boolean).join(' ');
const typ = (r) => `${r.ndp_typ}${r.ndp_mehrfach === 'ja' ? ' (mehrfach)' : ''}`;
const pflicht = (r) => (r.ndp_pflicht === 'ja' ? 'ja' : '') + (r.ndp_kann_unbekannt === 'ja' ? ' (unbek. erlaubt)' : '');
const herkunft = (r) => {
  if (istStruktur(r) || r.abgleich === 'gleich') return '';
  const alt = r.alt_schluessel ? ` \`${r.alt_schluessel}\`` : '';
  return `${r.abgleich}${r.abgleich === 'umgezogen' ? ` von${alt}` : ''}`;
};
const bemerkung = (r) => [r.kommentar, r.ndp_hinweis && !/^früher |^übernommen von /.test(r.ndp_hinweis) ? `NDP: ${r.ndp_hinweis.replace(/^(früher|übernommen von) [^;]*;\s*/, '')}` : '']
  .filter(Boolean).join(' – ');

/** Abschnitt „## <Titel>“ aus entscheidungen.md, Überschriften um `tiefer` Ebenen tiefer gesetzt */
function abschnitt(start, tiefer = 1) {
  const lines = entscheidungen.split('\n');
  const i = lines.findIndex((l) => l.startsWith(start));
  if (i < 0) throw new Error(`Abschnitt „${start}“ fehlt in entscheidungen.md`);
  const level = start.match(/^#+/)[0].length;
  let j = i + 1;
  while (j < lines.length && !(lines[j].match(/^#+ /) && lines[j].match(/^#+/)[0].length <= level)) j++;
  return lines.slice(i + 1, j).map((l) => (l.match(/^#+ /) ? '#'.repeat(tiefer) + l : l)).join('\n').trim();
}
const eZeile = (e) => entscheidungen.split('\n').find((l) => l.startsWith(`## ${e}:`));
const eTitel = (e) => eZeile(e).replace(/^## /, '').replace(/\s{2,}\(.*\)$/, '').trim();
const eDatum = (e) => (eZeile(e).match(/\(([^)]*)\)\s*$/) || [])[1] ?? '';

// ---------------------------------------------------------------------------
// Dokument

const daten = felder.filter((r) => !istStruktur(r));
const out = [];
const heute = new Date().toISOString().slice(0, 10);
const gesamt = zaehle(daten);
const abgleich = Object.fromEntries(ABGLEICH.map((a) => [a, daten.filter((r) => r.abgleich === a).length]));
out.push(`# nNGM → Onkostar: Mapping

Zentrales Mapping-Dokument: wie jedes Feld des nNGM-Datensatzes in Onkostar abgebildet wird, was entschieden ist
und was noch offen ist.

> **Erzeugt** am ${heute} mit \`node mapping/tools/mapping-dokument.mjs\` aus \`feld-mapping-ndp.csv\`,
> \`werte-mapping.csv\`, \`ndp-entfallen.csv\` und \`entscheidungen.md\`. Nicht von Hand bearbeiten – Änderungen in
> den Quelldateien vornehmen und das Dokument neu erzeugen.

Grundlage: **Datensatzbeschreibung NDP 2.0** (Stand 20.11.2026, führend seit E-12), Onkostar 2.14.4. Entscheidungen
aus der Zeit des Importschemas 1.39 sind übernommen; Felder, die es in NDP 2.0 nicht mehr gibt, stehen am Ende.

## Inhalt

- [Gesamtstand](#gesamtstand)
- [Legende](#legende)
- [Generelle Informationen und Fragen](#generelle-informationen-und-fragen)
${GRUPPEN.map((g) => `- [${g.titel}](#${anker(g.titel)})\n${g.boegen.map((b) => `  - [${label(b)} (\`${b}\`)](#${anker(`${label(b)} ${b}`)})`).join('\n')}`).join('\n')}
- [Entfallene Felder aus Schema 1.39](#entfallene-felder-aus-schema-139)

## Gesamtstand

${daten.length} Datenfelder (ohne Listen und Gruppen), davon ${daten.filter((r) => r.ndp_pflicht === 'ja').length} Pflicht.

| Status | Felder | Anteil |
|---|---:|---:|
${STATUS.map((s) => `| ${s} | ${gesamt[s]} | ${Math.round((gesamt[s] / daten.length) * 100)} % |`).join('\n')}
| **gesamt** | **${daten.length}** | |

| Herkunft der Entscheidung | Felder |
|---|---:|
${ABGLEICH.map((a) => `| ${a} | ${abgleich[a]} |`).join('\n')}

| Bogen | Felder | Pflicht | bestätigt | vorläufig | unvollständig | ungelöst | offen | prüfen (umgezogen) | Entscheidung |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
${GRUPPEN.flatMap((g) => g.boegen.map((b) => {
  const rows = daten.filter((r) => r.ndp_instrument === b);
  const z = zaehle(rows);
  return `| [${label(b)}](#${anker(`${label(b)} ${b}`)}) | ${rows.length} | ${rows.filter((r) => r.ndp_pflicht === 'ja').length || ''} | ${STATUS.map((s) => z[s] || '').join(' | ')} | ${rows.filter((r) => r.abgleich === 'umgezogen').length || ''} | ${g.e.join(', ')} |`;
})).join('\n')}

## Legende

**Status**

| Status | Bedeutung |
|---|---|
${STATUS.map((s) => `| ${s} | ${STATUS_TEXT[s]} |`).join('\n')}

**Herkunft** (Spalte „Herkunft“; leer = gleich)

| Herkunft | Bedeutung |
|---|---|
${ABGLEICH.map((a) => `| ${a} | ${ABGLEICH_TEXT[a]} |`).join('\n')}

**Kategorie**

| Kategorie | Bedeutung |
|---|---|
| A | Vorhandenes Onkostar-Feld passt direkt |
| B | Vorhandenes Feld passt, Werte müssen übersetzt werden (siehe Werteübersetzungen) |
| C | Kein passendes Feld → neues Feld (nNGM-Erweiterungskatalog, E-8) bzw. eigenes nNGM-Formular (E-10) |
| D | Abgeleitet bzw. Plugin-Logik (berechnet, aus anderen Feldern ermittelt, Netzwerkpartner) |
| X | Wird nicht übernommen |
| Struktur | Liste/Gruppe – Abschnitt bzw. Formulareintrag, keine eigene Datenspalte |

**Pflicht**: laut NDP 2.0; „unbek. erlaubt“ = das Feld darf als unbekannt gemeldet werden.

Markierungen in den Bemerkungen: **[Rückfrage offen]** = Frage ist gestellt, Antwort steht aus;
**VERMUTUNG** / **ANNAHME** = muss fachlich geprüft werden; **Option E-8** = mögliche Lösung über ein abgeleitetes
Formular mit Erweiterungskatalog; **NDP:** = Abweichung von NDP 2.0 gegenüber Schema 1.39 (Typ, Werteliste).

## Generelle Informationen und Fragen

### Vorgehen in Kürze

- Jedes NDP-Feld bekommt in \`feld-mapping-ndp.csv\` Kategorie, Onkostar-Ziel (Formular, Datenkatalog, Feld,
  Merkmalskatalog), Status und Bemerkung. Werteübersetzungen stehen in \`werte-mapping.csv\`.
- **Richtung:** Das Mapping beschreibt den Weg Onkostar → nNGM (Export ins nNGM-Importformat).
- **Erfassung:** OS-Standardformulare als Basis, nNGM-Formulare erben davon (E-8); nNGM-Ausprägungen für neue Felder
  (E-0); nNGM-spezifische Bögen als eigene Formulare (E-10).
- Werkzeuge und Datenmodell: siehe \`mapping/README.md\`, OSC-Format: \`osc_exports/OSC-FORMAT.md\`, Analyse NDP 2.0:
  \`mapping/ndp-2.0-analyse.md\`.

### Grundsatzentscheidungen

${['E-12', 'E-13', 'E-14', 'E-8', 'E-0', 'E-11'].map((e) => `#### ${eTitel(e)} (${eDatum(e)})\n\n${abschnitt(`## ${e}:`, 2)}`).join('\n\n')}

### Gestellte Rückfragen

${abschnitt('## Gestellte Rückfragen', 2)}

### Allgemeine offene Fragen

${abschnitt('## Offene Fragen', 2)}
`);

// ---------------------------------------------------------------------------
// Bögen

const werteVon = (key) => (key ? werte.filter((w) => w.nngm_schluessel === key) : []);
// Vorrang NDP (E-12): Übersetzungen unter dem NDP-Schlüssel ersetzen die alten unter alt_schluessel
const werteFuer = (r) => (werteVon(r.ndp_schluessel).length ? werteVon(r.ndp_schluessel) : werteVon(r.alt_schluessel));
const zeilen = (rows) => rows.map((r) => `| \`${cell(relPfad(r))}\` | ${cell(r.ndp_label)} | ${cell(typ(r))} | ${cell(pflicht(r))} | ${cell(r.kategorie)} | ${cell(ziel(r))} | ${cell(bemerkung(r))} | ${cell(herkunft(r))} |`).join('\n');
const KOPF = '| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |\n|---|---|---|---|---|---|---|---|';

for (const g of GRUPPEN) {
  out.push(`## ${g.titel}\n`);
  for (const e of g.e) {
    out.push(`<details>\n<summary><b>${e}</b> – ${cell(eTitel(e).replace(/^E-\d+: /, ''))} (${eDatum(e)})</summary>\n\n${abschnitt(`## ${e}:`, 3)}\n\n</details>\n`);
  }
  for (const b of g.boegen) {
    const rows = felder.filter((r) => r.ndp_instrument === b);
    const dat = rows.filter((r) => !istStruktur(r));
    const struktur = rows.filter(istStruktur);
    const z = zaehle(dat);
    const inst = instrumente.find((i) => i.name === b);
    out.push(`### ${label(b)} (\`${b}\`)\n`);
    out.push(`${dat.length} Felder${inst?.in_meldung === 'ja' ? ' (je Meldung)' : ''} – ${STATUS.filter((s) => z[s]).map((s) => `${z[s]} ${s}`).join(', ')}. Entscheidungen: ${g.e.join(', ')}.\n`);
    for (const s of STATUS) {
      const teil = dat.filter((r) => statusOf(r) === s);
      if (!teil.length) continue;
      out.push(`#### ${s[0].toUpperCase() + s.slice(1)} (${teil.length})\n\n${KOPF}\n${zeilen(teil)}\n`);
    }
    if (struktur.length) {
      out.push(`<details>\n<summary>Strukturelemente (${struktur.length}: Listen, Gruppen, Listeneinträge)</summary>\n\n${KOPF}\n${zeilen(struktur)}\n\n</details>\n`);
    }
    const mitWerten = dat.filter((r) => werteFuer(r).length);
    if (mitWerten.length) {
      out.push(`#### Werteübersetzungen\n`);
      for (const r of mitWerten) {
        out.push(`**\`${relPfad(r)}\`** – ${cell(r.ndp_label)}${r.ndp_hinweis.includes('Werteliste') ? ' – *Werteliste in NDP 2.0 geändert, Übersetzung prüfen*' : ''}\n\n| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |\n|---|---|---|---|---|---|---|---|\n${werteFuer(r).map((w) => `| ${cell(w.nngm_code)} | ${cell(w.nngm_label)} | ${cell(w.os_merkmalskatalog)} | ${cell(w.os_version)} | ${cell(w.os_code)} | ${cell(w.os_text)} | ${cell(w.status)} | ${cell(w.kommentar)} |`).join('\n')}\n`);
      }
    }
  }
}

// ---------------------------------------------------------------------------
// Entfallene Felder

out.push(`## Entfallene Felder aus Schema 1.39

${entfallen.length} Felder des Importschemas 1.39 haben in NDP 2.0 kein Gegenstück. Ihre Entscheidungen bleiben hier
und in \`ndp-entfallen.csv\` erhalten. ${entfallen.filter((r) => r.feld === 'id').length} davon sind \`id\`-Felder
der Listeneinträge, die NDP 2.0 nicht beschreibt (offene Frage 1.4).

| Bogen (Schema 1.39) | Felder | davon mit Entscheidung |
|---|---:|---:|
${[...new Set(entfallen.map((r) => r.instrument))].map((b) => {
  const rows = entfallen.filter((r) => r.instrument === b);
  return `| ${altLabel(b)} (\`${b}\`) | ${rows.length} | ${rows.filter((r) => ['bestätigt', 'vorläufig', 'unvollständig'].includes(r.status)).length || ''} |`;
}).join('\n')}
`);
for (const b of [...new Set(entfallen.map((r) => r.instrument))]) {
  const rows = entfallen.filter((r) => r.instrument === b && r.feld !== 'id');
  if (!rows.length) continue;
  out.push(`<details>\n<summary>${altLabel(b)} (\`${b}\`): ${rows.length} Felder</summary>\n\n| Feld (Schema 1.39) | Label | Kat. | Onkostar-Ziel | Status | Bemerkung |\n|---|---|---|---|---|---|\n${rows.map((r) => `| \`${cell(r.alt_schluessel.slice(b.length + 1))}\` | ${cell(r.label)} | ${cell(r.kategorie)} | ${cell([r.os_formular, r.os_feld && `→ ${r.os_feld}`].filter(Boolean).join(' '))} | ${cell(r.status)} | ${cell(r.kommentar)} |`).join('\n')}\n\n</details>\n`);
}

const fehlend = [...new Set(felder.map((r) => r.ndp_instrument))].filter((i) => !GRUPPEN.some((g) => g.boegen.includes(i)));
if (fehlend.length) throw new Error(`Bögen ohne Gruppe: ${fehlend.join(', ')}`);

const text = out.join('\n').replace(/\n{3,}/g, '\n\n');
writeFileSync(resolve(MAPPING_DIR, 'MAPPING.md'), text);
console.log(`mapping/MAPPING.md (${(text.length / 1024).toFixed(0)} KB, ${daten.length} Datenfelder NDP 2.0, ${entfallen.length} entfallene, ${werte.length} Werteübersetzungen)`);
