# nNGM → Onkostar: Mapping

Zentrales Mapping-Dokument: wie jedes Feld des nNGM-Datensatzes in Onkostar abgebildet wird, was entschieden ist
und was noch offen ist.

> **Erzeugt** am 2026-12-03 mit `node mapping/tools/mapping-dokument.mjs` aus `feld-mapping-ndp.csv`,
> `werte-mapping.csv`, `ndp-entfallen.csv` und `entscheidungen.md`. Nicht von Hand bearbeiten – Änderungen in
> den Quelldateien vornehmen und das Dokument neu erzeugen.

Grundlage: **Datensatzbeschreibung NDP 2.0** (Stand 20.11.2026, führend seit E-12), Onkostar 2.14.4. Entscheidungen
aus der Zeit des Importschemas 1.39 sind übernommen; Felder, die es in NDP 2.0 nicht mehr gibt, stehen am Ende.

## Inhalt

- [Gesamtstand](#gesamtstand)
- [Legende](#legende)
- [Generelle Informationen und Fragen](#generelle-informationen-und-fragen)
- [Stammdaten, Vitalstatus und Meldung](#stammdaten-vitalstatus-und-meldung)
  - [Stammdaten Patient (`patient`)](#stammdaten-patient-patient)
  - [Krankenkasse (`healthCoverage`)](#krankenkasse-healthcoverage)
  - [Vitalstatus (`vitalStatus`)](#vitalstatus-vitalstatus)
  - [Raucherstatus (`smokerStatus`)](#raucherstatus-smokerstatus)
  - [ECOG (`ecog`)](#ecog-ecog)
  - [Meldung (`report`)](#meldung-report)
- [Diagnose und Tumormaterial](#diagnose-und-tumormaterial)
  - [Diagnosen (`tumorDiagnosis`)](#diagnosen-tumordiagnosis)
  - [Tumormaterial (`tumorMaterial`)](#tumormaterial-tumormaterial)
- [Therapien](#therapien)
  - [Systemische Therapie (`systemicTherapy`)](#systemische-therapie-systemictherapy)
  - [Operation (`operationTherapy`)](#operation-operationtherapy)
  - [Strahlentherapie (`radioTherapy`)](#strahlentherapie-radiotherapy)
- [Molekularpathologie](#molekularpathologie)
  - [Panel (`panel`)](#panel-panel)
  - [Immunhistochemie (`immunohistochemistry`)](#immunhistochemie-immunohistochemistry)
  - [ISH/FISH (`ishFish`)](#ishfish-ishfish)
  - [Sonstige Untersuchungen (`otherExamination`)](#sonstige-untersuchungen-otherexamination)
- [nNGM-spezifische Bögen](#nngm-spezifische-bögen)
  - [MURIPEDIA Therapie Information (`assessment`)](#muripedia-therapie-information-assessment)
  - [Therapieinformation (`therapyInformation`)](#therapieinformation-therapyinformation)
  - [Patientenportal (`nngmPortal`)](#patientenportal-nngmportal)
  - [Deaktivierung PROs und/oder Patientenportal (`eproAndPortalDeactivation`)](#deaktivierung-pros-undoder-patientenportal-eproandportaldeactivation)
  - [IMPALUX (`impalux`)](#impalux-impalux)
  - [Zustimmungen nNGM (`consents`)](#zustimmungen-nngm-consents)
- [Entfallene Felder aus Schema 1.39](#entfallene-felder-aus-schema-139)

## Gesamtstand

530 Datenfelder (ohne Listen und Gruppen), davon 156 Pflicht.

| Status | Felder | Anteil |
|---|---:|---:|
| bestätigt | 5 | 1 % |
| vorläufig | 166 | 31 % |
| unvollständig | 5 | 1 % |
| ungelöst | 305 | 58 % |
| offen | 49 | 9 % |
| **gesamt** | **530** | |

| Herkunft der Entscheidung | Felder |
|---|---:|
| gleich | 248 |
| umbenannt | 161 |
| umgezogen | 64 |
| neu | 57 |

| Bogen | Felder | Pflicht | bestätigt | vorläufig | unvollständig | ungelöst | offen | prüfen (umgezogen) | Entscheidung |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| [Stammdaten Patient](#stammdaten-patient-patient) | 3 | 3 |  | 2 |  | 1 |  | 1 | E-7 |
| [Krankenkasse](#krankenkasse-healthcoverage) | 3 | 2 |  |  |  | 2 | 1 |  | E-7 |
| [Vitalstatus](#vitalstatus-vitalstatus) | 6 | 2 |  | 4 | 2 |  |  |  | E-7 |
| [Raucherstatus](#raucherstatus-smokerstatus) | 4 | 3 |  | 3 |  |  | 1 |  | E-7 |
| [ECOG](#ecog-ecog) | 2 | 1 |  | 1 |  |  | 1 |  | E-7 |
| [Meldung](#meldung-report) | 10 | 5 |  | 8 |  | 2 |  | 4 | E-7 |
| [Diagnosen](#diagnosen-tumordiagnosis) | 15 | 6 | 5 | 9 | 1 |  |  | 11 | E-1, E-2, E-3 |
| [Tumormaterial](#tumormaterial-tumormaterial) | 7 | 4 |  | 5 | 1 | 1 |  | 2 | E-1, E-2, E-3 |
| [Systemische Therapie](#systemische-therapie-systemictherapy) | 36 | 6 |  | 32 |  | 4 |  |  | E-4, E-5, E-6 |
| [Operation](#operation-operationtherapy) | 12 | 1 |  | 11 |  | 1 |  |  | E-4, E-5, E-6 |
| [Strahlentherapie](#strahlentherapie-radiotherapy) | 15 | 2 |  | 13 |  | 2 |  |  | E-4, E-5, E-6 |
| [Panel](#panel-panel) | 52 | 7 |  | 31 | 1 | 10 | 10 | 42 | E-9 |
| [Immunhistochemie](#immunhistochemie-immunohistochemistry) | 56 | 1 |  | 16 |  | 34 | 6 |  | E-9 |
| [ISH/FISH](#ishfish-ishfish) | 114 | 1 |  | 19 |  | 72 | 23 |  | E-9 |
| [Sonstige Untersuchungen](#sonstige-untersuchungen-otherexamination) | 6 |  |  | 2 |  | 4 |  |  | E-9 |
| [MURIPEDIA Therapie Information](#muripedia-therapie-information-assessment) | 6 | 2 |  | 6 |  |  |  |  | E-10 |
| [Therapieinformation](#therapieinformation-therapyinformation) | 4 | 4 |  | 4 |  |  |  | 4 | E-10 |
| [Patientenportal](#patientenportal-nngmportal) | 2 | 1 |  |  |  | 1 | 1 |  | E-10 |
| [Deaktivierung PROs und/oder Patientenportal](#deaktivierung-pros-undoder-patientenportal-eproandportaldeactivation) | 1 | 1 |  |  |  |  | 1 |  | E-10 |
| [IMPALUX](#impalux-impalux) | 49 | 8 |  |  |  | 49 |  |  | E-10 |
| [Zustimmungen nNGM](#zustimmungen-nngm-consents) | 127 | 96 |  |  |  | 122 | 5 |  | E-10 |

## Legende

**Status**

| Status | Bedeutung |
|---|---|
| bestätigt | Zuordnung stimmt |
| vorläufig | stimmt vermutlich, Restfrage im Kommentar |
| unvollständig | Ziel stimmt, deckt aber nicht alle nNGM-Werte ab |
| ungelöst | Lösung muss noch gefunden werden |
| offen | noch nicht besprochen |

**Herkunft** (Spalte „Herkunft“; leer = gleich)

| Herkunft | Bedeutung |
|---|---|
| gleich | gleicher Bogen und Feldname wie in Schema 1.39, Entscheidung übernommen |
| umbenannt | gleicher Bogen, neuer Feldname, Entscheidung übernommen |
| umgezogen | aus einem anderen Bogen übernommen (z. B. Histologie → Tumormaterial) – Entscheidung prüfen |
| neu | kein Vorgänger in Schema 1.39, noch nicht bearbeitet |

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

- Jedes NDP-Feld bekommt in `feld-mapping-ndp.csv` Kategorie, Onkostar-Ziel (Formular, Datenkatalog, Feld,
  Merkmalskatalog), Status und Bemerkung. Werteübersetzungen stehen in `werte-mapping.csv`.
- **Richtung:** Das Mapping beschreibt den Weg Onkostar → nNGM (Export ins nNGM-Importformat).
- **Erfassung:** OS-Standardformulare als Basis, nNGM-Formulare erben davon (E-8); nNGM-Ausprägungen für neue Felder
  (E-0); nNGM-spezifische Bögen als eigene Formulare (E-10).
- Werkzeuge und Datenmodell: siehe `mapping/README.md`, OSC-Format: `osc_exports/OSC-FORMAT.md`, Analyse NDP 2.0:
  `mapping/ndp-2.0-analyse.md`.

### Grundsatzentscheidungen

#### E-12: NDP 2.0 ist die führende Grundlage (01.12.2026)

Status: entschieden
Kontext: Die Datensatzbeschreibung NDP 2.0 (Stand 20.11.2026) ist der neuere Stand des nNGM-Datensatzes als das
Importschema 1.39. Ob alle Bögen gebraucht werden, ist noch offen; wir orientieren uns aber daran.
Entscheidung: **NDP 2.0 hat Vorrang.** Arbeitsdatei ist `feld-mapping-ndp.csv`, aufgebaut von
`ndp-mapping.mjs`:
- Typ, Pflicht, „kann unbekannt“ und Wertelisten kommen immer aus NDP 2.0.
- Bisherige Entscheidungen wurden übertragen (Stand 01.12.2026, 530 Datenfelder): 248 gleich, 161 nur umbenannt
  (z. B. `consent2_2…` → `consent22…`, IHC `…/ALK/result` → `alkResult`, ISH/FISH ohne das falsche „MET“),
  64 aus einem Vorgänger-Bogen umgezogen (Tumorstadium → Diagnose, Histologie → Tumormaterial, Lungenpanel/NGS-Fusion
  → Panel, Anforderung → Meldung) und mit „prüfen“ markiert, 57 neu (Status offen).
- In NDP 2.0 getroffene Entscheidungen bleiben bei jedem neuen NDP-Stand erhalten (Zuordnung über die NDP-Feld-Id).
- 441 alte Felder ohne Gegenstück stehen mit ihren Entscheidungen in `ndp-entfallen.csv`, darunter die
  `id`-Felder der Listeneinträge (in NDP nicht beschrieben), Grading und Wachstumsmuster der Histologie, der Bogen
  Rezidiv/Progress, Fast Track, Resistenztestung und die Vorbefund-Bögen.
- Werteübersetzungen (`werte-mapping.csv`) bleiben über `alt_schluessel` erreichbar.
`MAPPING.md` zeigt seit 01.12.2026 den NDP-Stand. Noch auf Schema 1.39: Formular-Generatoren und Export-Prototyp.

#### E-13: Was in NDP 2.0 Pflicht ist, ist in Onkostar Pflicht (01.12.2026, Vorgabe)

Status: entschieden (Ausnahmen 1–3 bestätigt am 03.12.2026, Ausnahme 4 durch Test bestätigt)
Umsetzung:
- **nNGM-Zusatzfelder** und eigene nNGM-Formulare: Der Generator (`osc-lib.mjs`, `ndpPflicht`) setzt Pflicht
  automatisch nach NDP 2.0. Betrifft bisher `NNGM.Therapieinformation` (4 Felder), `NNGM.MURIPEDIA-Archivierungscode`
  (2), `NNGM.Anforderung` (Anforderungsdatum, anfordernder und durchführender Standort), `NNGM.Systemische Therapie`
  („Therapiefreie Zeit / Best Supportive Care“).
- **Geerbte OS-Felder:** im abgeleiteten Formular per `osPflicht` (getestet 01.12.2026). Umgesetzt im
  `NNGM.Molekulargenetik` (Einsendenummer, Entnahmedatum, Probenmaterial) und `NNGM.Pathologiebefund` (Einsendenummer).
- **OS-Formulare ohne abgeleitetes Formular** (Diagnose, Stadium, Anamnese, ECOG-Formulare, Molekulargenetische
  Untersuchung): Pflicht kommt mit dem jeweiligen abgeleiteten Formular.
  *Stand 03.12.2026:* `NNGM.Stadium` erzeugt (T, N, M, UICC-Stadium Pflicht). OS.Diagnose braucht keines –
  Diagnosedatum und ICD-10 sind dort schon Pflicht (der Abgleich hatte `Diagnose.Diagnosedatum` falsch gelesen,
  korrigiert). `NNGM.Stadium` importiert und getestet (03.12.2026); Abgleich danach: 24 von 156 NDP-Pflichtfeldern
  erfüllt, offen noch Raucherstatus/Pack years (OS.Anamnese), ECOG, Ref.-Seq.-ID (Untersuchungs-Unterformular),
  „Therapiedokumentation bis“, Ende der Strahlentherapie (Ausnahme 1).
- Übersicht und Prüfung: `node mapping/tools/ndp-pflicht.mjs` → `mapping/ndp-pflichtfelder.csv` (liest die DB, zeigt
  also den importierten Stand).
Ausnahmen (Stand 03.12.2026 bestätigt):
1. **„Kann andauern“** (z. B. Ende der Strahlentherapie): Ein leeres Ende bedeutet in Onkostar „läuft noch“ und wird
   als `ongoing` exportiert – daher nicht Pflicht.
2. **„Kann unbekannt sein“** (z. B. UICC-Auflage, Pack years): Pflicht nur, wenn das Onkostar-Feld einen Wert
   „unbekannt“ anbietet; sonst bleibt es optional und leer wird als unbekannt exportiert.
3. **Abgeleitete Werte** (Kategorie D, z. B. Linienbeginn, anfordernder Standort aus OE): Die Pflicht gilt für die
   Quellfelder.
4. **Bedingt sichtbare Felder** (NDP „Visibility Condition“): Pflicht nur, solange sichtbar – Onkostar-Verhalten bei
   ausgeblendeten Pflichtfeldern im Test prüfen (z. B. „Grund für die Nichtumsetzung“ in NNGM.Therapieinformation).
   **Test 03.12.2026:** Onkostar prüft ausgeblendete Pflichtfelder nicht. Therapieinformation mit „umgesetzt = ja“
   speichert trotz leerem (ausgeblendetem) Grund; mit „umgesetzt = nein“ wird das Speichern ohne Grund verweigert.
   Bedingte NDP-Pflichtfelder können also als Pflicht markiert werden, solange der Onkostar-Filter der
   NDP-Sichtbarkeitsbedingung entspricht.
Weitere Tests 03.12.2026 (nach Import und Neustart): Molekulargenetik ohne Entnahmedatum bzw. „Probe aus“ und
Anforderung ohne anfordernden Standort werden beim Speichern verweigert.

#### E-14: Meldung nach NDP 2.0 in NNGM.Anforderung (03.12.2026)

Status: entschieden, umgesetzt (noch nicht importiert)
Kontext: NDP 2.0 hat eine Visite „Meldung“ (`report`): Anforderungsdaten plus Meldedaten (Meldungsnummer, lokale
Fall-ID, Meldetyp, Untersuchungsart, Auswertbar, Grund, Resistenztestung). Zur Meldung gehören Krankenkasse,
Tumormaterial, IHC, Panel, ISH/FISH, Sonstige Untersuchungen, MURIPEDIA und Therapieinformation.
Entscheidungen:
1. **Formular:** `NNGM.Anforderung` wird erweitert (kein neues Formular). Neuer Abschnitt „Meldedaten“ am Ende;
   die alten Anforderungsfelder bleiben, bis Frage 7.6 geklärt ist. Feste GUID `a4877966-…` (die des ersten
   Imports), damit Formularverweise überall funktionieren (Generator-Option `guid`).
2. **Zuordnung der Befunde:** Formularverweis „nNGM-Meldung“ (Pflicht) in `NNGM.Molekulargenetik` und
   `NNGM.Pathologiebefund`, direkt hinter der Einsendenummer. IHC, ISH/FISH und Panel gehören als Unterformulare der
   Molekulargenetik automatisch dazu; Tumormaterial = Einsendenummer (E-3 Weg A).
3. **Meldetyp:** nur die Art (Erstdiagnose / Progress / Weitere Diagnostik, Katalog `NNGM.reportKind`); die laufende
   Nummer vergibt der Export chronologisch je Patient und Art (`initialDiagnosis1` …).
4. **Lokale Fall-ID:** beim Export abgeleitet (Onkostar-ID der Erkrankung). Meldungsnummer vergibt die Plattform.
Untersuchungsart und Auswertbar sind Pflicht (E-13); „Grund“ erscheint bei Auswertbar = nein/teilweise.
Offen: Wie werden Krankenkasse, MURIPEDIA und Therapieinformation einer Meldung zugeordnet (bisher am Patienten
bzw. eigene Formulare)? Vorschlag: Therapieinformation und MURIPEDIA ebenfalls per Verweis auf die Meldung.

#### E-8: OS-Formulare als Basis, nNGM-Formulare „erben“ davon (05.11.2026, Rückmeldung Projektteam)

Status: entschieden – Vererbung über verknüpfte Formulare; Herstellerfragen am 11.11.2026 beantwortet (siehe unten)
Kontext: Sollen für jeden Bogen komplett eigene nNGM-Formulare entstehen oder bestehende OS-Formulare genutzt werden?
Rückmeldung: Wenn möglich OS-Formulare **als Basis** verwenden. OS-Formulare werden nicht verändert; die Idee ist,
von ihnen **zu erben** und den Rest anzupassen.
Technische Möglichkeiten in Onkostar (echte Vererbung gibt es nicht; `data_form.parent_data_form_id` ist bei keinem
Formular gesetzt):
1. **Gemeinsamer Datenkatalog + Erweiterungskatalog:** Ein Formular kann mehrere Datenkataloge anzeigen (Vorbild:
   die Fragebögen EPIC-26, IPSS, IIEF5 … teilen sich `Fragebogen-Basis`). Z. B. `NNGM.Systemische Therapie` mit dem
   Datenkatalog `Systemtherapie` (dieselbe Tabelle wie OS.Systemische Therapie) und `NNGMSystemtherapie` nur mit
   den fehlenden nNGM-Feldern.
2. **Verknüpfte Formulare:** `EPIC-26-POST` ist mit `EPIC-26` verknüpft (`verknuepft = 1`, `df_verknuepft`),
   gleiche Datenkataloge, 6 Felder mehr. Was die Verknüpfung bewirkt, ist noch unklar.
Folge für das Mapping: A/B bleiben im OS-Basiskatalog (Werteübersetzung = Exportregel), C kommt in den
nNGM-Erweiterungskatalog mit nNGM-Codes (E-0), rein nNGM-spezifische Bögen (z. B. `diagnosticsRequest`) bekommen
ein eigenes Formular ohne Basis.
**Test Variante 1 (05.11.2026, lokale Instanz):** `osc_nngm/NNGM.Systemische Therapie.osc` (erzeugt mit
`mapping/tools/osc-ableitung.mjs`) – Kopie von OS.Systemische Therapie mit Datenkatalogen `Systemtherapie` +
`NNGMSystemtherapie` (3 Testfelder: Liniennummer, Off-Label-Use, Erhaltungstherapie).
- Import der **Minimaldatei** (nur neue Objekte, OS-Objekte nur per Name referenziert) ohne „Merkmalskataloge
  überschreiben“ funktioniert: Formular 749, Datenkatalog 835, Katalog `NNGM.yesNoUnknown`, Tabelle
  `dk_nngmsystemtherapie`. OS.Systemische Therapie und Datenkatalog `Systemtherapie` unverändert (Revision 98/36).
- Testeintrag (Patient 3, Prozedur 19): Basiswerte in **`dk_systemtherapie`**, nNGM-Werte in
  **`dk_nngmsystemtherapie`**, beide mit derselben `id` = `prozedur.id`. Unterformular OS.Substanz (Prozedur 20)
  hängt am nNGM-Formular, Erkrankungszuordnung für beide, Skript „beim Speichern“ (Datum = Beginn) und
  automatisch befüllte Felder (ADT Therapieart) funktionieren, Plausibilitätsregeln sind übernommen.
- **Einschränkung:** Formularverweise anderer Formulare zeigen fest auf das OS-Formular – z. B.
  OS.Strahlentherapie „Systemtherapie 1/2“ → OS.Systemische Therapie (sichtbar bei Therapiekonzept „Kombinierte
  Therapie“ + Radiochemo-/Radioimmuntherapie). **Bestätigt (05.11.2026):** Die nNGM-Systemtherapie wird dort nicht
  angeboten, eine OS.Systemische Therapie beim selben Patienten schon. → Für Onkostar ist ein Eintrag des
  abgeleiteten Formulars **keine** „Systemische Therapie“, obwohl die Daten in derselben Tabelle liegen.
  Dasselbe ist für Registermeldung und OnkoZert-Kennzahlen zu befürchten (nicht geprüft).
**Test Variante 2 – Verknüpfung (05.11.2026):** In der Formularverwaltung bei NNGM.Systemische Therapie unter
Optionen „Verknüpfen = Ja“, „Verknüpftes Formular = OS.Systemische Therapie“.
- „Automatisch zuordnen“ bricht mit einer **NullPointerException** ab (`AbstractDataFormService.automatischZuordnen`,
  Zeile 333; vermutlich wegen der Zusatzfelder ohne Gegenstück). **Speichern** der Optionen funktioniert trotzdem:
  `data_form.verknuepft = 1`, `df_verknuepft` = GUID von OS.Systemische Therapie. Auf Feldebene wird nichts
  zugeordnet (`data_form_entry.verknuepft` überall 0 – wie bei EPIC-26-POST).
- **Ergebnis:** Der Formularverweis „Systemtherapie 1“ in OS.Strahlentherapie bietet jetzt auch den nNGM-Eintrag an
  und speichert ihn (`dk_strahlentherapie.systemtherapie1 = 19`). → Mit der Verknüpfung behandelt Onkostar das
  abgeleitete Formular bei Formularverweisen wie das OS-Formular.
- **Verknüpfung = Vererbung:** Beim Speichern stellt Onkostar Zusammenfassungen, Kalender-/E-Mail-Vorlage und alle
  Formularskripte des OS-Formulars als geerbten Block (`INHERIT START … INHERIT END`) voran (Export `export-27`).
  Eine zusätzliche Kopie dieser Inhalte führt zu doppelter Anzeige und doppelt ausgeführten Skripten.
- **Per OSC setzbar:** `<VerknuepftGUID>` (GUID des OS-Formulars) + geerbte Inhalte nur im INHERIT-Block. Erneuter
  Import (05.11.2026) setzt die Verknüpfung, Zusammenfassung und Skripte stehen nur noch einmal da, Verweis aus
  OS.Strahlentherapie bleibt bestehen, OS-Formular unverändert. `mapping/tools/osc-ableitung.mjs` erzeugt das so.
- Noch offen: ob die Verknüpfung auch für Registermeldung, OnkoZert-Kennzahlen und Auswertungen gilt; ob
  Änderungen am OS-Formular (Hersteller-Update) über „Zuordnen und aktualisieren“ ins verknüpfte Formular kommen
  (scheitert derzeit an der NullPointerException).
Ausweg, falls Variante 2 dort nicht trägt: **Ergänzungsformular** – Erfassung weiter in OS.Systemische Therapie,
nNGM-Zusatzfelder in einem kleinen eigenen Formular (nur Datenkatalog `NNGMSystemtherapie`) mit Formularverweis auf
den OS-Eintrag.
**Entscheidung (05.11.2026):** Die Vererbung über ein **verknüpftes, abgeleitetes Formular** (OS-Datenkatalog als
Basis + nNGM-Erweiterungskatalog, `VerknuepftGUID`) ist der Weg für alle Bögen mit OS-Gegenstück. Bögen ohne
OS-Gegenstück (z. B. `diagnosticsRequest`) bekommen eigene nNGM-Formulare. `NNGM.Strahlentherapie` (eigenständig,
Weg 1) wurde am 10.11.2026 gelöscht und wird bei Bedarf als abgeleitetes Formular neu erstellt.
Prüfpunkt Formularregeln/Skripte: erledigt (werden über den INHERIT-Block geerbt und ausgeführt).

##### Fragen an den Hersteller (gestellt bzw. vorbereitet, Testbericht vom 05.11.2026)
1. **Registermeldung/Kennzahlen:** Zählen Einträge verknüpfter Formulare bei oBDS-Meldung, OnkoZert-Kennzahlen
   und Auswertungen wie Einträge des OS-Formulars?
2. **Updates:** Wie kommen Hersteller-Änderungen am OS-Formular ins verknüpfte Formular („Zuordnen und
   aktualisieren“)? Warum bricht „Automatisch zuordnen“ mit einer NullPointerException ab?
3. **GUIDs:** Sind die GUIDs der OS-Standardformulare in allen Installationen gleich?

##### Antworten des Herstellers (11.11.2026)
1. **Registermeldung/Kennzahlen:** „Es sollte funktionieren.“ Einträge verknüpfter Formulare werden wie Einträge des
   OS-Formulars behandelt. → Frage 1 = **ja** (Einschränkung „sollte“: bei der ersten echten oBDS-Meldung bzw.
   Kennzahlenauswertung mit einem nNGM-Eintrag gezielt prüfen).
2. **Updates:** Änderungen am Originalformular werden **automatisch** in verknüpfte Formulare eingespielt; Onkostar
   erkennt verknüpfte Formulare. → Kein manuelles Nachziehen bei Onkostar-Updates. (Zur NullPointerException bei
   „Automatisch zuordnen“ gab es keine eigene Aussage; Verknüpfung per OSC-Import funktioniert ohne diesen Schritt.)
3. **GUIDs:** Die GUIDs der OS-Standardformulare sind in allen Installationen **gleich**. → Eine OSC-Datei mit
   `VerknuepftGUID` ist an allen Standorten unverändert importierbar.
Damit gilt unten der Fall „Frage 1 = ja“; die Fälle für Frage 2/3 = nein entfallen.

##### Auswirkungen auf bisherige Mappings – was je nach Antwort anzupassen ist
Bis zur Antwort blieben die Status unverändert; betroffene Zeilen in `feld-mapping.csv` tragen im Kommentar
„Option E-8: …“. **Seit 11.11.2026 beantwortet (Frage 1 = ja) – die Punkte unter „Wenn Frage 1 = ja“ sind
umzusetzen.**

**Unabhängig von der Antwort (gilt schon jetzt):**
- A/B-Zuordnungen auf OS-Felder bleiben gültig – die Basisdaten liegen auch beim abgeleiteten Formular im
  OS-Datenkatalog, die Werteübersetzungen bleiben Exportregeln. `os_formular` nennt weiter das OS-Formular.
- Neue Bögen: C-Felder bekommen direkt das Ziel „Erweiterungskatalog des abgeleiteten Formulars“ (Status vorläufig,
  Vermerk E-8).

**Wenn Frage 1 = ja (verknüpfte Formulare zählen wie OS-Formulare):**
1. C-Felder der Basisbögen (rund 30 in Systemtherapie, Operation, Strahlentherapie, Stadium, Histologie,
   Krankenversicherung) von „ungelöst“ auf „vorläufig, Ziel Erweiterungskatalog NNGM.<Formular>“ setzen.
   Ausnahme: Wachstumsmuster (bewusst zurückgestellt).
2. Ausgeblendete OS-Felder im abgeleiteten Formular einblenden (eigene Filter, OS-Formular bleibt unverändert) und
   die Zeilen neu bewerten: Seite der Operation (Filter `false`), Lymphonodektomie (nur CH), oBDS-Zielgebiet der
   Strahlentherapie (nur bei LK-Bestrahlung), Lokalisation/Histologie/Grading im Pathologiebefund (Präparat =
   Biopsie bzw. Tumornachweis), Tumorzellgehalt (nur bei bestimmten Analysemethoden).
3. Strukturfragen mit Erweiterungsfeldern lösen: Liniennummer (E-4, getestet), Einzeldosis pro Tag (E-6),
   Tumormaterial (E-3): Weg C ohne Änderung an OS.Pathologiebefund – Verweis im abgeleiteten
   `NNGM.Pathologiebefund`; oder Weg B mit eigenem `NNGM.Tumormaterial` und Verweisen aus den abgeleiteten
   Befundformularen.
4. Je Bogen mit OS-Gegenstück ein abgeleitetes Formular über `mapping/tools/osc-ableitung.mjs` erzeugen
   (Konfiguration je Bogen: Basisformular, Erweiterungskatalog, Felder aus `feld-mapping.csv`).

**Wenn Frage 1 = nein:**
- Ausweg Ergänzungsformular (siehe oben) für alle Basisbögen: Erfassung im OS-Formular, nNGM-Felder in einem
  eigenen Formular mit Formularverweis auf den OS-Eintrag. Die C-Felder bekommen dann dieses Ziel; ausgeblendete
  OS-Felder (Punkt 2) bleiben ungelöst, weil das OS-Formular nicht verändert wird.

**Wenn Frage 2 = Updates kommen nicht automatisch an:**
- Bei jedem Onkostar-Update die abgeleiteten Formulare aus dem neuen OS-Export neu erzeugen und importieren
  (Werkzeug ist dafür ausgelegt); in der Update-Checkliste festhalten.

**Wenn Frage 3 = GUIDs unterscheiden sich je Installation:**
- `VerknuepftGUID` je Standort aus dessen Export übernehmen (Werkzeug liest die GUID bereits aus dem Export des
  Basisformulars) – OSC-Dateien je Standort erzeugen statt eine gemeinsame Datei.

#### E-0: nNGM-Codes oder oBDS-Codes? (04.11.2026, Rückmeldung eines Kollegen)

Status: entschieden (vorläufig, Abstimmung mit den Projektpartnern später)
Kontext: Frage „Sollen die nNGM-Formulare eigene Kataloge mit den nNGM-Codes (z. B. `curative`) haben oder die
oBDS-Codes der OS-Standardkataloge (z. B. `K`)?“ Zwei mögliche Wege:
1. **Erfassung in nNGM-Ausprägungen** – eigene Felder/Kataloge mit nNGM-Codes.
2. **Mapping im Hintergrund** – erfasst wird in den vorhandenen OS-Feldern (oBDS-Codes, OPS …), vor der
   Übermittlung wird in die nNGM-Ausprägungen übersetzt.
Rückmeldung: Die Projektpartner wollen vermutlich eigene Ausprägungen und würden eher Weg 2 bevorzugen, weil
vorhandene Daten wiederverwendet werden können. Fürs Erste sollen die **nNGM-Ausprägungen unabhängig von der
oBDS-Spezifikation** genutzt werden; die Umsetzung kann später mit den Partnern angepasst werden.
Folgerung für dieses Mapping:
- Wo ein OS-Standardfeld passt (Kategorie A/B), ist das Mapping die **Vorlage für Weg 2**: `werte-mapping.csv`
  beschreibt die Übersetzung oBDS/OS → nNGM beim Export.
- Wo es kein Gegenstück gibt (Kategorie C), bekommen neue nNGM-Felder **eigene Kataloge mit den nNGM-Codes**
  (wie bei `NNGM.Strahlentherapie`).
- Abgeleitete Werte (Kategorie D, z. B. Resektionsart aus OPS-Codes) sind ebenfalls Weg 2. Alternative wäre ein
  eigenes nNGM-Feld mit nNGM-Codes (Weg 1) – bei jeder solchen Ableitung festhalten.

**Neue Rückmeldung (11.11.2026):** Die Übersetzung in die nNGM-Codes **in das Mapping auslagern** – Empfehlung:
**Mapping beim Export** (analog zum Vorgehen bei DNPM), damit bei Änderungen des nNGM-Modells nicht die Formulare
angepasst werden müssen. → Weg 2 gilt damit grundsätzlich, auch für die nNGM-Formulare und Erweiterungskataloge.
Folgerungen (entschieden 11.11.2026):
- Wo ein OS-Katalog die Werte abdeckt (z. B. ja/nein → `OS.JaNein`, ja/nein/unbekannt → `OS.JaNeinUnbekannt`),
  diesen statt eines `NNGM.*`-Katalogs verwenden; die Übersetzung steht in `werte-mapping.csv`.
- Für Wertelisten ohne OS-Gegenstück bleiben eigene Kataloge nötig – **mit den nNGM-Codes** (Entscheidung
  11.11.2026).
- **Umgesetzt (11.11.2026):** Der Generator (`osc-lib.mjs`, `OS_KATALOGE`) nutzt für ja/nein `OS.JaNein` (1/0) und
  für ja/nein/unbekannt `OS.JaNeinUnbekannt` (1/0/9); Filter mit nNGM-Codes werden automatisch übersetzt. Betrifft
  12 Felder in `NNGM.Therapieinformation`, `NNGM.Anforderung` und `NNGM.Systemische Therapie`; Übersetzungen in
  `werte-mapping.csv`.

#### E-11: Formular-Konventionen in Onkostar (11.11.2026, Rückmeldung)

Status: entschieden
- **Zusatzfelder im Kontext:** nNGM-Zusatzfelder in abgeleiteten Formularen stehen **immer im fachlichen Kontext** –
  direkt hinter dem zugehörigen OS-Feld im selben Abschnitt (`osc-ableitung.mjs`, Option `platzierung`), nie in
  Sammelabschnitten am Formularende. Gilt für alle bestehenden und künftigen Formulare (Vorgabe 11.11.2026).
- **Datum:** Jedes (Haupt-)Formular braucht in Onkostar ein Datumsfeld (Prozedurdatum). Hat der nNGM-Bogen keins,
  wird ein **Onkostar-eigenes Datumsfeld** ergänzt, das **beim Export weggelassen** wird (umgesetzt bei
  `NNGM.Therapieinformation`). **Unterformulare** brauchen kein Datum (z. B. `NNGM.Anforderung.Behandler`; die
  Import-Warnung „steht für die Tumordokumentation nicht zur Verfügung“ ist dort unkritisch).
- **Eigene Menükategorien** (z. B. „nNGM“, „nNGM Therapien“) werden direkt in der Datenbank angelegt:
  `INSERT INTO data_form_menu_category (name, position, column) VALUES ('nNGM', '3', '1')`. In der OSC-Datei verweist
  das Formular per Name darauf (`<MenuCategory><name>nNGM</name>…`). **Lokal angelegt am 11.11.2026** (ID 10,
  Position 3, Spalte 1); alle nNGM-Formulare stehen in dieser Kategorie.

### Gestellte Rückfragen

Fragen, die bereits gestellt wurden und auf Antwort warten. Betroffene Zeilen in `feld-mapping.csv` haben
im Kommentar `[Rückfrage offen]`.

| Gestellt | An | Frage | Betrifft |
|---|---|---|---|
| 03.11.2026 | Projekt | Felder ohne Version (`tumorSize`, `lymphNodesCount`, `metastasesState`) – Altfelder? `firstDiagnosis`, `curativeOperable` – wie abbilden? | `tumorStage` |
| 03.11.2026 | Projekt | Bedeutung von `histology` vs. `diagnosticHistology` („Netzwerkzentrum“): beide in OS.Pathologiebefund, wie unterscheiden? Gilt ebenso für Vorbefunde vs. Befunde der Immunhistochemie. | `histology`, `diagnosticHistology`, `preliminaryFindingsImmunohistochemistry`, `immunohistochemistry`, `preliminaryOtherExaminations`, `otherExamination` |

### Allgemeine offene Fragen

- **Maßgeblich ist `nngm_schema/schema.xml`** (XSD des nNGM-eCRF-Importformats, Version 1.39.1.1139) – laut
  Rückfrage die genaueste Quelle. Es beschreibt genau das Format, in das ein Export aus Onkostar passen muss.
  Quelle ist die nNGM-Demo-Instanz; daraus entsteht auch wöchentlich das Maven-Paket `nngm-model` (Java-Klassen
  für den Export). Abgleich mit dem Live-Schema: `node mapping/tools/schema-abgleich.mjs`, Details und Ergebnis
  vom 19.11.2026 in `nngm_schema/README.md`.
- **NDP 2.0 (Datensatzbeschreibung vom 20.11.2026):** neues, stark umgebautes Datenmodell (Meldung statt nNGM-Fall,
  TNM in der Diagnose, Histologie im Tumormaterial, ein gemeinsamer Panel-Bogen). Beantwortet rund 20 der offenen
  Fragen. Analyse und Empfehlung in `mapping/ndp-2.0-analyse.md`.
- **Export-Prototyp (19.11.2026):** `node mapping/tools/export-prototyp.mjs <patient_id>` erzeugt aus Onkostar eine
  nNGM-XML-Datei (bisher Patient + `operationTherapy`) und validiert sie gegen das Schema. Erster Lauf gültig;
  Erkenntnisse (leere Pflichtfelder technisch gültig, Therapien hängen am Patienten statt am nNGM-Fall) in
  `mapping/export-prototyp/README.md`.
  Unterschiede zur Excel-Datei (Stand 03.09.2025):
  - 29 Bögen statt 45: **DigiNet-Bögen fehlen** (nicht Teil dieser Import-Schnittstelle); neu ist `impalux`.
  - Neue Felder, v. a. TNM-Auflage 9 (`stageDiagnosisV9`, `stageDiagnosisUnknown`, `tumorSizeV9` …) und
    FISH EGFR; `classification` ist Freitext (ICD-O-3-Morphologie) statt Auswahl.
  - Jeder Listeneintrag hat ein Pflichtfeld **`id`** („zum Referenzieren und Reidentifizieren in zukünftigen
    Importen“) → beim Export die Onkostar-`prozedur.id` des Eintrags verwenden.
  - Felder ohne `minOccurs="0"` sind im XSD Pflicht – im Bogen Diagnosen z. B. alle vier Stadium-Felder
    gleichzeitig, obwohl je nach UICC-Version nur eines zutrifft. **Beim nNGM klären**, wie nicht zutreffende
    Felder geliefert werden sollen.
  - Datumsfelder erlauben je nach Typ `JJJJ-MM-TT`, `JJJJ-MM` und `JJJJ` → passt zu Onkostars `_acc`
    (`exact`, `unk_d`, `unk_m`).

  **Umgesetzt:** `feld-mapping.csv` basiert seit 03.11.2026 auf dem Schema (`nngm-schema.mjs`), ergänzt um
  Labels/Hinweise aus der Excel-Datei. Alle bisherigen Entscheidungen wurden übernommen. Weggefallen sind 265
  Excel-Zeilen (v. a. DigiNet, ohne Entscheidungen).
  - Laut Schema sind auch **alle** Datenfelder Pflicht – nicht nur die Stadium-Felder. Die Frage an das nNGM
    betrifft also den ganzen Datensatz.
  - Einige Excel-„Autocomplete“-Felder sind laut Schema **Mehrfachauswahl** (z. B. Zielgebiet und Ende der
    Bestrahlung in der Strahlentherapie) – betrifft das bereits gebaute Formular NNGM.Strahlentherapie.
- **TNM-Auflage 9** ist in Onkostar 2.14.4 nicht hinterlegt (`OS.UICC-Stadium` endet mit Auflage 8 ab 2017).
  Die Auflage wird in Onkostar über die Katalogversion des Stadiums gespeichert, nicht als eigenes Feld.

- **Bestehende OS-Formulare erweitern oder eigene nNGM-Formulare anlegen?**
  Betrifft alle Bögen. Ein Mischweg wäre: Basisdaten (Diagnose, Histologie, Stadium, Therapien) in den
  OS-Standardformularen, nNGM-spezifische Bögen (Einwilligungen, Fast Track, Resistenztestung,
  Molekularpathologie-Details) als eigene Formulare.
- **DigiNet-Visiten**: Gehören sie zum Umfang oder erst einmal nur der nNGM-Fall?
- **Abbildung der Visiten**: Wie wird eine nNGM-Visite (nNGM-Fall, DigiNet Baseline, …) in Onkostar dargestellt –
  als eigenes Hauptformular mit Unterformularen je Bogen? Davon hängt auch die **nNGM-Fall-ID**
  (`nngm-case-id`) ab – Kandidat wäre die Erkrankung (`erkrankung.id`).
- **Netzwerkpartner** (`NngmNetworkPartner`, `NngmNetworkLocation`, `NngmNetworkPathologist`):
  Stammdaten in Onkostar (Organisationseinheiten/Kontakte) oder eigener Merkmalskatalog?
- **nNGM-Terminologien** (`collection: gene`, `ngsDnaPanel`, …) und **FHIR-ValueSets**
  (`http://uk-koeln.de/fhir/ValueSet/nNGM/...`): Woher kommen die vollständigen Wertelisten,
  und wie werden sie als Merkmalskataloge gepflegt?
- **Auffälligkeiten im nNGM-Schema** (an nNGM melden bzw. beim Export beachten):
  - `preliminaryFindingsImmunohistochemistry`: Napsin A nutzt die **NTRK-Antikörperliste** (`ntrkAntibody`) statt
    einer Napsin-A-Liste – vermutlich Kopierfehler.
  - Beide IHC-Bögen: Feldname **`anitbody`** statt `antibody` – Schreibfehler, beim Export aber genau so zu schreiben.
  - `ishFish`: Signalfelder heißen bei EGFR, ERBB2 und KRAS ebenfalls `…SignalCountMET…`, `…METToCEN…`,
    `…MeanMETPerCell` – offenbar aus dem MET-Block kopiert; gemeint ist das jeweils untersuchte Gen.

## Stammdaten, Vitalstatus und Meldung

<details>
<summary><b>E-7</b> – Stammdaten, Vitalstatus, Raucherstatus, ECOG, Krankenversicherung (Arbeitsstand) (05.11.2026)</summary>

Status: offen – Fragen noch nicht gestellt
Kontext: Bögen `patient`, `vitalStatus`, `smokerStatus`, `ecog`, `healthCoverage`, `nngm-case`.
Arbeitsstand: Geburtsdatum und Geschlecht aus den Patientenstammdaten; Vitalstatus aus OS.Abschluss bzw.
Stammdaten (je Vitalstatus-Beobachtung ein OS.Abschluss, L/F/V → L/A/T); Raucherstatus aus OS.Anamnese
(G/E/N/U, „Nichtraucher seit“ aus „Mit dem Rauchen aufgehört am“ abgeleitet); ECOG aus
`ADT.LeistungszustandECOG` (LOINC → 0–5).
Offene Fragen:
1. **Quelle für den Vitalstatus:** Onkostar führt ihn doppelt – in den Patientenstammdaten (`letzte_information`,
   `sterbedatum`, `quelleVitalstatus`) und im Formular OS.Abschluss (Status, Letzter Kontakt, Sterbedatum, Quelle).
   Welche Quelle ist maßgeblich? (Werden Sterbedatum/letzter Kontakt über Patientenverwaltung, HL7/KIS gepflegt?)
2. **Zeitpunkt „zur Anforderung“:** nNGM fragt Raucherstatus und ECOG zum Zeitpunkt der Anforderung. ECOG steht in
   OS.Verlauf, OS.Diagnose, OS.Untersuchung und den Therapieformularen, der Raucherstatus in OS.Anamnese. Welcher
   Wert wird gemeldet (z. B. letzter dokumentierter Wert vor dem Anforderungsdatum, aus allen Formularen)?
   Hinweis: Ein Anforderungsdatum gibt es in Onkostar derzeit nicht – es käme erst mit einem eigenen Formular für
   den Bogen `diagnosticsRequest` (Kandidat `NNGM.Anforderung`, E-8).
Erkenntnisse:
- **Informationsquelle (Kontakt/Tod):** Onkostar hat nur ein Quellenfeld. Eindeutig gleich sind nur KIS und
  Krebsregister. „Niedergelassener Arzt“ ↔ „Kontakt Behandler“, „Zeitung“ ↔ „Internet (Todesanzeigen)“,
  „Tumordokumentation“ ↔ „Dokumentar“ sind nur vermutet und deshalb ungelöst; Arztbrief, Kontakt Krankenkasse,
  Kontakt Angehörige, Andere hausinterne Datenbanken haben kein Gegenstück → Status unvollständig.
- **Krankenkasse (ungelöst):** Onkostar speichert die IK-Nummer (`patient.krankenkassennummer` → Tabelle
  `krankenkasse`, 3700 Einträge je Geschäftsstelle), nNGM erwartet einen Kassennamen aus einer Liste von 191.
  68 Namen exakt, 50 als Namensanfang gefunden – eine Übersetzungstabelle IK → nNGM-Name wäre nötig.
  PKV-Tarifform: kein Feld.
- **nNGM-Fall-ID:** hängt an der Grundsatzfrage „Abbildung der Visiten“ (Kandidat `erkrankung.id`).

</details>

### Stammdaten Patient (`patient`)

3 Felder – 2 vorläufig, 1 ungelöst. Entscheidungen: E-7.

#### Vorläufig (2)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `birthdate` | Geburtsdatum | Date | ja | A | (Patientenstammdaten) → geburtsdatum | nNGM verlangt vollständiges Datum, Onkostar erlaubt Teildaten (geburtsdatum_acc) |  |
| `gender` | Geschlecht | Enumeration | ja | B | (Patientenstammdaten) → geschlecht (System.Geschlecht) | w/m/d/u eindeutig; x („Sonstiges / Intersexuell“) → other?; nNGM X (Unbestimmt) ohne Gegenstück |  |

#### Ungelöst (1)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `healthInsurance` | Krankenkasse | Enumeration | ja | B | (Patientenstammdaten) → krankenkassennummer (IK) → krankenkasse.bezeichnung | Onkostar speichert IK-Nummer (3700 Einträge je Geschäftsstelle), nNGM erwartet Namen aus 191er-Liste (68 exakt, 50 als Namensanfang gefunden) → Übersetzungstabelle IK → nNGM-Name nötig | umgezogen von `healthCoverage/name` |

#### Werteübersetzungen

**`gender`** – Geschlecht

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| female | Weiblich | System.Geschlecht |  | w | Weiblich | vorläufig |  |
| male | Männlich | System.Geschlecht |  | m | Männlich | vorläufig |  |
| D | Divers | System.Geschlecht |  | d | Divers | vorläufig |  |
| unknown | Unbekannt | System.Geschlecht |  | u | Unbekannt | vorläufig |  |
| other | Sonstige | System.Geschlecht |  | x | Sonstiges / Intersexuell | vorläufig | Bedeutung nicht ganz gleich |
| X | Unbestimmt | System.Geschlecht |  |  |  | ungelöst | kein Gegenstück |

### Krankenkasse (`healthCoverage`)

3 Felder (je Meldung) – 2 ungelöst, 1 offen. Entscheidungen: E-7.

#### Ungelöst (2)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `name` | Krankenkasse | Enumeration | ja | B | (Patientenstammdaten) → krankenkassennummer (IK) → krankenkasse.bezeichnung | Onkostar speichert IK-Nummer (3700 Einträge je Geschäftsstelle), nNGM erwartet Namen aus 191er-Liste (68 exakt, 50 als Namensanfang gefunden) → Übersetzungstabelle IK → nNGM-Name nötig – NDP: Werteliste geändert; neu: BKK BAHN, BKK Heimat Krankenkasse, BKK Mercedes-Benz, BKK mkk - meine Krankenkasse, BKK Mobil Krankenkasse, BKK Novitas … (+6); entfallen: AOK Berlin, BAHN-BKK, BKK provita, BKK VBU, BKK ZF & Partner, Daimler BKK … (+11) |  |
| `pkvTarifform` | PKV-Tarifform | Enumeration |  | C |  | kein Feld (OZ.LZ.Versicherungsform kennt nur gesetzlich/privat) |  |

#### Offen (1)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `type` | Versicherungsart | NngmHealthCoverageType | ja |  |  |  | neu |

### Vitalstatus (`vitalStatus`)

6 Felder – 4 vorläufig, 2 unvollständig. Entscheidungen: E-7.

#### Vorläufig (4)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `lastContactDate` | Datum letzter Kontakt | MedicalDate | ja | A | OS.Abschluss → LetzterKontakt bzw. patient.letzte_information | Quelle offen: Stammdaten oder OS.Abschluss (E-7 Frage 1) |  |
| `lostToFollowUp` | lost to follow up | Enumeration |  | D | OS.Abschluss → Status = F (OS.Vitalstatus) | Quelle offen: Stammdaten oder OS.Abschluss (E-7 Frage 1) |  |
| `deceased` | Ist Verstorben | Enumeration |  | D | OS.Abschluss → Sterbedatum vorhanden bzw. Status = V | Quelle offen: Stammdaten oder OS.Abschluss (E-7 Frage 1) |  |
| `deceasedDate` | Todesdatum | MedicalDate | ja | A | OS.Abschluss → Sterbedatum bzw. patient.sterbedatum | Quelle offen: Stammdaten oder OS.Abschluss (E-7 Frage 1) |  |

#### Unvollständig (2)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `lastContactInformationSource` | Informationsquelle zum letzten Kontakt | Enumeration |  | B | OS.Abschluss → Quelle bzw. patient.quelleVitalstatus (OS.QuelleVitalstatus) | Quelle offen: Stammdaten oder OS.Abschluss (E-7 Frage 1); nur KIS und Krebsregister eindeutig, Rest siehe werte-mapping.csv; Onkostar hat nur ein Quellenfeld für Kontakt und Tod |  |
| `deathInformationSource` | Informationsquelle zum Tod | Enumeration |  | B | OS.Abschluss → Quelle bzw. patient.quelleVitalstatus (OS.QuelleVitalstatus) | Quelle offen: Stammdaten oder OS.Abschluss (E-7 Frage 1); nur KIS und Krebsregister eindeutig, Rest siehe werte-mapping.csv |  |

#### Werteübersetzungen

**`lastContactInformationSource`** – Informationsquelle zum letzten Kontakt

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| Krankenhausinformationssystem | Krankenhausinformationssystem | OS.QuelleVitalstatus |  | kis | KIS | vorläufig | eindeutig |
| Krebsregister | Krebsregister | OS.QuelleVitalstatus |  | kreg | Krebsregister | vorläufig | eindeutig |
| Kontakt Behandler | Kontakt Behandler | OS.QuelleVitalstatus |  | n? | Niedergelassener Arzt | ungelöst | nur Text des Onkostar-Codes bekannt, inhaltliche Gleichheit nicht bestätigt |
| Dokumentar | Dokumentar | OS.QuelleVitalstatus |  | tudok? | Tumordokumentation | ungelöst | nur Text des Onkostar-Codes bekannt, inhaltliche Gleichheit nicht bestätigt |
| Arztbrief | Arztbrief | OS.QuelleVitalstatus |  |  |  | ungelöst | kein Gegenstück |
| Kontakt Krankenkasse | Kontakt Krankenkasse | OS.QuelleVitalstatus |  |  |  | ungelöst | kein Gegenstück |
| Kontakt Angehörige | Kontakt Angehörige | OS.QuelleVitalstatus |  |  |  | ungelöst | kein Gegenstück |
| Andere hausinterne Datenbanken | Andere hausinterne Datenbanken | OS.QuelleVitalstatus |  |  |  | ungelöst | kein Gegenstück |
|  |  | OS.QuelleVitalstatus |  | a, k, m, r, tb, s, u, HL7 | Autopsie, Krankenhaus, Meldeamt, Reha, Todesbescheinigung, Sonstiges, Unbekannt, HL7 | ungelöst | kein nNGM-Wert |

**`deathInformationSource`** – Informationsquelle zum Tod

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| Krankenhausinformationssystem | Krankenhausinformationssystem | OS.QuelleVitalstatus |  | kis | KIS | vorläufig | eindeutig |
| Krebsregister | Krebsregister | OS.QuelleVitalstatus |  | kreg | Krebsregister | vorläufig | eindeutig |
| Kontakt Behandler | Kontakt Behandler | OS.QuelleVitalstatus |  | n? | Niedergelassener Arzt | ungelöst | nur Text des Onkostar-Codes bekannt, inhaltliche Gleichheit nicht bestätigt |
| Dokumentar | Dokumentar | OS.QuelleVitalstatus |  | tudok? | Tumordokumentation | ungelöst | nur Text des Onkostar-Codes bekannt, inhaltliche Gleichheit nicht bestätigt |
| Arztbrief | Arztbrief | OS.QuelleVitalstatus |  |  |  | ungelöst | kein Gegenstück |
| Kontakt Krankenkasse | Kontakt Krankenkasse | OS.QuelleVitalstatus |  |  |  | ungelöst | kein Gegenstück |
| Kontakt Angehörige | Kontakt Angehörige | OS.QuelleVitalstatus |  |  |  | ungelöst | kein Gegenstück |
| Andere hausinterne Datenbanken | Andere hausinterne Datenbanken | OS.QuelleVitalstatus |  |  |  | ungelöst | kein Gegenstück |
| Internet (Todesanzeigen) | Internet (Todesanzeigen) | OS.QuelleVitalstatus |  | z? | Zeitung | ungelöst | nur Text des Onkostar-Codes bekannt, inhaltliche Gleichheit nicht bestätigt |
|  |  | OS.QuelleVitalstatus |  | a, k, m, r, tb, s, u, HL7 | Autopsie, Krankenhaus, Meldeamt, Reha, Todesbescheinigung, Sonstiges, Unbekannt, HL7 | ungelöst | kein nNGM-Wert |

### Raucherstatus (`smokerStatus`)

4 Felder – 3 vorläufig, 1 offen. Entscheidungen: E-7.

#### Vorläufig (3)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `smokerStatusList/smokerStatusListEntry/smokingState` | Raucherstatus | Enumeration | ja | B | OS.Anamnese → Raucher (OS.Raucher) | Raucher → G, Ex → E, Nie → N, unknown → U; P (Passivraucher) ohne nNGM-Wert; Zeitpunkt „zur Anforderung“: welcher Wert/welches Formular? (E-7 Frage 2) |  |
| `smokerStatusList/smokerStatusListEntry/nonSmokerSince` | Nichtraucher seit | Integer | ja (unbek. erlaubt) | D | OS.Anamnese → RauchenAufgehoert | abgeleitet: Jahre zwischen „Mit dem Rauchen aufgehört am“ und Anforderungsdatum; Zeitpunkt „zur Anforderung“: welcher Wert/welches Formular? (E-7 Frage 2) |  |
| `smokerStatusList/smokerStatusListEntry/packYears` | Pack years | Decimal | ja (unbek. erlaubt) | A | OS.Anamnese → Packyears | Zeitpunkt „zur Anforderung“: welcher Wert/welches Formular? (E-7 Frage 2) |  |

#### Offen (1)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `smokerStatusList/smokerStatusListEntry/surveyDate` | Erhebungsdatum | MedicalDate |  |  |  |  | neu |

<details>
<summary>Strukturelemente (2: Listen, Gruppen, Listeneinträge)</summary>

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `smokerStatusList` | Raucherstatus | List |  | Struktur |  |  |  |
| `smokerStatusList/smokerStatusListEntry` | Raucherstatus | ListEntry |  | Struktur |  |  |  |

</details>

#### Werteübersetzungen

**`smokerStatusList/smokerStatusListEntry/smokingState`** – Raucherstatus

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| LA18979-7 | Raucher | OS.Raucher |  | G | Ja, gegenwärtig | vorläufig |  |
| LA15920-4 | Ex-Raucher | OS.Raucher |  | E | Ja, Ex-Raucher | vorläufig |  |
| LA18978-9 | Nieraucher | OS.Raucher |  | N | Nein (noch nie) | vorläufig |  |
| unknown | Unbekannt | OS.Raucher |  | U | Unbekannt | vorläufig |  |
|  |  | OS.Raucher |  | P | Ja, Passivraucher | ungelöst | kein nNGM-Wert |

### ECOG (`ecog`)

2 Felder – 1 vorläufig, 1 offen. Entscheidungen: E-7.

#### Vorläufig (1)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `ecogList/ecogListEntry/ecog` | ECOG | Enumeration | ja | B | OS.Verlauf / OS.Diagnose / OS.Untersuchung / Therapien → Leistungszustand bzw. ECOGvorTherapie (ADT.LeistungszustandECOG) | LOINC → 0–5, unknown → U; Zeitpunkt „zur Anforderung“: welcher Wert/welches Formular? (E-7 Frage 2) |  |

#### Offen (1)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `ecogList/ecogListEntry/surveyDate` | Erhebungsdatum | MedicalDate |  |  |  |  | neu |

<details>
<summary>Strukturelemente (2: Listen, Gruppen, Listeneinträge)</summary>

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `ecogList` | ECOG | List |  | Struktur |  |  |  |
| `ecogList/ecogListEntry` | ECOG | ListEntry |  | Struktur |  |  |  |

</details>

#### Werteübersetzungen

**`ecogList/ecogListEntry/ecog`** – ECOG

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| LA9622-7 | ECOG 0 | ADT.LeistungszustandECOG |  | 0 | 0 | bestätigt |  |
| LA9623-5 | ECOG 1 | ADT.LeistungszustandECOG |  | 1 | 1 | bestätigt |  |
| LA9624-3 | ECOG 2 | ADT.LeistungszustandECOG |  | 2 | 2 | bestätigt |  |
| LA9625-0 | ECOG 3 | ADT.LeistungszustandECOG |  | 3 | 3 | bestätigt |  |
| LA9626-8 | ECOG 4 | ADT.LeistungszustandECOG |  | 4 | 4 | bestätigt |  |
| LA9627-6 | ECOG 5 | ADT.LeistungszustandECOG |  | 5 | 5 | bestätigt |  |
| unknown | Unbekannt | ADT.LeistungszustandECOG |  | U | Unbekannt | bestätigt |  |

### Meldung (`report`)

10 Felder – 8 vorläufig, 2 ungelöst. Entscheidungen: E-7.

#### Vorläufig (8)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `requirementGroup/requirementDate` | Anforderungsdatum | Date | ja | A | NNGM.Anforderung → requirementDate | Anforderungsdatum = Prozedurdatum von NNGM.Anforderung, Pflicht (E-14) | umgezogen von `diagnosticsRequest/requirementDataGroup/requirementDate` |
| `reportGroup/reportNumber` | Meldungsnummer | DisplayValue |  | X |  | Anzeigewert, vergibt die nNGM-Plattform – wird nicht geliefert (E-14) | neu |
| `reportGroup/externalCaseId` | Lokale Fall-ID | FreeText |  | D | Erkrankung → erkrankung.id | abgeleitet: Onkostar-ID der Erkrankung, zu der die Meldung gehört (Entscheidung 03.12.2026, E-14) | umgezogen von `nngm-case/nngm-case-id` |
| `reportGroup/reportType` | Meldetyp | DynamicEnumeration |  | C | NNGM.Anforderung → reportType (NNGM.reportKind) | Art der Meldung (Erstdiagnose/Progress/Weitere Diagnostik); laufende Nummer vergibt der Export chronologisch je Patient und Art → initialDiagnosis1 … furtherDiagnostics5 (Entscheidung 03.12.2026, E-14) | neu |
| `reportGroup/examinationType` | Untersuchungsart / Diagnostiktyp | Enumeration | ja | C | NNGM.Anforderung → examinationType (NNGM.examinationType) | eigener Katalog mit NDP-Codes, Pflicht (E-13, E-14) | neu |
| `reportGroup/evaluable` | Auswertbar | Enumeration | ja | C | NNGM.Anforderung → evaluable (NNGM.examinationEvaluable) | ja/nein/teilweise (kein OS-Katalog mit „teilweise“), Pflicht (E-14) | neu |
| `reportGroup/notEvaluableReason` | Grund | FreeText |  | C | NNGM.Anforderung → notEvaluableReason | Freitext max. 200, sichtbar bei Auswertbar = nein oder teilweise (E-14) | neu |
| `reportGroup/resistanceTesting` | Resistenztestung | Enumeration |  | C | NNGM.Anforderung → resistanceTesting (OS.JaNein) | OS.JaNein, Übersetzung beim Export (E-14) | neu |

#### Ungelöst (2)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `requirementGroup/requester` | Anforderndes Netzwerkzentrum oder Netzwerkpartner | NngmNetworkPartner | ja | D | NNGM.Anforderung → requester | im Formular NNGM.Anforderung vorläufig als Freitext; Abbildung der nNGM-Netzwerkpartner/-standorte offen (allgemeine Frage) | umgezogen von `diagnosticsRequest/requirementDataGroup/requester` |
| `requirementGroup/performer` | Durchführendes Netzwerkzentrum | NngmNetworkLocation | ja | D | NNGM.Anforderung → performer | im Formular NNGM.Anforderung vorläufig als Freitext; Abbildung der nNGM-Netzwerkpartner/-standorte offen (allgemeine Frage) | umgezogen von `diagnosticsRequest/requirementDataGroup/performer` |

<details>
<summary>Strukturelemente (2: Listen, Gruppen, Listeneinträge)</summary>

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `requirementGroup` | Anforderungsdaten | FieldGroup |  | Struktur |  |  |  |
| `reportGroup` | Meldedaten | FieldGroup |  | Struktur |  |  |  |

</details>

#### Werteübersetzungen

**`reportGroup/reportType`** – Meldetyp

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| initialDiagnosis1 … initialDiagnosis5 | Erstdiagnose 01–05 | NNGM.reportKind |  | initialDiagnosis | Erstdiagnose | vorläufig | Nummer = Reihenfolge der Meldungen dieser Art je Patient (nach Anforderungsdatum), E-14 |
| progress1 … progress10 | Progress 01–10 | NNGM.reportKind |  | progress | Progress | vorläufig | wie oben |
| furtherDiagnostics1 … furtherDiagnostics5 | Weitere Diagnostik 01–05 | NNGM.reportKind |  | furtherDiagnostics | Weitere Diagnostik | vorläufig | wie oben |

**`reportGroup/resistanceTesting`** – Resistenztestung

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| yes | Ja | OS.JaNein |  | 1 | Ja | bestätigt | Export-Übersetzung, E-14 |
| no | Nein | OS.JaNein |  | 0 | Nein | bestätigt | Export-Übersetzung, E-14 |

## Diagnose und Tumormaterial

<details>
<summary><b>E-1</b> – Tumorstadium → OS.Stadium, definitiver TNM (03.11.2026)</summary>

Status: entschieden (Einzelfelder teils vorläufig/ungelöst, siehe `feld-mapping.csv`)
Kontext: Bogen `tumorStage`. OS.Stadium hat einen klinischen (`cTNM…`) und einen definitiven TNM-Block (`dTNM…`).
Beide sind nur sichtbar bei Erkrankungen der Kategorie „Solide“ (C34 gehört dazu) und im Bearbeitungsmodus,
der definitive Block zusätzlich erst nach „Definitive Beurteilung des Stadiums“.
Entscheidung: Je nNGM-Stadium-Eintrag ein OS.Stadium-Eintrag, TNM im **definitiven Block** mit
`definitiverTNM = ja`. TNM-Codes ohne Kategoriebuchstaben (T1a → 1a), Auflage nach `usedUiccVersion`.
Metastasen-Lokalisationen vorläufig in OS.FernmetastaseDiagnose/-Verlauf (OS.Lokalisation in OS.Stadium ist
nur für nicht-solide Tumoren gefiltert).
Begründung: nNGM liefert das Präfix c/p/u je Kategorie einzeln (gemischt, z. B. pT2 cN1 cM0) – das kann nur der
definitive Block abbilden; der klinische Block setzt c voraus.
Offen (im Projekt notiert): Felder ohne Version (`tumorSize`, `lymphNodesCount`, `metastasesState`, vorläufig wie V8),
`firstDiagnosis`, `curativeOperable`; Lücken T1mi, MX (Auflage 7), `cy`, TNM 9.
**NDP 2.0 (01.12.2026):** Der Bogen Tumorstadium entfällt; TNM steht als Liste je Diagnose
(`tumorDiagnosis › tnmList`), je ein Feld für T, N und M (Werte abhängig von `uiccVersion`). Damit ist die Rückfrage
zu den Feldern ohne Version erledigt; `curativeOperable` entfällt, `firstDiagnosis` ist ein Verweis vom Tumormaterial.
Entschieden:
- **Lokalisation der Diagnose** → OS.Diagnose **ICD-10** (NDP-Feld heißt „ICD-10-GM“, C34.0–C34.9), statt bisher
  ICD-O-3 Lokalisation.
- **TNM-Codes** weiter im definitiven Block von OS.Stadium; Export mit Kategoriebuchstaben (1a → T1a, X → NX).
  Lücken: T0 ohne NDP-Wert, M1c1/M1c2 (Auflage 9) ohne Onkostar-Wert, Suffix `cy` ohne Gegenstück.
- **„TNM der Erstdiagnose“** (`tnmType`, neu) → abgeleitet: frühester Stadium-Eintrag der Erkrankung = ja.
  Frage an nNGM dokumentiert; Alternative Zusatzfeld in `NNGM.Stadium`.
- **UICC-Auflage:** 7/8 aus der Katalogversion, 9 fehlt in Onkostar; „unbekannt“ ist in NDP eine Option des Felds.
- **UICC-Stadium:** NDP berechnet es selbst; wir liefern den Onkostar-Code trotzdem, in Großbuchstaben (0a → 0A).
  Frage an nNGM dokumentiert.
- **Metastasenlokalisation** → OS.FernmetastaseDiagnose/-Verlauf, Feld `MetastaseKurzschluessel` (Katalog „TNM
  Metastasen“, Codes identisch, kleingeschrieben). Das alte Mapping nannte irrtümlich `ICDO3Lokalisation`.

</details>

<details>
<summary><b>E-2</b> – Histologie → OS.Pathologiebefund (03.11.2026)</summary>

Status: vorläufig ([Rückfrage offen] zur Bedeutung der beiden Bögen)
Kontext: Bögen `histology` und `diagnosticHistology`, fast gleich aufgebaut.
Entscheidung: Je Listeneintrag ein OS.Pathologiebefund mit `Tumornachweis = ja` (sonst sind Histologie und
Grading im Formular ausgeblendet).
- `classification` → ICD-O3 Histologie (auch in `tumorDiagnosis`): Status **unvollständig** – Codes identisch,
  31 von 32 nNGM-Werten vorhanden, `C3812` (CUP, NCI-Code) fehlt. Das Schema nennt das Feld „Freitext“, gemeint
  ist aber ein Code aus der nNGM-Terminologie `icd03morphology`. Onkostar speichert ebenfalls nur den Code, der
  angezeigte Text kommt aus dem Katalog.
- `grading` → `ADT.Grading`, `G1`–`G4` → `1`–`4`, `GX` → `X`. **`G0` („Grading nicht vorgesehen“) → `T`
  („Trifft nicht zu“)**, weil `0` in `ADT.Grading`/oBDS „Malignes Melanom der Konjunktiva“ bedeutet und nur für
  dieses Grading-System gilt.
- `localization` → Entnahmestelle der Biopsie / ICD-O-3 Lokalisation, **vorläufig**: Die Werteliste (Lunge plus
  typische Metastasenorte, anders als die reine Lungenliste der Diagnose) spricht für den Entnahmeort, definiert
  ist das nirgends. Im Formular nur sichtbar bei Präparat = Biopsie.
- Wachstumsmuster Adenokarzinom: kein Gegenstück, **ungelöst** und vorerst zurückgestellt.
- `biopsyID` (Verweis auf Tumormaterial): ungelöst bis zur Entscheidung zum Bogen `tumorMaterial` (E-3).

</details>

<details>
<summary><b>E-3</b> – Tumormaterial → OS.Molekulargenetik (Arbeitsstand) (04.11.2026)</summary>

Status: offen – Fragen noch nicht gestellt
Kontext: Bogen `tumorMaterial`. Auf ihn verweisen **13 Bögen** (`biopsyID`, in impalux `tumorMaterial`): beide
Histologien, Immunhistochemie (auch vorläufige), Lungenpanel, NGS-Fusion, ISH/FISH, Liquid Biopsy,
Resistenztestung, Fast Track, sonstige Untersuchungen, impalux. Onkostar hat kein eigenes Formular für eine Probe.
Arbeitsstand: Felder auf `OS.Molekulargenetik` (ein Eintrag = eine Einsendung, Untersuchungen als Unterformulare):
`biopsieID` → Einsendenummer, `extractionDate` → Entnahmedatum, `tumorCellContent` → Tumorzellgehalt,
`materialType` → Probenmaterial. Alle **vorläufig**; `extractionContext` und `pathologistName` **ungelöst**.
Offene Fragen:
1. **Wie entsteht der Verweis auf das Material?**
   - **A** Material = OS.Molekulargenetik. Molekulare Befunde sind dessen Unterformulare (Verweis =
     `hauptprozedur_id`), Pathologiebefunde werden beim Export über Einsendenummer (+ Entnahmedatum)
     zugeordnet. Keine neuen Formulare, aber nur so gut wie die Erfassung der Nummern.
   - **B** Eigenes Formular `NNGM.Tumormaterial`, alle Befundformulare bekommen einen Formularverweis darauf.
     Eindeutig, aber neues Formular plus Verweisfelder in OS-Standardformularen.
   - **C** Wie A, zusätzlich Formularverweis von OS.Pathologiebefund auf OS.Molekulargenetik. Eindeutig, aber
     Änderung am OS-Standardformular.
   B/C hängen an der Grundsatzfrage „OS-Formulare erweitern oder eigene nNGM-Formulare“. Ob A trägt, zeigt sich
   bei den molekularen Bögen.
2. **materialType:** nNGM kennt nur Gewebe (C12801) und Blut (C12434). Wie werden Aszites, Pleuraerguss,
   Liquor, Urin und Sonstiges aus `OS.Probenmaterial` exportiert – als Gewebe, gar nicht, oder Frage an nNGM?
3. **extractionContext** (ambulant/stationär/unbekannt): kein Feld in Onkostar. Prüfen, ob es sich aus
   Fall-/Aufenthaltsdaten am Entnahmedatum ableiten lässt.

**NDP 2.0 (01.12.2026):** Das Tumormaterial trägt jetzt auch die Histologie (ICD-O-3 Topographie und Morphologie) und
einen optionalen Verweis auf die Diagnose; alle molekularen Befunde (Panel, IHC, ISH/FISH, Sonstige) verweisen darauf.
`extractionContext` entfällt (Frage 3 erledigt). Quellen in Onkostar: Eingangsnummer = `Einsendenummer`
(OS.Molekulargenetik bzw. OS.Pathologiebefund), Entnahmedatum, Probenmaterial, Topographie/Morphologie aus
OS.Pathologiebefund (69/70 bzw. 1.145/1.198 Codes vorhanden; es fehlen `C80.0` – ein ICD-10-Code – und Morphologien
mit Dignität /6 und /9), „lagert bei“ aus „Pathologisches Institut“ (Netzwerk-ID offen), Diagnose abgeleitet über die
Erkrankung. **Frage 1 bleibt offen**; Arbeitsstand weiter Weg A (Material = Einträge mit gleicher Einsendenummer,
Histologie aus dem Pathologiebefund mit derselben Nummer), Alternative B (eigenes `NNGM.Tumormaterial` mit
Formularverweisen).
**Bedingung für Weg A (Rückmeldung 01.12.2026):** A geht nur, wenn die Einsendenummer **immer ein Pflichtfeld** ist.
Stand heute ist `Einsendenummer` weder in OS.Molekulargenetik noch in OS.Pathologiebefund Pflicht; in NDP 2.0 ist
`biopsieID` dagegen Pflicht. Umsetzung wäre möglich in den abgeleiteten Formularen (`NNGM.Molekulargenetik`,
`NNGM.Pathologiebefund`): dort das OS-Feld als Pflicht setzen, analog zur Option `osFilter` (Werkzeug-Option noch zu
bauen und zu testen). Ist das nicht durchsetzbar (z. B. Befunde ohne Nummer, Altdaten), bleibt nur Weg B. Frage an
nNGM dokumentiert (Fragen-Dokument 7.9): Ist die Eingangsnummer je Material eindeutig und dieselbe in Pathologie und
Molekularpathologie?
**Test 01.12.2026: technisch machbar.** Option `osPflicht` gebaut; im abgeleiteten `NNGM.Pathologiebefund` ist die
Einsendenummer Pflicht, ein Eintrag ohne Nummer lässt sich nicht speichern, OS.Pathologiebefund bleibt unverändert
(in der DB geprüft). Für Weg A müsste dasselbe in einem abgeleiteten `NNGM.Molekulargenetik` gelten. Offen bleiben
die fachliche Frage 7.9 und Befunde aus der Zeit vor der Pflicht (Altdaten ohne Nummer).
**Entschieden 01.12.2026: Weg A**, mit Einsendenummer als Pflichtfeld in `NNGM.Pathologiebefund` und
`NNGM.Molekulargenetik` (Export `export-50`, Unterformulare unverändert die OS-Unterformulare). Vorbehalt: Antwort
auf Frage 7.9; fällt sie gegen eine gemeinsame Nummer aus, wird Weg B neu bewertet.

</details>

### Diagnosen (`tumorDiagnosis`)

15 Felder – 5 bestätigt, 9 vorläufig, 1 unvollständig. Entscheidungen: E-1, E-2, E-3.

#### Bestätigt (5)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `diagnosisList/diagnosisListEntry/diagnosisDate` | Erstdiagnose (alle Stadien) | MedicalDate | ja | A | OS.Diagnose → Diagnose.Diagnosedatum | Schema: Muster JJJJ-MM-TT \| JJJJ-MM \| JJJJ. Export aus Onkostar: diagnosedatum_acc exact -> JJJJ-MM-TT, unk_d -> JJJJ-MM, unk_m -> JJJJ |  |
| `diagnosisList/diagnosisListEntry/tnmList/tnmListEntry/tnmDate` | Datum der TNM-Erhebung | MedicalDate |  | A | OS.Stadium → Datum |  | umgezogen von `tumorStage/observationList/observation/observationDetailsGroup/date` |
| `diagnosisList/diagnosisListEntry/tnmList/tnmListEntry/tnmTumorGroup/tumorPrefix` | Präfix | Enumeration |  | A | OS.Stadium → dTNMTPraefix (TNM T Präfix) | c/p/u identisch | umgezogen von `tumorStage/observationList/observation/tnmGroup/tnmTumorGroup/tumorPrefix` |
| `diagnosisList/diagnosisListEntry/tnmList/tnmListEntry/lymphNodesGroup/lymphNodesPrefix` | Präfix | Enumeration |  | A | OS.Stadium → dTNMNPraefix (TNM N Präfix) | c/p/u identisch | umgezogen von `tumorStage/observationList/observation/tnmGroup/lymphNodesGroup/lymphNodesPrefix` |
| `diagnosisList/diagnosisListEntry/tnmList/tnmListEntry/metastasesGroup/metastasesPrefix` | Präfix | Enumeration |  | A | OS.Stadium → dTNMMPraefix (TNM M Präfix) | c/p/u identisch | umgezogen von `tumorStage/observationList/observation/tnmGroup/metastasesGroup/metastasesPrefix` |

#### Vorläufig (9)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `diagnosisList/diagnosisListEntry/localization` | ICD-10-GM | Enumeration |  | A | OS.Diagnose → ICD10 (ICD-10 GM) | NDP 2.0: Feld heißt „ICD-10-GM“ (C34.0–C34.9) → Diagnose ICD-10 statt bisher ICD-O-3 Lokalisation (Entscheidung 01.12.2026, E-1); Codes identisch |  |
| `diagnosisList/diagnosisListEntry/tnmList/tnmListEntry/tnmType` | TNM der Erstdiagnose (alle Stadien) | Enumeration |  | D | OS.Stadium → Datum (OS.JaNein) | abgeleitet: frühester Stadium-Eintrag der Erkrankung = yes, alle späteren = no (Entscheidung 01.12.2026, E-1). Frage an nNGM dokumentiert (Fragen-Dokument 7.7); Alternative: Zusatzfeld in NNGM.Stadium (OS.JaNein) hinter „Datum“ | neu |
| `diagnosisList/diagnosisListEntry/tnmList/tnmListEntry/tnmPrefix` | Präfix | Enumeration |  | B | OS.Stadium → dTNMy / dTNMr | Code y → dTNMy=ja, r → dTNMr=ja | umgezogen von `tumorStage/observationList/observation/tnmGroup/tnmPrefix` |
| `diagnosisList/diagnosisListEntry/tnmList/tnmListEntry/tnmTumorGroup/tumorSize` | Größe und Ausdehnung des Tumors | DynamicEnumeration | ja | B | NNGM.Stadium (verknüpft mit OS.Stadium) → dTNMT (TNM T) | definitiver TNM-Block von OS.Stadium; NDP 2.0 hat je Kategorie ein Feld (keine V7/V8/V9-Trennung mehr, Rückfrage erledigt). Export: Kategoriebuchstabe + OS-Code (1a → T1a, X → NX, 1c → M1c); Lücken siehe werte-mapping.csv (E-1) | umgezogen von `tumorStage/observationList/observation/tnmGroup/tnmTumorGroup/tumorSize` |
| `diagnosisList/diagnosisListEntry/tnmList/tnmListEntry/tnmTumorGroup/tumorSuffix` | Suffix | Enumeration |  | B | OS.Stadium → dTNMMulti / dTNMTis | m → dTNMMulti=m, is → dTNMTis=ja; cy ohne Gegenstück | umgezogen von `tumorStage/observationList/observation/tnmGroup/tnmTumorGroup/tumorSuffix` |
| `diagnosisList/diagnosisListEntry/tnmList/tnmListEntry/lymphNodesGroup/lymphNodesCount` | Zahl und Lage der befallenen Lymphknoten | DynamicEnumeration | ja | B | NNGM.Stadium (verknüpft mit OS.Stadium) → dTNMN (TNM N) | definitiver TNM-Block von OS.Stadium; NDP 2.0 hat je Kategorie ein Feld (keine V7/V8/V9-Trennung mehr, Rückfrage erledigt). Export: Kategoriebuchstabe + OS-Code (1a → T1a, X → NX, 1c → M1c); Lücken siehe werte-mapping.csv (E-1) | umgezogen von `tumorStage/observationList/observation/tnmGroup/lymphNodesGroup/lymphNodesCount` |
| `diagnosisList/diagnosisListEntry/tnmList/tnmListEntry/metastasesGroup/metastasesState` | Abwesenheit oder Vorhandensein von Metastasen | DynamicEnumeration | ja | B | NNGM.Stadium (verknüpft mit OS.Stadium) → dTNMM (Spalte pTNMM) (TNM M) | definitiver TNM-Block von OS.Stadium; NDP 2.0 hat je Kategorie ein Feld (keine V7/V8/V9-Trennung mehr, Rückfrage erledigt). Export: Kategoriebuchstabe + OS-Code (1a → T1a, X → NX, 1c → M1c); Lücken siehe werte-mapping.csv (E-1) | umgezogen von `tumorStage/observationList/observation/tnmGroup/metastasesGroup/metastasesState` |
| `diagnosisList/diagnosisListEntry/tnmList/tnmListEntry/metastasesGroup/metastasesLocalisation` | Metastasenlokalisation | Autocomplete (mehrfach) |  | B | OS.FernmetastaseDiagnose / OS.FernmetastaseVerlauf → MetastaseKurzschluessel (TNM Metastasen) | Codes identisch, nur kleingeschrieben (PUL → pul); Zielfeld korrigiert (bisher irrtümlich ICDO3Lokalisation). In NDP je TNM-Eintrag → Zuordnung der Fernmetastasen zum Stadium-Eintrag über das Datum (E-1) | umgezogen von `tumorStage/observationList/observation/tnmGroup/metastasesGroup/metastasesLocalisation` |
| `diagnosisList/diagnosisListEntry/tnmList/tnmListEntry/uiccState` | UICC-Stadium | FreeText | ja | B | NNGM.Stadium (verknüpft mit OS.Stadium) → UICCStadium (OS.UICC-Stadium) | OS.Stadium UICCStadium (OS.UICC-Stadium). NDP 2.0 berechnet das Stadium selbst (calc), Feld max. 4 Zeichen ^[A-Z0-9]*$ → Onkostar-Code in Großbuchstaben liefern (0a → 0A, 0is → 0IS) (Entscheidung 01.12.2026); Frage an nNGM dokumentiert (Fragen-Dokument 7.8) | umgezogen von `tumorStage/observationList/observation/uiccStateGroup/uiccStateManual` |

#### Unvollständig (1)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `diagnosisList/diagnosisListEntry/tnmList/tnmListEntry/uiccVersion` | Genutzte UICC Version | Enumeration | ja (unbek. erlaubt) | B | OS.Stadium → (abgeleitet aus Stadium.UICCStadium_propcat_version) | aus der Katalogversion von OS.UICC-Stadium: Auflage 7 → version7, Auflage 8 → version8. version9 fehlt in Onkostar 2.14.4. „unbekannt“ ist in NDP 2.0 keine Werteliste-Option mehr, sondern „kann unbekannt“ des Felds (E-1) | umbenannt |

<details>
<summary>Strukturelemente (7: Listen, Gruppen, Listeneinträge)</summary>

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `diagnosisList` | Diagnosen | List | ja | Struktur |  |  |  |
| `diagnosisList/diagnosisListEntry` | Diagnose | ListEntry |  | Struktur |  |  |  |
| `diagnosisList/diagnosisListEntry/tnmList` | Diagnoseverlauf | List |  | Struktur |  |  |  |
| `diagnosisList/diagnosisListEntry/tnmList/tnmListEntry` | TNM | ListEntry |  | Struktur |  |  |  |
| `diagnosisList/diagnosisListEntry/tnmList/tnmListEntry/tnmTumorGroup` | Tumor (T) | FieldGroup |  | Struktur |  |  |  |
| `diagnosisList/diagnosisListEntry/tnmList/tnmListEntry/lymphNodesGroup` | Lymphknoten (N) | FieldGroup |  | Struktur |  |  |  |
| `diagnosisList/diagnosisListEntry/tnmList/tnmListEntry/metastasesGroup` | Metastasen (M) | FieldGroup |  | Struktur |  |  |  |

</details>

#### Werteübersetzungen

**`diagnosisList/diagnosisListEntry/tnmList/tnmListEntry/tnmType`** – TNM der Erstdiagnose (alle Stadien)

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| yes | Ja |  |  | frühester Stadium-Eintrag |  | vorläufig | Regel, abgeleitet (E-1) |
| no | Nein |  |  | spätere Stadium-Einträge |  | vorläufig | Regel, abgeleitet (E-1) |

**`diagnosisList/diagnosisListEntry/tnmList/tnmListEntry/uiccVersion`** – Genutzte UICC Version – *Werteliste in NDP 2.0 geändert, Übersetzung prüfen*

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| version7 | Version 7 | OS.UICC-Stadium (Katalogversion) |  | Auflage 7 |  | vorläufig | aus der Katalogversion des Stadiums |
| version8 | Version 8 | OS.UICC-Stadium (Katalogversion) |  | Auflage 8 |  | vorläufig | aus der Katalogversion des Stadiums |
| version9 | Version 9 | OS.UICC-Stadium (Katalogversion) |  |  |  | ungelöst | Auflage 9 in Onkostar 2.14.4 nicht vorhanden |

**`diagnosisList/diagnosisListEntry/tnmList/tnmListEntry/tnmPrefix`** – Präfix

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| y | y | (Ja/Nein-Feld dTNMy) |  | 1 | ja | vorläufig |  |
| r | r | (Ja/Nein-Feld dTNMr) |  | 1 | ja | vorläufig |  |

**`diagnosisList/diagnosisListEntry/tnmList/tnmListEntry/tnmTumorGroup/tumorPrefix`** – Präfix

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| c | c | TNM T Präfix |  | c | c | bestätigt |  |
| p | p | TNM T Präfix |  | p | p | bestätigt |  |
| u | u | TNM T Präfix |  | u | u | bestätigt |  |

**`diagnosisList/diagnosisListEntry/tnmList/tnmListEntry/tnmTumorGroup/tumorSize`** – Größe und Ausdehnung des Tumors

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| * | (Regel) | OS.Stadium dTNMT |  | * |  | vorläufig | Export: „T“ + OS-Code (z. B. 1a → T1a, is → Tis) |
|  |  | OS.Stadium dTNMT |  | 0 | T0 | ungelöst | kein NDP-Wert für T0 |

**`diagnosisList/diagnosisListEntry/tnmList/tnmListEntry/tnmTumorGroup/tumorSuffix`** – Suffix

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| m | m | TNM Multiplizität (dTNMMulti) |  | m | m | vorläufig |  |
| is | is | (Ja/Nein-Feld dTNMTis) |  | 1 | ja | vorläufig |  |
| cy | cy |  |  |  |  | ungelöst | kein Gegenstück |

**`diagnosisList/diagnosisListEntry/tnmList/tnmListEntry/lymphNodesGroup/lymphNodesPrefix`** – Präfix

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| c | c | TNM N Präfix |  | c | c | bestätigt |  |
| p | p | TNM N Präfix |  | p | p | bestätigt |  |
| u | u | TNM N Präfix |  | u | u | bestätigt |  |

**`diagnosisList/diagnosisListEntry/tnmList/tnmListEntry/lymphNodesGroup/lymphNodesCount`** – Zahl und Lage der befallenen Lymphknoten – *Werteliste in NDP 2.0 geändert, Übersetzung prüfen*

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| * | (Regel) | OS.Stadium dTNMN |  | * |  | vorläufig | Export: „N“ + OS-Code (z. B. 2 → N2, X → NX) |

**`diagnosisList/diagnosisListEntry/tnmList/tnmListEntry/metastasesGroup/metastasesPrefix`** – Präfix

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| c | c | TNM M Präfix |  | c | c | bestätigt |  |
| p | p | TNM M Präfix |  | p | p | bestätigt |  |
| u | u | TNM M Präfix |  | u | u | bestätigt |  |

**`diagnosisList/diagnosisListEntry/tnmList/tnmListEntry/metastasesGroup/metastasesState`** – Abwesenheit oder Vorhandensein von Metastasen – *Werteliste in NDP 2.0 geändert, Übersetzung prüfen*

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| * | (Regel) | OS.Stadium dTNMM |  | * |  | vorläufig | Export: „M“ + OS-Code (z. B. 1c → M1c, X → MX) |
| M1c1 | M1c1 | OS.Stadium dTNMM |  |  |  | ungelöst | nur Auflage 9, in Onkostar nicht vorhanden |
| M1c2 | M1c2 | OS.Stadium dTNMM |  |  |  | ungelöst | nur Auflage 9, in Onkostar nicht vorhanden |

**`diagnosisList/diagnosisListEntry/tnmList/tnmListEntry/metastasesGroup/metastasesLocalisation`** – Metastasenlokalisation

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| * | (Regel) | TNM Metastasen |  | * |  | vorläufig | Export: OS-Code kleingeschrieben (PUL → pul); GEN und weitere Onkostar-Codes ohne NDP-Wert prüfen |

**`diagnosisList/diagnosisListEntry/tnmList/tnmListEntry/uiccState`** – UICC-Stadium

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| * | (Regel) | OS.UICC-Stadium |  | * |  | vorläufig | Export: Code in Großbuchstaben (0a → 0A, 0is → 0IS, IIIA → IIIA) |

### Tumormaterial (`tumorMaterial`)

7 Felder (je Meldung) – 5 vorläufig, 1 unvollständig, 1 ungelöst. Entscheidungen: E-1, E-2, E-3.

#### Vorläufig (5)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `tumorMaterialList/tumorMaterialListEntry/firstDiagnosis` | Tumordiagnose | ListEntryReference |  | D | OS.Diagnose → (Erkrankung des Befunds) | abgeleitet: Diagnose der Erkrankung, zu der der Befund gehört (E-3, NDP 2.0) | neu |
| `tumorMaterialList/tumorMaterialListEntry/materialType` | Materialtyp | Enumeration | ja | B | OS.Molekulargenetik → Probenmaterial (OS.Probenmaterial) | Zielformular hängt an E-3 (Weg A/B/C offen), Arbeitsstand OS.Molekulargenetik; Export: B → Blut, Gewebearten → Gewebe; AS/PLERG/L/U offen (E-3) |  |
| `tumorMaterialList/tumorMaterialListEntry/biopsieID` | Biopsie-ID/Eingangsnummer | FreeText | ja | A | OS.Molekulargenetik → Einsendenummer | OS.Molekulargenetik bzw. OS.Pathologiebefund Einsendenummer („Journalnummer / Eingangsnummer“), nNGM max. 200 Zeichen. In NDP 2.0 Pflicht, in Onkostar bisher nicht. Schlüssel für das Material (E-3 Weg A) – A geht nur, wenn die Einsendenummer in den abgeleiteten Formularen Pflicht wird (Rückmeldung 01.12.2026); Frage 7.9 an nNGM |  |
| `tumorMaterialList/tumorMaterialListEntry/extractionDate` | Entnahmedatum | MedicalDate | ja | A | OS.Molekulargenetik → Entnahmedatum | Zielformular hängt an E-3 (Weg A/B/C offen), Arbeitsstand OS.Molekulargenetik |  |
| `tumorMaterialList/tumorMaterialListEntry/histologyDetailGroup/localization` | ICD-O-3 Topographie | Enumeration |  | A | OS.Pathologiebefund → ICDO3Lokalisation (ICD-O-3 Lokalisation) | OS.Pathologiebefund ICD-O-3 Lokalisation: 69 von 70 NDP-Werten vorhanden, es fehlt C80.0 (ICD-10-Code, in ICD-O-3 C80.9). NDP 2.0 bestätigt: Topographie des Tumormaterials = Entnahmeort; im Formular nur sichtbar bei Präparat = Biopsie (Option E-8: Filter im abgeleiteten Formular). Quelle je Material über die Einsendenummer (E-3, Frage 1 offen) | umgezogen von `histology/histologies/histology/histologyDetail/localization` |

#### Unvollständig (1)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `tumorMaterialList/tumorMaterialListEntry/histologyDetailGroup/classification` | ICD-O-3 Morphologie | Icd03Morphology |  | A | OS.Pathologiebefund → ICDO3Histologie (ICD-O-3 Histologie) | OS.Pathologiebefund ICD-O-3 Histologie (Version 2019): 1.145 von 1.198 NDP-Codes vorhanden, es fehlen nur Codes mit Dignität /6 und /9; nur Code gespeichert, Text aus Katalog; im Formular nur sichtbar mit Tumornachweis. Quelle je Material über die Einsendenummer (E-3, Frage 1 offen) | umgezogen von `histology/histologies/histology/histologyDetail/classification` |

#### Ungelöst (1)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `tumorMaterialList/tumorMaterialListEntry/pathologistName` | Tumormaterial lagert bei | NngmNetworkPathologist | ja | D |  | NngmNetworkPathologist – allgemeine Frage Netzwerkpartner |  |

<details>
<summary>Strukturelemente (3: Listen, Gruppen, Listeneinträge)</summary>

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `tumorMaterialList` | Tumormaterialien | List |  | Struktur |  |  |  |
| `tumorMaterialList/tumorMaterialListEntry` | Tumormaterial | ListEntry |  | Struktur |  |  |  |
| `tumorMaterialList/tumorMaterialListEntry/histologyDetailGroup` | Histologie | FieldGroup |  | Struktur |  |  |  |

</details>

#### Werteübersetzungen

**`tumorMaterialList/tumorMaterialListEntry/materialType`** – Materialtyp

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| C12434 | Blut | OS.Probenmaterial |  | B | Blut | vorläufig |  |
| C12801 | Gewebe | OS.Probenmaterial |  | T, R, LK, M, ITM, SM, KM, NG | Gewebearten | vorläufig | Export-Richtung: jede Gewebeart → C12801; Import-Richtung nicht eindeutig |
|  |  | OS.Probenmaterial |  | AS, PLERG, L, U, S | Aszites, Pleuraerguss, Liquor, Urin, Sonstiges | ungelöst | weder Gewebe noch Blut (E-3) |

**`tumorMaterialList/tumorMaterialListEntry/histologyDetailGroup/classification`** – ICD-O-3 Morphologie

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| * | (Regel) | ICD-O-3 Histologie | 1399 | * identisch |  | bestätigt | 31 von 32 Codes vorhanden |
| C3812 | Carcinoma of Unknown Primary | ICD-O-3 Histologie |  |  |  | ungelöst | NCI-Thesaurus-Code, kein ICD-O-3-Morphologiecode; CUP ist in ICD-O-3 eine Lokalisation (C80.9) |

## Therapien

<details>
<summary><b>E-4</b> – Systemische Therapie → OS.Systemische Therapie (Arbeitsstand) (04.11.2026)</summary>

Status: offen – Frage zur Therapielinie noch nicht gestellt
Kontext: Bogen `systemicTherapy` hat drei Ebenen: Therapielinie (Intention, Stellung zur OP, ECOG, Studie,
bestes Ansprechen, Progresse) → Therapieschemata (Wirkstoffe, Beginn/Ende, Zyklen, Ende-Grund). Onkostar kennt
keine Linien-Ebene; `OS.Systemische Therapie` ist eine Therapie mit Substanzen als Unterformular.
Arbeitsstand: **ein OS.Systemische Therapie-Eintrag je Therapieschema**. Linienangaben (Intention, Stellung zur OP,
ECOG, Ergebnis) stehen bei jedem Schema der Linie und werden beim Export je Linie zusammengefasst; Linienbeginn/-ende
werden aus den Schemata abgeleitet. Die meisten Werte sind oBDS-Codes und passen direkt (Ergebnis 10/10 identisch);
der nNGM-Ende-Grund wird auf Beendigungsstatus + Abbruchgrund + Dosisreduktion + Substanzwechsel verteilt.
Offene Frage:
1. **Therapielinie:** Woran erkennt man, welche Schemata zu einer Linie gehören, und wo steht die Liniennummer –
   Zusatzfeld, Ableitung aus der zeitlichen Reihenfolge (fehleranfällig bei überlappenden/pausierten Therapien)
   oder eigenes Formular für die Linie? Davon hängen Linien-ID, Liniennummer, Linienbeginn/-ende ab.

**Substanzkatalog (`therapyName`, Status unvollständig):** nNGM liefert je Schema eine Liste von **ATC-Codes**;
Ziel ist das Unterformular OS.Substanz mit Katalog `OS.Substanzen` (einziger Standardkatalog mit ATC-Codes).
Der Katalog ist von 2013 (273 Werte): Es fehlen zentrale Lungenkrebs-Substanzen (Osimertinib, Pembrolizumab,
Nivolumab, Atezolizumab, Durvalumab, Alectinib, Lorlatinib, Brigatinib, Sotorasib, Selpercatinib, Amivantamab …),
und vorhandene Wirkstoffe haben noch die ATC-Codes vor der Umstellung 2022 (z. B. Erlotinib `L01XE03`, heute
`L01EB02`). Die OnkoZert-Kataloge `OZ.LZ.TKI`, `OZ.LZ.AntikörperImmun`, `OZ.LZ.SubtanzenChemo` (2023, 43 Werte)
haben die neuen Codes, gehören aber zu den OnkoZert-Formularen. → Klären, ob `OS.Substanzen` aktualisiert
(neue Version mit aktuellem ATC) oder alte → neue Codes über ein Werte-Mapping übersetzt werden.
**Prüfung 02.12.2026 (Anlass: Hinweis aus einem externen Meeting, Wirkstoffe ohne ATC-Code machen Probleme):**
NDP 2.0 erwartet je Therapieschema ATC-Codes aus seiner Terminologie (7.603 Wirkstoffcodes, aktueller Stand) und für
Wirkstoffe ohne ATC-Code den Freitext `otherTherapyName` („Falls kein ATC-Code existiert: Wirkstoff-Name“, Pflicht,
sobald sichtbar). Drei Probleme auf Onkostar-Seite:
1. **Veraltete Codes:** 62 der 273 Codes in `OS.Substanzen` gibt es in der NDP-ATC-Liste nicht (Stand vor der
   ATC-Umstellung 2022, z. B. Erlotinib `L01XE03` statt `L01EB02`, Bevacizumab `L01XC07`). Exportiert man sie
   unverändert, kommen beim nNGM unbekannte Codes an. 51 davon lassen sich über den Wirkstoffnamen eindeutig auf den
   neuen Code übersetzen, 9 sind mehrdeutig, 2 ohne Treffer (Gemtuzumab, Immunglobuline `J06BA`).
2. **Fehlende Wirkstoffe:** Aktuelle Lungenkrebs-Wirkstoffe (Osimertinib, Pembrolizumab, Nivolumab, Atezolizumab,
   Durvalumab, Alectinib, Lorlatinib, Brigatinib, Sotorasib, Selpercatinib, Amivantamab) fehlen im Katalog und
   lassen sich in Onkostar gar nicht auswählen – obwohl sie einen ATC-Code haben.
3. **Kein Freitext für Wirkstoffe ohne ATC-Code:** OS.Substanz hat nur die Katalogauswahl. Das Freitextfeld
   „Substanzen“ in OS.Systemische Therapie ist immer ausgeblendet (Filter `false`); das bisherige Mapping von
   `otherTherapyName` auf dieses Feld ist daher in der Erfassung nicht nutzbar.
Lösungsideen: Katalog `OS.Substanzen` aktualisieren lassen (Hersteller) oder eine Übersetzungstabelle alt → neu
(`werte-mapping.csv`, 51 automatisch, Rest von Hand); „Substanzen“ im abgeleiteten `NNGM.Systemische Therapie`
per `osFilter` einblenden als Freitext für Wirkstoffe ohne ATC-Code.
**Rückmeldung 03.12.2026:** Die DNPM/Modellvorhaben-Formulare nutzen einen aktuellen ATC-Katalog (2025/2026) über das
Plugin `onkostar-plugin-dnpm` (https://github.com/pcvolkmer/onkostar-plugin-dnpm, Paket `dev.dnpm.oshelper.atc`); der
soll auch genutzt werden. Veraltete Onkostar-Wirkstofflisten, teils ohne ATC-Code, gibt es an vielen Standorten.
Analyse des Plugins (Stand Release 2.3.0, 01.12.2026):
- **ATC-Liste** `atc.csv` (Version 2026, Quelle DNPM:DIP `atc-catalog`, MIT-Lizenz): 9.148 Einträge aller Ebenen,
  darunter 7.598 Wirkstoffcodes – **exakt dieselben 7.598 Codes wie die ATC-Terminologie in NDP 2.0**. Damit
  entfallen veraltete Codes und fehlende Lungenkrebs-Wirkstoffe (Osimertinib `L01EB04`, Pembrolizumab `L01FF02` …).
- **Erfassung:** Ein Dialog (`AtcCodesDialog.js`) sucht in der ATC-Liste und zusätzlich in `OS.Substanzen`; gewählt
  werden mehrere Wirkstoffe. Gespeichert wird in zwei Formularfeldern: `wirkstoffe` (Klartext) und `wirkstoffejson`
  (JSON-Liste mit `code`, `name`, `system`, `version`).
- **Unbekannte Wirkstoffe:** `system` ist `ATC` (mit Version) für Codes aus der Liste und `UNREGISTERED` für alles
  andere – Einträge aus `OS.Substanzen` (werden bewusst nicht als ATC behandelt) und freie Namen aus dem Suchfeld
  („Aus Suchfeld hinzufügen“, Code leer). Genau diese `UNREGISTERED`-Einträge sind die „Wirkstoffe ohne ATC-Code“.
- **Für nNGM übertragbar:** `system = ATC` → `therapyName` (ATC-Code), `system = UNREGISTERED` → `otherTherapyName`
  (Name als Freitext). Das löst alle drei Probleme oben ohne Pflege von `OS.Substanzen`.
Offen: Ist das DNPM-Plugin an den Standorten ohnehin installiert (lokal nicht in `plugins.d`)? Lässt sich der Dialog in
`NNGM.Systemische Therapie` nutzen (zwei Zusatzfelder `wirkstoffe`/`wirkstoffejson`), oder wird die Systemtherapie
in den DNPM-Formularen erfasst (Plugin-Einstellung `systemtherapieform`)?
**Einbau (Analyse 03.12.2026, gesamtes Repository):**
- Der ATC-Dialog wird in den DNPM-Formularen nur bei Empfehlungen und Studien genutzt (`DNPM UF Einzelempfehlung`,
  `DNPM UF Studieneinschluss`); die Systemtherapie selbst erfassen die DNPM-Formulare nicht, sie lesen
  `OS.Systemische Therapie` (bzw. das Formular aus `systemtherapieform`). Für nNGM bauen wir den Dialog also selbst
  in `NNGM.Systemische Therapie` ein: Button mit dem Skript `scripts/wirkstoff-dialog.js` („Nach Bearbeitung“), das
  per `executePluginMethod('AtcCodesHelper', 'query', …)` sucht und `wirkstoffe`/`wirkstoffejson` füllt.
- Das Plugin muss installiert sein (Backend `AtcCodesHelper`). Ein fertiges JAR gibt es nicht (die Release-Pipeline
  erzeugt nur Tags) – es muss gebaut werden: JDK 11 + `onkostar-api-2.14.x.jar`. Gradle braucht Internet, das im
  Firmennetz an der Zertifikatsprüfung scheitert. **Offline möglich:** Im Onkostar-Container liegen JDK 11
  (`javac`) und alle Bibliotheken (Spring 4.3.8, Hibernate 4.3.11, Jackson, commons-csv, `onkostar-api-2.14.4.jar`);
  es fehlt nur die Annotation `org.jspecify.annotations.NullMarked` (eine Stelle, als Platzhalter ergänzbar).
- Nebenwirkungen beim Installieren: Das Plugin registriert weitere Analyzer für DNPM-Formulare und eine
  Datenmigration, die nur für `DNPM UF Einzelempfehlung` Revision 273 greift – ohne DNPM-Formulare wirkungslos.
  Lizenz ab 2.2.0: LGPL-3.0.
- **Installiert 03.12.2026:** Nach Netzwechsel regulär mit Gradle gebaut (JDK-11-Container, Onkostar-API 2.14.4, alle
  Tests grün), als `plugins.d/DNPMHelper-2.3.0.jar` eingebunden, Onkostar neu gestartet. Plugin geladen, ATC-Liste
  eingelesen, Migration übersprungen, keine Fehler; Bauanleitung in `plugins.d/README.md`.
- **In NNGM.Systemische Therapie eingebaut (03.12.2026, noch nicht importiert):** Felder `wirkstoffe`, Button
  „Wirkstoffe bearbeiten“ und `wirkstoffejson` hinter „Substanzen“ (Aufbau wie DNPM, Skript unverändert in
  `osc_nngm/skripte/wirkstoff-dialog.js`). Mapping: `therapyName` ← Einträge mit `system = ATC`, `otherTherapyName` ←
  Einträge mit `system = UNREGISTERED`.
- **Getestet 03.12.2026:** Dialog öffnet sich, Suche liefert Osimertinib `L01EB04` (ATC, Version 2026), ein freier Name
  über „Aus Suchfeld hinzufügen“ wird `UNREGISTERED` ohne Code. Gespeichert (Eintrag 38): `wirkstoffe` = Namen je
  Zeile, `wirkstoffejson` = Liste mit Code, Name, System, Version – das ausgeblendete Feld wird mitgespeichert. Zwei
  Stolpersteine: Der Button brauchte `Aktion -1` (die Vorlage hatte 0 = OP-Daten-Dialog), und die geänderte
  Button-Eigenschaft griff erst nach einem Neustart von Onkostar.
- **Restrisiken „unbekannte Wirkstoffe“ (Prüfung 03.12.2026):**
  1. *Doppelte Treffer:* Der Dialog zeigt neben der ATC-Liste auch `OS.Substanzen` – als `UNREGISTERED`, aber mit
     (oft veraltetem) Code. 258 der 273 Einträge gibt es so doppelt, z. B. Erlotinib `L01XE03` (UNREGISTERED) neben
     `L01EB02` (ATC). Wer den falschen Treffer wählt, erzeugt einen „unbekannten“ Wirkstoff, obwohl es einen ATC-Code gibt.
  2. *Gruppencodes:* Wählbar sind auch 1.063 fünfstellige ATC-Gruppen (z. B. `L01EB` „EGFR-Tyrosinkinase-Inhibitoren“).
     Die NDP-ATC-Liste enthält nur Wirkstoffcodes (7-stellig) und Hauptgruppen – eine Gruppe käme als unbekannt an.
  3. *Freitext:* „Aus Suchfeld hinzufügen“ übernimmt jeden Text – Tippfehler, Handelsnamen (z. B. Tagrisso),
     Schemabezeichnungen – als `UNREGISTERED`.
  4. *Mehrere Codes je Wirkstoff:* 708 Namen haben mehrere Wirkstoffcodes (z. B. Bevacizumab `L01FG01` und
     Augenheilkunde `S01LA08`); eine Namenszuordnung beim Export muss das onkologische Kapitel bevorzugen.
  5. *Altdaten und Register:* Bereits erfasste Therapien stehen im Unterformular „Substanzen“ (OS.Substanzen). Die
     oBDS-Registermeldung liest vermutlich weiterhin dieses Unterformular – Doppelerfassung oder Lücke (Frage an
     Hersteller/Projekt).
  6. *Versionsdrift:* ATC-Liste im Plugin (2026) und NDP-Terminologie sind heute identisch; bei künftigen Ständen
     beide vergleichen (Plugin neu bauen).
  Vorschlag Export-Regeln: `ATC` + 7-stellig → `therapyName`; `ATC`-Gruppe, `UNREGISTERED` mit Code und Freitext →
  erst Namensabgleich mit der ATC-Liste (eindeutig bzw. Kapitel L/H/M bevorzugt), sonst `otherTherapyName`; dazu eine
  Plausibilitätsprüfung im Formular, die bei `UNREGISTERED` oder Gruppencodes warnt.

Ungelöst, ohne Gegenstück in OS.Systemische Therapie: therapiefreie Zeit / Best Supportive Care, Therapieempfehlung
(liegt in OS.Tumorkonferenz, kein Verweis), Studie (OS.Studie ohne Register/Studien-ID/Therapiebezug), Off-Label-Use,
Erhaltungstherapie, Datum und Methode (RECIST) des besten Ansprechens. Progresse je Linie zurückgestellt bis zum Bogen
`progressRezidiv` (Kandidat OS.Verlauf + OS.FernmetastaseVerlauf).

</details>

<details>
<summary><b>E-5</b> – Operation → OS.Operative Therapie (Arbeitsstand) (04.11.2026)</summary>

Status: offen – OPS-Ableitung ist eine Vermutung und muss fachlich geprüft werden
Kontext: Bogen `operationTherapy`. Je Operation ein OS.Operative Therapie mit Status = durchgeführt (sonst sind
Intention, OPS und Komplikationen ausgeblendet). Direkt bzw. mit Werteübersetzung: OP-Datum, Intention
(oBDS-Codes), R-Klassifikation (gleiche Codes, andere Schreibweise), Bemerkung.
**Vermutung (nicht geprüft):** Resektionsart, Lymphadenektomie und Lokalisation lassen sich aus den OPS-Codes
im Unterformular OS.OPS ableiten (Code-Liste in `werte-mapping.csv`, abgeleitet aus dem OPS-Katalog 2024):
5-322 Keilresektion/atypisch, 5-323 Segment, 5-324/5-325 Lobektomie/Bilobektomie, 5-327/5-328 Pneumektomie,
Lymphadenektomie bei „mit radikaler Lymphadenektomie“ oder 5-401/5-404, Lokalisation über das OPS-Kapitel.
Metastasenresektion über das Feld „Metastasenresektion“. → **Prüfung durch Kodierung/Chirurgie nötig**,
außerdem jährlicher Abgleich mit neuen OPS-Versionen. Alternative (E-0, Weg 1): eigene nNGM-Felder mit nNGM-Codes.
Offene Fragen:
1. **Seite:** Die Werte passen 1:1 auf „Seite“ (`ADT.Seitenlokalisation`), das Feld ist in OS.Operative Therapie
   aber immer ausgeblendet (Filter `false`). Feld trotzdem nutzen, Seite der Erkrankung übernehmen oder anders?
   *Umgesetzt 11.11.2026:* Im abgeleiteten `NNGM.Operative Therapie` ist „Seite“ eingeblendet (Filter Status = D).
`outcomeDeath` (Ausgang mit Todesfolge, `OS.JaNein`) und die Freitexte „Sonstiges“ (Resektionsart) / „Andere“
(Lokalisation) sind seit 11.11.2026 Zusatzfelder im Kontext von `NNGM.Operative Therapie`. **Entschieden 16.11.2026:** Resektionsart und Lokalisation werden **aus den OPS-Codes abgeleitet**. Ein eigenes
Auswahlfeld „Resektionsart“ mit nNGM-Codes wurde kurz erwogen und wieder verworfen, denn in der nNGM-Excel steht zur
Resektionsart: „Hier ist es besser den Standard zu nehmen (OPS-Codes)“. Auch die Freitexte **„Sonstiges“
(`otherTypeOfResection`) und „Andere“ (`localisationOther`) entfallen als Formularfelder.** Ohne Auslöser waren sie im
Formular missverständlich; „Andere“ wirkte z. B. wie eine Angabe zur Metastasenresektion. Sie werden beim Export aus
dem Klartext der nicht zugeordneten OPS-Codes gefüllt, bei der Lokalisation ggf. auch aus „Lokalisation der
Metastasen“ (VERMUTUNG). Im Formular bleibt nur „Ausgang mit Todesfolge“ (nur bei Status = D). Die
OPS-Code-Zuordnung bleibt eine VERMUTUNG und muss fachlich geprüft werden. Die beiden Spalten im Datenkatalog
`NNGMOperativeTherapie` bleiben nach dem Re-Import ungenutzt stehen; der Import entfernt keine Spalten. Ungelöst bleibt der
Netzwerkstandort.

</details>

<details>
<summary><b>E-6</b> – Strahlentherapie → OS.Strahlentherapie (Arbeitsstand) (04.11.2026)</summary>

Status: offen – Fragen noch nicht gestellt
Kontext: Bogen `radioTherapy`. Je Strahlentherapie ein OS.Strahlentherapie mit Status = durchgeführt, Details im
wiederholbaren Unterformular OS.StrahlentherapieEinzel (je Zielgebiet ein Eintrag mit eigener Dosis). Direkt bzw.
mit Werteübersetzung: Beginn/Ende, Intention (K/P/O/S identisch), Stellung zur OP, Seite, Gesamtdosis, Boost
(J/SIB/SEQ/KON/N identisch), Boostdosis, Ende-Grund (Beendigungsstatus + Abbruchgrund + Unterbrechung), Bemerkung.
**NNGM.Strahlentherapie** (eigenständig, E-0 Weg 1) wurde nach E-8 am 10.11.2026 gelöscht; bei Bedarf als abgeleitetes,
verknüpftes Formular von OS.Strahlentherapie neu erstellen (umgesetzt 11.11.2026; die Testdaten wurden mit dem Formular gelöscht, der verwaiste Datenkatalog ist zu löschen).
Offene Fragen:
1. **Zielgebiet** – *Versuch mit V2 verworfen (13.11.2026):* `OS.StrahlentherapieEinzel.V2` (gleicher Datenkatalog,
   immer sichtbares Feld „oBDS Zielgebiet“) wurde am 11.11. in `NNGM.Strahlentherapie` eingebunden und im Test
   zurückgenommen. V2 ist **keine Nachfolgeversion**, sondern eine kaum gepflegte Parallelvariante (Revision 19 statt
   142). Sie wird von keinem OS-Formular benutzt und hat weder „Umfang der Bestrahlung“, „Ziel“ noch die Boost-Details;
   ihr Boost-Abschnitt fragt die Dosisfelder ein zweites Mal ab. Bestehende Einzelbestrahlungen sind V1-Einträge. Nach
   dem Tausch schlug das Aufklappen fehl (JS-Fehler `SubformConverter.expand`), und die Unterformular-Daten wurden nicht
   gespeichert. Frage bleibt offen; als mögliche Lösung bleibt ein ebenfalls abgeleitetes Unterformular von V1 mit
   eingeblendetem „Zielgebiet LK“ (doppelte Vererbung, ungetestet). Analyse von V1:
   Onkostar hat zwei Felder in OS.StrahlentherapieEinzel (V1):
   - „Zielgebiet“ (Hauptfeld, Katalog `CDA.Zielgebiet Strahlentherapie`, 138 Werte) mit **anderer Codesystematik**
     (1.1 = Hirnschädel, bei oBDS/nNGM 1.1 = Ganzhirn). Eine Übersetzung CDA → oBDS ist in der Datenbank nicht
     hinterlegt – wie Onkostar das für die oBDS-Meldung macht, ist unbekannt (Hersteller/Kollegen fragen).
   - „Zielgebiet LK“ (Mehrfachauswahl, `oBDS.Zielgebiete`): **98 von 99 nNGM-Codes identisch** (nNGM-Code vor dem
     `_`, z. B. `4.10_upperAbdomen` → `4.10`; es fehlt `unknown`), aber nur sichtbar bei „Radiatio
     Lymphknotenregion = ja“ und „Identische Meldung von LK-Bestrahlungen“.
   Welches Feld, und wird eine Übersetzung CDA → nNGM gebraucht?
2. **Mehrere Einzelbestrahlungen:** nNGM hat je Strahlentherapie mehrere Zielgebiete, aber nur eine Einzeldosis,
   eine Seite und einen Boost. Onkostar hat diese Werte je Einzelbestrahlung. Welcher Wert wird gemeldet, wenn
   sie sich unterscheiden?
3. **Einzeldosis (`singleDose`, ungelöst):** nNGM fragt die **Dosis pro Tag**, Onkostar speichert die **Dosis pro
   Fraktion**. Gleich ist das nur bei einer Fraktion pro Tag (Anhaltspunkt: „Konventionelle Fraktionierung“ = ja in
   OS.Strahlentherapie). Bei Hyperfraktionierung (z. B. 2 × 1,5 Gy am Tag = 3 Gy/Tag) ist die Tagesdosis nicht
   ableitbar – die Zahl der Fraktionen pro Tag wird nicht erfasst.
   *Export-Prototyp (19.11.2026):* „Konventionelle Fraktionierung“ ist in OS.Strahlentherapie nur bei Melanom
   eingeblendet und taugt für Lungenkrebs nicht als Anhaltspunkt. Die Dosis pro Tag kommt damit nur aus dem
   nNGM-Zusatzfeld in `NNGM.Strahlentherapie`; reine OS-Strahlentherapien liefern keinen Wert.
Ungelöst ohne Gegenstück: Freitext „Sonstiges“ zur Intention, Netzwerkstandort.

</details>

### Systemische Therapie (`systemicTherapy`)

36 Felder – 32 vorläufig, 4 ungelöst. Entscheidungen: E-4, E-5, E-6.

#### Vorläufig (32)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `systemTherapyLineList/systemTherapyLineListEntry/noTherapyGroup/noTherapy` | Therapiefreie Zeit / Best Supportive Care | Enumeration | ja | C | NNGM.Systemische Therapie → noTherapy (OS.JaNein) | BSC: kein Gegenstück; Erweiterungskatalog des verknüpften Formulars, gebaut 10.11.2026 (E-8); Katalog OS.JaNein statt NNGM.yesNo (Übersetzung beim Export, E-0 11.11.2026) |  |
| `systemTherapyLineList/systemTherapyLineListEntry/noTherapyGroup/noTherapyReason` | Grund für "Therapiefreie Zeit / Best Supportive Care" | Enumeration |  | C | NNGM.Systemische Therapie → noTherapyReason | BSC: kein Gegenstück; Erweiterungskatalog des verknüpften Formulars, gebaut 10.11.2026 (E-8) |  |
| `systemTherapyLineList/systemTherapyLineListEntry/noTherapyGroup/otherNoTherapyReason` | Bitte spezifizieren Sie "Anderer" | FreeText |  | C | NNGM.Systemische Therapie → otherNoTherapyReason | BSC: kein Gegenstück; Erweiterungskatalog des verknüpften Formulars, gebaut 10.11.2026 (E-8) |  |
| `systemTherapyLineList/systemTherapyLineListEntry/noTherapyGroup/noTherapyStart` | Therapiefreie Zeit / Best Supportive Care - Start | MedicalDate |  | C | NNGM.Systemische Therapie → noTherapyStart | BSC: kein Gegenstück; Erweiterungskatalog des verknüpften Formulars, gebaut 10.11.2026 (E-8) |  |
| `systemTherapyLineList/systemTherapyLineListEntry/noTherapyGroup/noTherapyEnde` | Therapiefreie Zeit / Best Supportive Care - Ende | MedicalDate |  | C | NNGM.Systemische Therapie → noTherapyEnde | BSC: kein Gegenstück; Erweiterungskatalog des verknüpften Formulars, gebaut 10.11.2026 (E-8) |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/basedOnRecommendation` | Auf Basis einer Therapieempfehlung durchgeführt | Enumeration |  | C | NNGM.Systemische Therapie → basedOnRecommendation | Therapieempfehlung: Empfehlungen in OS.Tumorkonferenz, kein Verweis aus der Systemtherapie; Erweiterungskatalog des verknüpften Formulars, gebaut 10.11.2026 (E-8) |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/furtherDetails` | Weitere Angaben (Therapieempfehlung) | FreeText |  | C | NNGM.Systemische Therapie → furtherDetails | Therapieempfehlung: kein Gegenstück; Erweiterungskatalog des verknüpften Formulars, gebaut 10.11.2026 (E-8) |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/therapyExecutionCenter` | Durchführende Einrichtung (Therapieempfehlung) | FreeText |  | C | NNGM.Systemische Therapie → therapyExecutionCenter | Therapieempfehlung: kein Gegenstück; Erweiterungskatalog des verknüpften Formulars, gebaut 10.11.2026 (E-8) |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/therapyDate` | Datum (Therapieempfehlung) | MedicalDate |  | C | NNGM.Systemische Therapie → therapyDate | Therapieempfehlung: kein Gegenstück; Erweiterungskatalog des verknüpften Formulars, gebaut 10.11.2026 (E-8) |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/completedTherapyGroup/therapeuticIntention` | Therapeutische Intention | Enumeration |  | B | OS.Systemische Therapie → Intention (OS.Therapieintention) | Linienangabe: bei jedem Schema der Linie, beim Export je Linie zusammengefasst (E-4, Frage Therapielinie offen); Werte siehe werte-mapping.csv |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/completedTherapyGroup/positionSurgicalTherapy` | Stellung zu operativer Therapie | Enumeration |  | B | OS.Systemische Therapie → Relation (CDA.ZeitlicheRelation) | Linienangabe: bei jedem Schema der Linie, beim Export je Linie zusammengefasst (E-4, Frage Therapielinie offen); O/A/N/I/Z/S identisch, T und UKN ohne nNGM-Wert |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/completedTherapyGroup/therapyLine` | Line | Integer |  | C | NNGM.Systemische Therapie → therapyLine | Liniennummer: kein Feld – Zusatzfeld oder Ableitung aus zeitlicher Reihenfolge (E-4); Option E-8: Liniennummer im Erweiterungskatalog (getestet); Erweiterungskatalog des verknüpften Formulars, gebaut 10.11.2026 (E-8) |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/completedTherapyGroup/therapyLineStart` | Beginn der Therapielinie | MedicalDate | ja | D | OS.Systemische Therapie → Beginn (frühester der Linie) | abgeleitet, setzt Linienzuordnung voraus (E-4) |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/completedTherapyGroup/therapyLineEnd` | Ende der Therapielinie | MedicalDate | ja | D | OS.Systemische Therapie → Ende (spätestes der Linie) | abgeleitet, setzt Linienzuordnung voraus (E-4); ongoing = ein Schema ohne Ende |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/completedTherapyGroup/ecogAtStart` | ECOG Performance Status bei Therapiebeginn | Enumeration |  | B | OS.Systemische Therapie → ECOGvorTherapie (ADT.LeistungszustandECOG) | Linienangabe: bei jedem Schema der Linie, beim Export je Linie zusammengefasst (E-4, Frage Therapielinie offen); LOINC → 0–5, unknown → U |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/completedTherapyGroup/offLabelUse` | Off-Label-Use | Enumeration |  | C | NNGM.Systemische Therapie → offLabelUse (OS.JaNein) | Off-Label-Use: kein Feld; Erweiterungskatalog des verknüpften Formulars, gebaut 10.11.2026 (E-8); Katalog OS.JaNein statt NNGM.yesNo (Übersetzung beim Export, E-0 11.11.2026) |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/completedTherapyGroup/therapyLineStudyParticipation` | Therapie innerhalb einer klinischen Studie | Enumeration |  | C | NNGM.Systemische Therapie → therapyLineStudyParticipation (OS.JaNein) | Studie: OS.Studie (Studie, Patientennummer, Aufnahme/Abschluss) ohne Register, Studien-ID und Therapiebezug; Erweiterungskatalog des verknüpften Formulars, gebaut 10.11.2026 (E-8); Katalog OS.JaNein statt NNGM.yesNo (Übersetzung beim Export, E-0 11.11.2026) |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/completedTherapyGroup/therapyLineStudyName` | Studienname / Kurztitel | FreeText |  | C | NNGM.Systemische Therapie → therapyLineStudyName | Studie: siehe therapyLineStudyParticipation; Erweiterungskatalog des verknüpften Formulars, gebaut 10.11.2026 (E-8) |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/completedTherapyGroup/therapyLineStudyRegister` | Studien-Register | Enumeration |  | C | NNGM.Systemische Therapie → therapyLineStudyRegister | Studie: kein Feld; Erweiterungskatalog des verknüpften Formulars, gebaut 10.11.2026 (E-8) |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/completedTherapyGroup/therapyLineStudyId` | Studien-ID | FreeText |  | C | NNGM.Systemische Therapie → therapyLineStudyId | Studie: kein Feld; Erweiterungskatalog des verknüpften Formulars, gebaut 10.11.2026 (E-8) |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/completedTherapyGroup/therapyLineInclusionGeneticVariants` | Einschlusskriterium genetische Variante(n) | FreeText |  | C | NNGM.Systemische Therapie → therapyLineInclusionGeneticVariants | Studie: kein Feld; Erweiterungskatalog des verknüpften Formulars, gebaut 10.11.2026 (E-8) |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/completedTherapyGroup/systemTherapyList/systemTherapyListEntry/therapyName` | Therapieschema | TerminologyMultipleCollection (mehrfach) |  | C | NNGM.Systemische Therapie → wirkstoffejson | Wirkstoffdialog aus dem Plugin DNPMHelper (ATC-Liste 2026, identisch mit der NDP-ATC-Terminologie): Einträge mit system = ATC → therapyName (Code). Ersetzt die Auswahl über OS.Substanzen (veraltete Codes, fehlende Wirkstoffe). Gebaut 03.12.2026, E-4 |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/completedTherapyGroup/systemTherapyList/systemTherapyListEntry/otherTherapyName` | Wirkstoff | FreeText | ja | C | NNGM.Systemische Therapie → wirkstoffejson | Wirkstoffdialog (Plugin DNPMHelper): Einträge mit system = UNREGISTERED (freier Name über „Aus Suchfeld hinzufügen“ oder Eintrag aus OS.Substanzen) → otherTherapyName (Name). Bisheriges Ziel „Substanzen“ war immer ausgeblendet. Gebaut 03.12.2026, E-4 |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/completedTherapyGroup/systemTherapyList/systemTherapyListEntry/therapyStart` | Therapiebeginn | MedicalDate |  | A | OS.Systemische Therapie → Beginn | Prozedurdatum |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/completedTherapyGroup/systemTherapyList/systemTherapyListEntry/therapyEnd` | Therapieende | MedicalDate |  | A | OS.Systemische Therapie → Ende | ongoing → Ende leer |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/completedTherapyGroup/systemTherapyList/systemTherapyListEntry/cyclesCount` | Anzahl der Zyklen | Decimal | (unbek. erlaubt) | A | OS.Systemische Therapie → ZyklenDurchgefuehrt | Onkostar Textfeld, nNGM Decimal |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/completedTherapyGroup/systemTherapyList/systemTherapyListEntry/isMaintainceTherapy` | Ist Erhaltungstherapie | Enumeration |  | C | NNGM.Systemische Therapie → isMaintainceTherapy (OS.JaNeinUnbekannt) | Erhaltungstherapie: kein Feld; Erweiterungskatalog des verknüpften Formulars, gebaut 10.11.2026 (E-8); Katalog OS.JaNeinUnbekannt statt NNGM.yesNoUnknown (Übersetzung beim Export, E-0 11.11.2026) |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/completedTherapyGroup/systemTherapyList/systemTherapyListEntry/therapyEndOrChangeReason` | Grund für Therapieende/Therapiewechsel | Autocomplete (mehrfach) |  | B | OS.Systemische Therapie → Beendigungsstatus + GrundAbbruch + Dosisreduktion + Substanzwechsel (ADT.BeendigungsstatusTherapie / OS.Abbruchgrund) | Werte siehe werte-mapping.csv; nNGM Mehrfachauswahl, Onkostar je ein Wert |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/responseGroup/bestResponse` | Bestes Ansprechen | Enumeration |  | A | OS.Systemische Therapie → Ergebnis (ADT.Gesamtbeurteilung) | Linienangabe: bei jedem Schema der Linie, beim Export je Linie zusammengefasst (E-4, Frage Therapielinie offen); alle 10 Codes identisch (V,T,K,P,D,B,R,Y,U,X) | umbenannt |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/responseGroup/bestResponseDate` | Bestes Ansprechen Datum | MedicalDate |  | C | NNGM.Systemische Therapie → bestResponseDate | Response-Detail: kein Feld; Erweiterungskatalog des verknüpften Formulars, gebaut 10.11.2026 (E-8) |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/responseGroup/assessmentBy` | Beurteilung nach | Enumeration |  | C | NNGM.Systemische Therapie → AssessmentBy | Response-Detail (RECIST/behandelnder Arzt): kein Feld; Erweiterungskatalog des verknüpften Formulars, gebaut 10.11.2026 (E-8) | umbenannt |
| `systemTherapyLineList/systemTherapyLineListEntry/otherInformationGroup/note` | Bemerkungen | FreeText |  | A | OS.Systemische Therapie → Bemerkung | nNGM je Linie, Onkostar je Schema |  |

#### Ungelöst (4)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `systemTherapyLineList/systemTherapyLineListEntry/executionCenter` | Durchführende Einrichtung | NngmNetworkLocation |  | D |  | NngmNetworkLocation – allgemeine Frage Netzwerkpartner |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/completedTherapyGroup/therapyLineDocumentation` | Therapiedokumentation bis | MedicalDate | ja |  | OS.Systemische Therapie → LetzterTherapietag | „Therapiedokumentation bis“ ≠ „Letzter bekannter Therapietag“ – inhaltlich nicht gleich |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/responseGroup/progressList/progressListEntry/progressDate` | Datum des Progresses | MedicalDate | ja | D | OS.Verlauf → Datum (Gesamtbeurteilung = P) | VERMUTUNG, nicht bestätigt: Progress als OS.Verlauf (Gesamtbeurteilung P) mit Unterformular OS.FernmetastaseVerlauf; Zuordnung zur Linie über das Datum (zwischen Linienbeginn und -ende) – progressRezidiv enthält diese Angaben nicht |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/responseGroup/progressList/progressListEntry/metastasisLocalization` | Metastasenlokalisationen | TerminologyMultipleCollection (mehrfach) |  | B | OS.FernmetastaseVerlauf (Unterformular von OS.Verlauf) → ICDO3Lokalisation (ICD-O-3 Lokalisation) | VERMUTUNG, nicht bestätigt: Progress als OS.Verlauf (Gesamtbeurteilung P) mit Unterformular OS.FernmetastaseVerlauf; Zuordnung zur Linie über das Datum (zwischen Linienbeginn und -ende) – progressRezidiv enthält diese Angaben nicht |  |

<details>
<summary>Strukturelemente (11: Listen, Gruppen, Listeneinträge)</summary>

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `systemTherapyLineList` | Systemische Therapielinien | List |  | Struktur |  |  |  |
| `systemTherapyLineList/systemTherapyLineListEntry` | Systemische Therapielinie | ListEntry |  | Struktur |  |  |  |
| `systemTherapyLineList/systemTherapyLineListEntry/noTherapyGroup` | Therapie | FieldGroup |  | Struktur |  |  |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup` | TherapieInformationen | FieldGroup |  | Struktur |  |  |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/completedTherapyGroup` | Durchgeführte Therapie | FieldGroup |  | Struktur |  |  |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/completedTherapyGroup/systemTherapyList` | Therapieschemata | List |  | Struktur |  |  |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/completedTherapyGroup/systemTherapyList/systemTherapyListEntry` | Therapieschema | ListEntry |  | Struktur |  |  |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/responseGroup` | Response | FieldGroup |  | Struktur |  |  |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/responseGroup/progressList` | Progresse | List |  | Struktur |  |  |  |
| `systemTherapyLineList/systemTherapyLineListEntry/informationGroup/responseGroup/progressList/progressListEntry` | Progress innerhalb dieser Line | ListEntry |  | Struktur |  |  |  |
| `systemTherapyLineList/systemTherapyLineListEntry/otherInformationGroup` | Sonstiges | FieldGroup |  | Struktur |  |  |  |

</details>

#### Werteübersetzungen

**`systemTherapyLineList/systemTherapyLineListEntry/noTherapyGroup/noTherapy`** – Therapiefreie Zeit / Best Supportive Care

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| yes | Ja | OS.JaNein |  | 1 | Ja | bestätigt | Export-Übersetzung |
| no | Nein | OS.JaNein |  | 0 | Nein | bestätigt | Export-Übersetzung |

**`systemTherapyLineList/systemTherapyLineListEntry/informationGroup/completedTherapyGroup/therapeuticIntention`** – Therapeutische Intention

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| curative | K = kurativ | OS.Therapieintention |  | K | Kurativ | vorläufig |  |
| palliative | P = palliativ | OS.Therapieintention |  | P | Palliativ | vorläufig |  |
| other | S = Sonstiges | OS.Therapieintention |  | S | Sonstige | vorläufig |  |
| noInformation | X = keine Angabe | OS.Therapieintention |  | UNK | Unbekannt | vorläufig | Version 3 hat kein X |
|  |  | OS.Therapieintention |  | O | lokal kurativ bei Oligometastasierung | ungelöst | Export: curative oder other? |
| other | S = Sonstiges | OS.Therapieintention |  | PRO, D, R | Prophylaktisch, Diagnostisch, Revision/Komplikation | vorläufig | nur Export-Richtung |

**`systemTherapyLineList/systemTherapyLineListEntry/informationGroup/completedTherapyGroup/positionSurgicalTherapy`** – Stellung zu operativer Therapie

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| unrelated | O = ohne Bezug zu einer operativen Therapie | CDA.ZeitlicheRelation |  | O | Ohne Bezug zu OP | vorläufig |  |
| adjuvant | A = adjuvant | CDA.ZeitlicheRelation |  | A | Adjuvant | vorläufig |  |
| neoadjuvant | N = neoadjuvant | CDA.ZeitlicheRelation |  | N | Neoadjuvant | vorläufig |  |
| intraoperative | I = intraoperativ | CDA.ZeitlicheRelation |  | I | Intraoperativ | vorläufig |  |
| additive | Z = additiv | CDA.ZeitlicheRelation |  | Z | Additiv | vorläufig |  |
| other | S = Sonstiges | CDA.ZeitlicheRelation |  | S | Sonstiges | vorläufig |  |
|  |  | CDA.ZeitlicheRelation |  | T | Alleinige Therapie | ungelöst | kein nNGM-Wert |
|  |  | CDA.ZeitlicheRelation |  | UKN | Unbekannt | ungelöst | kein nNGM-Wert |

**`systemTherapyLineList/systemTherapyLineListEntry/informationGroup/completedTherapyGroup/ecogAtStart`** – ECOG Performance Status bei Therapiebeginn

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| LA9622-7 | ECOG 0 | ADT.LeistungszustandECOG |  | 0 | 0 | bestätigt |  |
| LA9623-5 | ECOG 1 | ADT.LeistungszustandECOG |  | 1 | 1 | bestätigt |  |
| LA9624-3 | ECOG 2 | ADT.LeistungszustandECOG |  | 2 | 2 | bestätigt |  |
| LA9625-0 | ECOG 3 | ADT.LeistungszustandECOG |  | 3 | 3 | bestätigt |  |
| LA9626-8 | ECOG 4 | ADT.LeistungszustandECOG |  | 4 | 4 | bestätigt |  |
| LA9627-6 | ECOG 5 | ADT.LeistungszustandECOG |  | 5 | 5 | bestätigt |  |
| unknown | Unbekannt | ADT.LeistungszustandECOG |  | U | Unbekannt | bestätigt |  |

**`systemTherapyLineList/systemTherapyLineListEntry/informationGroup/completedTherapyGroup/offLabelUse`** – Off-Label-Use

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| yes | Ja | OS.JaNein |  | 1 | Ja | bestätigt | Export-Übersetzung |
| no | Nein | OS.JaNein |  | 0 | Nein | bestätigt | Export-Übersetzung |

**`systemTherapyLineList/systemTherapyLineListEntry/informationGroup/completedTherapyGroup/therapyLineStudyParticipation`** – Therapie innerhalb einer klinischen Studie

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| yes | Ja | OS.JaNein |  | 1 | Ja | bestätigt | Export-Übersetzung |
| no | Nein | OS.JaNein |  | 0 | Nein | bestätigt | Export-Übersetzung |

**`systemTherapyLineList/systemTherapyLineListEntry/informationGroup/completedTherapyGroup/systemTherapyList/systemTherapyListEntry/isMaintainceTherapy`** – Ist Erhaltungstherapie

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| yes | Ja | OS.JaNeinUnbekannt |  | 1 | Ja | bestätigt | Export-Übersetzung |
| no | Nein | OS.JaNeinUnbekannt |  | 0 | Nein | bestätigt | Export-Übersetzung |
| unknown | Unbekannt | OS.JaNeinUnbekannt |  | 9 | Unbekannt | bestätigt | Export-Übersetzung |

**`systemTherapyLineList/systemTherapyLineListEntry/informationGroup/completedTherapyGroup/systemTherapyList/systemTherapyListEntry/therapyEndOrChangeReason`** – Grund für Therapieende/Therapiewechsel

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| regularEnd | E = reguläres Ende | ADT.BeendigungsstatusTherapie / OS.Abbruchgrund |  | Beendigungsstatus=E |  | vorläufig |  |
| regularEndWithDoseReduction | R = reguläres Ende mit Dosisreduktion | ADT.BeendigungsstatusTherapie / OS.Abbruchgrund |  | Beendigungsstatus=E, Dosisreduktion=J |  | vorläufig |  |
| regularEndWithSubstanceChange | W = reguläres Ende mit Substanzwechsel | ADT.BeendigungsstatusTherapie / OS.Abbruchgrund |  | Beendigungsstatus=E, Substanzwechsel=J |  | vorläufig |  |
| discontinuationSideEffects | A = Abbruch wegen Nebenwirkungen | ADT.BeendigungsstatusTherapie / OS.Abbruchgrund |  | Beendigungsstatus=A, GrundAbbruch=A |  | vorläufig |  |
| discontinuationProgress | P = Abbruch wegen Progress | ADT.BeendigungsstatusTherapie / OS.Abbruchgrund |  | Beendigungsstatus=A, GrundAbbruch=P |  | vorläufig |  |
| discontinuationOther | S = Abbruch aus sonstigen Gründen | ADT.BeendigungsstatusTherapie / OS.Abbruchgrund |  | Beendigungsstatus=A, GrundAbbruch=M oder S |  | vorläufig |  |
| patientRefusal | V = Patient verweigert weitere Therapie | ADT.BeendigungsstatusTherapie / OS.Abbruchgrund |  | Beendigungsstatus=A, GrundAbbruch=V |  | vorläufig |  |
| patientDeceased | T = Patient verstorben | ADT.BeendigungsstatusTherapie / OS.Abbruchgrund |  | Beendigungsstatus=A, GrundAbbruch=T |  | vorläufig |  |
| unknown | U = unbekannt | ADT.BeendigungsstatusTherapie / OS.Abbruchgrund |  | Beendigungsstatus=U |  | vorläufig |  |

**`systemTherapyLineList/systemTherapyLineListEntry/informationGroup/responseGroup/bestResponse`** – Bestes Ansprechen

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| * | (Regel) | ADT.Gesamtbeurteilung |  | * identisch (V,T,K,P,D,B,R,Y,U,X) |  | bestätigt |  |

### Operation (`operationTherapy`)

12 Felder – 11 vorläufig, 1 ungelöst. Entscheidungen: E-4, E-5, E-6.

#### Vorläufig (11)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `operationList/operationListEntry/executionGroup/executionDate` | Operationsdatum | MedicalDate | ja | A | OS.Operative Therapie → OPDatum | OP-Datum |  |
| `operationList/operationListEntry/informationGroup/operationIntention` | Operative Intention | Enumeration |  | B | OS.Operative Therapie → Intention (OS.Therapieintention) | K/P/D/R/S identisch, X → UNK; Werte siehe werte-mapping.csv |  |
| `operationList/operationListEntry/informationGroup/typeOfResection` | Art der Resektion | Autocomplete (mehrfach) |  | D | OS.OPS (Unterformular von OS.Operative Therapie) → OPSCode (OPS) | VERMUTUNG, muss fachlich geprüft werden (Kodierung/Chirurgie): abgeleitet aus OPS-Codes (E-5) Alternative eigenes nNGM-Feld am 16.11.2026 verworfen: nNGM-Excel sagt „Hier ist es besser den Standard zu nehmen (OPS-Codes)“ Metastasenresektion über Feld „Metastasenresektion“ = ja |  |
| `operationList/operationListEntry/informationGroup/otherTypeOfResection` | Bitte spezifizieren Sie "Sonstiges" | FreeText |  | D | OS.OPS (Unterformular von OS.Operative Therapie) → OPSCode (OPS) | VERMUTUNG, muss fachlich geprüft werden: beim Export aus dem Klartext der OPS-Codes, die keiner nNGM-Resektionsart zugeordnet sind (Resektionsart = Sonstiges); kein eigenes Feld (Entscheidung 16.11.2026, E-5) |  |
| `operationList/operationListEntry/informationGroup/resectionStatus` | Resektionsstatus | Enumeration |  | B | OS.Operative Therapie → RKlassifikation (OS.R-Klassifikation) | Codes gleich bis auf Schreibweise; R0a/R0b/R2a/R2b → R0/R2; sichtbar nur bei Tumorresektion oder Metastasenresektion |  |
| `operationList/operationListEntry/informationGroup/outcomeDeath` | Ausgang mit Todesfolge | Enumeration |  | C | NNGM.Operative Therapie (verknüpft mit OS.Operative Therapie) → outcomeDeath (OS.JaNein) | eigenes Feld im Erweiterungskatalog (OS.JaNein, Übersetzung beim Export), im Formular hinter „Komplikationen aufgetreten“; gebaut 11.11.2026 |  |
| `operationList/operationListEntry/localisationGroup/localisation` | Lokalisation | Enumeration |  | D | OS.OPS (Unterformular von OS.Operative Therapie) → OPSCode (OPS) | VERMUTUNG, muss fachlich geprüft werden (Kodierung/Chirurgie): abgeleitet aus OPS-Codes (E-5); Alternative: eigenes nNGM-Feld mit nNGM-Codes (E-0, Weg 1); OPS-Kapitel 5-32x Lunge, 5-50x Leber, 5-01x Gehirn, 5-07x Nebenniere; bei Metastasenresektion auch „befallene Organe“ (PUL/HEP/BRA/ADR/OTH) |  |
| `operationList/operationListEntry/localisationGroup/localisationOther` | Andere | FreeText |  | D | OS.OPS (Unterformular von OS.Operative Therapie) → OPSCode (OPS) | VERMUTUNG, muss fachlich geprüft werden: beim Export aus dem Klartext der OPS-Codes außerhalb Lunge/Leber/Gehirn/Nebenniere bzw. aus „Lokalisation der Metastasen“; kein eigenes Feld (Entscheidung 16.11.2026, E-5) |  |
| `operationList/operationListEntry/localisationGroup/sideLocalisation` | Seitenlokalisation | Enumeration |  | B | NNGM.Operative Therapie (verknüpft mit OS.Operative Therapie) → Seite (ADT.Seitenlokalisation) | Werte identisch (B/L/R/U); OS-Feld „Seite“ im abgeleiteten Formular eingeblendet (Filter Status=D statt false, osFilter); gebaut 11.11.2026 |  |
| `operationList/operationListEntry/ectomyGroup/lymphadenectomy` | Lymphadenektomie | Enumeration |  | D | OS.OPS (Unterformular von OS.Operative Therapie) → OPSCode (OPS) | VERMUTUNG, muss fachlich geprüft werden (Kodierung/Chirurgie): abgeleitet aus OPS-Codes (E-5); Alternative: eigenes nNGM-Feld mit nNGM-Codes (E-0, Weg 1); ja bei OPS „mit radikaler Lymphadenektomie“ oder 5-401/5-404; Feld „Lymphonodektomie“ nur für CH sichtbar; Option E-8: Feld „Lymphonodektomie“ im abgeleiteten Formular einblenden statt OPS-Ableitung |  |
| `operationList/operationListEntry/otherInformationGroup/note` | Bemerkungen | FreeText |  | A | OS.Operative Therapie → Bemerkung |  |  |

#### Ungelöst (1)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `operationList/operationListEntry/executionGroup/executionCenter` | Durchführende Einrichtung | NngmNetworkLocation |  | D |  | NngmNetworkLocation – allgemeine Frage Netzwerkpartner |  |

<details>
<summary>Strukturelemente (7: Listen, Gruppen, Listeneinträge)</summary>

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `operationList` | Operationen | List |  | Struktur |  |  |  |
| `operationList/operationListEntry` | Operation | ListEntry |  | Struktur |  |  |  |
| `operationList/operationListEntry/executionGroup` | Durchführung | FieldGroup |  | Struktur |  |  |  |
| `operationList/operationListEntry/informationGroup` | Operationsmerkmale | FieldGroup |  | Struktur |  |  |  |
| `operationList/operationListEntry/localisationGroup` | Lokalisation | FieldGroup |  | Struktur |  |  |  |
| `operationList/operationListEntry/ectomyGroup` | Ektomie | FieldGroup |  | Struktur |  |  |  |
| `operationList/operationListEntry/otherInformationGroup` | Sonstiges | FieldGroup |  | Struktur |  |  |  |

</details>

#### Werteübersetzungen

**`operationList/operationListEntry/informationGroup/operationIntention`** – Operative Intention

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| curative | K = kurativ | OS.Therapieintention |  | K | Kurativ | vorläufig |  |
| palliative | P = palliativ | OS.Therapieintention |  | P | Palliativ | vorläufig |  |
| diagnostic | D = diagnostisch | OS.Therapieintention |  | D | Diagnostisch | vorläufig |  |
| revisionOrcomplication | R = Revision/Komplikation | OS.Therapieintention |  | R | Revision/Komplikation | vorläufig |  |
| other | S = Sonstiges | OS.Therapieintention |  | S | Sonstige | vorläufig |  |
| missingInformation | X = fehlende Angabe | OS.Therapieintention |  | UNK | Unbekannt | vorläufig | Version 3 hat kein X |
|  |  | OS.Therapieintention |  | O | lokal kurativ bei Oligometastasierung | ungelöst | Export: curative oder other? |
| other | S = Sonstiges | OS.Therapieintention |  | PRO | Prophylaktisch | vorläufig | nur Export-Richtung |

**`operationList/operationListEntry/informationGroup/typeOfResection`** – Art der Resektion

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| wedgeResection | Keilresektion | OPS |  | 5-322.d, 5-322.e, 5-322.g, 5-322.h (übrige 5-322 atypische Resektion?) |  | vorläufig | VERMUTUNG – Code-Liste muss fachlich geprüft werden |
| segmentalResection | Segmentresektion | OPS |  | 5-323.* |  | vorläufig | VERMUTUNG – Code-Liste muss fachlich geprüft werden |
| lobectomy | Lobektomie | OPS |  | 5-324.6, 5-324.7, 5-324.a, 5-324.b, 5-325.0–5-325.4 |  | vorläufig | VERMUTUNG – Code-Liste muss fachlich geprüft werden |
| bilobectomy | Bilobektomie | OPS |  | 5-324.2, 5-324.3, 5-324.8, 5-324.9, 5-325.5–5-325.9 |  | vorläufig | VERMUTUNG – Code-Liste muss fachlich geprüft werden |
| pneumectomy | Pneumektomie | OPS |  | 5-327.*, 5-328.* |  | vorläufig | VERMUTUNG – Code-Liste muss fachlich geprüft werden |
| metastasectomy | Metastasenresektion | OPS |  | Feld Metastasenresektion = 1 |  | vorläufig | VERMUTUNG – Code-Liste muss fachlich geprüft werden |
| other | Sonstiges | OPS |  | andere OPS |  | vorläufig | VERMUTUNG – Code-Liste muss fachlich geprüft werden |
| unknown | Unbekannt | OPS |  | kein OPS |  | vorläufig | VERMUTUNG – Code-Liste muss fachlich geprüft werden |

**`operationList/operationListEntry/informationGroup/resectionStatus`** – Resektionsstatus

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| r0 | R0 | OS.R-Klassifikation |  | R0, R0a, R0b | R0 | vorläufig |  |
| r1 | R1 | OS.R-Klassifikation |  | R1 | R1 | vorläufig |  |
| r2 | R2 | OS.R-Klassifikation |  | R2, R2a, R2b | R2 | vorläufig |  |
| r1Is | R1 (is) | OS.R-Klassifikation |  | R1(is) | R1(is) | vorläufig |  |
| r1Cy+ | R1 (cy+) | OS.R-Klassifikation |  | R1(cy+) | R1(cy+) | vorläufig |  |
| rx | RX | OS.R-Klassifikation |  | RX | RX | vorläufig |  |
| u | U = nicht bekannt | OS.R-Klassifikation |  | U | Unbekannt | vorläufig |  |

**`operationList/operationListEntry/informationGroup/outcomeDeath`** – Ausgang mit Todesfolge

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| yes | Ja | OS.JaNein |  | 1 | Ja | bestätigt | Export-Übersetzung |
| no | Nein | OS.JaNein |  | 0 | Nein | bestätigt | Export-Übersetzung |

**`operationList/operationListEntry/localisationGroup/sideLocalisation`** – Seitenlokalisation

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| B | beiderseits | ADT.Seitenlokalisation |  | B | Beidseitig | vorläufig | OS-Feld Seite im abgeleiteten Formular eingeblendet (E-5) |
| L | links | ADT.Seitenlokalisation |  | L | Links | vorläufig |  |
| R | rechts | ADT.Seitenlokalisation |  | R | Rechts | vorläufig |  |
| unknown | Unbekannt | ADT.Seitenlokalisation |  | U | Unbekannt | vorläufig |  |
|  |  | ADT.Seitenlokalisation |  | M, T | Mittellinie, Trifft nicht zu | vorläufig | kein nNGM-Wert |

### Strahlentherapie (`radioTherapy`)

15 Felder – 13 vorläufig, 2 ungelöst. Entscheidungen: E-4, E-5, E-6.

#### Vorläufig (13)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `radiotherapyList/radiotherapyListEntry/executionGroup/therapyStart` | Therapiebeginn | MedicalDate | ja | A | OS.Strahlentherapie → Beginn |  |  |
| `radiotherapyList/radiotherapyListEntry/executionGroup/therapyEnd` | Therapieende | MedicalDate | ja | A | OS.Strahlentherapie → Ende | ongoing → Ende leer |  |
| `radiotherapyList/radiotherapyListEntry/informationGroup/radiationTargetSide` | Seite Zielgebiet | Enumeration |  | A | OS.StrahlentherapieEinzel (Unterformular von OS.Strahlentherapie) → Seite (ADT.Seitenlokalisation) | L/R/B/M/U/T identisch; mehrere Einzelbestrahlungen mit unterschiedlichen Werten: welcher wird gemeldet? (E-6) |  |
| `radiotherapyList/radiotherapyListEntry/informationGroup/therapeuticIntention` | Intention der Strahlentherapie | Enumeration |  | B | OS.Strahlentherapie → Intention (OS.Therapieintention) | K/P/O/S identisch, X → UNK |  |
| `radiotherapyList/radiotherapyListEntry/informationGroup/otherTherapeuticIntention` | Sonstiges | FreeText |  | C | NNGM.Strahlentherapie (verknüpft mit OS.Strahlentherapie) → otherTherapeuticIntention | Freitext „Sonstiges“ im Erweiterungskatalog, sichtbar bei OS-Intention = S; gebaut 11.11.2026 |  |
| `radiotherapyList/radiotherapyListEntry/informationGroup/positionSurgicalTherapy` | Stellung zu operativer Therapie | Enumeration |  | B | OS.Strahlentherapie → Relation (CDA.ZeitlicheRelation) | O/A/N/I/Z/S identisch, T und UKN ohne nNGM-Wert |  |
| `radiotherapyList/radiotherapyListEntry/doseGroup/singleDose` | Einzeldosis pro Tag | Decimal |  | C | NNGM.Strahlentherapie (verknüpft mit OS.Strahlentherapie) → singleDose | Einzeldosis pro Tag als eigenes Feld im Erweiterungskatalog (löst pro Tag vs. pro Fraktion, E-6); gebaut 11.11.2026 |  |
| `radiotherapyList/radiotherapyListEntry/doseGroup/totalDose` | Gesamtdosis | Decimal |  | A | OS.Strahlentherapie → Gesamtdosis | Gesamtdosis (Gy); alternativ je Einzelbestrahlung „Gesamtdosis incl. Boost“ |  |
| `radiotherapyList/radiotherapyListEntry/boostGroup/boostExecuted` | Boost durchgeführt | Enumeration |  | A | OS.StrahlentherapieEinzel (Unterformular von OS.Strahlentherapie) → BoostBestrahlung (OS.ST.Boost) | J/SIB/SEQ/KON/N identisch; mehrere Einzelbestrahlungen mit unterschiedlichen Werten: welcher wird gemeldet? (E-6) |  |
| `radiotherapyList/radiotherapyListEntry/boostGroup/boostDoseInTotalDose` | Boostdosis in Gesamtdosis enthalten | Enumeration |  | D | OS.StrahlentherapieEinzel (Unterformular von OS.Strahlentherapie) → Gesamtdosis / DosisAppliziert | abgeleitet: Onkostar trennt „Dosis appliziert ohne Boost“ und „Gesamtdosis incl. Boost“ – hängt daran, welche Dosis als totalDose exportiert wird |  |
| `radiotherapyList/radiotherapyListEntry/boostGroup/boostDose` | Boostdosis | Decimal |  | A | OS.StrahlentherapieEinzel (Unterformular von OS.Strahlentherapie) → DosisBoostAppliziert | mehrere Einzelbestrahlungen mit unterschiedlichen Werten: welcher wird gemeldet? (E-6) |  |
| `radiotherapyList/radiotherapyListEntry/therapyEndGroup/endOfRadiotherapy` | Ende der Bestrahlung | Autocomplete |  | B | OS.Strahlentherapie → Beendigungsstatus + GrundAbbruch + Unterbrechung (ADT.BeendigungsstatusTherapie / OS.Abbruchgrund) | Werte siehe werte-mapping.csv; F: nNGM > 3 Kalendertage, Onkostar > 3 Werktage |  |
| `radiotherapyList/radiotherapyListEntry/otherInformationGroup/note` | Bemerkungen | FreeText |  | A | OS.Strahlentherapie → Bemerkung |  |  |

#### Ungelöst (2)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `radiotherapyList/radiotherapyListEntry/executionGroup/executionCenter` | Durchführende Einrichtung | NngmNetworkLocation |  | D |  | NngmNetworkLocation – allgemeine Frage Netzwerkpartner |  |
| `radiotherapyList/radiotherapyListEntry/informationGroup/radiationTarget` | Zielgebiet | Autocomplete |  | B | OS.StrahlentherapieEinzel (Unterformular von OS.Strahlentherapie) → ZielgebietLK (oBDS.Zielgebiete) | Hauptfeld „Zielgebiet“ hat andere Codesystematik (CDA); „Zielgebiet LK“ (oBDS.Zielgebiete, 98/99 Codes identisch) nur bei LK-Bestrahlung sichtbar. Versuch mit OS.StrahlentherapieEinzel.V2 (Feld oBDSZielgebiet) am 13.11.2026 verworfen: V2 ist eine kaum gepflegte Parallelvariante ohne oBDS-Felder und brach das Speichern bestehender Einträge (E-6) |  |

<details>
<summary>Strukturelemente (8: Listen, Gruppen, Listeneinträge)</summary>

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `radiotherapyList` | Strahlentherapien | List |  | Struktur |  |  |  |
| `radiotherapyList/radiotherapyListEntry` | Strahlentherapie | ListEntry |  | Struktur |  |  |  |
| `radiotherapyList/radiotherapyListEntry/executionGroup` | Durchführung | FieldGroup |  | Struktur |  |  |  |
| `radiotherapyList/radiotherapyListEntry/informationGroup` | Therapiemerkmale | FieldGroup |  | Struktur |  |  |  |
| `radiotherapyList/radiotherapyListEntry/doseGroup` | Dosis | FieldGroup |  | Struktur |  |  |  |
| `radiotherapyList/radiotherapyListEntry/boostGroup` | Boost | FieldGroup |  | Struktur |  |  |  |
| `radiotherapyList/radiotherapyListEntry/therapyEndGroup` | Ende der Therapie | FieldGroup |  | Struktur |  |  |  |
| `radiotherapyList/radiotherapyListEntry/otherInformationGroup` | Sonstiges | FieldGroup |  | Struktur |  |  |  |

</details>

#### Werteübersetzungen

**`radiotherapyList/radiotherapyListEntry/informationGroup/radiationTarget`** – Zielgebiet

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| * | (Regel) | oBDS.Zielgebiete |  | Code vor „_“ (z. B. 4.10_upperAbdomen → 4.10) |  | ungelöst | gilt für ein Feld mit oBDS.Zielgebiete (z. B. ZielgebietLK) |
| unknown | Unbekannt | oBDS.Zielgebiete |  |  |  | ungelöst | nicht in oBDS.Zielgebiete |

**`radiotherapyList/radiotherapyListEntry/informationGroup/radiationTargetSide`** – Seite Zielgebiet

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| left | L = links | ADT.Seitenlokalisation |  | L | Links | vorläufig |  |
| right | R = rechts | ADT.Seitenlokalisation |  | R | Rechts | vorläufig |  |
| both | B = beidseits | ADT.Seitenlokalisation |  | B | Beidseitig | vorläufig |  |
| middle | M = mittig | ADT.Seitenlokalisation |  | M | Mittellinie | vorläufig |  |
| unknown | U = unbekannt | ADT.Seitenlokalisation |  | U | Unbekannt | vorläufig |  |
| notApplicable | T = trifft nicht zu | ADT.Seitenlokalisation |  | T | Trifft nicht zu | vorläufig |  |

**`radiotherapyList/radiotherapyListEntry/informationGroup/therapeuticIntention`** – Intention der Strahlentherapie

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| curative | K = kurativ | OS.Therapieintention |  | K | Kurativ | vorläufig |  |
| palliative | P = palliativ | OS.Therapieintention |  | P | Palliativ | vorläufig |  |
| locallyCurativeOrDefinitive | O = lokal kurativ bei Oligometastasierung / definitiv | OS.Therapieintention |  | O | lokal kurativ bei Oligometastasierung | vorläufig |  |
| other | S = Sonstiges | OS.Therapieintention |  | S | Sonstige | vorläufig |  |
| missingInformation | X = keine Angabe | OS.Therapieintention |  | UNK | Unbekannt | vorläufig | Version 3 hat kein X |
| other | S = Sonstiges | OS.Therapieintention |  | PRO, D, R | Prophylaktisch, Diagnostisch, Revision/Komplikation | vorläufig | nur Export-Richtung |

**`radiotherapyList/radiotherapyListEntry/informationGroup/positionSurgicalTherapy`** – Stellung zu operativer Therapie

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| * | (Regel) | CDA.ZeitlicheRelation |  | O/A/N/I/Z/S identisch |  | vorläufig | wie systemicTherapy |
|  |  | CDA.ZeitlicheRelation |  | T, UKN | Alleinige Therapie, Unbekannt | ungelöst | kein nNGM-Wert |

**`radiotherapyList/radiotherapyListEntry/boostGroup/boostExecuted`** – Boost durchgeführt

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| yes | J = ja, mit Boost o. n. A. | OS.ST.Boost |  | J | ja, mit Boost o. n. A. | vorläufig |  |
| simultaneousIntegrated | SIB | OS.ST.Boost |  | SIB | simultan integrierter Boost | vorläufig |  |
| sequentialBoost | SEQ | OS.ST.Boost |  | SEQ | sequentieller Boost | vorläufig |  |
| concomitantBoost | KON | OS.ST.Boost |  | KON | konkomitanter Boost | vorläufig |  |
| no | N = nein, ohne Boost | OS.ST.Boost |  | N | nein, ohne Boost | vorläufig |  |

**`radiotherapyList/radiotherapyListEntry/therapyEndGroup/endOfRadiotherapy`** – Ende der Bestrahlung

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| regularEnd | E = reguläres Ende | ADT.BeendigungsstatusTherapie / OS.Abbruchgrund |  | Beendigungsstatus=E |  | vorläufig |  |
| targetReachedWithInterruption | F = Zieldosis erreicht mit Unterbrechung > 3 Kalendertage | ADT.BeendigungsstatusTherapie / OS.Abbruchgrund |  | Beendigungsstatus=E, Unterbrechung=J |  | vorläufig | Onkostar: > 3 Werktage |
| discontinuationSideEffects | A = Abbruch wegen Nebenwirkungen | ADT.BeendigungsstatusTherapie / OS.Abbruchgrund |  | Beendigungsstatus=A, GrundAbbruch=A |  | vorläufig |  |
| discontinuationProgress | P = Abbruch wegen Progress | ADT.BeendigungsstatusTherapie / OS.Abbruchgrund |  | Beendigungsstatus=A, GrundAbbruch=P |  | vorläufig |  |
| discontinuationOther | S = Abbruch aus sonstigen Gründen | ADT.BeendigungsstatusTherapie / OS.Abbruchgrund |  | Beendigungsstatus=A, GrundAbbruch=M oder S |  | vorläufig |  |
| patientRefusal | V = Patient verweigert weitere Therapie | ADT.BeendigungsstatusTherapie / OS.Abbruchgrund |  | Beendigungsstatus=A, GrundAbbruch=V |  | vorläufig |  |
| patientDeceased | T = Patient verstorben | ADT.BeendigungsstatusTherapie / OS.Abbruchgrund |  | Beendigungsstatus=A, GrundAbbruch=T |  | vorläufig |  |
| unknown | U = unbekannt | ADT.BeendigungsstatusTherapie / OS.Abbruchgrund |  | Beendigungsstatus=U |  | vorläufig |  |

## Molekularpathologie

<details>
<summary><b>E-9</b> – Rezidiv/Progress und Resistenztestungen (Arbeitsstand) (09.11.2026)</summary>

Status: offen – Fragen noch nicht gestellt
Kontext: Bogen `progressRezidiv` – je Rezidiv/Progress-Ereignis (Datum, ja/nein) Resistenztestungen für 11 Gene
(ALK, BRAF, EGFR, FGFR, KRAS, MET, NTRK1–3, RET, ROS1) mit Datum, durchgeführten Panels/Tests, Exon/HGVS c./p. bzw.
Fusionspartner und den früheren TKI-Therapien. Enthält **keine** Metastasen-Lokalisationen.
Arbeitsstand:
- Ereignis → **OS.Verlauf** (Datum) bzw. abgeleitetes `NNGM.Verlauf` (E-8). Für „Rezidiv/Progress ja/nein“ gibt es
  in OS.Verlauf kein eigenes Feld; die Angabe steckt in der **Gesamtbeurteilung** (`ADT.Gesamtbeurteilung`,
  10 Werte, darunter P = Progression und Y = Rezidiv). Zwei Varianten, Entscheidung offen:
  | | A) Gesamtbeurteilung nutzen | B) eigenes Ja/Nein-Feld |
  |---|---|---|
  | Erfassung | Gesamtbeurteilung (10 Werte) | `rezidivProgress` mit `NNGM.yesNo` im Erweiterungskatalog |
  | Export | P oder Y → yes, sonst no | 1:1 |
  | Progression/Rezidiv unterscheidbar | ja | nein |
  | Doppelerfassung | keine (Gesamtbeurteilung wird für die Registermeldung ohnehin erfasst) | ja, wenn der Verlauf auch fürs Register dokumentiert wird |
  Variante B2: Gesamtbeurteilung im abgeleiteten Formular auf P und Y beschränken (z. B. Kategorienfilter) –
  Unterscheidung bleibt, nur zwei Auswahlwerte; Machbarkeit ohne Änderung am OS-Katalog ungeprüft.
- Resistenztestung → **OS.Molekulargenetik** (Befunddatum, Panel/Analysemethode) + je Gen ein Unterformular
  **OS.Molekulargenetische Untersuchung** (Gen, Exon, cDNA c., Protein p., fusioniertes Gen). Alle 11 Gene sind im
  Katalog `OS.Molekulargenetik`; nNGM „FGFR“ ist dort aber nur als FGFR1/2/3 vorhanden.
- Panels/Tests: **unvollständig** – `OS.MolDiag.Panels` kennt 3 Panels, nNGM rund 15 plus FISH-Tests; nNGM-Liste als
  Katalog im Erweiterungskatalog vorgemerkt (E-8).
Ideen / Vorschläge:
- **Zuordnung Resistenztestung ↔ Ereignis:** über das Datum ableiten (letztes Rezidiv/Progress-Ereignis vor der
  Testung) oder im abgeleiteten `NNGM.Molekulargenetik` ein Formularverweis auf den OS.Verlauf (E-8).
Offene Fragen:
1. **Frühere TKI-Therapien** je Resistenztestung: nNGM liefert sie als Namen aus einer eigenen Liste (129 Werte,
   auch Kombinationen wie „Carboplatin/Pemetrexed/Pembrolizumab“), nicht als ATC-Codes. Aus den dokumentierten
   OS.Systemische Therapie-Einträgen ableiten (Übersetzung ATC-Substanzen → nNGM-Name nötig, hängt am veralteten
   Substanzkatalog, E-4) oder eigenes Feld mit nNGM-Katalog (Doppelerfassung)?
2. **FGFR:** Welches FGFR-Gen meint nNGM (FGFR1, FGFR2 oder FGFR3)?
3. **Assay (Freitext)** bei den Amplifikationstests in `resistanceTesting`: Bemerkung der molekulargenetischen
   Untersuchung oder eigenes Feld im Erweiterungskatalog (E-8)?

4. **NGS-Sequenzer** (`lungPanel`, Freitext): Onkostar-Katalog `OS.MolDiag.Sequenziergerät` ist in der Instanz leer
   (Standortpflege) – Katalog pflegen oder Freitext im Erweiterungskatalog? (ungelöst)
5. **nNGM-Panelliste** (`ngsDnaPanel`): Werteliste steht weder im Schema noch in der Excel-Datei → bei nNGM anfragen
   (gehört zur Grundsatzfrage „nNGM-Terminologien“); `OS.MolDiag.Panels` kennt nur 3 Panels → unvollständig.

**Bogen `lungPanel`** (je Befund): Panel-Ebene → OS.Molekulargenetik (Befunddatum, Panel, Bemerkung,
Referenzgenom); je Gen eine OS.Molekulargenetische Untersuchung mit denselben Variantenfeldern wie die KIT-Variante
in `resistanceTesting`. Ergebnis P/N aus „HGVS ausgefüllt“ ableiten. Ohne Gegenstück: Analyse möglich + Grund,
vollständig auswertbar, Freitexte „Anderes“.
`consequence` („Biologische Interpretation“) → Pathogenitätsklasse (`OS.MolSeqPathogenitätsklasse`), **vorläufig**:
beide beschreiben die 5-stufige ACMG/AMP-Klassifikation (nNGM als LOINC-Antwortcodes, Onkostar als Klassen 1–5 mit
den englischen ACMG-Begriffen) – pathogen → 5, wahrscheinlich pathogen → 4, unsichere Signifikanz → 3,
wahrscheinlich gutartig → 2, gutartig → 1. Über die Bedeutung abgeleitet, keine offizielle Übersetzungstabelle.
Unsicherheiten, über die später entschieden werden muss (fachliche Prüfung durch die Molekularpathologie):
1. **Keimbahn oder somatisch:** Das 5-Klassen-System ist für Keimbahnvarianten gedacht; somatische Tumorvarianten
   werden fachlich meist nach AMP/ASCO/CAP in Tier I–IV (therapeutische Relevanz) bewertet. nNGM und Onkostar nutzen
   trotzdem die 5 Klassen.
2. **Bedeutung des Felds:** nNGM nennt es „Biologische Interpretation“, nicht ausdrücklich ACMG-Klassifikation –
   die LOINC-Codes sprechen dafür, ausdrücklich definiert ist es nicht.
3. **„Anderes“:** ohne Gegenstück (Freitext im Erweiterungskatalog, E-8).

**Bogen `ngsFusion`** (je RNA-Panel-Befund): wie `lungPanel`, je Gen eine Untersuchung mit Ergebnis F (Fusion),
Art der Fusion = RNA und dem Onkostar-Abschnitt „RNA fusion 5'/3' Fusion Partner“ (HGNC-Symbol, Transcript ID,
Exon ID, Anzahl Reads). Ergebnis positiv/negativ/nicht auswertbar → F/N/UX. Panel-Version (`ngsRnaPanel`)
unvollständig wie bei `ngsDnaPanel` (Frage 5).
- **Annahme 5'/3':** nNGM unterscheidet „untersuchtes Gen“ und „Fusionspartner“, Onkostar 5'- und 3'-Partner. Die
  Seite wird aus `fusionPartnerType` abgeleitet: „5' Fusionspartner Exon“ → Partner 5', untersuchtes Gen 3' (z. B.
  EML4-ALK: EML4 5', ALK 3'), umgekehrt entsprechend. Aus den Feldnamen geschlossen, nicht ausdrücklich definiert.
6. **MET Exon-14-Skipping** (`metPhenotype`, ungelöst): Spleißvariante, keine Fusion. Onkostar hat bei MET das Feld
   „MET Level“ mit `E-14` („Exon 14-skipping“); offen, welches Ergebnis dazu gesetzt wird (P = Variante oder
   S = Sonstiges).

**Bogen `liquidBiopsy`** (je Befund aus Blut): OS.Molekulargenetik mit Entnahmemethode Liquid-Biopsie, Probe aus
Blut, Nukleinsäure cfDNA; je Primärmutation bzw. Resistenztestung eine Untersuchung (Gen, Datum, Exon, c./p.,
Ergebnis positiv/negativ/nicht auswertbar → P/N/UX). Gen bei Primärmutationen Freitext → Gen-Code (Übersetzung
nötig). „Primärmutation/Resistenztestung vorhanden“ abgeleitet aus den Einträgen. Hersteller (Freitext) wie Sequenzer
ungelöst (Katalog `OS.MolDiag.KitHersteller` leer).
- **Eingangsnummer je Eintrag (Problematik):** nNGM erlaubt je Primärmutation/Resistenztestung eine eigene
  Eingangsnummer; in Onkostar gehört die Eingangsnummer zum OS.Molekulargenetik-Eintrag (Einsendung), nicht zur
  einzelnen Untersuchung. Vorläufig: gleiche Nummer = ein OS.Molekulargenetik mit mehreren Untersuchungen,
  verschiedene Nummern = mehrere OS.Molekulargenetik-Einträge. Damit zerfällt ein nNGM-Befund ggf. in mehrere
  Onkostar-Einträge, die beim Export wieder zusammengeführt werden müssen.
7. **Primärmutation oder Resistenztestung** (ungelöst): Onkostar kennt keine Kennzeichnung der Untersuchung. Vorerst
   Feld im Erweiterungskatalog von `NNGM.Molekulargenetik` (E-8); Ableitung (z. B. „Untersuchung nach einem
   dokumentierten Progress = Resistenz“) wäre unsicher.

**Bogen `fastTrack`** (je Material): 12 Schnelltests (ALK, BRAF Exon 15, EGFR Exon 19/20/21, KRAS Exon 2,
MET Exon 14, NTRK1–3, RET, ROS1) → OS.Molekulargenetik + je Test eine Untersuchung (Gen, Exon, Datum, Ergebnis,
c./p.). Fusionstests: Fusion/keine/nicht auswertbar → F/N/UX; „Analyse möglich = nein“ → Ergebnis UX. Vorläufig
eingetragen, mit Bemerkungen:
- **Analysemethoden (unvollständig):** Onkostar ist gröber – qPCR, RT-PCR, Fragmentlängen- und
  Schmelzkurvenanalyse werden alle zu P (PCR/Realtime-PCR/MLPA); Pyrosequenzierung und Sanger → S + Art der
  Sequenzierung, Immunhistochemie → I, Andere → A. Beim Export ist P nicht eindeutig zurückzuübersetzen.
- **„keine aktivierende Mutation“** umfasst Wildtyp (N) und nicht aktivierende Mutation (P + Aktivierend = N). Export
  beides → „keine aktivierende Mutation“; bei der Erfassung muss eines gewählt werden.
- **„Aktivierend“ nur bei EGFR:** Das Feld ist bei BRAF/KRAS ausgeblendet. Annahme dort: Mutation (P) = aktivierend
  (fachlich meist, nicht immer). Option E-8: im abgeleiteten Formular auch für BRAF/KRAS einblenden.
- MET Exon 14: Mutation → P, Zusammenhang mit MET Level E-14 offen (Frage 6).

**Bogen `ishFish`** (je Befund, CISH- und FISH-Liste): OS.Molekulargenetik mit Analysemethode „(in-situ)
Hybridisierung“ + Art der Hybridisierung (CISH/FISH), je Test ein Eintrag im Unterformular
OS.Molekulargenetische Hybridisierung. Dieses hat **nur Gen, Ergebnis und fusioniertes Gen**. Amplifikationstests
(EGFR, ERBB2, KRAS, MET): positiv → CNV, negativ → N, nicht auswertbar → UX.
- **Ohne Gegenstück (ungelöst, rund 60 Felder):** Kit, Zellzahl, Polysomie, Signalzahlen Gen/CEN, Quotient, Mittelwert
  je Zelle, Prozent Zellen high/medium/low, Amplifikationsstufe. Vorschlag (E-8): abgeleitetes
  Hybridisierungs-Unterformular mit Erweiterungskatalog. Die Signalfelder heißen bei EGFR/ERBB2/KRAS ebenfalls
  „…MET…“ – offenbar aus dem MET-Block kopiert, gemeint ist das untersuchte Gen.
- **Datum je Test:** Das Unterformular hat kein Datum, nur die Einsendung – bei verschiedenen Testdaten Verlust.
8. **Break-Apart positiv** (ALK, RET, ROS1, NTRK1–3): Ergebnis F („Fusion (Translokation Inversion Insertion)“) oder
   T („Translokation“)? Eine Break-Apart-Sonde zeigt den Bruch im Gen, nicht den Fusionspartner – T wäre genauer,
   F ist geläufiger.
9. **KRAS hohe Polysomie** (≥ 40 % bzw. 10–40 % Zellen): kein Gegenstück, ungelöst.
10. **CISH und FISH im selben Befund:** Ein OS.Molekulargenetik-Eintrag hat nur eine „Art der Hybridisierung“; die
    Hybridisierungs-Einträge darunter tragen keine eigene Art. Optionen:
    a) zwei OS.Molekulargenetik-Einträge (CISH / FISH) je Befund – wie bei den Eingangsnummern der Liquid Biopsy;
    b) Erweiterungsfeld „Art (CISH/FISH)“ und Datum je Test im abgeleiteten Hybridisierungs-Unterformular (E-8) –
       löst auch den Datumsverlust;
    c) Sammelformular je Befund/Material mit mehreren OS.Molekulargenetik-Blöcken als Unterformularen – bräuchte
       verschachtelte Unterformulare (OS.Molekulargenetik hat selbst Unterformulare); in der Instanz bindet kein
       Formular ein Formular mit eigenen Unterformularen ein (0 von 78 Unterformular-Feldern) → erst testen.

**Bögen `immunohistochemistry` / `preliminaryFindingsImmunohistochemistry`** (Befunde / Vorbefunde, fast gleich):
OS.Molekulargenetik mit Analysemethode Immunhistochemie, je Marker ein Eintrag im Unterformular
OS.Molekulargenetische Immunhistochemie (Protein, Ergebnis; bei PD-L1 TPS %, TC-Score, IC %, IC-Score, CPS). Alle
Marker im Genkatalog: ALK, BRAF, CK7, MET, NAPSA, P40, PDL1 (Code PDL1 nötig für die Score-Felder), ROS1, TTF1,
MIB1 → MKI67, neuroendokrin CD56/Chromogranin/Synaptophysin → NCAM1/CHGA/SYP. Ergebnis positiv/negativ/nicht
auswertbar → P/N/UX. PD-L1: TPS/IC exakt direkt, Bereiche über TC-/IC-Score (OS.MolIC), CPS direkt.
- Ungelöst: „fraglich“ (ALK, MET, ROS1) ohne Gegenstück; Datum je Marker, Antikörper, MET-Klassifikation 0–3+,
  MET-Expression, „nicht bestimmt/nicht auswertbar“ je Score → Vorschlag (E-8): abgeleitetes IHC-Unterformular mit
  Erweiterungskatalog.
- **MIB1/Ki-67:** exakter Wert und Bereich bevorzugt als Feld im Erweiterungskatalog (E-8). Alternative:
  OS.Pathologiebefund → Ki-67 (%) – dann stünde Ki-67 in einem anderen Formular als die übrigen IHC-Marker.
11. **pan-TRK (NTRK1to3):** kein gemeinsamer Code im Genkatalog – ungelöst; mögliche Umsetzung: NTRK1 mit Notiz.
- Vorbefunde: Befunddatum, Befundnummer (→ Einsendenummer), Netzwerkstandort; Unterscheidung Vorbefund/Befund hängt
  an der gestellten Rückfrage zu `histology`/`diagnosticHistology`.

**Bögen `otherExamination` / `preliminaryOtherExaminations`** (identisch, Befunde / Vorbefunde): OS.Molekulargenetik
mit Analysemethode „Andere“, je Untersuchung ein Eintrag im Unterformular „Sonstige- oder PCR-Analyse“ (Gen,
Ergebnis). Gen Freitext → Code; Ergebnis positiv/negativ/nicht auswertbar → P/N/UX, wobei „positiv“ auch eine Fusion
(F) oder Amplifikation (CNV) sein kann. Ungelöst mit Option E-8: Bezeichnung der Untersuchung („Andere Methode(n)“
gilt nur je Einsendung) und Beschreibung der Alteration (Bemerkung ist bei Neuerfassung ausgeblendet); Assay wie
Frage 3. Vorbefund/Befund hängt an der gestellten Rückfrage.

**Bogen `resistanceTesting`** (je Tumormaterial): Amplifikationstests ALK, BRAF, EGFR, HER2 (= ERBB2), KRAS, MET und
eine KIT-Exon-17-Variante → OS.Molekulargenetik je Material (passt zu E-3 Weg A) + je Gen eine
OS.Molekulargenetische Untersuchung. Amplifikation: positiv → Ergebnis CNV + High- oder Low-Level-Amplifikation
(beide → `positive`; umgekehrte Richtung offen), negativ → N, nicht auswertbar → UX. Hinweis: Für MET gibt es
zusätzlich das Feld „MET Level“ (`OS.MolGenMET_Level`: low/intermediate/high level gain, Exon 14-skipping) – eine
Alternative zu Ergebnis CNV für die MET-Amplifikation. KIT-Variante: NM-Nummer, Exon,
c./p., Allelfrequenz (nNGM 0–1 → Onkostar % × 100), Coverage, Chromosom (chrM fehlt), Positionen, Allele,
Interpretation, Referenzgenom (GRCh37/38 → HG19/38). Variantendetails nur sichtbar bei „Dokumentation = Erweitert“
und Ergebnis = P. Ohne Gegenstück: „vollständig auswertbar“, Assay (Frage 3).
**Systemtherapie, Progresse innerhalb der Linie** (`systemicTherapy/…/progressList`): nicht in `progressRezidiv`
enthalten. Vermutung (nicht bestätigt, ungelöst): OS.Verlauf mit Gesamtbeurteilung P + Unterformular
OS.FernmetastaseVerlauf (ICD-O-3), Zuordnung zur Linie über das Datum.

</details>

### Panel (`panel`)

52 Felder (je Meldung) – 31 vorläufig, 1 unvollständig, 10 ungelöst, 10 offen. Entscheidungen: E-9.

#### Vorläufig (31)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `findingList/findingListEntry/referenceGroup/findingDate` | Datum Untersuchungsergebnis | MedicalDate |  | A | OS.Molekulargenetik → Datum (Befunddatum) |  | umgezogen von `lungPanel/findingList/finding/reference/findingDate` |
| `findingList/findingListEntry/detailsNGSPanelGroup/comment` | Kommentar | FreeText |  | A | OS.Molekulargenetik → Bemerkung |  | umgezogen von `lungPanel/findingList/finding/detailsNGSPanel/comment` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/smallVariantsTableEntry/smallVariantsGene` | Gen | NngmTerminologyCollection | ja | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Untersucht (Gen) (OS.Molekulargenetik) | nNGM-Terminologie gene → Gen-Code | umgezogen von `lungPanel/findingList/finding/detailsNGSPanel/geneTable/gene/name` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/smallVariantsTableEntry/smallVariantsRefSeqId` | Ref. Seq. ID | NngmTerminologyCodeEnumeration | ja | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → EVNMNummer | sichtbar bei Dokumentation = Erweitert und Ergebnis = P (Abschnitt Einfache Variante) | umgezogen von `lungPanel/findingList/finding/detailsNGSPanel/geneTable/gene/refSeqId` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/smallVariantsTableEntry/smallVariantsOtherRefSeqId` | Ref. Seq. ID | FreeText |  | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → EVNMNummer | Freitext-Variante; sichtbar bei Dokumentation = Erweitert und Ergebnis = P (Abschnitt Einfache Variante) | umgezogen von `lungPanel/findingList/finding/detailsNGSPanel/geneTable/gene/otherRefSeqId` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/smallVariantsTableEntry/smallVariantsExon` | Exon | FreeText |  | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → ExonInt |  | umgezogen von `lungPanel/findingList/finding/detailsNGSPanel/geneTable/gene/exon` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/smallVariantsTableEntry/smallVariantsHgvsC` | c. (nach HGVS -Human Genome Variation Society) | FreeText |  | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → cDNANomenklatur | sichtbar bei Ergebnis = P | umgezogen von `lungPanel/findingList/finding/detailsNGSPanel/geneTable/gene/hgvsC` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/smallVariantsTableEntry/smallVariantsHgvsP` | p. (nach HGVS -Human Genome Variation Society) | FreeText |  | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → ProteinebeneNomenklatur | sichtbar bei Ergebnis = P | umgezogen von `lungPanel/findingList/finding/detailsNGSPanel/geneTable/gene/hgvsP` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/smallVariantsTableEntry/smallVariantsAllelicFraction` | Allelic fraction (Allelfrequenz)(0 bis 1) | Decimal | ja | D | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Allelfrequenz | nNGM 0–1, Onkostar % → × 100; sichtbar bei Dokumentation = Erweitert und Ergebnis = P (Abschnitt Einfache Variante) | umgezogen von `lungPanel/findingList/finding/detailsNGSPanel/geneTable/gene/allelicFraction` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/smallVariantsTableEntry/smallVariantsCoverage` | Coverage | Integer |  | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Coverage | sichtbar bei Dokumentation = Erweitert und Ergebnis = P (Abschnitt Einfache Variante) | umgezogen von `lungPanel/findingList/finding/detailsNGSPanel/geneTable/gene/coverage` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/smallVariantsTableEntry/smallVariantsAdditionalInformationGroup/smallVariantsGenomeBuild` | Genome build | Enumeration |  | B | OS.Molekulargenetik → ReferenzGenom (OS.MolSeqGenom) | GRCh37 → HG19, GRCh38 → HG38 | umgezogen von `lungPanel/findingList/finding/detailsNGSPanel/geneTable/gene/additionalInformationGroup/genomeBuild` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/smallVariantsTableEntry/smallVariantsAdditionalInformationGroup/smallVariantsChromosome` | Chromosom | Enumeration |  | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → EVChromosom (OS.MolDiagFusionChromosome) | chr1–chrY identisch, chrM fehlt; sichtbar bei Dokumentation = Erweitert und Ergebnis = P (Abschnitt Einfache Variante) | umgezogen von `lungPanel/findingList/finding/detailsNGSPanel/geneTable/gene/additionalInformationGroup/chromosome` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/smallVariantsTableEntry/smallVariantsAdditionalInformationGroup/smallVariantsStartPosition` | Position Start (1-basiert) | Integer |  | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → EVStart | sichtbar bei Dokumentation = Erweitert und Ergebnis = P (Abschnitt Einfache Variante) | umgezogen von `lungPanel/findingList/finding/detailsNGSPanel/geneTable/gene/additionalInformationGroup/startPosition` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/smallVariantsTableEntry/smallVariantsAdditionalInformationGroup/smallVariantsStopPosition` | Position Stop (1-basiert) | Integer |  | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → EVEnde | sichtbar bei Dokumentation = Erweitert und Ergebnis = P (Abschnitt Einfache Variante) | umgezogen von `lungPanel/findingList/finding/detailsNGSPanel/geneTable/gene/additionalInformationGroup/stopPosition` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/smallVariantsTableEntry/smallVariantsAdditionalInformationGroup/smallVariantsRefAllele` | Ref Allel (Nukleotid, genomischer + Strang) | FreeText |  | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → EVRefNucleotide | sichtbar bei Dokumentation = Erweitert und Ergebnis = P (Abschnitt Einfache Variante) | umgezogen von `lungPanel/findingList/finding/detailsNGSPanel/geneTable/gene/additionalInformationGroup/refAllele` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/smallVariantsTableEntry/smallVariantsAdditionalInformationGroup/smallVariantsAltAllele` | Alt Allel (Nukleotid, genomischer + Strang) | FreeText |  | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → EVAltNucleotide | sichtbar bei Dokumentation = Erweitert und Ergebnis = P (Abschnitt Einfache Variante) | umgezogen von `lungPanel/findingList/finding/detailsNGSPanel/geneTable/gene/additionalInformationGroup/altAllele` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/smallVariantsTableEntry/smallVariantsConsequence` | Biologische Interpretation | Enumeration |  | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Pathogenitaetsklasse (OS.MolSeqPathogenitätsklasse) | ACMG-5-Klassen (LOINC) → Pathogenitätsklasse 5–1, Werte siehe werte-mapping.csv; Unsicherheiten (E-9): Keimbahn-Schema für somatische Varianten (fachlich meist AMP/ASCO/CAP Tier I–IV), Feldname „Biologische Interpretation“ ≠ ausdrücklich ACMG, „Anderes“ ohne Gegenstück – fachliche Prüfung Molekularpathologie | umgezogen von `lungPanel/findingList/finding/detailsNGSPanel/geneTable/gene/consequence` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/copyNumberVariantTableEntry/copyNumberVariantGene` | Gen | NngmTerminologyCollection | ja | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Untersucht (Gen) (OS.Molekulargenetik) | nNGM Freitext → Gen-Code im Katalog (Übersetzung nötig) | umgezogen von `liquidBiopsy/findingList/finding/examination/primaryMutationList/primaryMutation/gene` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/copyNumberVariantTableEntry/copyNumberVariantCoverage` | Coverage | Integer |  | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Coverage | sichtbar bei Dokumentation = Erweitert und Ergebnis = P (Abschnitt Einfache Variante) | umgezogen von `lungPanel/findingList/finding/detailsNGSPanel/geneTable/gene/coverage` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/copyNumberVariantTableEntry/copyNumberVariantAdditionalInformationGroup/copyNumberVariantGenomeBuild` | Genome build | Enumeration |  | B | OS.Molekulargenetik → ReferenzGenom (OS.MolSeqGenom) | GRCh37 → HG19, GRCh38 → HG38 | umgezogen von `lungPanel/findingList/finding/detailsNGSPanel/geneTable/gene/additionalInformationGroup/genomeBuild` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/copyNumberVariantTableEntry/copyNumberVariantAdditionalInformationGroup/copyNumberVariantChromosome` | Chromosom | Enumeration |  | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → EVChromosom (OS.MolDiagFusionChromosome) | chr1–chrY identisch, chrM fehlt; sichtbar bei Dokumentation = Erweitert und Ergebnis = P (Abschnitt Einfache Variante) | umgezogen von `lungPanel/findingList/finding/detailsNGSPanel/geneTable/gene/additionalInformationGroup/chromosome` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/structuralVariantTableEntry/structuralVariantGene` | Gen | NngmTerminologyCollection | ja | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Untersucht (Gen) (OS.Molekulargenetik) | nNGM-Terminologie gene → Gen-Code | umgezogen von `ngsFusion/findingList/finding/detailsNGSPanel/geneTable/gene/name` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/structuralVariantTableEntry/structuralVariantNgsFusionGroup/structuralVariantResult` | Ergebnis | Enumeration |  | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis (OS.MolGenErgebnis) | positiv → F, negativ → N, nicht auswertbar → UX (bei MET Exon-14-Skipping siehe metPhenotype) | umgezogen von `ngsFusion/findingList/finding/detailsNGSPanel/geneTable/gene/ngsFusionGroup/result` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/structuralVariantTableEntry/structuralVariantNgsFusionGroup/structuralVariantTranscriptId` | Transcript ID | NngmTerminologyCodeEnumeration |  | D | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → FusionRNA3TranscriptID bzw. FusionRNA5TranscriptID | Seite des untersuchten Gens; ANNAHME (E-9): Seite aus fusionPartnerType – Partner 5' → untersuchtes Gen 3' und umgekehrt (z. B. EML4-ALK: EML4 5', ALK 3'); nicht ausdrücklich definiert; sichtbar bei Dokumentation = Erweitert, Art der Fusion = RNA, Ergebnis = F | umgezogen von `ngsFusion/findingList/finding/detailsNGSPanel/geneTable/gene/ngsFusionGroup/transcriptId` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/structuralVariantTableEntry/structuralVariantNgsFusionGroup/structuralVariantOtherTranscriptId` | Transcript ID | FreeText |  | D | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → FusionRNA3TranscriptID bzw. FusionRNA5TranscriptID | Freitext-Variante; ANNAHME (E-9): Seite aus fusionPartnerType – Partner 5' → untersuchtes Gen 3' und umgekehrt (z. B. EML4-ALK: EML4 5', ALK 3'); nicht ausdrücklich definiert | umgezogen von `ngsFusion/findingList/finding/detailsNGSPanel/geneTable/gene/ngsFusionGroup/otherTranscriptId` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/structuralVariantTableEntry/structuralVariantNgsFusionGroup/structuralVariantFusionPartner` | Fusionspartner | NngmTerminologyCollection |  | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → FusioniertesGen + FusionRNA5HGNCSymbol bzw. FusionRNA3HGNCSymbol (OS.Molekulargenetik) | ANNAHME (E-9): Seite aus fusionPartnerType – Partner 5' → untersuchtes Gen 3' und umgekehrt (z. B. EML4-ALK: EML4 5', ALK 3'); nicht ausdrücklich definiert; sichtbar bei Dokumentation = Erweitert, Art der Fusion = RNA, Ergebnis = F | umgezogen von `ngsFusion/findingList/finding/detailsNGSPanel/geneTable/gene/ngsFusionGroup/fusionPartner` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/structuralVariantTableEntry/structuralVariantNgsFusionGroup/structuralVariantFusionPartnerTranscriptId` | Fusionspartner Transkript ID (NCBI) | NngmTerminologyCodeEnumeration |  | D | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → FusionRNA5TranscriptID bzw. FusionRNA3TranscriptID | Seite des Partners; ANNAHME (E-9): Seite aus fusionPartnerType – Partner 5' → untersuchtes Gen 3' und umgekehrt (z. B. EML4-ALK: EML4 5', ALK 3'); nicht ausdrücklich definiert | umgezogen von `ngsFusion/findingList/finding/detailsNGSPanel/geneTable/gene/ngsFusionGroup/fusionPartnerTranscriptId` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/structuralVariantTableEntry/structuralVariantNgsFusionGroup/structuralVariantOtherFusionPartnerTranscriptId` | Fusionspartner Transkript ID (NCBI) | FreeText |  | D | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → FusionRNA5TranscriptID bzw. FusionRNA3TranscriptID | Freitext-Variante; ANNAHME (E-9): Seite aus fusionPartnerType – Partner 5' → untersuchtes Gen 3' und umgekehrt (z. B. EML4-ALK: EML4 5', ALK 3'); nicht ausdrücklich definiert | umgezogen von `ngsFusion/findingList/finding/detailsNGSPanel/geneTable/gene/ngsFusionGroup/otherFusionPartnerTranscriptId` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/structuralVariantTableEntry/structuralVariantNgsFusionGroup/structuralVariantCountFusionReads` | Anzahl der Fusionsreads | Integer |  | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → FusionRNAReportedNumRead | sichtbar bei Dokumentation = Erweitert, Art der Fusion = RNA, Ergebnis = F | umgezogen von `ngsFusion/findingList/finding/detailsNGSPanel/geneTable/gene/ngsFusionGroup/countFusionReads` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/structuralVariantTableEntry/structuralVariantNgsFusionGroup/structuralVariantFusionPartner5Exon` | 5' Fusionspartner Exon | Integer |  | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → FusionRNA5ExonID | sichtbar bei Dokumentation = Erweitert, Art der Fusion = RNA, Ergebnis = F | umgezogen von `ngsFusion/findingList/finding/detailsNGSPanel/geneTable/gene/ngsFusionGroup/fusionPartner5Exon` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/structuralVariantTableEntry/structuralVariantNgsFusionGroup/structuralVariantFusionPartner3Exon` | 3' Fusionspartner Exon | Integer |  | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → FusionRNA3ExonID | sichtbar bei Dokumentation = Erweitert, Art der Fusion = RNA, Ergebnis = F | umgezogen von `ngsFusion/findingList/finding/detailsNGSPanel/geneTable/gene/ngsFusionGroup/fusionPartner3Exon` |

#### Unvollständig (1)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `findingList/findingListEntry/detailsNGSPanelGroup/ngsVersion` | NGS Panel Version | NngmTerminologyCollection |  | B | OS.Molekulargenetik → Panel (OS.MolDiag.Panels) | nNGM-Terminologie ngsDnaPanel – Werteliste weder im Schema noch in der Excel-Datei (Frage an nNGM), Onkostar kennt 3 Panels; sichtbar bei Art der Sequenzierung = Panel | umgezogen von `lungPanel/findingList/finding/detailsNGSPanel/ngsVersion` |

#### Ungelöst (10)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `findingList/findingListEntry/referenceGroup/biopsyID` | Tumormaterial | ListEntryReference | ja |  |  | Verweis auf tumorMaterial/specimen – Umsetzung offen (E-3: Unterformular von OS.Molekulargenetik / Abgleich über Eingangsnummer / eigenes Formular); Option E-8: Verweis auf das Material im abgeleiteten Befundformular (E-3 Weg B/C) | umgezogen von `lungPanel/findingList/finding/reference/biopsyID` |
| `findingList/findingListEntry/detailsNGSPanelGroup/otherNgsVersion` | Bitte spezifizieren Sie "Anderes" | FreeText |  | C |  | Freitext „Anderes“: kein Feld; Option E-8: Erweiterungskatalog von NNGM.Molekulargenetik | umgezogen von `lungPanel/findingList/finding/detailsNGSPanel/otherNgsVersion` |
| `findingList/findingListEntry/detailsNGSPanelGroup/analysisPossible` | Analyse möglich | Enumeration |  | C |  | kein Feld auf Panel-Ebene; Option E-8: Erweiterungskatalog von NNGM.Molekulargenetik | umgezogen von `lungPanel/findingList/finding/detailsNGSPanel/analysisPossible` |
| `findingList/findingListEntry/detailsNGSPanelGroup/analysisImpossibleReason` | Grund | Enumeration |  | C |  | kein Feld; Option E-8: Erweiterungskatalog von NNGM.Molekulargenetik | umgezogen von `lungPanel/findingList/finding/detailsNGSPanel/analysisImpossibleReason` |
| `findingList/findingListEntry/detailsNGSPanelGroup/otherAnalysisImpossibleReason` | Bitte spezifizieren Sie "Anderes" | FreeText | ja | C |  | kein Feld; Option E-8: Erweiterungskatalog von NNGM.Molekulargenetik | umgezogen von `lungPanel/findingList/finding/detailsNGSPanel/otherAnalysisImpossibleReason` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/smallVariantsTableEntry/smallVariantsCompletelyEvaluable` | Vollständig auswertbar | Enumeration |  | C |  | kein Feld; Option E-8: Erweiterungskatalog von NNGM.Molekulargenetik | umgezogen von `lungPanel/findingList/finding/detailsNGSPanel/geneTable/gene/completelyEvaluable` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/smallVariantsTableEntry/smallVariantsOtherConsequence` | Bitte spezifizieren Sie "Anderes" | FreeText |  | C |  | Freitext „Anderes“: kein Feld; Option E-8: Erweiterungskatalog von NNGM.Molekulargenetik | umgezogen von `lungPanel/findingList/finding/detailsNGSPanel/geneTable/gene/otherConsequence` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/copyNumberVariantTableEntry/copyNumberVariantCompletelyEvaluable` | Vollständig auswertbar | Enumeration |  | C |  | kein Feld; Option E-8: Erweiterungskatalog von NNGM.Molekulargenetik | umgezogen von `lungPanel/findingList/finding/detailsNGSPanel/geneTable/gene/completelyEvaluable` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/structuralVariantTableEntry/structuralVariantMetPhenotype` | Phänotyp | Enumeration |  | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → METLevel (E-14) + Ergebnis ? (OS.MolGenMET_Level) | Fusion → Ergebnis F; Exon-14-Skipping ist eine Spleißvariante: MET Level = E-14 („Exon 14-skipping“), offen welches Ergebnis (P oder S) (E-9) | umgezogen von `ngsFusion/findingList/finding/detailsNGSPanel/geneTable/gene/metPhenotype` |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/structuralVariantTableEntry/structuralVariantCompletelyEvaluable` | Vollständig auswertbar | Enumeration |  | C |  | kein Feld; Option E-8: Erweiterungskatalog von NNGM.Molekulargenetik | umgezogen von `ngsFusion/findingList/finding/detailsNGSPanel/geneTable/gene/completelyEvaluable` |

#### Offen (10)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `findingList/findingListEntry/referenceGroup/findingId` | Untersuchungs ID | DisplayValue |  |  |  |  | neu |
| `findingList/findingListEntry/detailsNGSPanelGroup/tmbGroup/tmb` | Tumormutationslast | Decimal |  |  |  |  | neu |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/smallVariantsTableEntry/smallVariantsGenomicSource` | Quelle | Enumeration |  |  |  |  | neu |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/copyNumberVariantTableEntry/copyNumberVariantCnvType` | Typ | Enumeration |  |  |  |  | neu |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/copyNumberVariantTableEntry/copyNumberVariantAdditionalInformationGroup/copyNumberVariantFoldChange` | Fold change | Integer |  |  |  |  | neu |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/copyNumberVariantTableEntry/copyNumberVariantAdditionalInformationGroup/copyNumberVariantGeneCopies` | Genkopienzahl | Integer |  |  |  |  | neu |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/copyNumberVariantTableEntry/copyNumberVariantAdditionalInformationGroup/copyNumberVariantGenomicSource` | Quelle | Enumeration |  |  |  |  | neu |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/structuralVariantTableEntry/structuralVariantPhenotype` | Phänotyp | DisplayValue |  |  |  |  | neu |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/structuralVariantTableEntry/structuralVariantNgsFusionGroup/percentFusionReads` | % positiver Fusionreads | Integer |  |  |  |  | neu |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/structuralVariantTableEntry/structuralVariantGenomicSource` | Quelle | Enumeration |  |  |  |  | neu |

<details>
<summary>Strukturelemente (12: Listen, Gruppen, Listeneinträge)</summary>

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `findingList` | Befunde | List |  | Struktur |  |  |  |
| `findingList/findingListEntry` | Panel | ListEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/referenceGroup` | Referenzen | FieldGroup |  | Struktur |  |  |  |
| `findingList/findingListEntry/detailsNGSPanelGroup` | Angaben zum NGS Panel | FieldGroup |  | Struktur |  |  |  |
| `findingList/findingListEntry/detailsNGSPanelGroup/tmbGroup` | Tumormutationslast | FieldGroup |  | Struktur |  |  |  |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable` | NGS Panels | Table |  | Struktur |  |  |  |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/smallVariantsTableEntry` | Small Variants (Mutation) | TableEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/smallVariantsTableEntry/smallVariantsAdditionalInformationGroup` | Zusätzliche Angaben | FieldGroup |  | Struktur |  |  |  |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/copyNumberVariantTableEntry` | Kopienzahlveränderung (Amplifikation) | TableEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/copyNumberVariantTableEntry/copyNumberVariantAdditionalInformationGroup` | Zusätzliche Angaben | FieldGroup |  | Struktur |  |  |  |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/structuralVariantTableEntry` | Strukturvariante (Fusion) | TableEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/detailsNGSPanelGroup/geneTable/structuralVariantTableEntry/structuralVariantNgsFusionGroup` | NGS Fusion | FieldGroup |  | Struktur |  |  |  |

</details>

#### Werteübersetzungen

**`findingList/findingListEntry/detailsNGSPanelGroup/geneTable/smallVariantsTableEntry/smallVariantsAdditionalInformationGroup/smallVariantsGenomeBuild`** – Genome build

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| grCh37Hg19 | GRCh37 (hg19) | OS.MolSeqGenom |  | HG19 | HG19 | vorläufig |  |
| grCh38 | GRCh38 | OS.MolSeqGenom |  | HG38 | HG38 | vorläufig |  |

**`findingList/findingListEntry/detailsNGSPanelGroup/geneTable/smallVariantsTableEntry/smallVariantsAdditionalInformationGroup/smallVariantsChromosome`** – Chromosom

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| * | (Regel) | OS.MolDiagFusionChromosome |  | * identisch (chr1–chr22, chrX, chrY) |  | vorläufig |  |
| chrM | chrM | OS.MolDiagFusionChromosome |  |  |  | ungelöst | fehlt in Onkostar |

**`findingList/findingListEntry/detailsNGSPanelGroup/geneTable/smallVariantsTableEntry/smallVariantsConsequence`** – Biologische Interpretation

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| LA6668-3 | Pathogen | OS.MolSeqPathogenitätsklasse |  | 5 | Pathogene Variante (pathogenic) | vorläufig | über Bedeutung abgeleitet (ACMG), fachlich prüfen |
| LA26332-9 | Wahrscheinlich pathogen | OS.MolSeqPathogenitätsklasse |  | 4 | Wahrscheinlich pathogene Variante (likely pathogenic) | vorläufig | über Bedeutung abgeleitet (ACMG), fachlich prüfen |
| LA26333-7 | Unsichere Signifikanz | OS.MolSeqPathogenitätsklasse |  | 3 | Variante unklarer klinischer Relevanz (VUS) | vorläufig | über Bedeutung abgeleitet (ACMG), fachlich prüfen |
| LA26334-5 | Wahrscheinlich gutartig | OS.MolSeqPathogenitätsklasse |  | 2 | Wahrscheinliche Normvariante (likely benign) | vorläufig | über Bedeutung abgeleitet (ACMG), fachlich prüfen |
| LA6675-8 | Gutartig | OS.MolSeqPathogenitätsklasse |  | 1 | Normvariante ohne klinische Relevanz (benign) | vorläufig | über Bedeutung abgeleitet (ACMG), fachlich prüfen |
| other | Anderes | OS.MolSeqPathogenitätsklasse |  |  |  | ungelöst | kein Gegenstück |

**`findingList/findingListEntry/detailsNGSPanelGroup/geneTable/copyNumberVariantTableEntry/copyNumberVariantAdditionalInformationGroup/copyNumberVariantGenomeBuild`** – Genome build

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| grCh37Hg19 | GRCh37 (hg19) | OS.MolSeqGenom |  | HG19 | HG19 | vorläufig |  |
| grCh38 | GRCh38 | OS.MolSeqGenom |  | HG38 | HG38 | vorläufig |  |

**`findingList/findingListEntry/detailsNGSPanelGroup/geneTable/copyNumberVariantTableEntry/copyNumberVariantAdditionalInformationGroup/copyNumberVariantChromosome`** – Chromosom

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| * | (Regel) | OS.MolDiagFusionChromosome |  | * identisch (chr1–chr22, chrX, chrY) |  | vorläufig |  |
| chrM | chrM | OS.MolDiagFusionChromosome |  |  |  | ungelöst | fehlt in Onkostar |

**`findingList/findingListEntry/detailsNGSPanelGroup/geneTable/structuralVariantTableEntry/structuralVariantMetPhenotype`** – Phänotyp

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| fusion | Fusion | OS.MolGenMET_Level / OS.MolGenErgebnis |  | Ergebnis=F | Fusion | vorläufig |  |
| exon14Skipping | Exon 14 Skipping Variante | OS.MolGenMET_Level / OS.MolGenErgebnis |  | METLevel=E-14, Ergebnis=? | Exon 14-skipping | ungelöst | Ergebnis P oder S offen |

**`findingList/findingListEntry/detailsNGSPanelGroup/geneTable/structuralVariantTableEntry/structuralVariantNgsFusionGroup/structuralVariantResult`** – Ergebnis

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| positiv | positiv | OS.MolGenErgebnis |  | F | Fusion | vorläufig |  |
| negativ | negativ | OS.MolGenErgebnis |  | N | Wildtyp (WT) / negativ | vorläufig |  |
| nicht auswertbar | nicht auswertbar | OS.MolGenErgebnis |  | UX | untersucht, kein Ergebnis | vorläufig |  |

### Immunhistochemie (`immunohistochemistry`)

56 Felder (je Meldung) – 16 vorläufig, 34 ungelöst, 6 offen. Entscheidungen: E-9.

#### Vorläufig (16)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `findingList/findingListEntry/examinationList/brafListEntry/brafResult` | Ergebnis | Enumeration |  | B | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → Ergebnis (OS.MolGenErgebnis) | positiv → P, negativ → N, nicht auswertbar → UX | umbenannt |
| `findingList/findingListEntry/examinationList/ck7ListEntry/ck7Result` | Ergebnis | Enumeration |  | B | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → Ergebnis (OS.MolGenErgebnis) | positiv → P, negativ → N, nicht auswertbar → UX | umbenannt |
| `findingList/findingListEntry/examinationList/napsinAListEntry/napsinAResult` | Ergebnis | Enumeration |  | B | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → Ergebnis (OS.MolGenErgebnis) | positiv → P, negativ → N, nicht auswertbar → UX | umbenannt |
| `findingList/findingListEntry/examinationList/synaptophysinListEntry/neuroendocrineMarker` | Neuroendokrine Marker | Enumeration |  | B | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → Gen (Protein) (OS.Molekulargenetik) | CD56 → NCAM1, Chromogranin → CHGA, Synaptophysin → SYP, Andere → otherNeuroendocrineMarker |  |
| `findingList/findingListEntry/examinationList/synaptophysinListEntry/otherNeuroendocrineMarker` | Bitte spezifizieren Sie "Andere" | FreeText |  | B | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → Gen (Protein) (OS.Molekulargenetik) | Freitext → Code im Genkatalog (Übersetzung nötig) |  |
| `findingList/findingListEntry/examinationList/synaptophysinListEntry/synaptophysinResult` | Ergebnis | Enumeration |  | B | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → Ergebnis (OS.MolGenErgebnis) | positiv → P, negativ → N, nicht auswertbar → UX | umbenannt |
| `findingList/findingListEntry/examinationList/ntrk1To3ListEntry/ntrk1To3Result` | Ergebnis | Enumeration |  | B | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → Ergebnis (OS.MolGenErgebnis) | positiv → P, negativ → N, nicht auswertbar → UX | umbenannt |
| `findingList/findingListEntry/examinationList/p40ListEntry/p40Result` | Ergebnis | Enumeration |  | B | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → Ergebnis (OS.MolGenErgebnis) | positiv → P, negativ → N, nicht auswertbar → UX | umbenannt |
| `findingList/findingListEntry/examinationList/pdl1ListEntry/tpsGroup/tpsScore` | Tumor-Proportion-Score (TPS) | Enumeration |  | B | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → TC (OS.MolIC) | TC-Score 0 → <1 %, 1–4 → 1–49 %, 5–6 → ≥50 %; alternativ aus TPS (%) ableitbar |  |
| `findingList/findingListEntry/examinationList/pdl1ListEntry/tpsGroup/tpsExactPercentage` | Genaue Prozentzahl | Integer |  | A | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → TPS | TPS (%) |  |
| `findingList/findingListEntry/examinationList/pdl1ListEntry/icsGroup/icsScore` | Immun-Cell-Score (IC) | Enumeration |  | B | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → ICScore (OS.MolIC) | IC-Score 0 → <1 %, 1 → 1–4 %, 2 → 5–9 %, 3–6 → ≥10 % |  |
| `findingList/findingListEntry/examinationList/pdl1ListEntry/icsGroup/icsExactPercentage` | Genaue Prozentzahl | Integer |  | A | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → IC | IC (%) |  |
| `findingList/findingListEntry/examinationList/pdl1ListEntry/cpsGroup/cpsScore` | Combined-Positive-Score (CPS) | Enumeration |  | D |  | ja/nein „CPS bestimmt“: abgeleitet aus CPS ausgefüllt |  |
| `findingList/findingListEntry/examinationList/pdl1ListEntry/cpsGroup/cpsExactNumber` | Genaue Zahl | Integer |  | A | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → CPS |  |  |
| `findingList/findingListEntry/examinationList/pdl1ListEntry/pdl1Result` | Ergebnis | Enumeration | ja | B | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → Ergebnis (OS.MolGenErgebnis) | nicht auswertbar → UX; auswertbar → Ergebnis gesetzt (Scores ausgefüllt) | umbenannt |
| `findingList/findingListEntry/examinationList/ttf1ListEntry/ttf1Result` | Ergebnis | Enumeration |  | B | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → Ergebnis (OS.MolGenErgebnis) | positiv → P, negativ → N, nicht auswertbar → UX | umbenannt |

#### Ungelöst (34)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `findingList/findingListEntry/biopsyGroup/biopsyID` | Tumormaterial | ListEntryReference |  |  |  | Verweis auf tumorMaterial/specimen – Umsetzung offen (E-3: Unterformular von OS.Molekulargenetik / Abgleich über Eingangsnummer / eigenes Formular); Option E-8: Verweis auf das Material im abgeleiteten Befundformular (E-3 Weg B/C) |  |
| `findingList/findingListEntry/examinationList/alkListEntry/alkDate` | Datum | MedicalDate |  | C |  | kein Datum je Marker im IHC-Unterformular, nur Datum der Einsendung; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) | umbenannt |
| `findingList/findingListEntry/examinationList/alkListEntry/alkIhcGroup/alkAntibody` | Antikörper | Enumeration |  | C |  | Antikörper: kein Feld; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9); nNGM-Feldname „anitbody“ (Schreibfehler im Schema) | umbenannt |
| `findingList/findingListEntry/examinationList/alkListEntry/alkIhcGroup/alkResult` | Ergebnis | Enumeration |  | B | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → Ergebnis (OS.MolGenErgebnis) | positiv → P, negativ → N, nicht auswertbar → UX; „fraglich“ ohne Gegenstück (ungelöst) | umbenannt |
| `findingList/findingListEntry/examinationList/brafListEntry/brafDate` | Datum | MedicalDate |  | C |  | kein Datum je Marker im IHC-Unterformular, nur Datum der Einsendung; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) | umbenannt |
| `findingList/findingListEntry/examinationList/brafListEntry/brafAntibody` | Antikörper | Enumeration |  | C |  | Antikörper: kein Feld; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9); nNGM-Feldname „anitbody“ (Schreibfehler im Schema) | umbenannt |
| `findingList/findingListEntry/examinationList/ck7ListEntry/ck7Date` | Datum | MedicalDate |  | C |  | kein Datum je Marker im IHC-Unterformular, nur Datum der Einsendung; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) | umbenannt |
| `findingList/findingListEntry/examinationList/ck7ListEntry/ck7Antibody` | Antikörper | Enumeration |  | C |  | Antikörper: kein Feld; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9); nNGM-Feldname „anitbody“ (Schreibfehler im Schema) | umbenannt |
| `findingList/findingListEntry/examinationList/metListEntry/metDate` | Datum | MedicalDate |  | C |  | kein Datum je Marker im IHC-Unterformular, nur Datum der Einsendung; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) | umbenannt |
| `findingList/findingListEntry/examinationList/metListEntry/metIhcGroup/metAntibody` | Antikörper | Enumeration |  | C |  | Antikörper: kein Feld; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9); nNGM-Feldname „anitbody“ (Schreibfehler im Schema) | umbenannt |
| `findingList/findingListEntry/examinationList/metListEntry/metIhcGroup/metResult` | Ergebnis | Enumeration |  | B | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → Ergebnis (OS.MolGenErgebnis) | positiv → P, negativ → N, nicht auswertbar → UX; „fraglich“ ohne Gegenstück (ungelöst) | umbenannt |
| `findingList/findingListEntry/examinationList/metListEntry/metIhcGroup/metClassification` | Klassifikation | Enumeration |  | C |  | MET-Klassifikation 0/1+/2+/3+: kein Feld; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) | umbenannt |
| `findingList/findingListEntry/examinationList/metListEntry/metIhcGroup/metExpression` | Expression high-level | Enumeration |  | C |  | MET-Expression ja/nein: kein Feld; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) | umbenannt |
| `findingList/findingListEntry/examinationList/mib1ListEntry/mib1Date` | Datum | MedicalDate |  | C |  | kein Datum je Marker im IHC-Unterformular, nur Datum der Einsendung; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) | umbenannt |
| `findingList/findingListEntry/examinationList/mib1ListEntry/mib1Antibody` | Antikörper | Enumeration |  | C |  | Antikörper: kein Feld; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9); nNGM-Feldname „anitbody“ (Schreibfehler im Schema) | umbenannt |
| `findingList/findingListEntry/examinationList/mib1ListEntry/mib1Result` | Ergebnis | Enumeration |  | C |  | Ki-67-Bereich (<20 / 20–49 / 50–80 / >80 %): als Feld im Erweiterungskatalog (E-8), aus dem exakten Wert ableitbar; Alternative: Ki-67 (%) in OS.Pathologiebefund (anderes Formular) | umbenannt |
| `findingList/findingListEntry/examinationList/mib1ListEntry/mib1ExactPercentage` | Genaue Prozentzahl | Integer |  | C |  | Ki-67 exakt (%): bevorzugt Feld im Erweiterungskatalog (E-8); Alternative: OS.Pathologiebefund → Ki67 (%) – anderes Formular als die übrigen IHC-Marker | umbenannt |
| `findingList/findingListEntry/examinationList/napsinAListEntry/napsinADate` | Datum | MedicalDate |  | C |  | kein Datum je Marker im IHC-Unterformular, nur Datum der Einsendung; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) | umbenannt |
| `findingList/findingListEntry/examinationList/napsinAListEntry/napsinAAntibody` | Antikörper | Enumeration |  | C |  | Antikörper: kein Feld; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9); nNGM-Feldname „anitbody“ (Schreibfehler im Schema) | umbenannt |
| `findingList/findingListEntry/examinationList/synaptophysinListEntry/synaptophysinDate` | Datum | MedicalDate |  | C |  | kein Datum je Marker im IHC-Unterformular, nur Datum der Einsendung; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) | umbenannt |
| `findingList/findingListEntry/examinationList/synaptophysinListEntry/synaptophysinAntibody` | Antikörper | Enumeration |  | C |  | Antikörper: kein Feld; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9); nNGM-Feldname „anitbody“ (Schreibfehler im Schema) | umbenannt |
| `findingList/findingListEntry/examinationList/ntrk1To3ListEntry/ntrk1To3Date` | Datum | MedicalDate |  | C |  | kein Datum je Marker im IHC-Unterformular, nur Datum der Einsendung; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) | umbenannt |
| `findingList/findingListEntry/examinationList/ntrk1To3ListEntry/ntrk1To3Antibody` | Antikörper | Enumeration |  | C |  | Antikörper: kein Feld; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9); nNGM-Feldname „anitbody“ (Schreibfehler im Schema) | umbenannt |
| `findingList/findingListEntry/examinationList/p40ListEntry/p40Date` | Datum | MedicalDate |  | C |  | kein Datum je Marker im IHC-Unterformular, nur Datum der Einsendung; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) | umbenannt |
| `findingList/findingListEntry/examinationList/p40ListEntry/p40Antibody` | Antikörper | Enumeration |  | C |  | Antikörper: kein Feld; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9); nNGM-Feldname „anitbody“ (Schreibfehler im Schema) | umbenannt |
| `findingList/findingListEntry/examinationList/pdl1ListEntry/pdl1Date` | Datum | MedicalDate |  | C |  | kein Datum je Marker im IHC-Unterformular, nur Datum der Einsendung; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) | umbenannt |
| `findingList/findingListEntry/examinationList/pdl1ListEntry/pdl1Antibody` | Antikörper | Enumeration |  | C |  | Antikörper: kein Feld; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9); nNGM-Feldname „anitbody“ (Schreibfehler im Schema) | umbenannt |
| `findingList/findingListEntry/examinationList/pdl1ListEntry/tpsGroup/tpsNoPercentage` | Keine genaue Prozentzahl | Enumeration |  | C |  | „nicht bestimmt / nicht auswertbar“ je Score: kein Feld; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationList/pdl1ListEntry/icsGroup/icsNoPercentage` | Keine genaue Prozentzahl | Enumeration |  | C |  | „nicht bestimmt / nicht auswertbar“ je Score: kein Feld; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationList/pdl1ListEntry/cpsGroup/cpsNoPercentage` | Keine genaue Prozentzahl | Enumeration |  | C |  | „nicht bestimmt / nicht auswertbar“ je Score: kein Feld; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationList/ros1ListEntry/ros1Date` | Datum | MedicalDate |  | C |  | kein Datum je Marker im IHC-Unterformular, nur Datum der Einsendung; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) | umbenannt |
| `findingList/findingListEntry/examinationList/ros1ListEntry/ros1IhcGroup/ros1Result` | Ergebnis | Enumeration |  | B | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → Ergebnis (OS.MolGenErgebnis) | positiv → P, negativ → N, nicht auswertbar → UX; „fraglich“ ohne Gegenstück (ungelöst) | umbenannt |
| `findingList/findingListEntry/examinationList/ttf1ListEntry/ttf1Date` | Datum | MedicalDate |  | C |  | kein Datum je Marker im IHC-Unterformular, nur Datum der Einsendung; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) | umbenannt |
| `findingList/findingListEntry/examinationList/ttf1ListEntry/ttf1Antibody` | Antikörper | Enumeration |  | C |  | Antikörper: kein Feld; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9); nNGM-Feldname „anitbody“ (Schreibfehler im Schema) | umbenannt |

#### Offen (6)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `findingList/findingListEntry/examinationList/her2ListEntry/her2Date` | Datum | MedicalDate |  |  |  |  | neu |
| `findingList/findingListEntry/examinationList/her2ListEntry/her2Antibody` | Antikörper | Enumeration |  |  |  |  | neu |
| `findingList/findingListEntry/examinationList/her2ListEntry/her2Result` | Ergebnis | Enumeration |  |  |  |  | neu |
| `findingList/findingListEntry/examinationList/trop2ListEntry/trop2Date` | Datum | MedicalDate |  |  |  |  | neu |
| `findingList/findingListEntry/examinationList/trop2ListEntry/trop2Antibody` | Antikörper | Enumeration |  |  |  |  | neu |
| `findingList/findingListEntry/examinationList/trop2ListEntry/trop2Result` | Ergebnis | Enumeration |  |  |  |  | neu |

<details>
<summary>Strukturelemente (24: Listen, Gruppen, Listeneinträge)</summary>

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `findingList` | Befunde | List |  | Struktur |  |  |  |
| `findingList/findingListEntry` | Tumormaterial | ListEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/biopsyGroup` | Referenzen | FieldGroup |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationList` | Untersuchungen | List |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationList/alkListEntry` | ALK | ListEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationList/alkListEntry/alkIhcGroup` | IHC | FieldGroup |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationList/brafListEntry` | BRAF | ListEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationList/ck7ListEntry` | CK7 | ListEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationList/her2ListEntry` | HER2 | ListEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationList/metListEntry` | MET | ListEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationList/metListEntry/metIhcGroup` | IHC | FieldGroup |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationList/mib1ListEntry` | MIB1 | ListEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationList/napsinAListEntry` | Napsin A | ListEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationList/synaptophysinListEntry` | Neuroendokrine Marker | ListEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationList/ntrk1To3ListEntry` | NTRK1-3 | ListEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationList/p40ListEntry` | P40 | ListEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationList/pdl1ListEntry` | PD-L1 | ListEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationList/pdl1ListEntry/tpsGroup` | Tumor-Proportion-Score (TPS) | FieldGroup |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationList/pdl1ListEntry/icsGroup` | Immun-Cell-Score (IC) | FieldGroup |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationList/pdl1ListEntry/cpsGroup` | Combined-Positive-Score (CPS) | FieldGroup |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationList/ros1ListEntry` | ROS1 | ListEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationList/ros1ListEntry/ros1IhcGroup` | IHC | FieldGroup |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationList/trop2ListEntry` | TROP2 | ListEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationList/ttf1ListEntry` | TTF1 | ListEntry |  | Struktur |  |  |  |

</details>

#### Werteübersetzungen

**`findingList/findingListEntry/examinationList/alkListEntry/alkIhcGroup/alkResult`** – Ergebnis

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| positiv | positiv | OS.MolGenErgebnis |  | P | Einfache Variante (Mutation / positiv) | vorläufig |  |
| negativ | negativ | OS.MolGenErgebnis |  | N | Wildtyp (WT) / negativ | vorläufig |  |
| nicht auswertbar | nicht auswertbar | OS.MolGenErgebnis |  | UX | untersucht, kein Ergebnis | vorläufig |  |
| fraglich | fraglich | OS.MolGenErgebnis |  |  |  | ungelöst | kein Gegenstück |

**`findingList/findingListEntry/examinationList/brafListEntry/brafResult`** – Ergebnis

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| positiv | positiv | OS.MolGenErgebnis |  | P | Einfache Variante (Mutation / positiv) | vorläufig |  |
| negativ | negativ | OS.MolGenErgebnis |  | N | Wildtyp (WT) / negativ | vorläufig |  |
| nicht auswertbar | nicht auswertbar | OS.MolGenErgebnis |  | UX | untersucht, kein Ergebnis | vorläufig |  |

**`findingList/findingListEntry/examinationList/ck7ListEntry/ck7Result`** – Ergebnis

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| positiv | positiv | OS.MolGenErgebnis |  | P | Einfache Variante (Mutation / positiv) | vorläufig |  |
| negativ | negativ | OS.MolGenErgebnis |  | N | Wildtyp (WT) / negativ | vorläufig |  |
| nicht auswertbar | nicht auswertbar | OS.MolGenErgebnis |  | UX | untersucht, kein Ergebnis | vorläufig |  |

**`findingList/findingListEntry/examinationList/metListEntry/metIhcGroup/metResult`** – Ergebnis

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| positiv | positiv | OS.MolGenErgebnis |  | P | Einfache Variante (Mutation / positiv) | vorläufig |  |
| negativ | negativ | OS.MolGenErgebnis |  | N | Wildtyp (WT) / negativ | vorläufig |  |
| nicht auswertbar | nicht auswertbar | OS.MolGenErgebnis |  | UX | untersucht, kein Ergebnis | vorläufig |  |
| fraglich | fraglich | OS.MolGenErgebnis |  |  |  | ungelöst | kein Gegenstück |

**`findingList/findingListEntry/examinationList/napsinAListEntry/napsinAResult`** – Ergebnis

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| positiv | positiv | OS.MolGenErgebnis |  | P | Einfache Variante (Mutation / positiv) | vorläufig |  |
| negativ | negativ | OS.MolGenErgebnis |  | N | Wildtyp (WT) / negativ | vorläufig |  |
| nicht auswertbar | nicht auswertbar | OS.MolGenErgebnis |  | UX | untersucht, kein Ergebnis | vorläufig |  |

**`findingList/findingListEntry/examinationList/synaptophysinListEntry/neuroendocrineMarker`** – Neuroendokrine Marker

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| CD56 | CD56 | OS.Molekulargenetik |  | NCAM1 | NCAM1 | vorläufig |  |
| chromogranin | Chromogranin | OS.Molekulargenetik |  | CHGA | CHGA | vorläufig |  |
| synaptophysin | Synaptophysin | OS.Molekulargenetik |  | SYP | SYP | vorläufig |  |
| other | Andere | OS.Molekulargenetik |  | (otherNeuroendocrineMarker) |  | vorläufig |  |

**`findingList/findingListEntry/examinationList/synaptophysinListEntry/synaptophysinResult`** – Ergebnis

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| positiv | positiv | OS.MolGenErgebnis |  | P | Einfache Variante (Mutation / positiv) | vorläufig |  |
| negativ | negativ | OS.MolGenErgebnis |  | N | Wildtyp (WT) / negativ | vorläufig |  |
| nicht auswertbar | nicht auswertbar | OS.MolGenErgebnis |  | UX | untersucht, kein Ergebnis | vorläufig |  |

**`findingList/findingListEntry/examinationList/ntrk1To3ListEntry/ntrk1To3Result`** – Ergebnis

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| positiv | positiv | OS.MolGenErgebnis |  | P | Einfache Variante (Mutation / positiv) | vorläufig |  |
| negativ | negativ | OS.MolGenErgebnis |  | N | Wildtyp (WT) / negativ | vorläufig |  |
| nicht auswertbar | nicht auswertbar | OS.MolGenErgebnis |  | UX | untersucht, kein Ergebnis | vorläufig |  |

**`findingList/findingListEntry/examinationList/p40ListEntry/p40Result`** – Ergebnis

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| positiv | positiv | OS.MolGenErgebnis |  | P | Einfache Variante (Mutation / positiv) | vorläufig |  |
| negativ | negativ | OS.MolGenErgebnis |  | N | Wildtyp (WT) / negativ | vorläufig |  |
| nicht auswertbar | nicht auswertbar | OS.MolGenErgebnis |  | UX | untersucht, kein Ergebnis | vorläufig |  |

**`findingList/findingListEntry/examinationList/pdl1ListEntry/tpsGroup/tpsScore`** – Tumor-Proportion-Score (TPS)

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| lowerThan1% | < 1 % | OS.MolIC |  | 0 | 0 (<1%) | vorläufig |  |
| from1%To49% | 1–49 % | OS.MolIC |  | 1, 2, 3, 4 | ≥1 % … ≥25 % | vorläufig |  |
| overOrEqual50% | ≥ 50 % | OS.MolIC |  | 5, 6 | ≥50 %, ≥75 % | vorläufig |  |

**`findingList/findingListEntry/examinationList/pdl1ListEntry/icsGroup/icsScore`** – Immun-Cell-Score (IC)

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| lowerThan1% | < 1 % | OS.MolIC |  | 0 | 0 (<1%) | vorläufig |  |
| from1%To4% | 1–4 % | OS.MolIC |  | 1 | 1 (>= 1%) | vorläufig |  |
| from5%To9% | 5–9 % | OS.MolIC |  | 2 | 2 (>= 5%) | vorläufig |  |
| overOrEqual10% | ≥ 10 % | OS.MolIC |  | 3, 4, 5, 6 | ≥10 % … | vorläufig |  |

**`findingList/findingListEntry/examinationList/ros1ListEntry/ros1IhcGroup/ros1Result`** – Ergebnis

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| positiv | positiv | OS.MolGenErgebnis |  | P | Einfache Variante (Mutation / positiv) | vorläufig |  |
| negativ | negativ | OS.MolGenErgebnis |  | N | Wildtyp (WT) / negativ | vorläufig |  |
| nicht auswertbar | nicht auswertbar | OS.MolGenErgebnis |  | UX | untersucht, kein Ergebnis | vorläufig |  |
| fraglich | fraglich | OS.MolGenErgebnis |  |  |  | ungelöst | kein Gegenstück |

**`findingList/findingListEntry/examinationList/ttf1ListEntry/ttf1Result`** – Ergebnis

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| positiv | positiv | OS.MolGenErgebnis |  | P | Einfache Variante (Mutation / positiv) | vorläufig |  |
| negativ | negativ | OS.MolGenErgebnis |  | N | Wildtyp (WT) / negativ | vorläufig |  |
| nicht auswertbar | nicht auswertbar | OS.MolGenErgebnis |  | UX | untersucht, kein Ergebnis | vorläufig |  |

### ISH/FISH (`ishFish`)

114 Felder (je Meldung) – 19 vorläufig, 72 ungelöst, 23 offen. Entscheidungen: E-9.

#### Vorläufig (19)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `findingList/findingListEntry/referenceGroup/comment` | Kommentar | FreeText |  | A | OS.Molekulargenetik → Bemerkung |  |  |
| `findingList/findingListEntry/examinationGroup/ishList/ishAlkListEntry/ishAlkExaminationDate` | Datum Untersuchungsergebnis | MedicalDate |  | B | OS.Molekulargenetik → Datum | kein Datum je Test im Hybridisierungs-Unterformular – nur Datum der Einsendung; bei verschiedenen Daten Verlust (E-9) |  |
| `findingList/findingListEntry/examinationGroup/ishList/ishMetListEntry/ishMetExaminationDate` | Datum Untersuchungsergebnis | MedicalDate |  | B | OS.Molekulargenetik → Datum | kein Datum je Test im Hybridisierungs-Unterformular – nur Datum der Einsendung; bei verschiedenen Daten Verlust (E-9) |  |
| `findingList/findingListEntry/examinationGroup/ishList/ishMetListEntry/ishMetResult` | Ergebnis | Enumeration |  | B | OS.Molekulargenetische Hybridisierung (Unterformular von OS.Molekulargenetik) → Ergebnis (OS.MolGenErgebnis) | positiv high-/intermediate-level → CNV (Stufe ohne Feld), negativ → N, nicht auswertbar → UX |  |
| `findingList/findingListEntry/examinationGroup/ishList/ishRetListEntry/ishRetExaminationDate` | Datum Untersuchungsergebnis | MedicalDate |  | B | OS.Molekulargenetik → Datum | kein Datum je Test im Hybridisierungs-Unterformular – nur Datum der Einsendung; bei verschiedenen Daten Verlust (E-9) |  |
| `findingList/findingListEntry/examinationGroup/ishList/ishRos1ListEntry/ishRos1ExaminationDate` | Datum Untersuchungsergebnis | MedicalDate |  | B | OS.Molekulargenetik → Datum | kein Datum je Test im Hybridisierungs-Unterformular – nur Datum der Einsendung; bei verschiedenen Daten Verlust (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishAlkListEntry/fishAlkExaminationDate` | Datum Untersuchungsergebnis | MedicalDate |  | B | OS.Molekulargenetik → Datum | kein Datum je Test im Hybridisierungs-Unterformular – nur Datum der Einsendung; bei verschiedenen Daten Verlust (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishEgfrListEntry/fishEgfrExaminationDate` | Datum Untersuchungsergebnis | MedicalDate |  | B | OS.Molekulargenetik → Datum | kein Datum je Test im Hybridisierungs-Unterformular – nur Datum der Einsendung; bei verschiedenen Daten Verlust (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishEgfrListEntry/fishEgfrResult` | Ergebnis | Enumeration |  | B | OS.Molekulargenetische Hybridisierung (Unterformular von OS.Molekulargenetik) → Ergebnis (OS.MolGenErgebnis) | positiv → CNV, negativ → N, nicht auswertbar → UX |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishErbb2ListEntry/fishErbb2ExaminationDate` | Datum Untersuchungsergebnis | MedicalDate |  | B | OS.Molekulargenetik → Datum | kein Datum je Test im Hybridisierungs-Unterformular – nur Datum der Einsendung; bei verschiedenen Daten Verlust (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishErbb2ListEntry/fishErbb2Result` | Ergebnis | Enumeration |  | B | OS.Molekulargenetische Hybridisierung (Unterformular von OS.Molekulargenetik) → Ergebnis (OS.MolGenErgebnis) | positiv → CNV, negativ → N, nicht auswertbar → UX |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishKrasListEntry/fishKrasExaminationDate` | Datum Untersuchungsergebnis | MedicalDate |  | B | OS.Molekulargenetik → Datum | kein Datum je Test im Hybridisierungs-Unterformular – nur Datum der Einsendung; bei verschiedenen Daten Verlust (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishMetListEntry/fishMetExaminationDate` | Datum Untersuchungsergebnis | MedicalDate |  | B | OS.Molekulargenetik → Datum | kein Datum je Test im Hybridisierungs-Unterformular – nur Datum der Einsendung; bei verschiedenen Daten Verlust (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishMetListEntry/fishMetResult` | Ergebnis | Enumeration |  | B | OS.Molekulargenetische Hybridisierung (Unterformular von OS.Molekulargenetik) → Ergebnis (OS.MolGenErgebnis) | positiv → CNV, negativ → N, nicht auswertbar → UX |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishNtrk1ListEntry/fishNtrk1ExaminationDate` | Datum Untersuchungsergebnis | MedicalDate |  | B | OS.Molekulargenetik → Datum | kein Datum je Test im Hybridisierungs-Unterformular – nur Datum der Einsendung; bei verschiedenen Daten Verlust (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishNtrk2ListEntry/fishNtrk2ExaminationDate` | Datum Untersuchungsergebnis | MedicalDate |  | B | OS.Molekulargenetik → Datum | kein Datum je Test im Hybridisierungs-Unterformular – nur Datum der Einsendung; bei verschiedenen Daten Verlust (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishNtrk3ListEntry/fishNtrk3ExaminationDate` | Datum Untersuchungsergebnis | MedicalDate |  | B | OS.Molekulargenetik → Datum | kein Datum je Test im Hybridisierungs-Unterformular – nur Datum der Einsendung; bei verschiedenen Daten Verlust (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishRetListEntry/fishRetExaminationDate` | Datum Untersuchungsergebnis | MedicalDate |  | B | OS.Molekulargenetik → Datum | kein Datum je Test im Hybridisierungs-Unterformular – nur Datum der Einsendung; bei verschiedenen Daten Verlust (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishRos1ListEntry/fishRos1ExaminationDate` | Datum Untersuchungsergebnis | MedicalDate |  | B | OS.Molekulargenetik → Datum | kein Datum je Test im Hybridisierungs-Unterformular – nur Datum der Einsendung; bei verschiedenen Daten Verlust (E-9) |  |

#### Ungelöst (72)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `findingList/findingListEntry/referenceGroup/biopsyID` | Tumormaterial | ListEntryReference | ja |  |  | Verweis auf tumorMaterial/specimen – Umsetzung offen (E-3: Unterformular von OS.Molekulargenetik / Abgleich über Eingangsnummer / eigenes Formular); Option E-8: Verweis auf das Material im abgeleiteten Befundformular (E-3 Weg B/C) |  |
| `findingList/findingListEntry/examinationGroup/ishList/ishAlkListEntry/ishAlkKitDescription` | Kit Bezeichnung | Enumeration |  | C |  | Kit: kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/ishList/ishAlkListEntry/ishAlkResult` | Ergebnis | Enumeration |  | B | OS.Molekulargenetische Hybridisierung (Unterformular von OS.Molekulargenetik) → Ergebnis (OS.MolGenErgebnis) | Break-Apart positiv → F (Fusion) oder T (Translokation)? (E-9 Frage); negativ → N, nicht auswertbar → UX |  |
| `findingList/findingListEntry/examinationGroup/ishList/ishAlkListEntry/ishAlkCellCount` | Positive Tumorzellen | Integer |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/ishList/ishMetListEntry/ishMetKitDescription` | Kit Bezeichnung | Enumeration |  | C |  | Kit: kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/ishList/ishRetListEntry/ishRetKitDescription` | Kit Bezeichnung | Enumeration |  | C |  | Kit: kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/ishList/ishRetListEntry/ishRetResult` | Ergebnis | Enumeration |  | B | OS.Molekulargenetische Hybridisierung (Unterformular von OS.Molekulargenetik) → Ergebnis (OS.MolGenErgebnis) | Break-Apart positiv → F (Fusion) oder T (Translokation)? (E-9 Frage); negativ → N, nicht auswertbar → UX |  |
| `findingList/findingListEntry/examinationGroup/ishList/ishRetListEntry/ishRetCellCount` | Positive Tumorzellen | Integer |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/ishList/ishRos1ListEntry/ishRos1KitDescription` | Kit Bezeichnung | Enumeration |  | C |  | Kit: kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/ishList/ishRos1ListEntry/ishRos1Result` | Ergebnis | Enumeration |  | B | OS.Molekulargenetische Hybridisierung (Unterformular von OS.Molekulargenetik) → Ergebnis (OS.MolGenErgebnis) | Break-Apart positiv → F (Fusion) oder T (Translokation)? (E-9 Frage); negativ → N, nicht auswertbar → UX |  |
| `findingList/findingListEntry/examinationGroup/ishList/ishRos1ListEntry/ishRos1CellCount` | Positive Tumorzellen | Integer |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishAlkListEntry/fishAlkKitDescription` | Kit Bezeichnung | Enumeration |  | C |  | Kit: kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishAlkListEntry/fishAlkResult` | Ergebnis | Enumeration |  | B | OS.Molekulargenetische Hybridisierung (Unterformular von OS.Molekulargenetik) → Ergebnis (OS.MolGenErgebnis) | Break-Apart positiv → F (Fusion) oder T (Translokation)? (E-9 Frage); negativ → N, nicht auswertbar → UX |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishAlkListEntry/fishAlkCellCount` | Positive Tumorzellen | Integer |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishAlkListEntry/fishAlkPolysomy` | Polysomie | Integer |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishEgfrListEntry/fishEgfrKitDescription` | Kit Bezeichnung | Enumeration |  | C |  | Kit: kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) – NDP: 1 Wert(e) nur mit anderen Leerzeichen (Zytolight SPEC EGFR/CEN7 Dual Color Probe Kit (Zytovision)) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishEgfrListEntry/fishEgfrAmplification` | Amplifikation | Enumeration |  | C |  | Amplifikationsstufe (high/intermediate/low): kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9); in OS.Molekulargenetische Untersuchung gäbe es CNV-Typ bzw. MET Level |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishEgfrListEntry/fishEgfrPercentCellsHighLevel` | Prozentzahl an Zellen mit mehr als 15 EGFR-Signalen pro Zelle (Positiv ≥ 10 %) bei einer low-level Amplifikation | Decimal |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishEgfrListEntry/fishEgfrPercentCellsLowLevel` | Prozentzahl an Zellen mit mehr als 4 EGFR-Signalen pro Zelle (Positiv ≥ 40 %) bei einer low-level Amplifikation | Decimal |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishEgfrListEntry/fishEgfrCellCount` | gezählte Tumorzellen | Integer |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishEgfrListEntry/fishEgfrSignalCount` | EGFR Signale | Integer |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9); Feldname „MET“ bei EGFR offenbar aus dem MET-Block kopiert, gemeint ist das untersuchte Gen | umbenannt |
| `findingList/findingListEntry/examinationGroup/fishList/fishEgfrListEntry/fishEgfrSignalCountCEN` | CEN Signale | Integer |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishEgfrListEntry/fishEgfrSignalQuotientToCEN` | Quotient EGFR / CEN7 Signale | Decimal |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9); Feldname „MET“ bei EGFR offenbar aus dem MET-Block kopiert, gemeint ist das untersuchte Gen | umbenannt |
| `findingList/findingListEntry/examinationGroup/fishList/fishEgfrListEntry/fishEgfrMeanPerCell` | Durchschnitt EGFR-Genkopiezahl / Zelle (Positiv ≥ 6) | Decimal |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9); Feldname „MET“ bei EGFR offenbar aus dem MET-Block kopiert, gemeint ist das untersuchte Gen | umbenannt |
| `findingList/findingListEntry/examinationGroup/fishList/fishEgfrListEntry/fishEgfrPolysomy` | Polysomie | Integer |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishErbb2ListEntry/fishErbb2KitDescription` | Kit Bezeichnung | Enumeration |  | C |  | Kit: kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) – NDP: 1 Wert(e) nur mit anderen Leerzeichen (Zytolight SPEC ERBB2/CEN17 Dual Color Probe Kit) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishErbb2ListEntry/fishErbb2CellCount` | gezählte Tumorzellen | Integer |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishErbb2ListEntry/fishErbb2SignalCount` | HER2 (ERBB2) Signale | Integer |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9); Feldname „MET“ bei ERBB2 offenbar aus dem MET-Block kopiert, gemeint ist das untersuchte Gen | umbenannt |
| `findingList/findingListEntry/examinationGroup/fishList/fishErbb2ListEntry/fishErbb2SignalCountCEN` | CEN Signale | Integer |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishErbb2ListEntry/fishErbb2SignalQuotientToCEN` | Quotient HER2 (ERBB2) / CEN17 Signale | Decimal |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9); Feldname „MET“ bei ERBB2 offenbar aus dem MET-Block kopiert, gemeint ist das untersuchte Gen | umbenannt |
| `findingList/findingListEntry/examinationGroup/fishList/fishErbb2ListEntry/fishErbb2MeanPerCell` | Durchschnitt HER2 (ERBB2)-Genkopiezahl / Zelle (Positiv ≥ 6) | Decimal |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9); Feldname „MET“ bei ERBB2 offenbar aus dem MET-Block kopiert, gemeint ist das untersuchte Gen | umbenannt |
| `findingList/findingListEntry/examinationGroup/fishList/fishErbb2ListEntry/fishErbb2Polysomy` | Polysomie | Integer |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishKrasListEntry/fishKrasKitDescription` | Kit Bezeichnung | Enumeration |  | C |  | Kit: kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) – NDP: 1 Wert(e) nur mit anderen Leerzeichen (Zytolight SPEC KRAS/CEN12 Dual Color Probe Kit) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishKrasListEntry/fishKrasResult` | Ergebnis | Enumeration |  | B | OS.Molekulargenetische Hybridisierung (Unterformular von OS.Molekulargenetik) → Ergebnis (OS.MolGenErgebnis) | positiv → CNV, negativ → N, nicht auswertbar → UX; hohe Polysomie (≥ 40 % / 10–40 % Zellen) ohne Gegenstück (ungelöst) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishKrasListEntry/fishKrasPercentCellsHighLevel` | Prozentzahl an Zellen mit mehr als 15 KRAS-Signalen pro Zelle (Cluster) | Decimal |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishKrasListEntry/fishKrasPercentCellsLowLevel` | Prozentzahl an Zellen mit mehr als 4 KRAS-Signalen pro Zelle | Decimal |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishKrasListEntry/fishKrasCellCount` | gezählte Tumorzellen | Integer |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishKrasListEntry/fishKrasSignalCount` | KRAS Signale | Integer |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9); Feldname „MET“ bei KRAS offenbar aus dem MET-Block kopiert, gemeint ist das untersuchte Gen | umbenannt |
| `findingList/findingListEntry/examinationGroup/fishList/fishKrasListEntry/fishKrasSignalCountCEN` | CEN Signale | Integer |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishKrasListEntry/fishKrasSignalQuotientToCEN` | Quotient KRAS / CEN12 Signale | Decimal |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9); Feldname „MET“ bei KRAS offenbar aus dem MET-Block kopiert, gemeint ist das untersuchte Gen | umbenannt |
| `findingList/findingListEntry/examinationGroup/fishList/fishKrasListEntry/fishKrasMeanPerCell` | Durchschnitt KRAS-Genkopiezahl / Zelle | Decimal |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9); Feldname „MET“ bei KRAS offenbar aus dem MET-Block kopiert, gemeint ist das untersuchte Gen | umbenannt |
| `findingList/findingListEntry/examinationGroup/fishList/fishMetListEntry/fishMetKitDescription` | Kit Bezeichnung | Enumeration |  | C |  | Kit: kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishMetListEntry/fishMetAmplification` | Amplifikation | Enumeration |  | C |  | Amplifikationsstufe (high/intermediate/low): kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9); in OS.Molekulargenetische Untersuchung gäbe es CNV-Typ bzw. MET Level |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishMetListEntry/fishMetPercentCellsHighLevel` | Prozentzahl an Zellen mit mehr als 15 MET-Signalen pro Zelle (Positiv ≥ 10 %) bei einer high-level Amplifikation | Decimal |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishMetListEntry/fishMetPercentCellsMediumLevel` | Prozentzahl an Zellen mit mehr als 5 MET-Signalen pro Zelle (Positiv ≥ 50 %) bei einer intermediate-level Amplifikation | Decimal |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishMetListEntry/fishMetPercentCellsLowLevel` | Prozentzahl an Zellen mit mehr als 4 MET-Signalen pro Zelle (Positiv ≥ 40 %) bei einer low-level Amplifikation | Decimal |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishMetListEntry/fishMetCellCount` | gezählte Tumorzellen | Integer |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishMetListEntry/fishMetSignalCount` | MET Signale | Integer |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) | umbenannt |
| `findingList/findingListEntry/examinationGroup/fishList/fishMetListEntry/fishMetSignalCountCEN` | CEN Signale | Integer |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishMetListEntry/fishMetSignalQuotientToCEN` | Quotient MET / CEN7 Signale | Decimal |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) | umbenannt |
| `findingList/findingListEntry/examinationGroup/fishList/fishMetListEntry/fishMetMeanPerCell` | Durchschnitt MET-Genkopiezahl / Zelle (Positiv ≥ 6) | Decimal |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) | umbenannt |
| `findingList/findingListEntry/examinationGroup/fishList/fishMetListEntry/fishMetPolysomy` | Polysomie | Integer |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishNtrk1ListEntry/fishNtrk1KitDescription` | Kit Bezeichnung | Enumeration |  | C |  | Kit: kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishNtrk1ListEntry/fishNtrk1Result` | Ergebnis | Enumeration |  | B | OS.Molekulargenetische Hybridisierung (Unterformular von OS.Molekulargenetik) → Ergebnis (OS.MolGenErgebnis) | Break-Apart positiv → F (Fusion) oder T (Translokation)? (E-9 Frage); negativ → N, nicht auswertbar → UX |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishNtrk1ListEntry/fishNtrk1CellCount` | Positive Tumorzellen | Integer |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishNtrk1ListEntry/fishNtrk1Polysomy` | Polysomie | Integer |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishNtrk2ListEntry/fishNtrk2KitDescription` | Kit Bezeichnung | Enumeration |  | C |  | Kit: kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishNtrk2ListEntry/fishNtrk2Result` | Ergebnis | Enumeration |  | B | OS.Molekulargenetische Hybridisierung (Unterformular von OS.Molekulargenetik) → Ergebnis (OS.MolGenErgebnis) | Break-Apart positiv → F (Fusion) oder T (Translokation)? (E-9 Frage); negativ → N, nicht auswertbar → UX |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishNtrk2ListEntry/fishNtrk2CellCount` | Positive Tumorzellen | Integer |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishNtrk2ListEntry/fishNtrk2Polysomy` | Polysomie | Integer |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishNtrk3ListEntry/fishNtrk3KitDescription` | Kit Bezeichnung | Enumeration |  | C |  | Kit: kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishNtrk3ListEntry/fishNtrk3Result` | Ergebnis | Enumeration |  | B | OS.Molekulargenetische Hybridisierung (Unterformular von OS.Molekulargenetik) → Ergebnis (OS.MolGenErgebnis) | Break-Apart positiv → F (Fusion) oder T (Translokation)? (E-9 Frage); negativ → N, nicht auswertbar → UX |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishNtrk3ListEntry/fishNtrk3CellCount` | Positive Tumorzellen | Integer |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishNtrk3ListEntry/fishNtrk3Polysomy` | Polysomie | Integer |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishRetListEntry/fishRetKitDescription` | Kit Bezeichnung | Enumeration |  | C |  | Kit: kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishRetListEntry/fishRetResult` | Ergebnis | Enumeration |  | B | OS.Molekulargenetische Hybridisierung (Unterformular von OS.Molekulargenetik) → Ergebnis (OS.MolGenErgebnis) | Break-Apart positiv → F (Fusion) oder T (Translokation)? (E-9 Frage); negativ → N, nicht auswertbar → UX |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishRetListEntry/fishRetCellCount` | Positive Tumorzellen | Integer |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishRetListEntry/fishRetPolysomy` | Polysomie | Integer |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishRos1ListEntry/fishRos1KitDescription` | Kit Bezeichnung | Enumeration |  | C |  | Kit: kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishRos1ListEntry/fishRos1Result` | Ergebnis | Enumeration |  | B | OS.Molekulargenetische Hybridisierung (Unterformular von OS.Molekulargenetik) → Ergebnis (OS.MolGenErgebnis) | Break-Apart positiv → F (Fusion) oder T (Translokation)? (E-9 Frage); negativ → N, nicht auswertbar → UX |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishRos1ListEntry/fishRos1CellCount` | Positive Tumorzellen | Integer |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishRos1ListEntry/fishRos1Polysomy` | Polysomie | Integer |  | C |  | kein Feld im Hybridisierungs-Unterformular (nur Gen, Ergebnis, fusioniertes Gen); Vorschlag E-8: abgeleitetes Hybridisierungs-Unterformular mit Erweiterungskatalog (E-9) |  |

#### Offen (23)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `findingList/findingListEntry/examinationGroup/ishList/ishAlkListEntry/ishAlkExaminationId` | Untersuchungs ID | DisplayValue |  |  |  |  | neu |
| `findingList/findingListEntry/examinationGroup/ishList/ishAlkListEntry/ishAlkPercentAberrantSignals` | % Zellen mit aberrantem Signal (fusionspositiv) | Integer |  |  |  |  | neu |
| `findingList/findingListEntry/examinationGroup/ishList/ishMetListEntry/ishMetExaminationId` | Untersuchungs ID | DisplayValue |  |  |  |  | neu |
| `findingList/findingListEntry/examinationGroup/ishList/ishRetListEntry/ishRetExaminationId` | Untersuchungs ID | DisplayValue |  |  |  |  | neu |
| `findingList/findingListEntry/examinationGroup/ishList/ishRetListEntry/ishRetPercentAberrantSignals` | % Zellen mit aberrantem Signal (fusionspositiv) | Integer |  |  |  |  | neu |
| `findingList/findingListEntry/examinationGroup/ishList/ishRos1ListEntry/ishRos1ExaminationId` | Untersuchungs ID | DisplayValue |  |  |  |  | neu |
| `findingList/findingListEntry/examinationGroup/ishList/ishRos1ListEntry/ishRos1PercentAberrantSignals` | % Zellen mit aberrantem Signal (fusionspositiv) | Integer |  |  |  |  | neu |
| `findingList/findingListEntry/examinationGroup/fishList/fishAlkListEntry/fishAlkExaminationId` | Untersuchungs ID | DisplayValue |  |  |  |  | neu |
| `findingList/findingListEntry/examinationGroup/fishList/fishAlkListEntry/fishAlkPercentAberrantSignals` | % Zellen mit aberrantem Signal (fusionspositiv) | Integer |  |  |  |  | neu |
| `findingList/findingListEntry/examinationGroup/fishList/fishEgfrListEntry/fishEgfrExaminationId` | Untersuchungs ID | DisplayValue |  |  |  |  | neu |
| `findingList/findingListEntry/examinationGroup/fishList/fishErbb2ListEntry/fishErbb2ExaminationId` | Untersuchungs ID | DisplayValue |  |  |  |  | neu |
| `findingList/findingListEntry/examinationGroup/fishList/fishKrasListEntry/fishKrasExaminationId` | Untersuchungs ID | DisplayValue |  |  |  |  | neu |
| `findingList/findingListEntry/examinationGroup/fishList/fishMetListEntry/fishMetExaminationId` | Untersuchungs ID | DisplayValue |  |  |  |  | neu |
| `findingList/findingListEntry/examinationGroup/fishList/fishNtrk1ListEntry/fishNtrk1ExaminationId` | Untersuchungs ID | DisplayValue |  |  |  |  | neu |
| `findingList/findingListEntry/examinationGroup/fishList/fishNtrk1ListEntry/fishNtrk1PercentAberrantSignals` | % Zellen mit aberrantem Signal (fusionspositiv) | Integer |  |  |  |  | neu |
| `findingList/findingListEntry/examinationGroup/fishList/fishNtrk2ListEntry/fishNtrk2ExaminationId` | Untersuchungs ID | DisplayValue |  |  |  |  | neu |
| `findingList/findingListEntry/examinationGroup/fishList/fishNtrk2ListEntry/fishNtrk2PercentAberrantSignals` | % Zellen mit aberrantem Signal (fusionspositiv) | Integer |  |  |  |  | neu |
| `findingList/findingListEntry/examinationGroup/fishList/fishNtrk3ListEntry/fishNtrk3ExaminationId` | Untersuchungs ID | DisplayValue |  |  |  |  | neu |
| `findingList/findingListEntry/examinationGroup/fishList/fishNtrk3ListEntry/fishNtrk3PercentAberrantSignals` | % Zellen mit aberrantem Signal (fusionspositiv) | Integer |  |  |  |  | neu |
| `findingList/findingListEntry/examinationGroup/fishList/fishRetListEntry/fishRetExaminationId` | Untersuchungs ID | DisplayValue |  |  |  |  | neu |
| `findingList/findingListEntry/examinationGroup/fishList/fishRetListEntry/fishRetPercentAberrantSignals` | % Zellen mit aberrantem Signal (fusionspositiv) | Integer |  |  |  |  | neu |
| `findingList/findingListEntry/examinationGroup/fishList/fishRos1ListEntry/fishRos1ExaminationId` | Untersuchungs ID | DisplayValue |  |  |  |  | neu |
| `findingList/findingListEntry/examinationGroup/fishList/fishRos1ListEntry/fishRos1PercentAberrantSignals` | % Zellen mit aberrantem Signal (fusionspositiv) | Integer |  |  |  |  | neu |

<details>
<summary>Strukturelemente (20: Listen, Gruppen, Listeneinträge)</summary>

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `findingList` | Befunde | List |  | Struktur |  |  |  |
| `findingList/findingListEntry` | Tumormaterial | ListEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/referenceGroup` | Referenzen | FieldGroup |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationGroup` | Untersuchungen | FieldGroup |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationGroup/ishList` | In-situ-Hybridisierung (ISH) | List |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationGroup/ishList/ishAlkListEntry` | ALK | ListEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationGroup/ishList/ishMetListEntry` | MET | ListEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationGroup/ishList/ishRetListEntry` | RET | ListEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationGroup/ishList/ishRos1ListEntry` | ROS1 | ListEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationGroup/fishList` | Fluoreszenz-in-situ-Hybridisierung (FISH) | List |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishAlkListEntry` | ALK | ListEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishEgfrListEntry` | EGFR | ListEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishErbb2ListEntry` | HER2 (ERBB2) | ListEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishKrasListEntry` | KRAS | ListEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishMetListEntry` | MET | ListEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishNtrk1ListEntry` | NTRK1 | ListEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishNtrk2ListEntry` | NTRK2 | ListEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishNtrk3ListEntry` | NTRK3 | ListEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishRetListEntry` | RET | ListEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationGroup/fishList/fishRos1ListEntry` | ROS1 | ListEntry |  | Struktur |  |  |  |

</details>

#### Werteübersetzungen

**`findingList/findingListEntry/examinationGroup/ishList/ishAlkListEntry/ishAlkResult`** – Ergebnis

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| positiv | positiv | OS.MolGenErgebnis |  | F oder T | Fusion bzw. Translokation | ungelöst | Frage F/T (E-9) |
| negativ | negativ | OS.MolGenErgebnis |  | N | Wildtyp (WT) / negativ | vorläufig |  |
| nicht auswertbar | nicht auswertbar | OS.MolGenErgebnis |  | UX | untersucht, kein Ergebnis | vorläufig |  |

**`findingList/findingListEntry/examinationGroup/ishList/ishMetListEntry/ishMetResult`** – Ergebnis

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| positiv (high-level amplification) | Amplifikation high-level (positiv) | OS.MolGenErgebnis |  | CNV | Copy number variation | vorläufig | Stufe ohne Feld |
| positiv (moderate-level amplification) | Amplifikation intermediate-level | OS.MolGenErgebnis |  | CNV | Copy number variation | vorläufig | Stufe ohne Feld |
| negativ | keine Amplifikation | OS.MolGenErgebnis |  | N | Wildtyp (WT) / negativ | vorläufig |  |
| nicht auswertbar | nicht auswertbar | OS.MolGenErgebnis |  | UX | untersucht, kein Ergebnis | vorläufig |  |

**`findingList/findingListEntry/examinationGroup/ishList/ishRetListEntry/ishRetResult`** – Ergebnis

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| positiv | positiv | OS.MolGenErgebnis |  | F oder T | Fusion bzw. Translokation | ungelöst | Frage F/T (E-9) |
| negativ | negativ | OS.MolGenErgebnis |  | N | Wildtyp (WT) / negativ | vorläufig |  |
| nicht auswertbar | nicht auswertbar | OS.MolGenErgebnis |  | UX | untersucht, kein Ergebnis | vorläufig |  |

**`findingList/findingListEntry/examinationGroup/ishList/ishRos1ListEntry/ishRos1Result`** – Ergebnis

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| positiv | positiv | OS.MolGenErgebnis |  | F oder T | Fusion bzw. Translokation | ungelöst | Frage F/T (E-9) |
| negativ | negativ | OS.MolGenErgebnis |  | N | Wildtyp (WT) / negativ | vorläufig |  |
| nicht auswertbar | nicht auswertbar | OS.MolGenErgebnis |  | UX | untersucht, kein Ergebnis | vorläufig |  |

**`findingList/findingListEntry/examinationGroup/fishList/fishAlkListEntry/fishAlkResult`** – Ergebnis

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| positiv | positiv | OS.MolGenErgebnis |  | F oder T | Fusion bzw. Translokation | ungelöst | Frage F/T (E-9) |
| negativ | negativ | OS.MolGenErgebnis |  | N | Wildtyp (WT) / negativ | vorläufig |  |
| nicht auswertbar | nicht auswertbar | OS.MolGenErgebnis |  | UX | untersucht, kein Ergebnis | vorläufig |  |

**`findingList/findingListEntry/examinationGroup/fishList/fishEgfrListEntry/fishEgfrResult`** – Ergebnis

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| positiv | positiv (Amplifikation) | OS.MolGenErgebnis |  | CNV | Copy number variation | vorläufig |  |
| negativ | negativ | OS.MolGenErgebnis |  | N | Wildtyp (WT) / negativ | vorläufig |  |
| nicht auswertbar | nicht auswertbar | OS.MolGenErgebnis |  | UX | untersucht, kein Ergebnis | vorläufig |  |

**`findingList/findingListEntry/examinationGroup/fishList/fishErbb2ListEntry/fishErbb2Result`** – Ergebnis

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| positiv | positiv (Amplifikation) | OS.MolGenErgebnis |  | CNV | Copy number variation | vorläufig |  |
| negativ | negativ | OS.MolGenErgebnis |  | N | Wildtyp (WT) / negativ | vorläufig |  |
| nicht auswertbar | nicht auswertbar | OS.MolGenErgebnis |  | UX | untersucht, kein Ergebnis | vorläufig |  |

**`findingList/findingListEntry/examinationGroup/fishList/fishKrasListEntry/fishKrasResult`** – Ergebnis

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| positiv | positiv (Amplifikation) | OS.MolGenErgebnis |  | CNV | Copy number variation | vorläufig |  |
| negativ | negativ | OS.MolGenErgebnis |  | N | Wildtyp (WT) / negativ | vorläufig |  |
| nicht auswertbar | nicht auswertbar | OS.MolGenErgebnis |  | UX | untersucht, kein Ergebnis | vorläufig |  |
| highPolysomyOver40 | hohe Polysomie (≥ 4 Kopien in ≥ 40% Zellen) | OS.MolGenErgebnis |  |  |  | ungelöst | kein Gegenstück |
| highPolysomy10To40 | hohe Polysomie (≥ 4 Kopien in 10-40% Zellen) | OS.MolGenErgebnis |  |  |  | ungelöst | kein Gegenstück |

**`findingList/findingListEntry/examinationGroup/fishList/fishMetListEntry/fishMetResult`** – Ergebnis

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| positiv | positiv (Amplifikation) | OS.MolGenErgebnis |  | CNV | Copy number variation | vorläufig |  |
| negativ | negativ | OS.MolGenErgebnis |  | N | Wildtyp (WT) / negativ | vorläufig |  |
| nicht auswertbar | nicht auswertbar | OS.MolGenErgebnis |  | UX | untersucht, kein Ergebnis | vorläufig |  |

**`findingList/findingListEntry/examinationGroup/fishList/fishNtrk1ListEntry/fishNtrk1Result`** – Ergebnis

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| positiv | positiv | OS.MolGenErgebnis |  | F oder T | Fusion bzw. Translokation | ungelöst | Frage F/T (E-9) |
| negativ | negativ | OS.MolGenErgebnis |  | N | Wildtyp (WT) / negativ | vorläufig |  |
| nicht auswertbar | nicht auswertbar | OS.MolGenErgebnis |  | UX | untersucht, kein Ergebnis | vorläufig |  |

**`findingList/findingListEntry/examinationGroup/fishList/fishNtrk2ListEntry/fishNtrk2Result`** – Ergebnis

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| positiv | positiv | OS.MolGenErgebnis |  | F oder T | Fusion bzw. Translokation | ungelöst | Frage F/T (E-9) |
| negativ | negativ | OS.MolGenErgebnis |  | N | Wildtyp (WT) / negativ | vorläufig |  |
| nicht auswertbar | nicht auswertbar | OS.MolGenErgebnis |  | UX | untersucht, kein Ergebnis | vorläufig |  |

**`findingList/findingListEntry/examinationGroup/fishList/fishNtrk3ListEntry/fishNtrk3Result`** – Ergebnis

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| positiv | positiv | OS.MolGenErgebnis |  | F oder T | Fusion bzw. Translokation | ungelöst | Frage F/T (E-9) |
| negativ | negativ | OS.MolGenErgebnis |  | N | Wildtyp (WT) / negativ | vorläufig |  |
| nicht auswertbar | nicht auswertbar | OS.MolGenErgebnis |  | UX | untersucht, kein Ergebnis | vorläufig |  |

**`findingList/findingListEntry/examinationGroup/fishList/fishRetListEntry/fishRetResult`** – Ergebnis

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| positiv | positiv | OS.MolGenErgebnis |  | F oder T | Fusion bzw. Translokation | ungelöst | Frage F/T (E-9) |
| negativ | negativ | OS.MolGenErgebnis |  | N | Wildtyp (WT) / negativ | vorläufig |  |
| nicht auswertbar | nicht auswertbar | OS.MolGenErgebnis |  | UX | untersucht, kein Ergebnis | vorläufig |  |

**`findingList/findingListEntry/examinationGroup/fishList/fishRos1ListEntry/fishRos1Result`** – Ergebnis

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| positiv | positiv | OS.MolGenErgebnis |  | F oder T | Fusion bzw. Translokation | ungelöst | Frage F/T (E-9) |
| negativ | negativ | OS.MolGenErgebnis |  | N | Wildtyp (WT) / negativ | vorläufig |  |
| nicht auswertbar | nicht auswertbar | OS.MolGenErgebnis |  | UX | untersucht, kein Ergebnis | vorläufig |  |

### Sonstige Untersuchungen (`otherExamination`)

6 Felder (je Meldung) – 2 vorläufig, 4 ungelöst. Entscheidungen: E-9.

#### Vorläufig (2)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `findingList/findingListEntry/examinationsList/examinationListEntry/gene` | Gen | FreeText |  | B | OS.Molekulargenetische sonstige oder PCR Analyse (Unterformular von OS.Molekulargenetik) → Gen (OS.Molekulargenetik) | nNGM Freitext → Gen-Code (Übersetzung nötig) |  |
| `findingList/findingListEntry/examinationsList/examinationListEntry/result` | Ergebnis | Enumeration |  | B | OS.Molekulargenetische sonstige oder PCR Analyse (Unterformular von OS.Molekulargenetik) → Ergebnis (OS.MolGenErgebnis) | positiv → P (könnte auch Fusion F oder Amplifikation CNV sein – nNGM unterscheidet nicht), negativ → N, nicht auswertbar → UX |  |

#### Ungelöst (4)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `findingList/findingListEntry/referenceGroup/biopsyID` | Tumormaterial | ListEntryReference |  |  |  | Verweis auf tumorMaterial/specimen – Umsetzung offen (E-3: Unterformular von OS.Molekulargenetik / Abgleich über Eingangsnummer / eigenes Formular); Option E-8: Verweis auf das Material im abgeleiteten Befundformular (E-3 Weg B/C) |  |
| `findingList/findingListEntry/examinationsList/examinationListEntry/name` | Bezeichnung der Untersuchung | FreeText |  | C |  | Bezeichnung der Untersuchung: „Andere Methode(n)“ in OS.Molekulargenetik gilt nur je Einsendung, nicht je Untersuchung; Option E-8: Feld im Erweiterungskatalog des abgeleiteten Unterformulars |  |
| `findingList/findingListEntry/examinationsList/examinationListEntry/assay` | Assay | FreeText |  | C |  | Assay (Freitext): Bemerkung oder eigenes Feld im Erweiterungskatalog? (E-9 Frage 3) |  |
| `findingList/findingListEntry/examinationsList/examinationListEntry/resultDetail` | Beschreibung der Alteration | FreeText |  | C | OS.Molekulargenetische sonstige oder PCR Analyse (Unterformular von OS.Molekulargenetik) → Bemerkung | Beschreibung der Alteration: Bemerkung des Eintrags ist bei Neuerfassung ausgeblendet (nur sichtbar, wenn gefüllt); Option E-8: Feld im Erweiterungskatalog des abgeleiteten Unterformulars |  |

<details>
<summary>Strukturelemente (5: Listen, Gruppen, Listeneinträge)</summary>

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `findingList` | Befunde | List |  | Struktur |  |  |  |
| `findingList/findingListEntry` | Tumormaterial | ListEntry |  | Struktur |  |  |  |
| `findingList/findingListEntry/referenceGroup` | Referenzen | FieldGroup |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationsList` | Untersuchungen | List |  | Struktur |  |  |  |
| `findingList/findingListEntry/examinationsList/examinationListEntry` | Untersuchung | ListEntry |  | Struktur |  |  |  |

</details>

#### Werteübersetzungen

**`findingList/findingListEntry/examinationsList/examinationListEntry/result`** – Ergebnis

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| positiv | positiv | OS.MolGenErgebnis |  | P | Einfache Variante (Mutation / positiv) | vorläufig | ggf. F oder CNV |
| negativ | negativ | OS.MolGenErgebnis |  | N | Wildtyp (WT) / negativ | vorläufig |  |
| nicht auswertbar | nicht auswertbar | OS.MolGenErgebnis |  | UX | untersucht, kein Ergebnis | vorläufig |  |

## nNGM-spezifische Bögen

<details>
<summary><b>E-10</b> – nNGM-spezifische Bögen ohne Onkostar-Gegenstück (09.11.2026)</summary>

Status: teilweise umgesetzt – `NNGM.Anforderung` und `NNGM.Therapieinformation` am 10.11.2026 gebaut, importiert
und getestet (siehe `osc_nngm/README.md`); übrige Kandidaten offen
- `diagnosticsRequest` → Kandidat `NNGM.Anforderung` (Auftragsdaten, Anforderungsdatum als Bezugsdatum für
  „zur Anforderung“, E-7).
- `assessment` (MURIPEDIA-Archivierungscodes, klinische Information: zugelassene zielgerichtete Therapie, Studie,
  Off-Label, Vorstellung im molekularen Tumorboard) und `TherapyInformation` (Therapieinformation, hilfreich,
  umgesetzt, Grund der Nichtumsetzung) → Kandidat gemeinsames `NNGM.Therapieinformation`. „Vorstellung bei
  molekularem Tumorboard“ evtl. aus OS.Tumorkonferenz ableitbar – prüfen, ob dort ein molekulares Tumorboard
  unterscheidbar ist.
- `nngmPortal` (Nutzung des Patientenportals gewünscht) → Kandidat Feld in einem nNGM-Fall- bzw. Patientenformular
  (hängt an der Grundsatzfrage „Abbildung der Visiten“).
- `impalux` (Studienmodul IMPALUX, Kohorte A/B): je Diagnostik-Eintrag Ort der Probenentnahme (ICD-O-3),
  Multiplex-IHC-Panel (HER2, c-MET, PRAME, DLL3, TROP2, MAGE-A4 mit Färbemuster, H-Score, Expressionsanteilen,
  bei HER2 Intensität und Score 0–3+), RNA-Sequenzierung und Multiplex jeweils mit Datum/Materialverfügbarkeit/Grund/
  Bemerkung, HLA-Diagnostik (Datum, Befund). Zwei mögliche Lösungen, Entscheidung offen:
  A) **ganzer Bogen als eigenes Studienformular `NNGM.IMPALUX`** – Studiendaten bleiben zusammen;
  B) **Teilzuordnung:** Ort der Probenentnahme → OS.Molekulargenetik ICD-O-3 Lokalisation (sichtbar nur bei Probe aus
     LK/Metastase/Normalgewebe), Multiplex-Marker → IHC-Unterformular, Protein ERBB2/MET/PRAME/DLL3/TACSTD2/MAGEA4
     (alle im Genkatalog); Messwerte, Studienablauf, HLA und Kohorte im Erweiterungskatalog (E-8).
  `OS.Studie` kennt keine Kohorte; der Katalog `OS.Studien` ist in der Instanz leer.
- `consents` (167 Felder) → Kandidat `NNGM.Einwilligung`: Teilnahmeerklärung, Behandlungsvertrag,
  Einwilligungserklärung 2.2 / 4.0 / 4.1, Broad Consent 1.6d / 1.7.2 (MII), andere lokale Einwilligung – je Dokument
  Unterschrift ja/nein, Datum, Widerrufsdatum, Änderungsgrund (Korrektur / Widerruf) und je Version eigene
  Policy-Regeln (Datenweitergabe, Krankenkassendaten, Biomaterial, Kontakt, Zusatzbefunde …). OS.Einwilligung deckt
  nur LKR-Meldung, Tumordokumentation und PCO-Studie ab.
  Offene Fragen:
  1. **Broad Consent (MII):** Wo wird er am Standort geführt? Wenn in einem Einwilligungsmanagement (z. B. gICS),
     Übernahme von dort prüfen statt Doppelerfassung in Onkostar.
  2. **Versionen:** Jede neue Einwilligungsversion bringt eigene Felder (2.2 → 4.0 → 4.1) – das Formular muss mit
     jeder Version erweitert werden; Aufbau (ein Unterformular je Dokumenttyp/Version) beim Bau festlegen.

</details>

### MURIPEDIA Therapie Information (`assessment`)

6 Felder (je Meldung) – 6 vorläufig. Entscheidungen: E-10.

#### Vorläufig (6)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `assessmentDetailGroup/archiveCodeList/archiveCodeListEntry/creationDate` | Erstelldatum | MedicalDate | ja | C | NNGM.MURIPEDIA-Archivierungscode → creationDate | eigenes nNGM-Formular NNGM.MURIPEDIA-Archivierungscode mit nNGM-Codes, gebaut und getestet 10.11.2026 (E-10) |  |
| `assessmentDetailGroup/archiveCodeList/archiveCodeListEntry/nngmArchiveCode` | Archivierungscode (MURIPEDIA) für nNGM-Datenbank | NngmMuripediaCode | ja | C | NNGM.MURIPEDIA-Archivierungscode → nngmArchiveCode | eigenes nNGM-Formular NNGM.MURIPEDIA-Archivierungscode mit nNGM-Codes, gebaut und getestet 10.11.2026 (E-10) – NDP: Typ FreeText → NngmMuripediaCode |  |
| `assessmentDetailGroup/recommendationDetailGroup/approvedTargetedTherapy` | Zugelassene zielgerichtete Therapie | Enumeration |  | C | NNGM.Therapieinformation → approvedTargetedTherapy (OS.JaNein) | eigenes nNGM-Formular NNGM.Therapieinformation mit nNGM-Codes, gebaut und getestet 10.11.2026 (E-10); Katalog OS.JaNein statt NNGM.yesNo (Übersetzung beim Export, E-0 11.11.2026) |  |
| `assessmentDetailGroup/recommendationDetailGroup/clinicalStudy` | Klinische Studie | Enumeration |  | C | NNGM.Therapieinformation → clinicalStudy (OS.JaNein) | eigenes nNGM-Formular NNGM.Therapieinformation mit nNGM-Codes, gebaut und getestet 10.11.2026 (E-10); Katalog OS.JaNein statt NNGM.yesNo (Übersetzung beim Export, E-0 11.11.2026) |  |
| `assessmentDetailGroup/recommendationDetailGroup/offLabelTherapy` | Off-Label-Therapie | Enumeration |  | C | NNGM.Therapieinformation → offLabelTherapy (OS.JaNein) | eigenes nNGM-Formular NNGM.Therapieinformation mit nNGM-Codes, gebaut und getestet 10.11.2026 (E-10); Katalog OS.JaNein statt NNGM.yesNo (Übersetzung beim Export, E-0 11.11.2026) |  |
| `assessmentDetailGroup/recommendationDetailGroup/mtbPresentation` | Vorstellung bei molekularem Tumorboard | Enumeration |  | C | NNGM.Therapieinformation → mtbPresentation (OS.JaNein) | eigenes nNGM-Formular NNGM.Therapieinformation mit nNGM-Codes, gebaut und getestet 10.11.2026 (E-10); evtl. aus OS.Tumorkonferenz ableitbar – prüfen; Katalog OS.JaNein statt NNGM.yesNo (Übersetzung beim Export, E-0 11.11.2026) |  |

<details>
<summary>Strukturelemente (4: Listen, Gruppen, Listeneinträge)</summary>

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `assessmentDetailGroup` | Klinische Information | FieldGroup |  | Struktur |  |  |  |
| `assessmentDetailGroup/archiveCodeList` | Archivierungscodes (MURIPEDIA) | List | ja | Struktur |  |  |  |
| `assessmentDetailGroup/archiveCodeList/archiveCodeListEntry` | Archivierungscode (MURIPEDIA) | ListEntry |  | Struktur |  |  |  |
| `assessmentDetailGroup/recommendationDetailGroup` | Klinische Information für: | FieldGroup |  | Struktur |  |  |  |

</details>

#### Werteübersetzungen

**`assessmentDetailGroup/recommendationDetailGroup/approvedTargetedTherapy`** – Zugelassene zielgerichtete Therapie

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| yes | Ja | OS.JaNein |  | 1 | Ja | bestätigt | Export-Übersetzung |
| no | Nein | OS.JaNein |  | 0 | Nein | bestätigt | Export-Übersetzung |

**`assessmentDetailGroup/recommendationDetailGroup/clinicalStudy`** – Klinische Studie

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| yes | Ja | OS.JaNein |  | 1 | Ja | bestätigt | Export-Übersetzung |
| no | Nein | OS.JaNein |  | 0 | Nein | bestätigt | Export-Übersetzung |

**`assessmentDetailGroup/recommendationDetailGroup/offLabelTherapy`** – Off-Label-Therapie

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| yes | Ja | OS.JaNein |  | 1 | Ja | bestätigt | Export-Übersetzung |
| no | Nein | OS.JaNein |  | 0 | Nein | bestätigt | Export-Übersetzung |

**`assessmentDetailGroup/recommendationDetailGroup/mtbPresentation`** – Vorstellung bei molekularem Tumorboard

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| yes | Ja | OS.JaNein |  | 1 | Ja | bestätigt | Export-Übersetzung |
| no | Nein | OS.JaNein |  | 0 | Nein | bestätigt | Export-Übersetzung |

### Therapieinformation (`therapyInformation`)

4 Felder (je Meldung) – 4 vorläufig. Entscheidungen: E-10.

#### Vorläufig (4)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `information` | Therapieinformation | FreeText | ja | C | NNGM.Therapieinformation → information | eigenes nNGM-Formular NNGM.Therapieinformation mit nNGM-Codes, gebaut und getestet 10.11.2026 (E-10) | umgezogen von `TherapyInformation/information` |
| `wasHelpful` | Therapieinformation war hilfreich | Enumeration | ja | C | NNGM.Therapieinformation → wasHelpful (OS.JaNeinUnbekannt) | eigenes nNGM-Formular NNGM.Therapieinformation mit nNGM-Codes, gebaut und getestet 10.11.2026 (E-10); Katalog OS.JaNeinUnbekannt statt NNGM.yesNoUnknown (Übersetzung beim Export, E-0 11.11.2026) | umgezogen von `TherapyInformation/wasHelpful` |
| `wasImplemented` | Therapieinformation wurde umgesetzt | Enumeration | ja | C | NNGM.Therapieinformation → wasImplemented (OS.JaNeinUnbekannt) | eigenes nNGM-Formular NNGM.Therapieinformation mit nNGM-Codes, gebaut und getestet 10.11.2026 (E-10); Katalog OS.JaNeinUnbekannt statt NNGM.yesNoUnknown (Übersetzung beim Export, E-0 11.11.2026) | umgezogen von `TherapyInformation/wasImplemented` |
| `reasonForNonexecution` | Grund für die Nichtumsetzung | Enumeration | ja | C | NNGM.Therapieinformation → reasonForNonexecution | eigenes nNGM-Formular NNGM.Therapieinformation mit nNGM-Codes, gebaut und getestet 10.11.2026 (E-10); sichtbar nur bei umgesetzt = Nein | umgezogen von `TherapyInformation/reasonForNonexecution` |

#### Werteübersetzungen

**`wasHelpful`** – Therapieinformation war hilfreich

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| yes | Ja | OS.JaNeinUnbekannt |  | 1 | Ja | bestätigt | Export-Übersetzung |
| no | Nein | OS.JaNeinUnbekannt |  | 0 | Nein | bestätigt | Export-Übersetzung |
| unknown | Unbekannt | OS.JaNeinUnbekannt |  | 9 | Unbekannt | bestätigt | Export-Übersetzung |

**`wasImplemented`** – Therapieinformation wurde umgesetzt

| nNGM-Code | nNGM-Label | Onkostar-Katalog | Version | Onkostar-Code | Onkostar-Text | Status | Bemerkung |
|---|---|---|---|---|---|---|---|
| yes | Ja | OS.JaNeinUnbekannt |  | 1 | Ja | bestätigt | Export-Übersetzung |
| no | Nein | OS.JaNeinUnbekannt |  | 0 | Nein | bestätigt | Export-Übersetzung |
| unknown | Unbekannt | OS.JaNeinUnbekannt |  | 9 | Unbekannt | bestätigt | Export-Übersetzung |

### Patientenportal (`nngmPortal`)

2 Felder – 1 ungelöst, 1 offen. Entscheidungen: E-10.

#### Ungelöst (1)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `wishedNngmPortal` | Ist die Nutzung des Patientenportals durch den Patienten (weiterhin) gewünscht? | Enumeration | ja | C |  | nNGM-spezifisch, kein Gegenstück in Onkostar; Kandidat Feld in einem nNGM-Fall- bzw. Patientenformular ohne OS-Basis (E-8) |  |

#### Offen (1)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `nngmPortal` | Generierung Zugangsdaten Patientenportal | PatientPortalButton |  |  |  |  | neu |

### Deaktivierung PROs und/oder Patientenportal (`eproAndPortalDeactivation`)

1 Felder – 1 offen. Entscheidungen: E-10.

#### Offen (1)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `deactivatePortalAndMails` | Sollen Portalzugang und Patientenmails deaktiviert werden? | Enumeration | ja |  |  |  | neu |

### IMPALUX (`impalux`)

49 Felder – 49 ungelöst. Entscheidungen: E-10.

#### Ungelöst (49)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `cohort` | Kohorte | Enumeration | ja | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog); OS.Studie kennt keine Kohorte, Katalog OS.Studien in der Instanz leer |  |
| `diagnosticsList/diagnosticsListEntry/tumorMaterial` | Tumormaterial | ListEntryReference | ja |  |  | Verweis auf tumorMaterial/specimen – Umsetzung offen (E-3: Unterformular von OS.Molekulargenetik / Abgleich über Eingangsnummer / eigenes Formular); Option E-8: Verweis auf das Material im abgeleiteten Befundformular (E-3 Weg B/C) |  |
| `diagnosticsList/diagnosticsListEntry/samplingLocation` | Ort der Probenentnahme | Icd03Topography |  | B | OS.Molekulargenetik (Option B) → ICDO3Lokalisation (ICD-O-3 Lokalisation) | Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder: ICD-O-3 Lokalisation, sichtbar nur bei Probe aus LK/Metastase/Normalgewebe |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexDate` | Datum | MedicalDate | ja | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexMaterialAvailability` | Materialverfügbarkeit | Enumeration | ja | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexRemarks` | Bemerkungen | FreeText |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexReasonNoDiagnostics` | Grund für nicht ausgelöste Diagnostik | Enumeration |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexOtherReasonNoDiagnostics` | Bitte spezifizieren Sie "Sonstige". | FreeText |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/her2Group/her2StainingPattern` | Färbemuster | Autocomplete (mehrfach) |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/her2Group/her2PositiveCellRatio` | Anteil positiver Zellen | Integer |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/her2Group/her2PredominantIntensity` | Vorherrschende Intensität | Enumeration |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/her2Group/her2ImmunoReactiveScore` | Immunoreaktiver Score für HER2 | Enumeration |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/cmetGroup/cmetStainingPattern` | Färbemuster | Autocomplete (mehrfach) |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/cmetGroup/cmetHScore` | H-Score | Integer |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/cmetGroup/cmetNoExpression` | Prozentualer Anteil ohne Expression | Integer |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/cmetGroup/cmetWeakExpression` | Prozentualer Anteil mit schwacher Expression | Integer |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/cmetGroup/cmetModerateExpression` | Prozentualer Anteil mit mäßiger Expression | Integer |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/cmetGroup/cmetStrongExpression` | Prozentualer Anteil mit starker Expression | Integer |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/prameGroup/prameStainingPattern` | Färbemuster | Autocomplete (mehrfach) |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/prameGroup/prameHScore` | H-Score | Integer |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/prameGroup/prameNoExpression` | Prozentualer Anteil ohne Expression | Integer |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/prameGroup/prameWeakExpression` | Prozentualer Anteil mit schwacher Expression | Integer |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/prameGroup/prameModerateExpression` | Prozentualer Anteil mit mäßiger Expression | Integer |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/prameGroup/prameStrongExpression` | Prozentualer Anteil mit starker Expression | Integer |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/dll3Group/dll3StainingPattern` | Färbemuster | Autocomplete (mehrfach) |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/dll3Group/dll3HScore` | H-Score | Integer |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/dll3Group/dll3NoExpression` | Prozentualer Anteil ohne Expression | Integer |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/dll3Group/dll3WeakExpression` | Prozentualer Anteil mit schwacher Expression | Integer |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/dll3Group/dll3ModerateExpression` | Prozentualer Anteil mit mäßiger Expression | Integer |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/dll3Group/dll3StrongExpression` | Prozentualer Anteil mit starker Expression | Integer |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/trop2Group/trop2StainingPattern` | Färbemuster | Autocomplete (mehrfach) |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/trop2Group/trop2HScore` | H-Score | Integer |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/trop2Group/trop2NoExpression` | Prozentualer Anteil ohne Expression | Integer |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/trop2Group/trop2WeakExpression` | Prozentualer Anteil mit schwacher Expression | Integer |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/trop2Group/trop2ModerateExpression` | Prozentualer Anteil mit mäßiger Expression | Integer |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/trop2Group/trop2StrongExpression` | Prozentualer Anteil mit starker Expression | Integer |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/mageA4Group/mageA4StainingPattern` | Färbemuster | Autocomplete (mehrfach) |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/mageA4Group/mageA4HScore` | H-Score | Integer |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/mageA4Group/mageA4NoExpression` | Prozentualer Anteil ohne Expression | Integer |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/mageA4Group/mageA4WeakExpression` | Prozentualer Anteil mit schwacher Expression | Integer |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/mageA4Group/mageA4ModerateExpression` | Prozentualer Anteil mit mäßiger Expression | Integer |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/mageA4Group/mageA4StrongExpression` | Prozentualer Anteil mit starker Expression | Integer |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/rnaSeqGroup/rnaSeqDate` | Datum | MedicalDate | ja | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/rnaSeqGroup/rnaSeqMaterialAvailability` | Materialverfügbarkeit | Enumeration | ja | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/rnaSeqGroup/rnaSeqRemarks` | Bemerkungen | FreeText |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/rnaSeqGroup/rnaSeqReasonNoDiagnostics` | Grund für nicht ausgelöste Diagnostik | Enumeration |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/rnaSeqGroup/rnaSeqOtherReasonNoDiagnostics` | Bitte spezifizieren Sie "Sonstige". | FreeText |  | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/hlaDiagnosticsGroup/hlaDate` | Datum | MedicalDate | ja | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |
| `diagnosticsList/diagnosticsListEntry/hlaDiagnosticsGroup/hlaFindings` | Befund | FreeText | ja | C |  | Studiendaten ohne Gegenstück in Onkostar; Lösung offen (E-10): A) ganzer Bogen als eigenes Studienformular NNGM.IMPALUX; B) Teilzuordnung auf OS-Felder (dieses Feld bei B im Erweiterungskatalog) |  |

<details>
<summary>Strukturelemente (12: Listen, Gruppen, Listeneinträge)</summary>

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `diagnosticsList` | IMPALUX Diagnostik | List |  | Struktur |  |  |  |
| `diagnosticsList/diagnosticsListEntry` | IMPALUX Diagnostik | ListEntry |  | Struktur |  |  |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup` | Multiplex-Immunfluoreszenz | FieldGroup |  | Struktur |  |  |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup` | Multiplex-Immunfluoreszenz Panel | FieldGroup |  | Struktur |  |  |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/her2Group` | HER2 | FieldGroup |  | Struktur |  |  |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/cmetGroup` | cMET | FieldGroup |  | Struktur |  |  |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/prameGroup` | PRAME | FieldGroup |  | Struktur |  |  |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/dll3Group` | DLL3 | FieldGroup |  | Struktur |  |  |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/trop2Group` | TROP2 | FieldGroup |  | Struktur |  |  |  |
| `diagnosticsList/diagnosticsListEntry/multiplexGroup/multiplexPanelGroup/mageA4Group` | MAGE-A4 | FieldGroup |  | Struktur |  |  |  |
| `diagnosticsList/diagnosticsListEntry/rnaSeqGroup` | 3’-RNA-Sequenzierung | FieldGroup |  | Struktur |  |  |  |
| `diagnosticsList/diagnosticsListEntry/hlaDiagnosticsGroup` | HLA-Diagnostik | FieldGroup |  | Struktur |  |  |  |

</details>

### Zustimmungen nNGM (`consents`)

127 Felder – 122 ungelöst, 5 offen. Entscheidungen: E-10.

#### Ungelöst (122)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `participationDeclarationList/participationDeclarationListEntry/participationDeclarationChangeReason` | Grund der Änderung | Enumeration |  | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) |  |
| `participationDeclarationList/participationDeclarationListEntry/participationDeclarationWithdrawalDate` | Datum des Widerrufs | Date |  | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) |  |
| `participationDeclarationList/participationDeclarationListEntry/participationDeclarationSigned` | Der Patient hat alle vorgesehenen Unterschriften hinterlegt. | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) |  |
| `participationDeclarationList/participationDeclarationListEntry/participationDeclarationSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) |  |
| `treatmentContractList/treatmentContractListEntry/treatmentContractChangeReason` | Grund der Änderung | Enumeration |  | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) |  |
| `treatmentContractList/treatmentContractListEntry/treatmentContractWithdrawalDate` | Datum des Widerrufs | Date |  | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) |  |
| `treatmentContractList/treatmentContractListEntry/treatmentContractSigned` | Der Patient hat einen Behandlungsvertrag unterschrieben. | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) |  |
| `treatmentContractList/treatmentContractListEntry/treatmentContractSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) |  |
| `consentList/consent22ListEntry/consent22ChangeReason` | Grund der Änderung | Enumeration |  | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent22ListEntry/consent22WithdrawalDate` | Datum des Widerrufs | Date |  | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent22ListEntry/consent22PolicyRule1aGroup/consent22PolicyRule1aSigned` | Unterschrieben | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent22ListEntry/consent22PolicyRule1aGroup/consent22PolicyRule1aDateTime` | Datum der Patientenunterschrift | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent22ListEntry/consent22PolicyRule1bGroup/consent22PolicyRule1bSigned` | Unterschrieben | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent22ListEntry/consent22PolicyRule1bGroup/consent22PolicyRule1bDateTime` | Datum der Patientenunterschrift | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent22ListEntry/consent22PolicyRule2Group/consent22PolicyRule2Signed` | Unterschrieben | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent22ListEntry/consent22PolicyRule2Group/consent22PolicyRule2DateTime` | Datum der Patientenunterschrift | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent22ListEntry/consent22StatusResearchGroup/consent22PolicyRuleWPISigned` | Weitergabe pseudonymisierter krankheitsbezogener Daten (MDAT) innerhalb des nNGM und an kooperierende Partner - Unterschrieben | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent22ListEntry/consent22StatusResearchGroup/consent22PolicyRuleWPIDateTime` | Datum der Patientenunterschrift | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent22ListEntry/consent22StatusResearchGroup/consent22PolicyRuleWPSigned` | Weitergabe von MDAT und Resttumorproben innerhalb des nNGM und an kooperierende Partner - Unterschrieben | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent22ListEntry/consent22StatusResearchGroup/consent22PolicyRuleWPDateTime` | Datum der Patientenunterschrift | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent22ListEntry/consent22StatusResearchGroup/consent22PolicyRuleWDSigned` | Weitergabe pseudonymisierter krankheitsbezogener Daten (MDAT) in ein Drittland - Unterschrieben | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent22ListEntry/consent22StatusResearchGroup/consent22PolicyRuleWDDateTime` | Datum der Patientenunterschrift | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent22ListEntry/consent22StatusResearchGroup/consent22PolicyRuleWRSigned` | Weitergabe von MDAT und Resttumorproben in ein Drittland - Unterschrieben | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent22ListEntry/consent22StatusResearchGroup/consent22PolicyRuleWRDateTime` | Datum der Patientenunterschrift | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent22ListEntry/consent22StatusResearchGroup/consent22PolicyRuleWPKSigned` | Weitergabe pseudonymisierter krankheitsbezogener Daten (MDAT) zur kommerziellen Nutzung - Unterschrieben | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent22ListEntry/consent22StatusResearchGroup/consent22PolicyRuleWPKDateTime` | Datum der Patientenunterschrift | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent22ListEntry/consent22StatusResearchGroup/consent22PolicyRuleWKSigned` | Weitergabe von MDAT und Resttumorproben zur kommerziellen Nutzung - Unterschrieben | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent22ListEntry/consent22StatusResearchGroup/consent22PolicyRuleWKDateTime` | Datum der Patientenunterschrift | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent22ListEntry/consent22StatusResearchGroup/consent22PolicyRuleKWSigned` | Kontaktaufnahme des nNGM-Zentrums zu einem späteren Zeitpunkt zur Gewinnung weiterer Informationen über den Behandlungsverlauf - Unterschrieben | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent22ListEntry/consent22StatusResearchGroup/consent22PolicyRuleKWDateTime` | Datum der Patientenunterschrift | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent22ListEntry/consent22StatusResearchGroup/consent22PolicyRuleKESigned` | Kontaktaufnahme des nNGM-Zentrums zum Zweck des Einschlusses in eine mögliche infrage kommende neue Studie - Unterschrieben | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent22ListEntry/consent22StatusResearchGroup/consent22PolicyRuleKEDateTime` | Datum der Patientenunterschrift | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent22ListEntry/consent22StatusResearchGroup/consent22PolicyRuleRandomSigned` | Rückmeldung wichtiger gesundheitsrelevanter Ergebnisse (Zufallsfunde) - Unterschrieben | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent22ListEntry/consent22StatusResearchGroup/consent22PolicyRuleRandomDateTime` | Datum der Patientenunterschrift | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent40ListEntry/consent40ChangeReason` | Grund der Änderung | Enumeration |  | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent40ListEntry/consent40WithdrawalDate` | Datum des Widerrufs | Date |  | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent40ListEntry/consent40PolicyRule1Group/consent40PolicyRule1Consented` | Pflichtangabe für Teil 1 der Einwilligungserklärung: Ist der Patient mit den Inhalten gemäß den Ziffern 1 - 7 einverstanden? | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent40ListEntry/consent40PolicyRule1Group/consent40PolicyRule1Signed` | Patient / gesetzlicher Vertreter (Vorsorgebevollmächtigter) hat unterschrieben | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent40ListEntry/consent40PolicyRule1Group/consent40PolicyRule1SignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent40ListEntry/consent40PolicyRule2Group/consent40PolicyRule2ProcessingGroup/consent40PolicyRule2ProcessingConsented` | 1.1 - 1.3  Der Patient willigt in die Erhebung, Verarbeitung, Speicherung und wissenschaftliche Nutzung seiner Patientendaten wie in Punkt 1.1 bis 1.3 der Einwilligungserklärung und im Teil 1 der Patienteninformation beschrieben, ein. | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent40ListEntry/consent40PolicyRule2Group/consent40PolicyRule2ProcessingGroup/consent40PolicyRule2ProcessingSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent40ListEntry/consent40PolicyRule2Group/consent40PolicyRule2HealthInsuranceGroup/consent40PolicyRule2RetrospectiveHealthInsuranceConsented` | 2.1 Der Patient willigt rückwirkend für die Daten der vergangenen 10 Kalenderjahre, sowie in die Übermittlung seiner Versicherungsnummer an die nNGM-Geschäftsstelle bzw. eine beauftragte Treuhandstelle, ein. | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent40ListEntry/consent40PolicyRule2Group/consent40PolicyRule2HealthInsuranceGroup/consent40PolicyRule2RetrospectiveHealthInsuranceSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent40ListEntry/consent40PolicyRule2Group/consent40PolicyRule2HealthInsuranceGroup/consent40PolicyRule2HealthInsuranceConsented` | 2.2 Der Patient willigt ab dem Datum seiner Unterschrift für die Daten über einen Zeitraum von 10 Kalenderjahren, sowie in die Übermittlung seiner Versicherungsnummer an die nNGM-Geschäftsstelle bzw. eine beauftragte Treuhandstelle, ein. | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent40ListEntry/consent40PolicyRule2Group/consent40PolicyRule2HealthInsuranceGroup/consent40PolicyRule2HealthInsuranceSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent40ListEntry/consent40PolicyRule2Group/consent40PolicyRule2BioMaterialsGroup/consent40PolicyRule2BiomaterialsConsented` | 3.1 – 3.2 Der Patient willigt in die Gewinnung, Lagerung und wissenschaftliche Nutzung seiner Biomaterialien (Gewebe und Blut), wie in Punkt 3.1 bis 3.2 der Einwilligungserklärung und im Teil 2 der Patienteninformation beschrieben, ein. | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent40ListEntry/consent40PolicyRule2Group/consent40PolicyRule2BioMaterialsGroup/consent40PolicyRule2BiomaterialsSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent40ListEntry/consent40PolicyRule2Group/consent40PolicyRule2BioMaterialsGroup/consent40PolicyRule2BiomaterialsMdatConsented` | Der Patient stimmt der Weitergabe seiner krankheitsbezogenen Daten (MDAT) und, bei Einwilligung zu Punkt 2 der Patienteninformation, Biomaterialien für Forschungszwecke in ein Drittland zu. | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent40ListEntry/consent40PolicyRule2Group/consent40PolicyRule2BioMaterialsGroup/consent40PolicyRule2BiomaterialsMdatSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent40ListEntry/consent40PolicyRule2Group/consent40PolicyRule2BioMaterialsGroup/consent40PolicyRule2BiomaterialsCommercialMdatConsented` | Der Patient stimmt der kommerziellen Nutzung seiner krankheitsbezogenen Daten (MDAT) und, bei Einwilligung zu Punkt 2 der Patienteninformation, Biomaterialien für Forschungszwecke zu. | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent40ListEntry/consent40PolicyRule2Group/consent40PolicyRule2BioMaterialsGroup/consent40PolicyRule2BiomaterialsCommercialMdatSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent40ListEntry/consent40PolicyRule2Group/consent40PolicyRule2ContactGroup/consent40PolicyRule2ContactConsented` | 4.1 Der Patient willigt ein, dass er von der behandelnden Einrichtung erneut kontaktiert werden darf, um gegebenenfalls zusätzliche für wissenschaftliche Fragen relevante Informationen [falls zutreffend: oder Biomaterialien] zur Verfügung zu stellen, um über neue Forschungsvorhaben/Studien informiert zu werden, und/oder um seine Einwilligung in die Verknüpfung seiner Patientendaten mit  medizinischen Informationen aus anderen  Datenbanken einzuholen (siehe Punkt 4.1 im Teil 2 der Patienteninformation). | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent40ListEntry/consent40PolicyRule2Group/consent40PolicyRule2ContactGroup/consent40PolicyRule2ContactSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent40ListEntry/consent40PolicyRule2Group/consent40PolicyRule2ContactGroup/consent40PolicyRule2ContactAdditionalFindingsConsented` | 4.2 Der Patient willigt ein, dass er von der behandelnden Einrichtung wieder kontaktiert werden darf, um über medizinische Zusatzbefunde informiert zu werden (siehe Punkt 4.2 im Teil 2 der Patienteninformation). | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent40ListEntry/consent40PolicyRule2Group/consent40PolicyRule2ContactGroup/consent40PolicyRule2ContactAdditionalFindingsSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent40ListEntry/consent40PolicyRule2Group/consent40PolicyRule2RequiredGroup/consent40PolicyRule2RequiredConsented` | Ist der Patient mit den Inhalten gemäß den Ziffern 1 - 6 einverstanden? | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent40ListEntry/consent40PolicyRule2Group/consent40PolicyRule2RequiredGroup/consent40PolicyRule2RequiredSigned` | Patient / gesetzlicher Vertreter (Vorsorgebevollmächtigter) hat unterschrieben | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent40ListEntry/consent40PolicyRule2Group/consent40PolicyRule2RequiredGroup/consent40PolicyRule2RequiredSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent41ListEntry/consent41ChangeReason` | Grund der Änderung | Enumeration |  | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent41ListEntry/consent41WithdrawalDate` | Datum des Widerrufs | Date |  | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent41ListEntry/consent41PolicyRule2Group/consent41PolicyRule2ProcessingGroup/consent41PolicyRule2ProcessingConsented` | 1.1 - 1.3 Der Patient willigt in die Erhebung, Verarbeitung, Speicherung und wissenschaftliche Nutzung seiner Patientendaten wie in Punkt 1.1 bis 1.3 dieser Einwilligungserklärung und in der Patienteninformation beschrieben, ein. | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent41ListEntry/consent41PolicyRule2Group/consent41PolicyRule2ProcessingGroup/consent41PolicyRule2ProcessingSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent41ListEntry/consent41PolicyRule2Group/consent41PolicyRule2HealthInsuranceGroup/consent41PolicyRule2RetrospectiveHealthInsuranceConsented` | 2.1 Der Patient willigt rückwirkend für die Daten der vergangenen 10 Kalenderjahre, sowie in die Übermittlung seiner Versicherungsnummer an die nNGM-Geschäftsstelle bzw. eine beauftragte Treuhandstelle, ein. | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent41ListEntry/consent41PolicyRule2Group/consent41PolicyRule2HealthInsuranceGroup/consent41PolicyRule2RetrospectiveHealthInsuranceSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent41ListEntry/consent41PolicyRule2Group/consent41PolicyRule2HealthInsuranceGroup/consent41PolicyRule2HealthInsuranceConsented` | 2.2 Der Patient willigt ab dem Datum seiner Unterschrift für die Daten über einen Zeitraum von 10 Kalenderjahren, sowie in die Übermittlung seiner Versicherungsnummer an die nNGM-Geschäftsstelle bzw. eine beauftragte Treuhandstelle, ein. | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent41ListEntry/consent41PolicyRule2Group/consent41PolicyRule2HealthInsuranceGroup/consent41PolicyRule2HealthInsuranceSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent41ListEntry/consent41PolicyRule2Group/consent41PolicyRule2BioMaterialsGroup/consent41PolicyRule2BiomaterialsConsented` | 3.1 – 3.2 Der Patient willigt in die Gewinnung, Lagerung und wissenschaftliche Nutzung seiner Biomaterialien (Gewebe und Blut), wie in Punkt 3.1 bis 3.2 der Einwilligungserklärung und im Teil 2 der Patienteninformation beschrieben, ein. | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent41ListEntry/consent41PolicyRule2Group/consent41PolicyRule2BioMaterialsGroup/consent41PolicyRule2BiomaterialsSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent41ListEntry/consent41PolicyRule2Group/consent41PolicyRule2BioMaterialsGroup/consent41PolicyRule2BiomaterialsMdatConsented` | Der Patient stimmt der Weitergabe seiner krankheitsbezogenen Daten (MDAT) und, bei Einwilligung zu Punkt 3 der Patienteninformation, Biomaterialien für Forschungszwecke in ein Drittland zu. | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent41ListEntry/consent41PolicyRule2Group/consent41PolicyRule2BioMaterialsGroup/consent41PolicyRule2BiomaterialsMdatSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent41ListEntry/consent41PolicyRule2Group/consent41PolicyRule2BioMaterialsGroup/consent41PolicyRule2BiomaterialsCommercialMdatConsented` | Der Patient stimmt der kommerziellen Nutzung seiner krankheitsbezogenen Daten (MDAT) und, bei Einwilligung zu Punkt 3 der Patienteninformation, Biomaterialien für Forschungszwecke zu. | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent41ListEntry/consent41PolicyRule2Group/consent41PolicyRule2BioMaterialsGroup/consent41PolicyRule2BiomaterialsCommercialMdatSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent41ListEntry/consent41PolicyRule2Group/consent41PolicyRule2ContactGroup/consent41PolicyRule2ContactConsented` | 4.1 Der Patient willigt ein, dass er von der behandelnden Einrichtung erneut kontaktiert werden darf, um gegebenenfalls zusätzliche für wissenschaftliche Fragen relevante Informationen [falls zutreffend: oder Biomaterialien] zur Verfügung zu stellen, um über neue Forschungsvorhaben/Studien informiert zu werden, und/oder um seine Einwilligung in die Verknüpfung seiner Patientendaten mit medizinischen Informationen aus anderen Datenbanken einzuholen (siehe Punkt 4.1 der Patienteninformation). | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent41ListEntry/consent41PolicyRule2Group/consent41PolicyRule2ContactGroup/consent41PolicyRule2ContactSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent41ListEntry/consent41PolicyRule2Group/consent41PolicyRule2ContactGroup/consent41PolicyRule2ContactAdditionalFindingsConsented` | 4.2 Der Patient willigt ein, dass er von der behandelnden Einrichtung wieder kontaktiert werden darf, um über medizinische Zusatzbefunde informiert zu werden (siehe Punkt 4.2 der Patienteninformation). | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent41ListEntry/consent41PolicyRule2Group/consent41PolicyRule2ContactGroup/consent41PolicyRule2ContactAdditionalFindingsSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) | umbenannt |
| `consentList/consent16dListEntry/consent16dPolicyRule2Group/consent16dPolicyRule2ProcessingGroup/consent16dPolicyRule2ProcessingConsented` | 1.1 - 1.3 Der Patient willigt in die Erhebung, Verarbeitung, Speicherung und wissenschaftliche Nutzung seiner Patientendaten wie in Punkt 1.1 bis 1.3 der Einwilligungserklärung und Punkt 1 der Patienteninformation beschrieben, ein. | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent16dListEntry/consent16dPolicyRule2Group/consent16dPolicyRule2ProcessingGroup/consent16dPolicyRule2ProcessingSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent16dListEntry/consent16dPolicyRule2Group/consent16dPolicyRule2HealthInsuranceGroup/consent16dPolicyRule2RetrospectiveHealthInsuranceConsented` | 2.1 Der Patient willigt rückwirkend für die Daten der vergangenen 5 Kalenderjahre, sowie in die Übermittlung seiner Krankenversicherungs-Nummer an die zuständige Stelle, ein. | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent16dListEntry/consent16dPolicyRule2Group/consent16dPolicyRule2HealthInsuranceGroup/consent16dPolicyRule2RetrospectiveHealthInsuranceSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent16dListEntry/consent16dPolicyRule2Group/consent16dPolicyRule2HealthInsuranceGroup/consent16dPolicyRule2HealthInsuranceConsented` | 2.2 Der Patient willigt ab dem Datum seiner Unterschrift für die Daten über einen Zeitraum von 5 Jahren, sowie in die Übermittlung seiner Krankenversicherungs-Nummer an die zuständige Stelle, ein. | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent16dListEntry/consent16dPolicyRule2Group/consent16dPolicyRule2HealthInsuranceGroup/consent16dPolicyRule2HealthInsuranceSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent16dListEntry/consent16dPolicyRule2Group/consent16dPolicyRule2BioMaterialsGroup/consent16dPolicyRule2BiomaterialsConsented` | 3.1 - 3.3 Der Patient willigt in die Gewinnung, Lagerung und wissenschaftliche Nutzung seiner Biomaterialien (Gewebe und Körperflüssigkeiten), wie in Punkt 3.1 bis 3.3 der Einwilligungserklärung und Punkt 3 der Patienteninformation beschrieben, ein. | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent16dListEntry/consent16dPolicyRule2Group/consent16dPolicyRule2BioMaterialsGroup/consent16dPolicyRule2BiomaterialsSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent16dListEntry/consent16dPolicyRule2Group/consent16dPolicyRule2BioMaterialsGroup/consent16dPolicyRule2AdditionalBiomaterialsConsented` | Falls zutreffend: Der Patient willigt der Entnahme geringer zusätzlicher Mengen von Biomaterial bei einer sowieso stattfindenden Routine-Blutentnahme oder -Punktion in den unter Punkt 3.2 der Patienteninformation beschriebenen Grenzen ein. | Enumeration |  | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent16dListEntry/consent16dPolicyRule2Group/consent16dPolicyRule2BioMaterialsGroup/consent16dPolicyRule2AdditionalBiomaterialsSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate |  | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent16dListEntry/consent16dPolicyRule2Group/consent16dPolicyRule2ContactGroup/consent16dPolicyRule2ContactConsented` | 4.1 Der Patient willigt ein, dass er von der behandelnden Einrichtung erneut kontaktiert werden darf, um gegebenenfalls zusätzliche für wissenschaftliche Fragen relevante Informationen [falls zutreffend: oder Biomaterialien] zur Verfügung zu stellen, um über neue Forschungsvorhaben/Studien informiert zu werden, und/oder um seine Einwilligung in die Verknüpfung seiner Patientendaten mit medizinischen Informationen aus anderen Datenbanken einzuholen (siehe Punkt 4.1 der Patienteninformation). | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent16dListEntry/consent16dPolicyRule2Group/consent16dPolicyRule2ContactGroup/consent16dPolicyRule2ContactSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent16dListEntry/consent16dPolicyRule2Group/consent16dPolicyRule2ContactGroup/consent16dPolicyRule2ContactAdditionalFindingsConsented` | 4.2 Der Patient willigt ein, dass er von der behandelnden Einrichtung wieder kontaktiert werden darf, um über medizinische Zusatzbefunde informiert zu werden (siehe Punkt 4.2 der Patienteninformation). | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent16dListEntry/consent16dPolicyRule2Group/consent16dPolicyRule2ContactGroup/consent16dPolicyRule2ContactAdditionalFindingsSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent16dListEntry/consent16dWithdrawn` | Wurde die Einwilligung widerrufen? | Enumeration |  | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent16dListEntry/consent16dWithdrawalDate` | Datum des Widerrufs | Date | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent172ListEntry/consent172PolicyRule2Group/consent172PolicyRule2ProcessingGroup/consent172PolicyRule2ProcessingConsented` | 1.1 - 1.3 Der Patient willigt in die Erhebung, Verarbeitung, Speicherung und wissenschaftliche Nutzung seiner Patientendaten wie in Punkt 1.1 bis 1.3 der Einwilligungserklärung und Punkt 1 der Patienteninformation beschrieben, ein. | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent172ListEntry/consent172PolicyRule2Group/consent172PolicyRule2ProcessingGroup/consent172PolicyRule2ProcessingSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent172ListEntry/consent172PolicyRule2Group/consent172PolicyRule2ProcessingGroup/consent172PolicyRule2RetrospectiveProcessingConsented` | Falls zutreffend: Der Patient willigt in die Verarbeitung und wissenschaftliche Nutzung seiner Patientendaten, die im Rahmen früherer Behandlungen erhoben wurden, wie in Punkt 1.1 bis 1.3 der Einwilligungserklärung und Punkt 1 der Patienteninformation beschrieben, ein. | Enumeration |  | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent172ListEntry/consent172PolicyRule2Group/consent172PolicyRule2ProcessingGroup/consent172PolicyRule2RetrospectiveProcessingSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate |  | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent172ListEntry/consent172PolicyRule2Group/consent172PolicyRule2ProcessingGroup/consent172PolicyRule2ThirdCountryProcessingConsented` | Falls zutreffend: Der Patient stimmt der Übermittlung seiner Patientendaten in Länder, bei denen von der Europäischen Kommission kein angemessenes Datenschutzniveau festgestellt wurde, zu. Er wurde über die möglichen Risiken einer solchen Übermittlung aufgeklärt (Punkt 1.3 in der Patienteninformation). | Enumeration |  | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent172ListEntry/consent172PolicyRule2Group/consent172PolicyRule2ProcessingGroup/consent172PolicyRule2ThirdCountryProcessingSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate |  | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent172ListEntry/consent172PolicyRule2Group/consent172PolicyRule2HealthInsuranceGroup/consent172PolicyRule2RetrospectiveHealthInsuranceConsented` | 2.1 Der Patient willigt rückwirkend für die Daten der vergangenen 5 Kalenderjahre, sowie in die Übermittlung seiner Krankenversicherungs-Nummer an die zuständige Stelle, ein. | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent172ListEntry/consent172PolicyRule2Group/consent172PolicyRule2HealthInsuranceGroup/consent172PolicyRule2RetrospectiveHealthInsuranceSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent172ListEntry/consent172PolicyRule2Group/consent172PolicyRule2HealthInsuranceGroup/consent172PolicyRule2HealthInsuranceConsented` | 2.2 Der Patient willigt ab dem Datum seiner Unterschrift für die Daten über einen Zeitraum von 5 Jahren, sowie in die Übermittlung seiner Krankenversicherungs-Nummer an die zuständige Stelle, ein. | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent172ListEntry/consent172PolicyRule2Group/consent172PolicyRule2HealthInsuranceGroup/consent172PolicyRule2HealthInsuranceSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent172ListEntry/consent172PolicyRule2Group/consent172PolicyRule2BioMaterialsGroup/consent172PolicyRule2BiomaterialsConsented` | 3.1 – 3.2 Der Patient willigt in die Gewinnung, Lagerung und wissenschaftliche Nutzung seiner Biomaterialien (Gewebe und Körperflüssigkeiten), wie in Punkt 3.1 bis 3.3 der Einwilligungserklärung und Punkt 3 der Patienteninformation beschrieben, ein. | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent172ListEntry/consent172PolicyRule2Group/consent172PolicyRule2BioMaterialsGroup/consent172PolicyRule2BiomaterialsSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent172ListEntry/consent172PolicyRule2Group/consent172PolicyRule2BioMaterialsGroup/consent172PolicyRule2AdditionalBiomaterialsConsented` | Falls zutreffend: Der Patient willigt der Entnahme geringer zusätzlicher Mengen von Biomaterial bei einer sowieso stattfindenden Routine-Blutentnahme oder -Punktion in den unter Punkt 3.20 der Patienteninformation beschriebenen Grenzen ein. | Enumeration |  | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent172ListEntry/consent172PolicyRule2Group/consent172PolicyRule2BioMaterialsGroup/consent172PolicyRule2AdditionalBiomaterialsSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate |  | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent172ListEntry/consent172PolicyRule2Group/consent172PolicyRule2BioMaterialsGroup/consent172PolicyRule2RetrospectiveBiomaterialsConsented` | Falls zutreffend: Der Patient willigt in die Verarbeitung und wissenschaftliche Nutzung seiner Biomaterialien, die im Rahmen früherer Behandlungen gewonnen wurden, wie in Punkt 3.1 bis 3.3 der Einwilligungserklärung und Punkt 3 der Patienteninformation beschrieben, ein. | Enumeration |  | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent172ListEntry/consent172PolicyRule2Group/consent172PolicyRule2BioMaterialsGroup/consent172PolicyRule2RetrospectiveBiomaterialsSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate |  | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent172ListEntry/consent172PolicyRule2Group/consent172PolicyRule2BioMaterialsGroup/consent172PolicyRule2ThirdCountryBiomaterialsConsented` | Falls zutreffend: Seine Einwilligung umfasst auch die Weitergabe seiner Biomaterialien in Länder, bei denen von der Europäischen Kommission kein angemessenes Datenschutzniveau festgestellt wurde. Der Patient wurde über die möglichen Risiken einer solchen Weitergabe aufgeklärt (Punkt 1.3 in der Patienteninformation). | Enumeration |  | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent172ListEntry/consent172PolicyRule2Group/consent172PolicyRule2BioMaterialsGroup/consent172PolicyRule2ThirdCountryBiomaterialsSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate |  | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent172ListEntry/consent172PolicyRule2Group/consent172PolicyRule2ContactGroup/consent172PolicyRule2ContactConsented` | 4.1 Der Patient willigt ein, dass er von der behandelnden Einrichtung erneut kontaktiert werden darf, um gegebenenfalls zusätzliche für wissenschaftliche Fragen relevante Informationen [falls zutreffend: oder Biomaterialien] zur Verfügung zu stellen, um über neue Forschungsvorhaben/Studien informiert zu werden, und/oder um seine Einwilligung in die Verknüpfung seiner Patientendaten mit medizinischen Informationen aus anderen Datenbanken einzuholen (siehe Punkt 4.1 der Patienteninformation). | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent172ListEntry/consent172PolicyRule2Group/consent172PolicyRule2ContactGroup/consent172PolicyRule2ContactSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent172ListEntry/consent172PolicyRule2Group/consent172PolicyRule2ContactGroup/consent172PolicyRule2ContactAdditionalFindingsConsented` | 4.2 Der Patient willigt ein, dass er von der behandelnden Einrichtung wieder kontaktiert werden darf, um über medizinische Zusatzbefunde informiert zu werden (siehe Punkt 4.2 der Patienteninformation). | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent172ListEntry/consent172PolicyRule2Group/consent172PolicyRule2ContactGroup/consent172PolicyRule2ContactAdditionalFindingsSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent172ListEntry/consent172Withdrawn` | Wurde die Einwilligung widerrufen? | Enumeration |  | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/consent172ListEntry/consent172WithdrawalDate` | Datum des Widerrufs | Date | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10); Broad Consent (MII): ggf. Übernahme aus einem Einwilligungsmanagement (z. B. gICS) statt Doppelerfassung – offene Frage E-10 | umbenannt |
| `consentList/otherConsentListEntry/otherConsentChangeReason` | Grund der Änderung | Enumeration |  | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) |  |
| `consentList/otherConsentListEntry/otherConsentWithdrawalDate` | Datum des Widerrufs | Date |  | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) |  |
| `consentList/otherConsentListEntry/otherConsentName` | Bezeichnung (+Version) der (lokalen) Einwilligungserklärung | FreeText | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) |  |
| `consentList/otherConsentListEntry/otherConsentSignedDate` | Datum der Patientenunterschrift / gesetzlicher Vertreter (Vorsorgebevollmächtigter) | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) |  |
| `consentList/otherConsentListEntry/otherConsentValidityDuration` | Geltungsdauer | MedicalDate | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) |  |
| `consentList/otherConsentListEntry/otherConsentComplete` | Alle vorgesehenen Kreuze wurden mit "Ja" beantwortet. | Enumeration | ja | C |  | nNGM-Einwilligung, kein Gegenstück (OS.Einwilligung nur LKR/Tudok/PCO); Kandidat eigenes Formular NNGM.Einwilligung, je Dokument/Version ein Abschnitt bzw. Unterformular (E-10) |  |

#### Offen (5)

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `consentList/consent22ListEntry/consent22Version` | Versionsnummer der Einwilligung | DisplayValue |  |  |  |  | neu |
| `consentList/consent40ListEntry/consent40Version` | Versionsnummer der Einwilligung | DisplayValue |  |  |  |  | neu |
| `consentList/consent41ListEntry/consent41Version` | Versionsnummer der Einwilligung | DisplayValue |  |  |  |  | neu |
| `consentList/consent16dListEntry/consent16dVersion` | Versionsnummer der Einwilligung | DisplayValue |  |  |  |  | neu |
| `consentList/consent172ListEntry/consent172Version` | Versionsnummer der Einwilligung | DisplayValue |  |  |  |  | neu |

<details>
<summary>Strukturelemente (37: Listen, Gruppen, Listeneinträge)</summary>

| Feld | Label | NDP-Typ | Pflicht | Kat. | Onkostar-Ziel | Bemerkung | Herkunft |
|---|---|---|---|---|---|---|---|
| `participationDeclarationList` | Teilnahmeerklärungen | List |  | Struktur |  |  |  |
| `participationDeclarationList/participationDeclarationListEntry` | Teilnahmeerklärung | ListEntry |  | Struktur |  |  |  |
| `treatmentContractList` | Behandlungsverträge | List |  | Struktur |  |  |  |
| `treatmentContractList/treatmentContractListEntry` | Behandlungsvertrag | ListEntry |  | Struktur |  |  |  |
| `consentList` | Einwilligungserklärungen | List | ja | Struktur |  |  |  |
| `consentList/consent22ListEntry` | Einwilligungserklärung 2.2 | ListEntry |  | Struktur |  |  |  |
| `consentList/consent22ListEntry/consent22PolicyRule1aGroup` | Teil 1a: Molekularpathologische Diagnostik im nNGM | FieldGroup |  | Struktur |  |  |  |
| `consentList/consent22ListEntry/consent22PolicyRule1bGroup` | Teil 1b: Überregionale Beratung und Studiensuche im nNGM | FieldGroup |  | Struktur |  |  |  |
| `consentList/consent22ListEntry/consent22PolicyRule2Group` | Teil 2: Forschung im nNGM | FieldGroup |  | Struktur |  |  |  |
| `consentList/consent22ListEntry/consent22StatusResearchGroup` | Status der Einwilligungserklärung des Patienten - Forschungszwecke | FieldGroup |  | Struktur |  |  |  |
| `consentList/consent40ListEntry` | Einwilligungserklärung 4.0 | ListEntry |  | Struktur |  |  |  |
| `consentList/consent40ListEntry/consent40PolicyRule1Group` | Teil 1: Molekularpathologische Diagnostik und Beratung im nNGM (notwendig im Behandlungskontext) | FieldGroup |  | Struktur |  |  |  |
| `consentList/consent40ListEntry/consent40PolicyRule2Group` | Teil 2: Forschung im Rahmen des nNGM (freiwillig zur Unterstützung der Forschung) | FieldGroup |  | Struktur |  |  |  |
| `consentList/consent40ListEntry/consent40PolicyRule2Group/consent40PolicyRule2ProcessingGroup` | 1. Erhebung, Verarbeitung und wissenschaftliche Nutzung seiner Patientendaten | FieldGroup |  | Struktur |  |  |  |
| `consentList/consent40ListEntry/consent40PolicyRule2Group/consent40PolicyRule2HealthInsuranceGroup` | 2. Übertragung und wissenschaftliche Nutzung seiner Krankenkassendaten | FieldGroup |  | Struktur |  |  |  |
| `consentList/consent40ListEntry/consent40PolicyRule2Group/consent40PolicyRule2BioMaterialsGroup` | 3. Gewinnung, Lagerung und wissenschaftliche Nutzung seiner Biomaterialien | FieldGroup |  | Struktur |  |  |  |
| `consentList/consent40ListEntry/consent40PolicyRule2Group/consent40PolicyRule2ContactGroup` | 4. Möglichkeit einer erneuten Kontaktaufnahme | FieldGroup |  | Struktur |  |  |  |
| `consentList/consent40ListEntry/consent40PolicyRule2Group/consent40PolicyRule2RequiredGroup` | Pflichtfeld für Teil 2 der Einwilligungserklärung: | FieldGroup |  | Struktur |  |  |  |
| `consentList/consent41ListEntry` | Einwilligungserklärung 4.1 | ListEntry |  | Struktur |  |  |  |
| `consentList/consent41ListEntry/consent41PolicyRule2Group` | Einwilligung zur Forschung | FieldGroup |  | Struktur |  |  |  |
| `consentList/consent41ListEntry/consent41PolicyRule2Group/consent41PolicyRule2ProcessingGroup` | 1. Erhebung, Verarbeitung und wissenschaftliche Nutzung seiner Patientendaten | FieldGroup |  | Struktur |  |  |  |
| `consentList/consent41ListEntry/consent41PolicyRule2Group/consent41PolicyRule2HealthInsuranceGroup` | 2. Übertragung und wissenschaftliche Nutzung seiner Krankenkassendaten | FieldGroup |  | Struktur |  |  |  |
| `consentList/consent41ListEntry/consent41PolicyRule2Group/consent41PolicyRule2BioMaterialsGroup` | 3. Gewinnung, Lagerung und wissenschaftliche Nutzung seiner Biomaterialien | FieldGroup |  | Struktur |  |  |  |
| `consentList/consent41ListEntry/consent41PolicyRule2Group/consent41PolicyRule2ContactGroup` | 4. Möglichkeit einer erneuten Kontaktaufnahme | FieldGroup |  | Struktur |  |  |  |
| `consentList/consent16dListEntry` | Broad Consent 1.6d | ListEntry |  | Struktur |  |  |  |
| `consentList/consent16dListEntry/consent16dPolicyRule2Group` | Einwilligung zur Forschung | FieldGroup |  | Struktur |  |  |  |
| `consentList/consent16dListEntry/consent16dPolicyRule2Group/consent16dPolicyRule2ProcessingGroup` | 1. Erhebung, Verarbeitung und wissenschaftliche Nutzung seiner Patientendaten, wie in der Patienteninformation beschrieben | FieldGroup |  | Struktur |  |  |  |
| `consentList/consent16dListEntry/consent16dPolicyRule2Group/consent16dPolicyRule2HealthInsuranceGroup` | Falls zutreffend: 2. Übertragung und wissenschaftliche Nutzung seiner Krankenkassendaten | FieldGroup |  | Struktur |  |  |  |
| `consentList/consent16dListEntry/consent16dPolicyRule2Group/consent16dPolicyRule2BioMaterialsGroup` | Falls zutreffend: 3. Gewinnung, Lagerung und wissenschaftliche Nutzung seiner Biomaterialien (Gewebe und Körperflüssigkeiten), wie in der Patienteninformation beschrieben | FieldGroup |  | Struktur |  |  |  |
| `consentList/consent16dListEntry/consent16dPolicyRule2Group/consent16dPolicyRule2ContactGroup` | 4. Möglichkeit einer erneuten Kontaktaufnahme | FieldGroup |  | Struktur |  |  |  |
| `consentList/consent172ListEntry` | Broad Consent 1.7.2 | ListEntry |  | Struktur |  |  |  |
| `consentList/consent172ListEntry/consent172PolicyRule2Group` | Einwilligung zur Forschung | FieldGroup |  | Struktur |  |  |  |
| `consentList/consent172ListEntry/consent172PolicyRule2Group/consent172PolicyRule2ProcessingGroup` | 1. Erhebung, Verarbeitung und wissenschaftliche Nutzung seiner Patientendaten, wie in der Patienteninformation beschrieben | FieldGroup |  | Struktur |  |  |  |
| `consentList/consent172ListEntry/consent172PolicyRule2Group/consent172PolicyRule2HealthInsuranceGroup` | Falls zutreffend: 2. Übertragung und wissenschaftliche Nutzung seiner Krankenkassendaten | FieldGroup |  | Struktur |  |  |  |
| `consentList/consent172ListEntry/consent172PolicyRule2Group/consent172PolicyRule2BioMaterialsGroup` | 3. Gewinnung, Lagerung und wissenschaftliche Nutzung seiner Biomaterialien (Gewebe und Körperflüssigkeiten), wie in der Patienteninformation beschrieben | FieldGroup |  | Struktur |  |  |  |
| `consentList/consent172ListEntry/consent172PolicyRule2Group/consent172PolicyRule2ContactGroup` | 4. Möglichkeit einer erneuten Kontaktaufnahme | FieldGroup |  | Struktur |  |  |  |
| `consentList/otherConsentListEntry` | Andere (lokale) Einwilligung | ListEntry |  | Struktur |  |  |  |

</details>

## Entfallene Felder aus Schema 1.39

441 Felder des Importschemas 1.39 haben in NDP 2.0 kein Gegenstück. Ihre Entscheidungen bleiben hier
und in `ndp-entfallen.csv` erhalten. 107 davon sind `id`-Felder
der Listeneinträge, die NDP 2.0 nicht beschreibt (offene Frage 1.4).

| Bogen (Schema 1.39) | Felder | davon mit Entscheidung |
|---|---:|---:|
| Zustimmungen nNGM (`consents`) | 8 |  |
| Diagnosen (`tumorDiagnosis`) | 7 | 5 |
| Vitalstatus (`vitalStatus`) | 3 | 3 |
| Operation (`operationTherapy`) | 1 | 1 |
| Strahlentherapie (`radioTherapy`) | 1 | 1 |
| Systemische Therapie (`systemicTherapy`) | 4 | 2 |
| IMPALUX (`impalux`) | 1 |  |
| Eckdaten der Anforderung (`diagnosticsRequest`) | 14 | 13 |
| Tumormaterial (`tumorMaterial`) | 3 | 2 |
| Tumorstadium (`tumorStage`) | 14 | 5 |
| Histologie (`histology`) | 10 | 3 |
| Rezidiv/Progress + Resistenztestung (`progressRezidiv`) | 76 | 54 |
| Immunhistochemie (`preliminaryFindingsImmunohistochemistry`) | 65 | 31 |
| Nicht-standard nNGM Untersuchungen (`preliminaryOtherExaminations`) | 8 | 4 |
| Histologie (`diagnosticHistology`) | 14 | 6 |
| Immunhistochemie (`immunohistochemistry`) | 13 | 13 |
| Fast Track (`fastTrack`) | 91 | 87 |
| NGS DNA Panel (`lungPanel`) | 5 | 4 |
| NGS RNA Panel (`ngsFusion`) | 15 | 9 |
| ISH/FISH (`ishFish`) | 17 | 15 |
| Liquid Biopsy (`liquidBiopsy`) | 22 | 19 |
| Sonstige Untersuchungen (`otherExamination`) | 2 | 2 |
| Resistenztestung (`resistanceTesting`) | 46 | 37 |
| MURIPEDIA Therapie Information (`assessment`) | 1 | 1 |

<details>
<summary>Diagnosen (`tumorDiagnosis`): 6 Felder</summary>

| Feld (Schema 1.39) | Label | Kat. | Onkostar-Ziel | Status | Bemerkung |
|---|---|---|---|---|---|
| `diagnosisList/diagnosis/diagnosisType` | Art der Diagnose | C | NNGM.Diagnose (abgeleitet von OS.Diagnose, noch nicht gebaut) → diagnosisType | vorläufig | Enum firstDiagnosis/furtherDiagnosis. Kein Gegenstück in Onkostar; Bedeutung von furtherDiagnosis klären (weiterer Primärtumor -> weitere OS.Diagnose, ableitbar über Reihenfolge; Diagnoseänderung -> Feld Diagnoseveraenderung).; Ziel Erweiterungskatalog des abgeleiteten Formulars (E-8, Herstellerantwort 11.11.2026) |
| `diagnosisList/diagnosis/classification` | Klassifikation | A | OS.Diagnose → ICDO3Histologie | unvollständig | Codes identisch (31 von 32 nNGM-Werten im Katalog, Version 1399); C3812 (CUP, NCI-Code) fehlt; nur Code gespeichert, Text aus Katalog |
| `diagnosisList/diagnosis/stageDiagnosisV7` | Stadium der Diagnose | B | OS.Stadium → Stadium.UICCStadium | vorläufig | Schema: UiccV7EnumType = 0,IA,IB,IIA,IIB,IIIA,IIIB,IV,unknown (wie Excel). Alle in Auflage 7; unknown -> X. Offen: Ziel OS.Stadium (Datum = Diagnosedatum) bestätigen; wählt Onkostar die Auflage automatisch nach Datum? |
| `diagnosisList/diagnosis/stageDiagnosisV8` | Stadium der Diagnose | B | OS.Stadium → Stadium.UICCStadium | vorläufig | Schema: UiccV8EnumType = 0,IA1,IA2,IA3,IB,IIA,IIB,IIIA,IIIB,IIIC,IV,IVA,IVB,unknown (ohne IA, wie Excel; v9 ist ein eigenes Feld stageDiagnosisV9). Alle in Auflage 8; unknown -> X. Offen wie bei stageDiagnosisV7. |
| `diagnosisList/diagnosis/stageDiagnosisV9` | Stadium der Diagnose | B | OS.Stadium → Stadium.UICCStadium | ungelöst | Schema: UiccV9EnumType = 0,IA,IA1,IA2,IA3,IB,IIA,IIB,IIIA,IIIB,IIIC,IV,IVA,IVB,unknown. Onkostar 2.14.4 kennt keine TNM-Auflage 9 (OS.UICC-Stadium endet mit Auflage 8). |
| `diagnosisList/diagnosis/stageDiagnosisUnknown` | Stadium der Diagnose | B | OS.Stadium → Stadium.UICCStadium | ungelöst | Schema: UiccUnknownEnumType (Vereinigung aller Werte) für usedUiccVersion=unknown. In Onkostar ist jedes Stadium einer Katalogversion (Auflage) zugeordnet - 'Auflage unbekannt' gibt es nicht. |

</details>

<details>
<summary>Vitalstatus (`vitalStatus`): 2 Felder</summary>

| Feld (Schema 1.39) | Label | Kat. | Onkostar-Ziel | Status | Bemerkung |
|---|---|---|---|---|---|
| `observationList/observation/date` | Erhebungsdatum | A | OS.Abschluss → Datum (Prozedurdatum) | vorläufig |  |
| `observationList/observation/vitalState` | Vitalstatus | B | OS.Abschluss → Status | vorläufig | L → L, F → A, V → T |

</details>

<details>
<summary>Systemische Therapie (`systemicTherapy`): 1 Felder</summary>

| Feld (Schema 1.39) | Label | Kat. | Onkostar-Ziel | Status | Bemerkung |
|---|---|---|---|---|---|
| `systemTherapyLineList/systemTherapyLine/noTherapyGroup` | Therapie | C | NNGM.Systemische Therapie | vorläufig | Therapiefreie Zeit / Best Supportive Care: kein Gegenstück (Status „nicht durchgeführt“ passt nicht, BSC ist ein Zeitraum); Erweiterungskatalog des verknüpften Formulars, gebaut 10.11.2026 (E-8) |

</details>

<details>
<summary>Eckdaten der Anforderung (`diagnosticsRequest`): 13 Felder</summary>

| Feld (Schema 1.39) | Label | Kat. | Onkostar-Ziel | Status | Bemerkung |
|---|---|---|---|---|---|
| `requirementDataGroup/firstDiagnosis` | Tumordiagnose | D | NNGM.Anforderung → firstDiagnosis (Formularverweis auf OS.Diagnose) | vorläufig | Formularverweis speichert die prozedur.id des OS.Diagnose-Eintrags; gebaut und getestet 10.11.2026 |
| `requirementDataGroup/requirementPatientStay` | Patient war / ist zum Zeitpunkt dieser Anforderung | C | NNGM.Anforderung → requirementPatientStay | vorläufig | eigenes nNGM-Formular NNGM.Anforderung mit nNGM-Codes, gebaut und getestet 10.11.2026 (E-10) |
| `requirementDataGroup/additionalPerformerList/additionalPerformerListEntry/additionalPerformer` | Zusätzlicher Behandler | D | NNGM.Anforderung.Behandler → additionalPerformer | ungelöst | im Formular NNGM.Anforderung.Behandler vorläufig als Freitext; Abbildung der nNGM-Netzwerkpartner/-standorte offen (allgemeine Frage) |
| `diagnosticGroup/requestType` | Typ | C | NNGM.Anforderung → requestType | vorläufig | eigenes nNGM-Formular NNGM.Anforderung mit nNGM-Codes, gebaut und getestet 10.11.2026 (E-10) |
| `diagnosticRequirementGroup/requestedDiagnostics` | Gewünschte Diagnostik | C | NNGM.Anforderung → requestedDiagnostics | vorläufig | eigenes nNGM-Formular NNGM.Anforderung mit nNGM-Codes, gebaut und getestet 10.11.2026 (E-10) |
| `diagnosticRequirementGroup/histologicalClarification` | Histologische Abklärung | C | NNGM.Anforderung → histologicalClarification | vorläufig | eigenes nNGM-Formular NNGM.Anforderung mit nNGM-Codes, gebaut und getestet 10.11.2026 (E-10) |
| `diagnosticRequirementGroup/immunohistochemistry` | Immunhistochemie | C | NNGM.Anforderung → immunohistochemistry | vorläufig | eigenes nNGM-Formular NNGM.Anforderung mit nNGM-Codes, gebaut und getestet 10.11.2026 (E-10) |
| `diagnosticRequirementGroup/ngsPanel` | NGS Panel | C | NNGM.Anforderung → ngsPanel | vorläufig | eigenes nNGM-Formular NNGM.Anforderung mit nNGM-Codes, gebaut und getestet 10.11.2026 (E-10); Katalog OS.JaNein statt NNGM.yesNo (Übersetzung beim Export, E-0 11.11.2026) |
| `diagnosticRequirementGroup/fastTrack` | Fast Track | C | NNGM.Anforderung → fastTrack | vorläufig | eigenes nNGM-Formular NNGM.Anforderung mit nNGM-Codes, gebaut und getestet 10.11.2026 (E-10) |
| `diagnosticRequirementGroup/liquidBiopsy` | Liquid Biopsy | C | NNGM.Anforderung → liquidBiopsy | vorläufig | eigenes nNGM-Formular NNGM.Anforderung mit nNGM-Codes, gebaut und getestet 10.11.2026 (E-10) |
| `diagnosticRequirementGroup/reasonMissingBiopsy` | Grund für fehlende Biopsie | C | NNGM.Anforderung → reasonMissingBiopsy | vorläufig | eigenes nNGM-Formular NNGM.Anforderung mit nNGM-Codes, gebaut und getestet 10.11.2026 (E-10); sichtbar nur, wenn bei Liquid Biopsy keine Option gewählt ist |
| `tumorBoardRequirementGroup/tumorBoardParticipation` | Ich möchte am Tumorboard persönlich oder per Telefonkonferenz teilnehmen | C | NNGM.Anforderung → tumorBoardParticipation | vorläufig | eigenes nNGM-Formular NNGM.Anforderung mit nNGM-Codes, gebaut und getestet 10.11.2026 (E-10); Katalog OS.JaNein statt NNGM.yesNo (Übersetzung beim Export, E-0 11.11.2026) |
| `tumorBoardRequirementGroup/eMailAddressPhoneNumber` | Email-Adresse und/oder Telefonnummer | C | NNGM.Anforderung → eMailAddressPhoneNumber | vorläufig | eigenes nNGM-Formular NNGM.Anforderung mit nNGM-Codes, gebaut und getestet 10.11.2026 (E-10); sichtbar nur bei Tumorboard-Teilnahme = Ja |

</details>

<details>
<summary>Tumormaterial (`tumorMaterial`): 2 Felder</summary>

| Feld (Schema 1.39) | Label | Kat. | Onkostar-Ziel | Status | Bemerkung |
|---|---|---|---|---|---|
| `specimenList/specimen/tumorCellContent` | Tumorzellgehalt in % | A | OS.Molekulargenetik → Tumorzellgehalt | vorläufig | Zielformular hängt an E-3 (Weg A/B/C offen), Arbeitsstand OS.Molekulargenetik; im Formular nur sichtbar bei Analysemethode Sequenzierung/PCR/sonstige; Option E-8: Filter im abgeleiteten Formular lockern |
| `specimenList/specimen/extractionContext` | Entnahmekontext |  |  | ungelöst | kein Feld; evtl. aus Aufenthalt am Entnahmedatum ableitbar (zu prüfen) |

</details>

<details>
<summary>Tumorstadium (`tumorStage`): 13 Felder</summary>

| Feld (Schema 1.39) | Label | Kat. | Onkostar-Ziel | Status | Bemerkung |
|---|---|---|---|---|---|
| `observationList/observation/observationDetailsGroup/firstDiagnosis` | Erstdiagnose |  |  | ungelöst | [Rückfrage offen] kein Feld in OS.Stadium; Zusatzfeld, Ableitung (Vergleich mit Diagnosedatum) oder offen |
| `observationList/observation/observationDetailsGroup/curativeOperable` | Kurativ-operabel |  |  | ungelöst | [Rückfrage offen] kein Feld in OS.Stadium (OS.Operative Therapie.operabel ist anderer Kontext) |
| `observationList/observation/usedUiccVersionGroup/usedUiccVersion` | Genutzte UICC Version | B | OS.Stadium → dTNMT_propcat_version (Katalogversion TNM T/N/M) | ungelöst | version7/8 → Auflage 7/8 der TNM-Kataloge; version9/unknown ohne Gegenstück (keine TNM-9-Auflage) |
| `observationList/observation/tnmGroup/tnmTumorGroup/tumorSizeV7` | Größe und Ausdehnung des Tumors | B | OS.Stadium → dTNMT | bestätigt | Code ohne Kategoriebuchstaben (T1a→1a, TX→X, Tis→is, N2→2, M1c→1c); Katalogversion nach usedUiccVersion (Auflage 7/8); definitiver Block, definitiverTNM=ja |
| `observationList/observation/tnmGroup/tnmTumorGroup/tumorSizeV8` | Größe und Ausdehnung des Tumors | B | OS.Stadium → dTNMT | vorläufig | Code ohne Kategoriebuchstaben (T1a→1a, TX→X, Tis→is, N2→2, M1c→1c); Katalogversion nach usedUiccVersion (Auflage 7/8); definitiver Block, definitiverTNM=ja; Lücke: T1mi fehlt im Katalog (nur 1mic) |
| `observationList/observation/tnmGroup/tnmTumorGroup/tumorSizeV9` | Größe und Ausdehnung des Tumors |  | OS.Stadium → dTNMT | ungelöst | keine TNM-9-Auflage in Onkostar |
| `observationList/observation/tnmGroup/tnmTumorGroup/tumorSizeUnknown` | Größe und Ausdehnung des Tumors |  | OS.Stadium → dTNMT | ungelöst | Version unbekannt – keine Katalogversion zuordenbar |
| `observationList/observation/tnmGroup/lymphNodesGroup/lymphNodesCountV9` | Zahl und Lage der befallenen Lymphknoten |  | OS.Stadium → dTNMN | ungelöst | keine TNM-9-Auflage in Onkostar (N2a/N2b) |
| `observationList/observation/tnmGroup/lymphNodesGroup/lymphNodesCountUnknown` | Zahl und Lage der befallenen Lymphknoten |  | OS.Stadium → dTNMN | ungelöst | Version unbekannt |
| `observationList/observation/tnmGroup/metastasesGroup/metastasesStateV7` | Abwesenheit oder Vorhandensein von Metastasen | B | OS.Stadium → dTNMM (Spalte pTNMM) | vorläufig | Code ohne Kategoriebuchstaben (T1a→1a, TX→X, Tis→is, N2→2, M1c→1c); Katalogversion nach usedUiccVersion (Auflage 7/8); definitiver Block, definitiverTNM=ja; Lücke: MX fehlt in Auflage 7 |
| `observationList/observation/tnmGroup/metastasesGroup/metastasesStateV8` | Abwesenheit oder Vorhandensein von Metastasen | B | OS.Stadium → dTNMM (Spalte pTNMM) | bestätigt | Code ohne Kategoriebuchstaben (T1a→1a, TX→X, Tis→is, N2→2, M1c→1c); Katalogversion nach usedUiccVersion (Auflage 7/8); definitiver Block, definitiverTNM=ja |
| `observationList/observation/tnmGroup/metastasesGroup/metastasesStateV9` | Abwesenheit oder Vorhandensein von Metastasen |  | OS.Stadium → dTNMM | ungelöst | keine TNM-9-Auflage in Onkostar (M1c1/M1c2) |
| `observationList/observation/tnmGroup/metastasesGroup/metastasesStateVUnknown` | Abwesenheit oder Vorhandensein von Metastasen |  | OS.Stadium → dTNMM | ungelöst | Version unbekannt |

</details>

<details>
<summary>Histologie (`histology`): 9 Felder</summary>

| Feld (Schema 1.39) | Label | Kat. | Onkostar-Ziel | Status | Bemerkung |
|---|---|---|---|---|---|
| `histologies/histology/reference/biopsyID` | Tumormaterial |  |  | ungelöst | Verweis auf tumorMaterial/specimen – Umsetzung offen (E-3: Unterformular von OS.Molekulargenetik / Abgleich über Eingangsnummer / eigenes Formular); Option E-8: Verweis auf das Material im abgeleiteten Befundformular (E-3 Weg B/C) |
| `histologies/histology/histologyDetail/date` | Datum | A | OS.Pathologiebefund → HistologieDatum | vorläufig | [Rückfrage offen] Bedeutung histology vs. diagnosticHistology (Netzwerkzentrum) und Zielformular; „Datum Histologie/Entnahme“ |
| `histologies/histology/histologyDetail/grading` | Grading | B | OS.Pathologiebefund → Grading | vorläufig | [Rückfrage offen] Bedeutung histology vs. diagnosticHistology (Netzwerkzentrum) und Zielformular; Werte siehe werte-mapping.csv (G0 → T); sichtbar nur bei solider Erkrankung und Tumornachweis |
| `histologies/histology/detailAdeno/growthPatternLepidic` | Wachstumsmuster bei Adenokarzinom lepidisch | C |  | ungelöst | Wachstumsmuster Adenokarzinom: kein Gegenstück in Onkostar – vorerst zurückgestellt |
| `histologies/histology/detailAdeno/growthPatternAcinary` | Wachstumsmuster bei Adenokarzinom azinär | C |  | ungelöst | Wachstumsmuster Adenokarzinom: kein Gegenstück in Onkostar – vorerst zurückgestellt |
| `histologies/histology/detailAdeno/growthPatternPapillary` | Wachstumsmuster bei Adenokarzinom papillär | C |  | ungelöst | Wachstumsmuster Adenokarzinom: kein Gegenstück in Onkostar – vorerst zurückgestellt |
| `histologies/histology/detailAdeno/growthPatternMicropapillary` | Wachstumsmuster bei Adenokarzinom mikropapillär | C |  | ungelöst | Wachstumsmuster Adenokarzinom: kein Gegenstück in Onkostar – vorerst zurückgestellt |
| `histologies/histology/detailAdeno/growthPatternSolid` | Wachstumsmuster bei Adenokarzinom solide | C |  | ungelöst | Wachstumsmuster Adenokarzinom: kein Gegenstück in Onkostar – vorerst zurückgestellt |
| `histologies/histology/detailAdeno/percentSignetRingCellCarcinoma` | Anteil an Siegelringzellkarzinomen | C |  | ungelöst | Wachstumsmuster Adenokarzinom: kein Gegenstück in Onkostar – vorerst zurückgestellt |

</details>

<details>
<summary>Rezidiv/Progress + Resistenztestung (`progressRezidiv`): 64 Felder</summary>

| Feld (Schema 1.39) | Label | Kat. | Onkostar-Ziel | Status | Bemerkung |
|---|---|---|---|---|---|
| `observationList/observation/date` | Datum | A | OS.Verlauf (Basis von NNGM.Verlauf) → Datum | vorläufig |  |
| `observationList/observation/rezidivProgress` | Rezidiv/Progress | B | OS.Verlauf bzw. NNGM.Verlauf (E-9) → Variante A: Gesamtbeurteilung / Variante B: rezidivProgress | vorläufig | Variante offen (E-9): A) Gesamtbeurteilung nutzen, P (Progression) und Y (Rezidiv) bleiben unterscheidbar, beide → yes, keine Doppelerfassung; B) eigenes Ja/Nein-Feld (NNGM.yesNo) im Erweiterungskatalog von NNGM.Verlauf, genau wie nNGM; Variante B2) Gesamtbeurteilung im abgeleiteten Formular auf P/Y beschränken (Machbarkeit ungeprüft) |
| `observationList/observation/therapiesList/alk/alkDate` | Datum | A | OS.Molekulargenetik → Datum (Befunddatum) | vorläufig |  |
| `observationList/observation/therapiesList/alk/alkExaminations` | Durchgeführte Untersuchungen | B | OS.Molekulargenetik → Panel / AnalyseMethode | unvollständig | Panels/Tests: OS.MolDiag.Panels kennt nur 3 Panels (AmpliSeq v2, Oncomine v3, TSO500), nNGM rund 15 Panels + FISH-Tests → unvollständig; Option E-8: nNGM-Katalog im Erweiterungskatalog |
| `observationList/observation/therapiesList/alk/otherAlkExamination` | Bitte spezifizieren Sie "Andere" | C |  | ungelöst | Freitext „Andere“: kein Feld; Option E-8: Erweiterungskatalog von NNGM.Molekulargenetik |
| `observationList/observation/therapiesList/alk/alkFusionGroup/fusionPartner` | Fusionspartner | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → FusioniertesGen | vorläufig | nNGM Freitext, Onkostar Genkatalog (alternativ HGNC-Symbol des Fusionspartners als Freitext) |
| `observationList/observation/therapiesList/alk/alkTherapyList/alkTherapy/alkTherapyValue` | Therapie | D |  | ungelöst | frühere TKI-Therapien als nNGM-Namen (129 Werte inkl. Kombinationen) – ungeklärt: aus OS.Systemische Therapie/OS.Substanz ableiten (Übersetzung ATC → nNGM-Name, hängt am veralteten Substanzkatalog) oder eigenes Feld mit nNGM-Katalog (Doppelerfassung) (E-9 Frage) |
| `observationList/observation/therapiesList/braf/brafDate` | Datum | A | OS.Molekulargenetik → Datum (Befunddatum) | vorläufig |  |
| `observationList/observation/therapiesList/braf/brafExaminations` | Durchgeführte Untersuchungen | B | OS.Molekulargenetik → Panel / AnalyseMethode | unvollständig | Panels/Tests: OS.MolDiag.Panels kennt nur 3 Panels (AmpliSeq v2, Oncomine v3, TSO500), nNGM rund 15 Panels + FISH-Tests → unvollständig; Option E-8: nNGM-Katalog im Erweiterungskatalog |
| `observationList/observation/therapiesList/braf/otherBrafExamination` | Bitte spezifizieren Sie "Andere" | C |  | ungelöst | Freitext „Andere“: kein Feld; Option E-8: Erweiterungskatalog von NNGM.Molekulargenetik |
| `observationList/observation/therapiesList/braf/brafExon` | Exon | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → ExonInt | vorläufig | Feld „Exon“ (ExonText ist im Formular ausgeblendet) |
| `observationList/observation/therapiesList/braf/brafHgvsC` | c. (nach HGVS -Human Genome Variation Society) | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → cDNANomenklatur | vorläufig | sichtbar bei Ergebnis = P (Einfache Variante) |
| `observationList/observation/therapiesList/braf/brafHgvsP` | p. (nach HGVS -Human Genome Variation Society) | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → ProteinebeneNomenklatur | vorläufig | sichtbar bei Ergebnis = P (Einfache Variante) |
| `observationList/observation/therapiesList/braf/brafTherapyList/brafTherapy/brafTherapyValue` | Therapie | D |  | ungelöst | frühere TKI-Therapien als nNGM-Namen (129 Werte inkl. Kombinationen) – ungeklärt: aus OS.Systemische Therapie/OS.Substanz ableiten (Übersetzung ATC → nNGM-Name, hängt am veralteten Substanzkatalog) oder eigenes Feld mit nNGM-Katalog (Doppelerfassung) (E-9 Frage) |
| `observationList/observation/therapiesList/egfr/egfrDate` | Datum | A | OS.Molekulargenetik → Datum (Befunddatum) | vorläufig |  |
| `observationList/observation/therapiesList/egfr/egfrExaminations` | Durchgeführte Untersuchungen | B | OS.Molekulargenetik → Panel / AnalyseMethode | unvollständig | Panels/Tests: OS.MolDiag.Panels kennt nur 3 Panels (AmpliSeq v2, Oncomine v3, TSO500), nNGM rund 15 Panels + FISH-Tests → unvollständig; Option E-8: nNGM-Katalog im Erweiterungskatalog |
| `observationList/observation/therapiesList/egfr/otherEgfrExamination` | Bitte spezifizieren Sie "Andere" | C |  | ungelöst | Freitext „Andere“: kein Feld; Option E-8: Erweiterungskatalog von NNGM.Molekulargenetik |
| `observationList/observation/therapiesList/egfr/egfrMutationGroup/egfrExon` | Exon | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → ExonInt | vorläufig | Feld „Exon“ (ExonText ist im Formular ausgeblendet) |
| `observationList/observation/therapiesList/egfr/egfrMutationGroup/egfrHgvsC` | c. (nach HGVS -Human Genome Variation Society) | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → cDNANomenklatur | vorläufig | sichtbar bei Ergebnis = P (Einfache Variante) |
| `observationList/observation/therapiesList/egfr/egfrMutationGroup/egfrHgvsP` | p. (nach HGVS -Human Genome Variation Society) | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → ProteinebeneNomenklatur | vorläufig | sichtbar bei Ergebnis = P (Einfache Variante) |
| `observationList/observation/therapiesList/egfr/egfrTherapyList/egfrTherapy/egfrTherapyValue` | Therapie | D |  | ungelöst | frühere TKI-Therapien als nNGM-Namen (129 Werte inkl. Kombinationen) – ungeklärt: aus OS.Systemische Therapie/OS.Substanz ableiten (Übersetzung ATC → nNGM-Name, hängt am veralteten Substanzkatalog) oder eigenes Feld mit nNGM-Katalog (Doppelerfassung) (E-9 Frage) |
| `observationList/observation/therapiesList/fgfr/fgfrDate` | Datum | A | OS.Molekulargenetik → Datum (Befunddatum) | vorläufig |  |
| `observationList/observation/therapiesList/fgfr/fgfrExaminations` | Durchgeführte Untersuchungen | B | OS.Molekulargenetik → Panel / AnalyseMethode | unvollständig | Panels/Tests: OS.MolDiag.Panels kennt nur 3 Panels (AmpliSeq v2, Oncomine v3, TSO500), nNGM rund 15 Panels + FISH-Tests → unvollständig; Option E-8: nNGM-Katalog im Erweiterungskatalog |
| `observationList/observation/therapiesList/fgfr/otherFgfrExamination` | Bitte spezifizieren Sie "Andere" | C |  | ungelöst | Freitext „Andere“: kein Feld; Option E-8: Erweiterungskatalog von NNGM.Molekulargenetik |
| `observationList/observation/therapiesList/fgfr/fgfrTherapyList/fgfrTherapy/fgfrTherapyValue` | Therapie | D |  | ungelöst | frühere TKI-Therapien als nNGM-Namen (129 Werte inkl. Kombinationen) – ungeklärt: aus OS.Systemische Therapie/OS.Substanz ableiten (Übersetzung ATC → nNGM-Name, hängt am veralteten Substanzkatalog) oder eigenes Feld mit nNGM-Katalog (Doppelerfassung) (E-9 Frage) |
| `observationList/observation/therapiesList/kras/krasDate` | Datum | A | OS.Molekulargenetik → Datum (Befunddatum) | vorläufig |  |
| `observationList/observation/therapiesList/kras/krasExaminations` | Durchgeführte Untersuchungen | B | OS.Molekulargenetik → Panel / AnalyseMethode | unvollständig | Panels/Tests: OS.MolDiag.Panels kennt nur 3 Panels (AmpliSeq v2, Oncomine v3, TSO500), nNGM rund 15 Panels + FISH-Tests → unvollständig; Option E-8: nNGM-Katalog im Erweiterungskatalog |
| `observationList/observation/therapiesList/kras/otherKrasExamination` | Bitte spezifizieren Sie "Andere" | C |  | ungelöst | Freitext „Andere“: kein Feld; Option E-8: Erweiterungskatalog von NNGM.Molekulargenetik |
| `observationList/observation/therapiesList/kras/krasExon` | Exon | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → ExonInt | vorläufig | Feld „Exon“ (ExonText ist im Formular ausgeblendet) |
| `observationList/observation/therapiesList/kras/krasHgvsC` | c. (nach HGVS -Human Genome Variation Society) | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → cDNANomenklatur | vorläufig | sichtbar bei Ergebnis = P (Einfache Variante) |
| `observationList/observation/therapiesList/kras/krasHgvsP` | p. (nach HGVS -Human Genome Variation Society) | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → ProteinebeneNomenklatur | vorläufig | sichtbar bei Ergebnis = P (Einfache Variante) |
| `observationList/observation/therapiesList/kras/krasTherapyList/krasTherapy/krasTherapyValue` | Therapie | D |  | ungelöst | frühere TKI-Therapien als nNGM-Namen (129 Werte inkl. Kombinationen) – ungeklärt: aus OS.Systemische Therapie/OS.Substanz ableiten (Übersetzung ATC → nNGM-Name, hängt am veralteten Substanzkatalog) oder eigenes Feld mit nNGM-Katalog (Doppelerfassung) (E-9 Frage) |
| `observationList/observation/therapiesList/met/metDate` | Datum | A | OS.Molekulargenetik → Datum (Befunddatum) | vorläufig |  |
| `observationList/observation/therapiesList/met/metExaminations` | Durchgeführte Untersuchungen | B | OS.Molekulargenetik → Panel / AnalyseMethode | unvollständig | Panels/Tests: OS.MolDiag.Panels kennt nur 3 Panels (AmpliSeq v2, Oncomine v3, TSO500), nNGM rund 15 Panels + FISH-Tests → unvollständig; Option E-8: nNGM-Katalog im Erweiterungskatalog |
| `observationList/observation/therapiesList/met/otherMetExamination` | Bitte spezifizieren Sie "Andere" | C |  | ungelöst | Freitext „Andere“: kein Feld; Option E-8: Erweiterungskatalog von NNGM.Molekulargenetik |
| `observationList/observation/therapiesList/met/metExon` | Exon | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → ExonInt | vorläufig | Feld „Exon“ (ExonText ist im Formular ausgeblendet) |
| `observationList/observation/therapiesList/met/metHgvsC` | c. (nach HGVS -Human Genome Variation Society) | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → cDNANomenklatur | vorläufig | sichtbar bei Ergebnis = P (Einfache Variante) |
| `observationList/observation/therapiesList/met/metHgvsP` | p. (nach HGVS -Human Genome Variation Society) | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → ProteinebeneNomenklatur | vorläufig | sichtbar bei Ergebnis = P (Einfache Variante) |
| `observationList/observation/therapiesList/met/metTherapyList/metTherapy/metTherapyValue` | Therapie | D |  | ungelöst | frühere TKI-Therapien als nNGM-Namen (129 Werte inkl. Kombinationen) – ungeklärt: aus OS.Systemische Therapie/OS.Substanz ableiten (Übersetzung ATC → nNGM-Name, hängt am veralteten Substanzkatalog) oder eigenes Feld mit nNGM-Katalog (Doppelerfassung) (E-9 Frage) |
| `observationList/observation/therapiesList/ntrk1/ntrk1Date` | Datum | A | OS.Molekulargenetik → Datum (Befunddatum) | vorläufig |  |
| `observationList/observation/therapiesList/ntrk1/ntrk1Examinations` | Durchgeführte Untersuchungen | B | OS.Molekulargenetik → Panel / AnalyseMethode | unvollständig | Panels/Tests: OS.MolDiag.Panels kennt nur 3 Panels (AmpliSeq v2, Oncomine v3, TSO500), nNGM rund 15 Panels + FISH-Tests → unvollständig; Option E-8: nNGM-Katalog im Erweiterungskatalog |
| `observationList/observation/therapiesList/ntrk1/otherNtrk1Examination` | Bitte spezifizieren Sie "Andere" | C |  | ungelöst | Freitext „Andere“: kein Feld; Option E-8: Erweiterungskatalog von NNGM.Molekulargenetik |
| `observationList/observation/therapiesList/ntrk1/ntrk1FusionGroup/ntrk1FusionPartner` | Fusionspartner | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → FusioniertesGen | vorläufig | nNGM Freitext, Onkostar Genkatalog (alternativ HGNC-Symbol des Fusionspartners als Freitext) |
| `observationList/observation/therapiesList/ntrk1/ntrk1TherapyList/ntrk1Therapy/ntrk1TherapyValue` | Therapie | D |  | ungelöst | frühere TKI-Therapien als nNGM-Namen (129 Werte inkl. Kombinationen) – ungeklärt: aus OS.Systemische Therapie/OS.Substanz ableiten (Übersetzung ATC → nNGM-Name, hängt am veralteten Substanzkatalog) oder eigenes Feld mit nNGM-Katalog (Doppelerfassung) (E-9 Frage) |
| `observationList/observation/therapiesList/ntrk2/ntrk2Date` | Datum | A | OS.Molekulargenetik → Datum (Befunddatum) | vorläufig |  |
| `observationList/observation/therapiesList/ntrk2/ntrk2Examinations` | Durchgeführte Untersuchungen | B | OS.Molekulargenetik → Panel / AnalyseMethode | unvollständig | Panels/Tests: OS.MolDiag.Panels kennt nur 3 Panels (AmpliSeq v2, Oncomine v3, TSO500), nNGM rund 15 Panels + FISH-Tests → unvollständig; Option E-8: nNGM-Katalog im Erweiterungskatalog |
| `observationList/observation/therapiesList/ntrk2/otherNtrk2Examination` | Bitte spezifizieren Sie "Andere" | C |  | ungelöst | Freitext „Andere“: kein Feld; Option E-8: Erweiterungskatalog von NNGM.Molekulargenetik |
| `observationList/observation/therapiesList/ntrk2/ntrk2FusionGroup/ntrk2FusionPartner` | Fusionspartner | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → FusioniertesGen | vorläufig | nNGM Freitext, Onkostar Genkatalog (alternativ HGNC-Symbol des Fusionspartners als Freitext) |
| `observationList/observation/therapiesList/ntrk2/ntrk2TherapyList/ntrk2Therapy/ntrk2TherapyValue` | Therapie | D |  | ungelöst | frühere TKI-Therapien als nNGM-Namen (129 Werte inkl. Kombinationen) – ungeklärt: aus OS.Systemische Therapie/OS.Substanz ableiten (Übersetzung ATC → nNGM-Name, hängt am veralteten Substanzkatalog) oder eigenes Feld mit nNGM-Katalog (Doppelerfassung) (E-9 Frage) |
| `observationList/observation/therapiesList/ntrk3/ntrk3Date` | Datum | A | OS.Molekulargenetik → Datum (Befunddatum) | vorläufig |  |
| `observationList/observation/therapiesList/ntrk3/ntrk3Examinations` | Durchgeführte Untersuchungen | B | OS.Molekulargenetik → Panel / AnalyseMethode | unvollständig | Panels/Tests: OS.MolDiag.Panels kennt nur 3 Panels (AmpliSeq v2, Oncomine v3, TSO500), nNGM rund 15 Panels + FISH-Tests → unvollständig; Option E-8: nNGM-Katalog im Erweiterungskatalog |
| `observationList/observation/therapiesList/ntrk3/otherNtrk3Examination` | Bitte spezifizieren Sie "Andere" | C |  | ungelöst | Freitext „Andere“: kein Feld; Option E-8: Erweiterungskatalog von NNGM.Molekulargenetik |
| `observationList/observation/therapiesList/ntrk3/ntrk3FusionGroup/ntrk3FusionPartner` | Fusionspartner | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → FusioniertesGen | vorläufig | nNGM Freitext, Onkostar Genkatalog (alternativ HGNC-Symbol des Fusionspartners als Freitext) |
| `observationList/observation/therapiesList/ntrk3/ntrk3TherapyList/ntrk3Therapy/ntrk3TherapyValue` | Therapie | D |  | ungelöst | frühere TKI-Therapien als nNGM-Namen (129 Werte inkl. Kombinationen) – ungeklärt: aus OS.Systemische Therapie/OS.Substanz ableiten (Übersetzung ATC → nNGM-Name, hängt am veralteten Substanzkatalog) oder eigenes Feld mit nNGM-Katalog (Doppelerfassung) (E-9 Frage) |
| `observationList/observation/therapiesList/ret/retDate` | Datum | A | OS.Molekulargenetik → Datum (Befunddatum) | vorläufig |  |
| `observationList/observation/therapiesList/ret/retExaminations` | Durchgeführte Untersuchungen | B | OS.Molekulargenetik → Panel / AnalyseMethode | unvollständig | Panels/Tests: OS.MolDiag.Panels kennt nur 3 Panels (AmpliSeq v2, Oncomine v3, TSO500), nNGM rund 15 Panels + FISH-Tests → unvollständig; Option E-8: nNGM-Katalog im Erweiterungskatalog |
| `observationList/observation/therapiesList/ret/otherRetExamination` | Bitte spezifizieren Sie "Andere" | C |  | ungelöst | Freitext „Andere“: kein Feld; Option E-8: Erweiterungskatalog von NNGM.Molekulargenetik |
| `observationList/observation/therapiesList/ret/retFusionGroup/retFusionPartner` | Fusionspartner | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → FusioniertesGen | vorläufig | nNGM Freitext, Onkostar Genkatalog (alternativ HGNC-Symbol des Fusionspartners als Freitext) |
| `observationList/observation/therapiesList/ret/retTherapyList/retTherapy/retTherapyValue` | Therapie | D |  | ungelöst | frühere TKI-Therapien als nNGM-Namen (129 Werte inkl. Kombinationen) – ungeklärt: aus OS.Systemische Therapie/OS.Substanz ableiten (Übersetzung ATC → nNGM-Name, hängt am veralteten Substanzkatalog) oder eigenes Feld mit nNGM-Katalog (Doppelerfassung) (E-9 Frage) |
| `observationList/observation/therapiesList/ros1/ros1Date` | Datum | A | OS.Molekulargenetik → Datum (Befunddatum) | vorläufig |  |
| `observationList/observation/therapiesList/ros1/ros1Examinations` | Durchgeführte Untersuchungen | B | OS.Molekulargenetik → Panel / AnalyseMethode | unvollständig | Panels/Tests: OS.MolDiag.Panels kennt nur 3 Panels (AmpliSeq v2, Oncomine v3, TSO500), nNGM rund 15 Panels + FISH-Tests → unvollständig; Option E-8: nNGM-Katalog im Erweiterungskatalog |
| `observationList/observation/therapiesList/ros1/otherRos1Examination` | Bitte spezifizieren Sie "Andere" | C |  | ungelöst | Freitext „Andere“: kein Feld; Option E-8: Erweiterungskatalog von NNGM.Molekulargenetik |
| `observationList/observation/therapiesList/ros1/ros1FusionGroup/ros1FusionPartner` | Fusionspartner | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → FusioniertesGen | vorläufig | nNGM Freitext, Onkostar Genkatalog (alternativ HGNC-Symbol des Fusionspartners als Freitext) |
| `observationList/observation/therapiesList/ros1/ros1TherapyList/ros1Therapy/ros1TherapyValue` | Therapie | D |  | ungelöst | frühere TKI-Therapien als nNGM-Namen (129 Werte inkl. Kombinationen) – ungeklärt: aus OS.Systemische Therapie/OS.Substanz ableiten (Übersetzung ATC → nNGM-Name, hängt am veralteten Substanzkatalog) oder eigenes Feld mit nNGM-Katalog (Doppelerfassung) (E-9 Frage) |

</details>

<details>
<summary>Immunhistochemie (`preliminaryFindingsImmunohistochemistry`): 52 Felder</summary>

| Feld (Schema 1.39) | Label | Kat. | Onkostar-Ziel | Status | Bemerkung |
|---|---|---|---|---|---|
| `pfIhcs/pfIhc/biopsy/biopsyID` | Tumormaterial |  |  | ungelöst | Verweis auf tumorMaterial/specimen – Umsetzung offen (E-3: Unterformular von OS.Molekulargenetik / Abgleich über Eingangsnummer / eigenes Formular); Option E-8: Verweis auf das Material im abgeleiteten Befundformular (E-3 Weg B/C) |
| `pfIhcs/pfIhc/biopsy/dateOfResult` | Befunddatum | A | OS.Molekulargenetik → Datum (Befunddatum) | vorläufig | [Rückfrage offen] Vorbefunde vs. Befunde – gleiche Frage wie histology/diagnosticHistology |
| `pfIhcs/pfIhc/biopsy/resultNumber` | Befundnummer | A | OS.Molekulargenetik → Einsendenummer | vorläufig | [Rückfrage offen] Vorbefunde vs. Befunde – gleiche Frage wie histology/diagnosticHistology |
| `pfIhcs/pfIhc/site/siteLocation` | Standort | D |  | ungelöst | NngmNetworkLocation – allgemeine Frage Netzwerkpartner |
| `pfIhcs/pfIhc/IHC/ALK/date` | Datum | C |  | ungelöst | kein Datum je Marker im IHC-Unterformular, nur Datum der Einsendung; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) |
| `pfIhcs/pfIhc/IHC/ALK/anitbody` | Antikörper | C |  | ungelöst | Antikörper: kein Feld; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9); nNGM-Feldname „anitbody“ (Schreibfehler im Schema) |
| `pfIhcs/pfIhc/IHC/ALK/result` | Ergebnis | B | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → Ergebnis | ungelöst | positiv → P, negativ → N, nicht auswertbar → UX; „fraglich“ ohne Gegenstück (ungelöst) |
| `pfIhcs/pfIhc/IHC/BRAF/date` | Datum | C |  | ungelöst | kein Datum je Marker im IHC-Unterformular, nur Datum der Einsendung; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) |
| `pfIhcs/pfIhc/IHC/BRAF/anitbody` | Antikörper | C |  | ungelöst | Antikörper: kein Feld; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9); nNGM-Feldname „anitbody“ (Schreibfehler im Schema) |
| `pfIhcs/pfIhc/IHC/BRAF/result` | Ergebnis | B | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → Ergebnis | vorläufig | positiv → P, negativ → N, nicht auswertbar → UX |
| `pfIhcs/pfIhc/IHC/CK7/date` | Datum | C |  | ungelöst | kein Datum je Marker im IHC-Unterformular, nur Datum der Einsendung; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) |
| `pfIhcs/pfIhc/IHC/CK7/anitbody` | Antikörper | C |  | ungelöst | Antikörper: kein Feld; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9); nNGM-Feldname „anitbody“ (Schreibfehler im Schema) |
| `pfIhcs/pfIhc/IHC/CK7/result` | Ergebnis | B | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → Ergebnis | vorläufig | positiv → P, negativ → N, nicht auswertbar → UX |
| `pfIhcs/pfIhc/IHC/MET/date` | Datum | C |  | ungelöst | kein Datum je Marker im IHC-Unterformular, nur Datum der Einsendung; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) |
| `pfIhcs/pfIhc/IHC/MET/anitbody` | Antikörper | C |  | ungelöst | Antikörper: kein Feld; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9); nNGM-Feldname „anitbody“ (Schreibfehler im Schema) |
| `pfIhcs/pfIhc/IHC/MET/result` | Ergebnis | B | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → Ergebnis | ungelöst | positiv → P, negativ → N, nicht auswertbar → UX; „fraglich“ ohne Gegenstück (ungelöst) |
| `pfIhcs/pfIhc/IHC/MET/classification` | Klassifikation | C |  | ungelöst | MET-Klassifikation 0/1+/2+/3+: kein Feld; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) |
| `pfIhcs/pfIhc/IHC/MET/expression` | Expression high-level | C |  | ungelöst | MET-Expression ja/nein: kein Feld; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) |
| `pfIhcs/pfIhc/IHC/MIB1/date` | Datum | C |  | ungelöst | kein Datum je Marker im IHC-Unterformular, nur Datum der Einsendung; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) |
| `pfIhcs/pfIhc/IHC/MIB1/anitbody` | Antikörper | C |  | ungelöst | Antikörper: kein Feld; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9); nNGM-Feldname „anitbody“ (Schreibfehler im Schema) |
| `pfIhcs/pfIhc/IHC/MIB1/result` | Ergebnis | C |  | ungelöst | Ki-67-Bereich (<20 / 20–49 / 50–80 / >80 %): als Feld im Erweiterungskatalog (E-8), aus dem exakten Wert ableitbar; Alternative: Ki-67 (%) in OS.Pathologiebefund (anderes Formular) |
| `pfIhcs/pfIhc/IHC/MIB1/exactPercentage` | Genaue Prozentzahl | C |  | ungelöst | Ki-67 exakt (%): bevorzugt Feld im Erweiterungskatalog (E-8); Alternative: OS.Pathologiebefund → Ki67 (%) – anderes Formular als die übrigen IHC-Marker |
| `pfIhcs/pfIhc/IHC/NapsinA/date` | Datum | C |  | ungelöst | kein Datum je Marker im IHC-Unterformular, nur Datum der Einsendung; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) |
| `pfIhcs/pfIhc/IHC/NapsinA/anitbody` | Antikörper | C |  | ungelöst | Antikörper: kein Feld; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9); nNGM-Feldname „anitbody“ (Schreibfehler im Schema); nutzt hier die NTRK-Antikörperliste (vermutlich Fehler im Schema) |
| `pfIhcs/pfIhc/IHC/NapsinA/result` | Ergebnis | B | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → Ergebnis | vorläufig | positiv → P, negativ → N, nicht auswertbar → UX |
| `pfIhcs/pfIhc/IHC/Synaptophysin/neuroendocrineMarker` | Neuroendokrine Marker | B | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → Gen (Protein) | vorläufig | CD56 → NCAM1, Chromogranin → CHGA, Synaptophysin → SYP, Andere → otherNeuroendocrineMarker |
| `pfIhcs/pfIhc/IHC/Synaptophysin/otherNeuroendocrineMarker` | Bitte spezifizieren Sie "Andere" | B | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → Gen (Protein) | vorläufig | Freitext → Code im Genkatalog (Übersetzung nötig) |
| `pfIhcs/pfIhc/IHC/Synaptophysin/date` | Datum | C |  | ungelöst | kein Datum je Marker im IHC-Unterformular, nur Datum der Einsendung; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) |
| `pfIhcs/pfIhc/IHC/Synaptophysin/result` | Ergebnis | B | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → Ergebnis | vorläufig | positiv → P, negativ → N, nicht auswertbar → UX |
| `pfIhcs/pfIhc/IHC/NTRK1to3/date` | Datum | C |  | ungelöst | kein Datum je Marker im IHC-Unterformular, nur Datum der Einsendung; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) |
| `pfIhcs/pfIhc/IHC/NTRK1to3/anitbody` | Antikörper | C |  | ungelöst | Antikörper: kein Feld; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9); nNGM-Feldname „anitbody“ (Schreibfehler im Schema) |
| `pfIhcs/pfIhc/IHC/NTRK1to3/result` | Ergebnis | B | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → Ergebnis | vorläufig | positiv → P, negativ → N, nicht auswertbar → UX |
| `pfIhcs/pfIhc/IHC/P40/date` | Datum | C |  | ungelöst | kein Datum je Marker im IHC-Unterformular, nur Datum der Einsendung; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) |
| `pfIhcs/pfIhc/IHC/P40/anitbody` | Antikörper | C |  | ungelöst | Antikörper: kein Feld; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9); nNGM-Feldname „anitbody“ (Schreibfehler im Schema) |
| `pfIhcs/pfIhc/IHC/P40/result` | Ergebnis | B | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → Ergebnis | vorläufig | positiv → P, negativ → N, nicht auswertbar → UX |
| `pfIhcs/pfIhc/IHC/PDL1/date` | Datum | C |  | ungelöst | kein Datum je Marker im IHC-Unterformular, nur Datum der Einsendung; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) |
| `pfIhcs/pfIhc/IHC/PDL1/anitbody` | Antikörper | C |  | ungelöst | Antikörper: kein Feld; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9); nNGM-Feldname „anitbody“ (Schreibfehler im Schema) |
| `pfIhcs/pfIhc/IHC/PDL1/tpsGroup/tpsScore` | Tumor-Proportion-Score (TPS) | B | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → TC | vorläufig | TC-Score 0 → <1 %, 1–4 → 1–49 %, 5–6 → ≥50 %; alternativ aus TPS (%) ableitbar |
| `pfIhcs/pfIhc/IHC/PDL1/tpsGroup/tpsExactPercentage` | Genaue Prozentzahl | A | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → TPS | vorläufig | TPS (%) |
| `pfIhcs/pfIhc/IHC/PDL1/tpsGroup/tpsNoPercentage` | Keine genaue Prozentzahl | C |  | ungelöst | „nicht bestimmt / nicht auswertbar“ je Score: kein Feld; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) |
| `pfIhcs/pfIhc/IHC/PDL1/icsGroup/icsScore` | Immun-Cell-Score (IC) | B | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → ICScore | vorläufig | IC-Score 0 → <1 %, 1 → 1–4 %, 2 → 5–9 %, 3–6 → ≥10 % |
| `pfIhcs/pfIhc/IHC/PDL1/icsGroup/icsExactPercentage` | Genaue Prozentzahl | A | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → IC | vorläufig | IC (%) |
| `pfIhcs/pfIhc/IHC/PDL1/icsGroup/icsNoPercentage` | Keine genaue Prozentzahl | C |  | ungelöst | „nicht bestimmt / nicht auswertbar“ je Score: kein Feld; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) |
| `pfIhcs/pfIhc/IHC/PDL1/cpsGroup/cpsScore` | Combined-Positive-Score (CPS) | D |  | vorläufig | ja/nein „CPS bestimmt“: abgeleitet aus CPS ausgefüllt |
| `pfIhcs/pfIhc/IHC/PDL1/cpsGroup/cpsExactNumber` | Genaue Zahl | A | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → CPS | vorläufig |  |
| `pfIhcs/pfIhc/IHC/PDL1/cpsGroup/cpsNoPercentage` | Keine genaue Prozentzahl | C |  | ungelöst | „nicht bestimmt / nicht auswertbar“ je Score: kein Feld; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) |
| `pfIhcs/pfIhc/IHC/PDL1/result` | Ergebnis | B | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → Ergebnis | vorläufig | nicht auswertbar → UX; auswertbar → Ergebnis gesetzt (Scores ausgefüllt) |
| `pfIhcs/pfIhc/IHC/ROS1/date` | Datum | C |  | ungelöst | kein Datum je Marker im IHC-Unterformular, nur Datum der Einsendung; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) |
| `pfIhcs/pfIhc/IHC/ROS1/result` | Ergebnis | B | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → Ergebnis | ungelöst | positiv → P, negativ → N, nicht auswertbar → UX; „fraglich“ ohne Gegenstück (ungelöst) |
| `pfIhcs/pfIhc/IHC/TTF1/date` | Datum | C |  | ungelöst | kein Datum je Marker im IHC-Unterformular, nur Datum der Einsendung; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9) |
| `pfIhcs/pfIhc/IHC/TTF1/anitbody` | Antikörper | C |  | ungelöst | Antikörper: kein Feld; Vorschlag E-8: abgeleitetes IHC-Unterformular mit Erweiterungskatalog (E-9); nNGM-Feldname „anitbody“ (Schreibfehler im Schema) |
| `pfIhcs/pfIhc/IHC/TTF1/result` | Ergebnis | B | OS.Molekulargenetische Immunhistochemie (Unterformular von OS.Molekulargenetik) → Ergebnis | vorläufig | positiv → P, negativ → N, nicht auswertbar → UX |

</details>

<details>
<summary>Nicht-standard nNGM Untersuchungen (`preliminaryOtherExaminations`): 6 Felder</summary>

| Feld (Schema 1.39) | Label | Kat. | Onkostar-Ziel | Status | Bemerkung |
|---|---|---|---|---|---|
| `findingList/finding/reference/biopsyID` | Tumormaterial |  |  | ungelöst | Verweis auf tumorMaterial/specimen – Umsetzung offen (E-3: Unterformular von OS.Molekulargenetik / Abgleich über Eingangsnummer / eigenes Formular); Option E-8: Verweis auf das Material im abgeleiteten Befundformular (E-3 Weg B/C) |
| `findingList/finding/examinations/examination/name` | Bezeichnung der Untersuchung | C |  | ungelöst | Bezeichnung der Untersuchung: „Andere Methode(n)“ in OS.Molekulargenetik gilt nur je Einsendung, nicht je Untersuchung; Option E-8: Feld im Erweiterungskatalog des abgeleiteten Unterformulars |
| `findingList/finding/examinations/examination/assay` | Assay | C |  | ungelöst | Assay (Freitext): Bemerkung oder eigenes Feld im Erweiterungskatalog? (E-9 Frage 3) |
| `findingList/finding/examinations/examination/gene` | Gen | B | OS.Molekulargenetische sonstige oder PCR Analyse (Unterformular von OS.Molekulargenetik) → Gen | vorläufig | nNGM Freitext → Gen-Code (Übersetzung nötig) |
| `findingList/finding/examinations/examination/result` | Ergebnis | B | OS.Molekulargenetische sonstige oder PCR Analyse (Unterformular von OS.Molekulargenetik) → Ergebnis | vorläufig | positiv → P (könnte auch Fusion F oder Amplifikation CNV sein – nNGM unterscheidet nicht), negativ → N, nicht auswertbar → UX |
| `findingList/finding/examinations/examination/resultDetail` | Beschreibung der Alteration | C | OS.Molekulargenetische sonstige oder PCR Analyse (Unterformular von OS.Molekulargenetik) → Bemerkung | ungelöst | Beschreibung der Alteration: Bemerkung des Eintrags ist bei Neuerfassung ausgeblendet (nur sichtbar, wenn gefüllt); Option E-8: Feld im Erweiterungskatalog des abgeleiteten Unterformulars |

</details>

<details>
<summary>Histologie (`diagnosticHistology`): 13 Felder</summary>

| Feld (Schema 1.39) | Label | Kat. | Onkostar-Ziel | Status | Bemerkung |
|---|---|---|---|---|---|
| `pfHistologies/pfHistology/biopsy/biopsyID` | Tumormaterial |  |  | ungelöst | Verweis auf tumorMaterial/specimen – Umsetzung offen (E-3: Unterformular von OS.Molekulargenetik / Abgleich über Eingangsnummer / eigenes Formular); Option E-8: Verweis auf das Material im abgeleiteten Befundformular (E-3 Weg B/C) |
| `pfHistologies/pfHistology/biopsy/dateOfResult` | Befunddatum | A | OS.Pathologiebefund → Befundausgang | vorläufig | [Rückfrage offen] Bedeutung histology vs. diagnosticHistology (Netzwerkzentrum) und Zielformular |
| `pfHistologies/pfHistology/biopsy/resultNumber` | Befundnummer | A | OS.Pathologiebefund → Einsendenummer | vorläufig | [Rückfrage offen] Bedeutung histology vs. diagnosticHistology (Netzwerkzentrum) und Zielformular; nNGM max. 200 Zeichen, Onkostar Textfeld |
| `pfHistologies/pfHistology/histologyGroup/classification` | Klassifikation | A | OS.Pathologiebefund → ICDO3Histologie | unvollständig | Codes identisch (31 von 32 nNGM-Werten im Katalog, Version 1399); C3812 (CUP, NCI-Code) fehlt; nur Code gespeichert, Text aus Katalog; im Formular nur sichtbar mit Tumornachweis |
| `pfHistologies/pfHistology/histologyGroup/Localization` | Lokalisation | A | OS.Pathologiebefund → ICDO3Lokalisation | vorläufig | Werteliste (Lunge + typische Metastasenorte) spricht für Entnahmestelle; nicht ausdrücklich definiert → Frage an nNGM; im Formular nur sichtbar bei Präparat = Biopsie; Option E-8: Filter (Präparat = Biopsie) im abgeleiteten Formular lockern |
| `pfHistologies/pfHistology/histologyGroup/grading` | Grading | B | OS.Pathologiebefund → Grading | vorläufig | [Rückfrage offen] Bedeutung histology vs. diagnosticHistology (Netzwerkzentrum) und Zielformular; Werte siehe werte-mapping.csv (G0 → T); sichtbar nur bei solider Erkrankung und Tumornachweis |
| `pfHistologies/pfHistology/adenoDetailsGroup/hasAdenoDetails` | Nähere histologische Beschreibung des Adenokarzinoms | C |  | ungelöst | Wachstumsmuster Adenokarzinom: kein Gegenstück in Onkostar – vorerst zurückgestellt (Schalter, ggf. ableitbar aus ausgefüllten Mustern) |
| `pfHistologies/pfHistology/adenoDetailsGroup/growthPatternLepidic` | Wachstumsmuster bei Adenokarzinom lepidisch | C |  | ungelöst | Wachstumsmuster Adenokarzinom: kein Gegenstück in Onkostar – vorerst zurückgestellt |
| `pfHistologies/pfHistology/adenoDetailsGroup/growthPatternAcinary` | Wachstumsmuster bei Adenokarzinom azinär | C |  | ungelöst | Wachstumsmuster Adenokarzinom: kein Gegenstück in Onkostar – vorerst zurückgestellt |
| `pfHistologies/pfHistology/adenoDetailsGroup/growthPatternPapillary` | Wachstumsmuster bei Adenokarzinom papillär | C |  | ungelöst | Wachstumsmuster Adenokarzinom: kein Gegenstück in Onkostar – vorerst zurückgestellt |
| `pfHistologies/pfHistology/adenoDetailsGroup/growthPatternMicropapillary` | Wachstumsmuster bei Adenokarzinom mikropapillär | C |  | ungelöst | Wachstumsmuster Adenokarzinom: kein Gegenstück in Onkostar – vorerst zurückgestellt |
| `pfHistologies/pfHistology/adenoDetailsGroup/growthPatternSolid` | Wachstumsmuster bei Adenokarzinom solide | C |  | ungelöst | Wachstumsmuster Adenokarzinom: kein Gegenstück in Onkostar – vorerst zurückgestellt |
| `pfHistologies/pfHistology/adenoDetailsGroup/percentSignetRingCellCarcinoma` | Anteil an Siegelringzellkarzinomen | C |  | ungelöst | Wachstumsmuster Adenokarzinom: kein Gegenstück in Onkostar – vorerst zurückgestellt |

</details>

<details>
<summary>Fast Track (`fastTrack`): 78 Felder</summary>

| Feld (Schema 1.39) | Label | Kat. | Onkostar-Ziel | Status | Bemerkung |
|---|---|---|---|---|---|
| `findingList/finding/reference/biopsyID` | Tumormaterial |  |  | ungelöst | Verweis auf tumorMaterial/specimen – Umsetzung offen (E-3: Unterformular von OS.Molekulargenetik / Abgleich über Eingangsnummer / eigenes Formular); Option E-8: Verweis auf das Material im abgeleiteten Befundformular (E-3 Weg B/C) |
| `findingList/finding/reference/examinationResultDate` | Datum Untersuchungsergebnis | A | OS.Molekulargenetik → Datum (Befunddatum) | vorläufig |  |
| `findingList/finding/reference/analysisPossible` | Analyse möglich | C |  | ungelöst | kein Feld auf Befund-Ebene; Option E-8: Erweiterungskatalog von NNGM.Molekulargenetik |
| `findingList/finding/reference/noAnalysisReason` | Grund | C |  | ungelöst | kein Feld; Option E-8: Erweiterungskatalog von NNGM.Molekulargenetik |
| `findingList/finding/reference/otherNoAnalysisReason` | Bitte spezifizieren Sie "Anderes" | C |  | ungelöst | kein Feld; Option E-8: Erweiterungskatalog von NNGM.Molekulargenetik |
| `findingList/finding/reference/comment` | Kommentar | A | OS.Molekulargenetik → Bemerkung | vorläufig |  |
| `findingList/finding/examination/examFastTrack/ALK/date` | Datum Untersuchungsergebnis | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Datum | vorläufig |  |
| `findingList/finding/examination/examFastTrack/ALK/assay` | Analysemethoden | B | OS.Molekulargenetik → AnalyseMethoden (+ ArtDerSequenzierung) | unvollständig | Analysemethoden gröber als nNGM: qPCR, RT-PCR, Fragmentlängen- und Schmelzkurvenanalyse → alle P; Export aus P nicht eindeutig (E-9) |
| `findingList/finding/examination/examFastTrack/ALK/otherAssay` | Andere | A | OS.Molekulargenetik → MolDiagMethodeAndere | vorläufig | sichtbar bei Analysemethode Andere |
| `findingList/finding/examination/examFastTrack/ALK/analysisPossible` | Analyse möglich | D | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis = UX bei nein | vorläufig | nein → Ergebnis UX (untersucht, kein Ergebnis); ja → Ergebnis gesetzt |
| `findingList/finding/examination/examFastTrack/ALK/result` | Ergebnis | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis | vorläufig | Fusion → F, keine Fusion → N, nicht auswertbar → UX |
| `findingList/finding/examination/examFastTrack/BRAF15/date` | Datum Untersuchungsergebnis | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Datum | vorläufig |  |
| `findingList/finding/examination/examFastTrack/BRAF15/assay` | Analysemethoden | B | OS.Molekulargenetik → AnalyseMethoden (+ ArtDerSequenzierung) | unvollständig | Analysemethoden gröber als nNGM: qPCR, RT-PCR, Fragmentlängen- und Schmelzkurvenanalyse → alle P; Export aus P nicht eindeutig (E-9) |
| `findingList/finding/examination/examFastTrack/BRAF15/otherAssay` | Andere | A | OS.Molekulargenetik → MolDiagMethodeAndere | vorläufig | sichtbar bei Analysemethode Andere |
| `findingList/finding/examination/examFastTrack/BRAF15/analysisPossible` | Analyse möglich | D | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis = UX bei nein | vorläufig | nein → Ergebnis UX (untersucht, kein Ergebnis); ja → Ergebnis gesetzt |
| `findingList/finding/examination/examFastTrack/BRAF15/result` | Ergebnis | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis | vorläufig | „keine aktivierende Mutation“ umfasst Wildtyp (N) und nicht aktivierende Mutation (P + Aktivierend = N): Export beides → keine; bei der Erfassung eines davon wählen (E-9); Feld „Aktivierend“ nur bei EGFR sichtbar; bei BRAF/KRAS ANNAHME: Mutation (P) = aktivierend; Option E-8: Feld im abgeleiteten Formular auch für BRAF/KRAS einblenden (E-9) |
| `findingList/finding/examination/examFastTrack/BRAF15/changeDNA` | c. (nach HGVS -Human Genome Variation Society) | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → cDNANomenklatur | vorläufig | sichtbar bei Ergebnis = P |
| `findingList/finding/examination/examFastTrack/BRAF15/changeProtein` | p. (nach HGVS -Human Genome Variation Society) | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → ProteinebeneNomenklatur | vorläufig | sichtbar bei Ergebnis = P |
| `findingList/finding/examination/examFastTrack/EGFR19/date` | Datum Untersuchungsergebnis | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Datum | vorläufig |  |
| `findingList/finding/examination/examFastTrack/EGFR19/assay` | Analysemethoden | B | OS.Molekulargenetik → AnalyseMethoden (+ ArtDerSequenzierung) | unvollständig | Analysemethoden gröber als nNGM: qPCR, RT-PCR, Fragmentlängen- und Schmelzkurvenanalyse → alle P; Export aus P nicht eindeutig (E-9) |
| `findingList/finding/examination/examFastTrack/EGFR19/otherAssay` | Andere | A | OS.Molekulargenetik → MolDiagMethodeAndere | vorläufig | sichtbar bei Analysemethode Andere |
| `findingList/finding/examination/examFastTrack/EGFR19/analysisPossible` | Analyse möglich | D | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis = UX bei nein | vorläufig | nein → Ergebnis UX (untersucht, kein Ergebnis); ja → Ergebnis gesetzt |
| `findingList/finding/examination/examFastTrack/EGFR19/result` | Ergebnis | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis + Aktivierend | vorläufig | „keine aktivierende Mutation“ umfasst Wildtyp (N) und nicht aktivierende Mutation (P + Aktivierend = N): Export beides → keine; bei der Erfassung eines davon wählen (E-9) |
| `findingList/finding/examination/examFastTrack/EGFR19/changeDNA` | c. (nach HGVS -Human Genome Variation Society) | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → cDNANomenklatur | vorläufig | sichtbar bei Ergebnis = P |
| `findingList/finding/examination/examFastTrack/EGFR19/changeProtein` | p. (nach HGVS -Human Genome Variation Society) | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → ProteinebeneNomenklatur | vorläufig | sichtbar bei Ergebnis = P |
| `findingList/finding/examination/examFastTrack/EGFR20/date` | Datum Untersuchungsergebnis | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Datum | vorläufig |  |
| `findingList/finding/examination/examFastTrack/EGFR20/assay` | Analysemethoden | B | OS.Molekulargenetik → AnalyseMethoden (+ ArtDerSequenzierung) | unvollständig | Analysemethoden gröber als nNGM: qPCR, RT-PCR, Fragmentlängen- und Schmelzkurvenanalyse → alle P; Export aus P nicht eindeutig (E-9) |
| `findingList/finding/examination/examFastTrack/EGFR20/otherAssay` | Andere | A | OS.Molekulargenetik → MolDiagMethodeAndere | vorläufig | sichtbar bei Analysemethode Andere |
| `findingList/finding/examination/examFastTrack/EGFR20/analysisPossible` | Analyse möglich | D | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis = UX bei nein | vorläufig | nein → Ergebnis UX (untersucht, kein Ergebnis); ja → Ergebnis gesetzt |
| `findingList/finding/examination/examFastTrack/EGFR20/result` | Ergebnis | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis + Aktivierend | vorläufig | „keine aktivierende Mutation“ umfasst Wildtyp (N) und nicht aktivierende Mutation (P + Aktivierend = N): Export beides → keine; bei der Erfassung eines davon wählen (E-9) |
| `findingList/finding/examination/examFastTrack/EGFR20/changeDNA` | c. (nach HGVS -Human Genome Variation Society) | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → cDNANomenklatur | vorläufig | sichtbar bei Ergebnis = P |
| `findingList/finding/examination/examFastTrack/EGFR20/changeProtein` | p. (nach HGVS -Human Genome Variation Society) | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → ProteinebeneNomenklatur | vorläufig | sichtbar bei Ergebnis = P |
| `findingList/finding/examination/examFastTrack/EGFR21/date` | Datum Untersuchungsergebnis | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Datum | vorläufig |  |
| `findingList/finding/examination/examFastTrack/EGFR21/assay` | Analysemethoden | B | OS.Molekulargenetik → AnalyseMethoden (+ ArtDerSequenzierung) | unvollständig | Analysemethoden gröber als nNGM: qPCR, RT-PCR, Fragmentlängen- und Schmelzkurvenanalyse → alle P; Export aus P nicht eindeutig (E-9) |
| `findingList/finding/examination/examFastTrack/EGFR21/otherAssay` | Andere | A | OS.Molekulargenetik → MolDiagMethodeAndere | vorläufig | sichtbar bei Analysemethode Andere |
| `findingList/finding/examination/examFastTrack/EGFR21/analysisPossible` | Analyse möglich | D | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis = UX bei nein | vorläufig | nein → Ergebnis UX (untersucht, kein Ergebnis); ja → Ergebnis gesetzt |
| `findingList/finding/examination/examFastTrack/EGFR21/result` | Ergebnis | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis + Aktivierend | vorläufig | „keine aktivierende Mutation“ umfasst Wildtyp (N) und nicht aktivierende Mutation (P + Aktivierend = N): Export beides → keine; bei der Erfassung eines davon wählen (E-9) |
| `findingList/finding/examination/examFastTrack/EGFR21/changeDNA` | c. (nach HGVS -Human Genome Variation Society) | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → cDNANomenklatur | vorläufig | sichtbar bei Ergebnis = P |
| `findingList/finding/examination/examFastTrack/EGFR21/changeProtein` | p. (nach HGVS -Human Genome Variation Society) | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → ProteinebeneNomenklatur | vorläufig | sichtbar bei Ergebnis = P |
| `findingList/finding/examination/examFastTrack/KRAS2/date` | Datum Untersuchungsergebnis | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Datum | vorläufig |  |
| `findingList/finding/examination/examFastTrack/KRAS2/assay` | Analysemethoden | B | OS.Molekulargenetik → AnalyseMethoden (+ ArtDerSequenzierung) | unvollständig | Analysemethoden gröber als nNGM: qPCR, RT-PCR, Fragmentlängen- und Schmelzkurvenanalyse → alle P; Export aus P nicht eindeutig (E-9) |
| `findingList/finding/examination/examFastTrack/KRAS2/otherAssay` | Andere | A | OS.Molekulargenetik → MolDiagMethodeAndere | vorläufig | sichtbar bei Analysemethode Andere |
| `findingList/finding/examination/examFastTrack/KRAS2/analysisPossible` | Analyse möglich | D | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis = UX bei nein | vorläufig | nein → Ergebnis UX (untersucht, kein Ergebnis); ja → Ergebnis gesetzt |
| `findingList/finding/examination/examFastTrack/KRAS2/result` | Ergebnis | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis | vorläufig | „keine aktivierende Mutation“ umfasst Wildtyp (N) und nicht aktivierende Mutation (P + Aktivierend = N): Export beides → keine; bei der Erfassung eines davon wählen (E-9); Feld „Aktivierend“ nur bei EGFR sichtbar; bei BRAF/KRAS ANNAHME: Mutation (P) = aktivierend; Option E-8: Feld im abgeleiteten Formular auch für BRAF/KRAS einblenden (E-9) |
| `findingList/finding/examination/examFastTrack/KRAS2/changeDNA` | c. (nach HGVS -Human Genome Variation Society) | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → cDNANomenklatur | vorläufig | sichtbar bei Ergebnis = P |
| `findingList/finding/examination/examFastTrack/KRAS2/changeProtein` | p. (nach HGVS -Human Genome Variation Society) | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → ProteinebeneNomenklatur | vorläufig | sichtbar bei Ergebnis = P |
| `findingList/finding/examination/examFastTrack/MET14/date` | Datum Untersuchungsergebnis | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Datum | vorläufig |  |
| `findingList/finding/examination/examFastTrack/MET14/assay` | Analysemethoden | B | OS.Molekulargenetik → AnalyseMethoden (+ ArtDerSequenzierung) | unvollständig | Analysemethoden gröber als nNGM: qPCR, RT-PCR, Fragmentlängen- und Schmelzkurvenanalyse → alle P; Export aus P nicht eindeutig (E-9) |
| `findingList/finding/examination/examFastTrack/MET14/otherAssay` | Andere | A | OS.Molekulargenetik → MolDiagMethodeAndere | vorläufig | sichtbar bei Analysemethode Andere |
| `findingList/finding/examination/examFastTrack/MET14/analysisPossible` | Analyse möglich | D | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis = UX bei nein | vorläufig | nein → Ergebnis UX (untersucht, kein Ergebnis); ja → Ergebnis gesetzt |
| `findingList/finding/examination/examFastTrack/MET14/result` | Ergebnis | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis | vorläufig | Mutation → P, keine → N, nicht auswertbar → UX; Zusammenhang mit MET Level E-14 offen (E-9 Frage 6) |
| `findingList/finding/examination/examFastTrack/MET14/changeDNA` | c. (nach HGVS -Human Genome Variation Society) | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → cDNANomenklatur | vorläufig | sichtbar bei Ergebnis = P |
| `findingList/finding/examination/examFastTrack/MET14/changeProtein` | p. (nach HGVS -Human Genome Variation Society) | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → ProteinebeneNomenklatur | vorläufig | sichtbar bei Ergebnis = P |
| `findingList/finding/examination/examFastTrack/NTRK1/date` | Datum Untersuchungsergebnis | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Datum | vorläufig |  |
| `findingList/finding/examination/examFastTrack/NTRK1/assay` | Analysemethoden | B | OS.Molekulargenetik → AnalyseMethoden (+ ArtDerSequenzierung) | unvollständig | Analysemethoden gröber als nNGM: qPCR, RT-PCR, Fragmentlängen- und Schmelzkurvenanalyse → alle P; Export aus P nicht eindeutig (E-9) |
| `findingList/finding/examination/examFastTrack/NTRK1/otherAssay` | Andere | A | OS.Molekulargenetik → MolDiagMethodeAndere | vorläufig | sichtbar bei Analysemethode Andere |
| `findingList/finding/examination/examFastTrack/NTRK1/analysisPossible` | Analyse möglich | D | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis = UX bei nein | vorläufig | nein → Ergebnis UX (untersucht, kein Ergebnis); ja → Ergebnis gesetzt |
| `findingList/finding/examination/examFastTrack/NTRK1/result` | Ergebnis | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis | vorläufig | Fusion → F, keine Fusion → N, nicht auswertbar → UX |
| `findingList/finding/examination/examFastTrack/NTRK2/date` | Datum Untersuchungsergebnis | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Datum | vorläufig |  |
| `findingList/finding/examination/examFastTrack/NTRK2/assay` | Analysemethoden | B | OS.Molekulargenetik → AnalyseMethoden (+ ArtDerSequenzierung) | unvollständig | Analysemethoden gröber als nNGM: qPCR, RT-PCR, Fragmentlängen- und Schmelzkurvenanalyse → alle P; Export aus P nicht eindeutig (E-9) |
| `findingList/finding/examination/examFastTrack/NTRK2/otherAssay` | Andere | A | OS.Molekulargenetik → MolDiagMethodeAndere | vorläufig | sichtbar bei Analysemethode Andere |
| `findingList/finding/examination/examFastTrack/NTRK2/analysisPossible` | Analyse möglich | D | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis = UX bei nein | vorläufig | nein → Ergebnis UX (untersucht, kein Ergebnis); ja → Ergebnis gesetzt |
| `findingList/finding/examination/examFastTrack/NTRK2/result` | Ergebnis | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis | vorläufig | Fusion → F, keine Fusion → N, nicht auswertbar → UX |
| `findingList/finding/examination/examFastTrack/NTRK3/date` | Datum Untersuchungsergebnis | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Datum | vorläufig |  |
| `findingList/finding/examination/examFastTrack/NTRK3/assay` | Analysemethoden | B | OS.Molekulargenetik → AnalyseMethoden (+ ArtDerSequenzierung) | unvollständig | Analysemethoden gröber als nNGM: qPCR, RT-PCR, Fragmentlängen- und Schmelzkurvenanalyse → alle P; Export aus P nicht eindeutig (E-9) |
| `findingList/finding/examination/examFastTrack/NTRK3/otherAssay` | Andere | A | OS.Molekulargenetik → MolDiagMethodeAndere | vorläufig | sichtbar bei Analysemethode Andere |
| `findingList/finding/examination/examFastTrack/NTRK3/analysisPossible` | Analyse möglich | D | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis = UX bei nein | vorläufig | nein → Ergebnis UX (untersucht, kein Ergebnis); ja → Ergebnis gesetzt |
| `findingList/finding/examination/examFastTrack/NTRK3/result` | Ergebnis | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis | vorläufig | Fusion → F, keine Fusion → N, nicht auswertbar → UX |
| `findingList/finding/examination/examFastTrack/RET/date` | Datum Untersuchungsergebnis | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Datum | vorläufig |  |
| `findingList/finding/examination/examFastTrack/RET/assay` | Analysemethoden | B | OS.Molekulargenetik → AnalyseMethoden (+ ArtDerSequenzierung) | unvollständig | Analysemethoden gröber als nNGM: qPCR, RT-PCR, Fragmentlängen- und Schmelzkurvenanalyse → alle P; Export aus P nicht eindeutig (E-9) |
| `findingList/finding/examination/examFastTrack/RET/otherAssay` | Andere | A | OS.Molekulargenetik → MolDiagMethodeAndere | vorläufig | sichtbar bei Analysemethode Andere |
| `findingList/finding/examination/examFastTrack/RET/analysisPossible` | Analyse möglich | D | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis = UX bei nein | vorläufig | nein → Ergebnis UX (untersucht, kein Ergebnis); ja → Ergebnis gesetzt |
| `findingList/finding/examination/examFastTrack/RET/result` | Ergebnis | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis | vorläufig | Fusion → F, keine Fusion → N, nicht auswertbar → UX |
| `findingList/finding/examination/examFastTrack/ROS1/date` | Datum Untersuchungsergebnis | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Datum | vorläufig |  |
| `findingList/finding/examination/examFastTrack/ROS1/assay` | Analysemethoden | B | OS.Molekulargenetik → AnalyseMethoden (+ ArtDerSequenzierung) | unvollständig | Analysemethoden gröber als nNGM: qPCR, RT-PCR, Fragmentlängen- und Schmelzkurvenanalyse → alle P; Export aus P nicht eindeutig (E-9) |
| `findingList/finding/examination/examFastTrack/ROS1/otherAssay` | Andere | A | OS.Molekulargenetik → MolDiagMethodeAndere | vorläufig | sichtbar bei Analysemethode Andere |
| `findingList/finding/examination/examFastTrack/ROS1/analysisPossible` | Analyse möglich | D | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis = UX bei nein | vorläufig | nein → Ergebnis UX (untersucht, kein Ergebnis); ja → Ergebnis gesetzt |
| `findingList/finding/examination/examFastTrack/ROS1/result` | Ergebnis | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis | vorläufig | Fusion → F, keine Fusion → N, nicht auswertbar → UX |

</details>

<details>
<summary>NGS DNA Panel (`lungPanel`): 3 Felder</summary>

| Feld (Schema 1.39) | Label | Kat. | Onkostar-Ziel | Status | Bemerkung |
|---|---|---|---|---|---|
| `findingList/finding/detailsNGSPanel/ngsSequenzer` | NGS Sequencer | B | OS.Molekulargenetik → Sequenziergeraet | ungelöst | nNGM Freitext, Onkostar-Katalog in der Instanz leer (Standortpflege) – Katalog pflegen oder Freitext im Erweiterungskatalog? (E-9) |
| `findingList/finding/detailsNGSPanel/geneTable/gene/resultDate` | Datum Untersuchungsergebnis | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Datum | vorläufig |  |
| `findingList/finding/detailsNGSPanel/geneTable/gene/additionalInformation` | Zusätzliche Angaben | D |  | vorläufig | abgeleitet: ja, wenn Zusatzangaben ausgefüllt |

</details>

<details>
<summary>NGS RNA Panel (`ngsFusion`): 13 Felder</summary>

| Feld (Schema 1.39) | Label | Kat. | Onkostar-Ziel | Status | Bemerkung |
|---|---|---|---|---|---|
| `findingList/finding/reference/biopsyID` | Tumormaterial |  |  | ungelöst | Verweis auf tumorMaterial/specimen – Umsetzung offen (E-3: Unterformular von OS.Molekulargenetik / Abgleich über Eingangsnummer / eigenes Formular); Option E-8: Verweis auf das Material im abgeleiteten Befundformular (E-3 Weg B/C) |
| `findingList/finding/reference/findingDate` | Datum Untersuchungsergebnis | A | OS.Molekulargenetik → Datum (Befunddatum) | vorläufig |  |
| `findingList/finding/detailsNGSPanel/ngsVersion` | NGS Lung Panel Version | B | OS.Molekulargenetik → Panel | unvollständig | nNGM-Terminologie ngsRnaPanel – Werteliste fehlt (Frage an nNGM, wie ngsDnaPanel), Onkostar kennt 3 Panels |
| `findingList/finding/detailsNGSPanel/otherNgsVersion` | Bitte spezifizieren Sie "Anderes" | C |  | ungelöst | Freitext „Anderes“: kein Feld; Option E-8: Erweiterungskatalog von NNGM.Molekulargenetik |
| `findingList/finding/detailsNGSPanel/geneTable/gene/resultDate` | Datum Untersuchungsergebnis | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Datum | vorläufig |  |
| `findingList/finding/detailsNGSPanel/geneTable/gene/ngsFusionGroup/fusionPartnerType` | Fusionspartner Exon | D |  | vorläufig | bestimmt die Seitenzuordnung, kein eigenes Feld; ANNAHME (E-9): Seite aus fusionPartnerType – Partner 5' → untersuchtes Gen 3' und umgekehrt (z. B. EML4-ALK: EML4 5', ALK 3'); nicht ausdrücklich definiert |
| `findingList/finding/detailsNGSPanel/geneTable/gene/ngsFusionGroup/exonNumber` | Exon | D | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → FusionRNA3ExonID bzw. FusionRNA5ExonID | vorläufig | Exon des untersuchten Gens; ANNAHME (E-9): Seite aus fusionPartnerType – Partner 5' → untersuchtes Gen 3' und umgekehrt (z. B. EML4-ALK: EML4 5', ALK 3'); nicht ausdrücklich definiert |
| `findingList/finding/detailsNGSPanel/geneTable/gene/ngsFusionGroup/exonText` | Exon | D | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → FusionRNA3ExonID bzw. FusionRNA5ExonID | vorläufig | Freitext-Variante; ANNAHME (E-9): Seite aus fusionPartnerType – Partner 5' → untersuchtes Gen 3' und umgekehrt (z. B. EML4-ALK: EML4 5', ALK 3'); nicht ausdrücklich definiert |
| `findingList/finding/methology/assay` | Assay | C |  | ungelöst | Assay (Freitext): Bemerkung oder eigenes Feld im Erweiterungskatalog? (E-9 Frage 3) |
| `findingList/finding/methology/analysisPossible` | Analyse möglich | C |  | ungelöst | kein Feld auf Panel-Ebene; Option E-8: Erweiterungskatalog von NNGM.Molekulargenetik |
| `findingList/finding/methology/analysisImpossibleReason` | Grund | C |  | ungelöst | kein Feld; Option E-8: Erweiterungskatalog von NNGM.Molekulargenetik |
| `findingList/finding/methology/otherAnalysisImpossibleReason` | Bitte spezifizieren Sie "Anderes" | C |  | ungelöst | kein Feld; Option E-8: Erweiterungskatalog von NNGM.Molekulargenetik |
| `findingList/finding/methology/comment` | Kommentar | A | OS.Molekulargenetik → Bemerkung | vorläufig |  |

</details>

<details>
<summary>ISH/FISH (`ishFish`): 2 Felder</summary>

| Feld (Schema 1.39) | Label | Kat. | Onkostar-Ziel | Status | Bemerkung |
|---|---|---|---|---|---|
| `findingList/finding/examination/ishList` | In-situ-Hybridisierung (ISH) | B | OS.Molekulargenetik → ArtinsituHybridisierung = CISH | ungelöst | CISH und FISH im selben Befund: ein OS.Molekulargenetik hat nur eine „Art der Hybridisierung“ – Lösung offen (E-9) |
| `findingList/finding/examination/fishList` | Fluoreszenz-in-situ-Hybridisierung (FISH) | B | OS.Molekulargenetik → ArtinsituHybridisierung = FISH | ungelöst | CISH und FISH im selben Befund: ein OS.Molekulargenetik hat nur eine „Art der Hybridisierung“ – Lösung offen (E-9) |

</details>

<details>
<summary>Liquid Biopsy (`liquidBiopsy`): 19 Felder</summary>

| Feld (Schema 1.39) | Label | Kat. | Onkostar-Ziel | Status | Bemerkung |
|---|---|---|---|---|---|
| `findingList/finding/reference/biopsyID` | Tumormaterial |  |  | ungelöst | Verweis auf tumorMaterial/specimen – Umsetzung offen (E-3: Unterformular von OS.Molekulargenetik / Abgleich über Eingangsnummer / eigenes Formular); Option E-8: Verweis auf das Material im abgeleiteten Befundformular (E-3 Weg B/C) |
| `findingList/finding/methology/assay` | Assay | C |  | ungelöst | Assay (Freitext): Bemerkung oder eigenes Feld im Erweiterungskatalog? (E-9 Frage 3) |
| `findingList/finding/methology/manufacturer` | Hersteller | B | OS.Molekulargenetik → SeqKitHersteller | ungelöst | nNGM Freitext, Onkostar-Katalog in der Instanz leer (Standortpflege) – wie Sequenzer (E-9 Frage 4) |
| `findingList/finding/examination/primaryMutationExists` | Primärmutation | D |  | vorläufig | abgeleitet: ja, wenn Primärmutations-Einträge vorhanden (hängt an der Kennzeichnung Primär/Resistenz) |
| `findingList/finding/examination/primaryMutationList/primaryMutation/examinationId` | Eingangsnummer | B | OS.Molekulargenetik → Einsendenummer | vorläufig | Eingangsnummer je Eintrag, in Onkostar je Einsendung (OS.Molekulargenetik): gleiche Nummer = ein OS.Molekulargenetik, verschiedene Nummern = mehrere (E-9) |
| `findingList/finding/examination/primaryMutationList/primaryMutation/date` | Datum Untersuchungsergebnis | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Datum | vorläufig |  |
| `findingList/finding/examination/primaryMutationList/primaryMutation/exon` | Exon | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → ExonInt | vorläufig |  |
| `findingList/finding/examination/primaryMutationList/primaryMutation/result` | Ergebnis | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis | vorläufig | positiv → P, negativ → N, nicht auswertbar → UX |
| `findingList/finding/examination/primaryMutationList/primaryMutation/HGVScDNA` | c. (nach HGVS -Human Genome Variation Society) | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → cDNANomenklatur | vorläufig | sichtbar bei Ergebnis = P |
| `findingList/finding/examination/primaryMutationList/primaryMutation/HGVSProtein` | p. (nach HGVS -Human Genome Variation Society) | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → ProteinebeneNomenklatur | vorläufig | sichtbar bei Ergebnis = P |
| `findingList/finding/examination/resistenceTestExists` | Resistenztestung | D |  | vorläufig | abgeleitet: ja, wenn Resistenz-Einträge vorhanden (hängt an der Kennzeichnung Primär/Resistenz) |
| `findingList/finding/examination/resistenceList/resistence/examinationId` | Eingangsnummer | B | OS.Molekulargenetik → Einsendenummer | vorläufig | Eingangsnummer je Eintrag, in Onkostar je Einsendung (OS.Molekulargenetik): gleiche Nummer = ein OS.Molekulargenetik, verschiedene Nummern = mehrere (E-9) |
| `findingList/finding/examination/resistenceList/resistence/date` | Datum Untersuchungsergebnis | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Datum | vorläufig |  |
| `findingList/finding/examination/resistenceList/resistence/gene` | Gen | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Untersucht (Gen) | vorläufig | EGFR/ALK/ROS1/BRAF identisch; other → otherGene |
| `findingList/finding/examination/resistenceList/resistence/otherGene` | Anderes Gen | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Untersucht (Gen) | vorläufig | nNGM Freitext → Gen-Code im Katalog (Übersetzung nötig) |
| `findingList/finding/examination/resistenceList/resistence/exon` | Exon | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → ExonInt | vorläufig |  |
| `findingList/finding/examination/resistenceList/resistence/result` | Ergebnis | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis | vorläufig | positiv → P, negativ → N, nicht auswertbar → UX |
| `findingList/finding/examination/resistenceList/resistence/HGVScDNA` | c. (nach HGVS -Human Genome Variation Society) | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → cDNANomenklatur | vorläufig | sichtbar bei Ergebnis = P |
| `findingList/finding/examination/resistenceList/resistence/HGVSProtein` | p. (nach HGVS -Human Genome Variation Society) | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → ProteinebeneNomenklatur | vorläufig | sichtbar bei Ergebnis = P |

</details>

<details>
<summary>Resistenztestung (`resistanceTesting`): 38 Felder</summary>

| Feld (Schema 1.39) | Label | Kat. | Onkostar-Ziel | Status | Bemerkung |
|---|---|---|---|---|---|
| `findingList/finding/reference/biopsyID` | Tumormaterial |  |  | ungelöst | Verweis auf tumorMaterial/specimen – Umsetzung offen (E-3: Unterformular von OS.Molekulargenetik / Abgleich über Eingangsnummer / eigenes Formular); Option E-8: Verweis auf das Material im abgeleiteten Befundformular (E-3 Weg B/C) |
| `findingList/finding/resistanceTestingList/alk/alkDate` | Datum | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Datum | vorläufig |  |
| `findingList/finding/resistanceTestingList/alk/alkAssay` | Assay | C |  | ungelöst | Assay (Freitext): Bemerkung der Untersuchung oder eigenes Feld im Erweiterungskatalog? (E-9 Frage) |
| `findingList/finding/resistanceTestingList/alk/alkResult` | Ergebnis | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis + CopyNumberVariation | vorläufig | positive → CNV + Amplifikation (High/Low Level beide → positive), negative → N, notEvaluable → UX; Werte siehe werte-mapping.csv |
| `findingList/finding/resistanceTestingList/braf/brafDate` | Datum | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Datum | vorläufig |  |
| `findingList/finding/resistanceTestingList/braf/brafAssay` | Assay | C |  | ungelöst | Assay (Freitext): Bemerkung der Untersuchung oder eigenes Feld im Erweiterungskatalog? (E-9 Frage) |
| `findingList/finding/resistanceTestingList/braf/brafResult` | Ergebnis | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis + CopyNumberVariation | vorläufig | positive → CNV + Amplifikation (High/Low Level beide → positive), negative → N, notEvaluable → UX; Werte siehe werte-mapping.csv |
| `findingList/finding/resistanceTestingList/egfr/egfrDate` | Datum | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Datum | vorläufig |  |
| `findingList/finding/resistanceTestingList/egfr/egfrAssay` | Assay | C |  | ungelöst | Assay (Freitext): Bemerkung der Untersuchung oder eigenes Feld im Erweiterungskatalog? (E-9 Frage) |
| `findingList/finding/resistanceTestingList/egfr/egfrResult` | Ergebnis | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis + CopyNumberVariation | vorläufig | positive → CNV + Amplifikation (High/Low Level beide → positive), negative → N, notEvaluable → UX; Werte siehe werte-mapping.csv |
| `findingList/finding/resistanceTestingList/her2/her2Date` | Datum | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Datum | vorläufig |  |
| `findingList/finding/resistanceTestingList/her2/her2Assay` | Assay | C |  | ungelöst | Assay (Freitext): Bemerkung der Untersuchung oder eigenes Feld im Erweiterungskatalog? (E-9 Frage) |
| `findingList/finding/resistanceTestingList/her2/her2Result` | Ergebnis | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis + CopyNumberVariation | vorläufig | positive → CNV + Amplifikation (High/Low Level beide → positive), negative → N, notEvaluable → UX; Werte siehe werte-mapping.csv |
| `findingList/finding/resistanceTestingList/kit17/kit17Date` | Datum | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Datum | vorläufig |  |
| `findingList/finding/resistanceTestingList/kit17/kit17Assay` | Assay | C |  | ungelöst | Assay (Freitext): Bemerkung der Untersuchung oder eigenes Feld im Erweiterungskatalog? (E-9 Frage) |
| `findingList/finding/resistanceTestingList/kit17/kit17Gene` | Gen | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Untersucht (Gen) | vorläufig | nNGM-Terminologie gene → Gen-Code (KIT) |
| `findingList/finding/resistanceTestingList/kit17/kit17CompletelyEvaluable` | Vollständig auswertbar | C | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) | ungelöst | kein Feld; Option E-8: Erweiterungskatalog von NNGM.Molekulargenetik |
| `findingList/finding/resistanceTestingList/kit17/kit17RefSeqId` | Ref. Seq. ID | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → EVNMNummer | vorläufig | sichtbar bei Dokumentation = Erweitert und Ergebnis = P (Abschnitt Einfache Variante) |
| `findingList/finding/resistanceTestingList/kit17/kit17OtherRefSeqId` | Ref. Seq. ID | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → EVNMNummer | vorläufig | Freitext-Variante der Ref. Seq. ID; sichtbar bei Dokumentation = Erweitert und Ergebnis = P (Abschnitt Einfache Variante) |
| `findingList/finding/resistanceTestingList/kit17/kit17Exon` | Exon | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → ExonInt | vorläufig |  |
| `findingList/finding/resistanceTestingList/kit17/kit17HgvsC` | c. (nach HGVS -Human Genome Variation Society) | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → cDNANomenklatur | vorläufig | sichtbar bei Ergebnis = P |
| `findingList/finding/resistanceTestingList/kit17/kit17HgvsP` | p. (nach HGVS -Human Genome Variation Society) | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → ProteinebeneNomenklatur | vorläufig | sichtbar bei Ergebnis = P |
| `findingList/finding/resistanceTestingList/kit17/kit17AllelicFraction` | Allelic fraction (Allelfrequenz)(0 bis 1) | D | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Allelfrequenz | vorläufig | nNGM 0–1, Onkostar % → × 100; sichtbar bei Dokumentation = Erweitert und Ergebnis = P (Abschnitt Einfache Variante) |
| `findingList/finding/resistanceTestingList/kit17/kit17Coverage` | Coverage | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Coverage | vorläufig | sichtbar bei Dokumentation = Erweitert und Ergebnis = P (Abschnitt Einfache Variante) |
| `findingList/finding/resistanceTestingList/kit17/kit17AdditionalInformation` | Zusätzliche Angaben | D | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) | vorläufig | abgeleitet: ja, wenn Zusatzangaben (Genome build, Chromosom, Positionen, Allele) ausgefüllt |
| `findingList/finding/resistanceTestingList/kit17/kit17AdditionalInformationGroup/kit17GenomeBuild` | Genome build | B | OS.Molekulargenetik → ReferenzGenom | vorläufig | GRCh37 → HG19, GRCh38 → HG38; sichtbar bei Analysemethode Sequenzierung |
| `findingList/finding/resistanceTestingList/kit17/kit17AdditionalInformationGroup/kit17Chromosome` | Chromosom | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → EVChromosom | vorläufig | chr1–chrY identisch, chrM fehlt in Onkostar; sichtbar bei Dokumentation = Erweitert und Ergebnis = P (Abschnitt Einfache Variante) |
| `findingList/finding/resistanceTestingList/kit17/kit17AdditionalInformationGroup/kit17StartPosition` | Position Start (1-basiert) | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → EVStart | vorläufig | sichtbar bei Dokumentation = Erweitert und Ergebnis = P (Abschnitt Einfache Variante) |
| `findingList/finding/resistanceTestingList/kit17/kit17AdditionalInformationGroup/kit17StopPosition` | Position Stop (1-basiert) | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → EVEnde | vorläufig | sichtbar bei Dokumentation = Erweitert und Ergebnis = P (Abschnitt Einfache Variante) |
| `findingList/finding/resistanceTestingList/kit17/kit17AdditionalInformationGroup/kit17RefAllele` | Ref allele (Nukleotid) | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → EVRefNucleotide | vorläufig | sichtbar bei Dokumentation = Erweitert und Ergebnis = P (Abschnitt Einfache Variante) |
| `findingList/finding/resistanceTestingList/kit17/kit17AdditionalInformationGroup/kit17AltAllele` | Alt allele (Nukleotid) | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → EVAltNucleotide | vorläufig | sichtbar bei Dokumentation = Erweitert und Ergebnis = P (Abschnitt Einfache Variante) |
| `findingList/finding/resistanceTestingList/kit17/kit17Consequence` | Biologische Interpretation | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Interpretation | vorläufig |  |
| `findingList/finding/resistanceTestingList/kras/krasDate` | Datum | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Datum | vorläufig |  |
| `findingList/finding/resistanceTestingList/kras/krasAssay` | Assay | C |  | ungelöst | Assay (Freitext): Bemerkung der Untersuchung oder eigenes Feld im Erweiterungskatalog? (E-9 Frage) |
| `findingList/finding/resistanceTestingList/kras/krasResult` | Ergebnis | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis + CopyNumberVariation | vorläufig | positive → CNV + Amplifikation (High/Low Level beide → positive), negative → N, notEvaluable → UX; Werte siehe werte-mapping.csv |
| `findingList/finding/resistanceTestingList/met/metDate` | Datum | A | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Datum | vorläufig |  |
| `findingList/finding/resistanceTestingList/met/metAssay` | Assay | C |  | ungelöst | Assay (Freitext): Bemerkung der Untersuchung oder eigenes Feld im Erweiterungskatalog? (E-9 Frage) |
| `findingList/finding/resistanceTestingList/met/metResult` | Ergebnis | B | OS.Molekulargenetische Untersuchung (Unterformular von OS.Molekulargenetik) → Ergebnis + CopyNumberVariation | vorläufig | positive → CNV + Amplifikation (High/Low Level beide → positive), negative → N, notEvaluable → UX; Werte siehe werte-mapping.csv; Alternative für MET: Feld „MET Level“ (OS.MolGenMET_Level: low/intermediate/high level, sichtbar bei Gen = MET) |

</details>
