# Analyse: NDP 2.0 Datensatzbeschreibung (Stand 20.11.2026)

Quelle: `nngm_datensatz/NDP_2.0_nNGM_Datensatzbeschreibung_2026-11-20-07-29-17.xlsx`, analysiert am 01.12.2026.
Vergleichsbasis: unser Mapping auf dem Importschema `nngm_schema/schema.xml` (Version 1.39.1.1139).

## Kurzfassung

- **NDP 2.0 ist ein umgebautes Datenmodell, keine kleine Revision.** Von unseren rund 1.010 gemappten Feldern
  kommen nur etwa 250 unter gleichem Namen wieder vor. 14 Bögen gibt es nicht mehr, 3 sind neu.
- **Die Therapie- und Stammdatenbögen bleiben fast gleich** (Operation 12/13, Strahlentherapie 15/16, Systemtherapie
  34/40 Felder unverändert). Unsere gebauten Formulare und der Export-Prototyp sind dort weiter gültig.
- **Diagnostik und Molekularpathologie sind neu geordnet:** Tumorstadium wandert in die Diagnose, die Histologie ins
  Tumormaterial. Rezidiv/Progress, Fast Track, Lungenpanel, NGS-Fusion, Liquid Biopsy und Resistenztestung gehen in
  einer **Meldung** (`report`) und einem gemeinsamen **Panel**-Bogen auf.
- **Von unseren 38 offenen Fragen beantwortet NDP 2.0 rund 20 ganz oder teilweise**, die Schema-Auffälligkeiten
  (Abschnitt 6) sind alle behoben. Neu ist dafür die Grundsatzfrage, ab wann NDP 2.0 das Importformat ist.

## Struktur: was sich geändert hat

| Bisher (Schema 1.39) | NDP 2.0 |
|---|---|
| Visite „nNGM-Fall“ (`nngm-case`) | eine Visite **„Meldung“** (`report`): Anforderungsdaten, Meldetyp (Erstdiagnose 01–05, Progress 01 …), Untersuchungsart, auswertbar, Resistenztestung ja/nein, lokale Fall-ID |
| `tumorStage` (TNM je Auflage V7/V8/V9 getrennt) | TNM als Liste in `tumorDiagnosis` (`tnmList`); T/N/M je ein Feld, Werte abhängig von `uiccVersion` |
| `histology`, `diagnosticHistology` | Histologie im `tumorMaterial` (ICD-O-3 Topographie + Morphologie), Verweis auf die Diagnose |
| `lungPanel`, `ngsFusion`, `liquidBiopsy`, `fastTrack`, `resistanceTesting` | gemeinsamer Bogen **`panel`**: Tabelle mit Small Variants, Kopienzahlveränderungen, Strukturvarianten; Liquid Biopsy / EGFR T790M als Untersuchungsart der Meldung |
| `progressRezidiv` (inkl. TKI-Vortherapien) | entfällt; Progresse nur noch je Therapielinie in `systemicTherapy` |
| `preliminaryFindingsImmunohistochemistry`, `preliminaryOtherExaminations` | entfallen; nur noch `immunohistochemistry`, `otherExamination` |
| `diagnosticsRequest` | Anforderungsdaten in der Meldung |
| `TherapyInformation` | `therapyInformation` (kleingeschrieben, Inhalt gleich) |
| Raucherstatus, ECOG je ein Wert | Listen mit Erhebungsdatum |
| – | neu: `eproAndPortalDeactivation` (Portal/PRO-Mails deaktivieren) |

Neu sind außerdem Spalten je Feld: **Pflicht** (`Required`), **„kann unbekannt sein“**, Sichtbarkeitsbedingung
(nur als ja/nein, ohne Bedingungstext) und ein Blatt **Terminology** mit vollständigen Wertelisten.

### Was das für unser Mapping bedeutet

| Status in `feld-mapping.csv` | Feld bleibt in NDP 2.0 | entfällt oder umbenannt |
|---|---|---|
| bestätigt | 2 | 15 |
| vorläufig | 101 | 331 |
| unvollständig | 3 | 28 |
| ungelöst | 142 | 287 |

Rund drei Viertel der Arbeit liegt in Bögen, die NDP 2.0 umbaut. Ein großer Teil der ungelösten Felder (287) fällt
damit weg oder bekommt eine neue Form. Das spricht dafür, die Molekularpathologie erst auf NDP 2.0 zu mappen.

## Antworten auf unsere offenen Fragen

„Beantwortet“ heißt: NDP 2.0 legt es fest. Ob das Importschema genauso kommt, ist noch offen (siehe Neue Fragen).

| Nr | Frage (kurz) | NDP 2.0 | Stand |
|---|---|---|---|
| 1.1 | Pflichtfelder / nicht zutreffende Felder | Nur 159 von 686 Feldern sind Pflicht. Bei der Strahlentherapie nur Beginn und Ende, Boost- und Einzeldosis sind optional; bei der Operation nur das Datum | **beantwortet** (für NDP 2.0) |
| 1.2 | Felder ohne Auflage (`tumorSize` …) | Die Trennung V7/V8/V9 entfällt: je ein Feld für T, N, M, Werte abhängig von `uiccVersion`. `firstDiagnosis` ist jetzt ein Verweis vom Tumormaterial auf die Diagnose, `curativeOperable` entfällt | **beantwortet** |
| 1.3 | Visite / nNGM-Fall | Eine „Meldung“ je Anforderung mit Meldetyp (Erstdiagnose 01–05, Progress 01 …) und lokaler Fall-ID. Therapien und Diagnosen hängen am Patienten | **weitgehend beantwortet** |
| 1.4 | `id` je Listeneintrag | in der Beschreibung nicht sichtbar | offen |
| 1.5 | Einzel- oder Mehrfachauswahl | Zielgebiet und Ende der Bestrahlung als Autocomplete „selectAll: no“ | offen |
| 1.6 | TNM-Auflage 9 | `uiccVersion` kennt Version 7, 8 und 9; das nNGM erwartet also Auflage 9. Lücke bleibt auf Onkostar-Seite | **beantwortet**, Onkostar-Lücke bleibt |
| 2.1 | Vollständige Wertelisten | Blatt „Terminology“: ATC (7.702), Gene (45.418), ICD-O-3 Morphologie (1.198) und Topographie (400), **NGS-Panels (12, mit Genlisten)** | **beantwortet** |
| 2.2 | Netzwerkpartner/Standorte | weiter eigene Typen; bei Therapien jetzt optional („locationRequired: no“). Liste nicht enthalten | teilweise |
| 2.3 | Freitext für Geräte/Kits | Sequenzer und Hersteller entfallen; nur die Kit-Bezeichnung bei ISH/FISH bleibt Freitext | **weitgehend erledigt** |
| 2.4 | Material außerhalb Gewebe/Blut | unverändert nur Gewebe und Blut | offen |
| 2.5 | TKI-Vortherapien als Namen | Bogen entfällt | **erledigt** |
| 2.6 | Krankenkasse als Name | 186 Namen, neu mit Versicherungsart GKV/PKV; IK-Nummer weiter nicht vorgesehen | offen |
| 2.7 | Informationsquelle Vitalstatus | Kategorien unverändert | offen |
| 2.8 | `C3812` (CUP) | Morphologie jetzt aus der ICD-O-3-Terminologie (echte Codes wie 8000/3); `unknown` beim Zielgebiet bleibt | teilweise |
| 3.1 | Therapielinie | unverändert: Liniennummer, Linienbeginn/-ende Pflicht, Schemata als Liste; neu „Therapiedokumentation bis“ | offen |
| 3.2 | Ein Wert, mehrere Einzelbestrahlungen | unverändert | offen |
| 3.3 | Zeitpunkt „zur Anforderung“ | Raucherstatus und ECOG sind Listen mit Erhebungsdatum, kein Stichtag mehr | **beantwortet** |
| 3.4 | Eingangsnummer je Untersuchung (Liquid Biopsy) | Bogen entfällt; Liquid Biopsy ist eine Untersuchungsart der Meldung, Befunde verweisen auf ein Tumormaterial mit eigener Eingangsnummer | **weitgehend beantwortet** |
| 3.5 | Progress doppelt? | `progressRezidiv` entfällt; Progresse nur noch je Therapielinie (Lokalisation als ICD-O-3-Topographie) | **beantwortet** |
| 3.6 | Resistenztestung ↔ Ereignis | Resistenztestung ist ein Ja/Nein der Meldung, Meldetyp „Progress NN“ | **beantwortet** |
| 4.1 | Zwei Histologie-Bögen | beide entfallen, Histologie hängt am Tumormaterial | **beantwortet** |
| 4.2 | Dosis pro Tag / pro Fraktion | Feld unverändert „Einzeldosis pro Tag“, jetzt optional | offen, weniger dringend |
| 4.3 | Rezidiv vs. Progress | Bogen entfällt | **erledigt** |
| 4.4 | Lokalisation der Histologie | „ICD-O-3 Topographie“ des Tumormaterials, also der Entnahmeort – bestätigt unsere Annahme | **beantwortet** |
| 4.5 | Ableitung aus OPS-Codes | Bogen Operation unverändert | offen |
| 4.6 | Ambulant/stationär | Feld entfällt | **erledigt** |
| 5.1 | Biologische Interpretation | weiter die 5 LOINC-Klassen; neu je Variante „Quelle: somatisch/Keimbahn“ | teilweise |
| 5.2 | Primärmutation oder Resistenztestung | Kennzeichen „Resistenztestung“ je Meldung | **beantwortet** |
| 5.3 | 5'/3'-Fusionspartner | eigene Felder „5' Fusionspartner Exon“ und „3' Fusionspartner Exon“ | **weitgehend beantwortet** |
| 5.4 | MET Exon-14-Skipping | Phänotyp der Strukturvariante: Fusion oder Exon-14-Skipping | **beantwortet** |
| 5.5 | Break-Apart positiv | Ergebnis weiter positiv/negativ/nicht auswertbar | offen |
| 5.6 | FGFR welches Gen | Bogen entfällt; Panels nennen FGFR1–4 einzeln | **erledigt** |
| 5.7 | pan-TRK | weiter ein Eintrag „NTRK1-3“ | offen |
| 5.8 | „fraglich“ in der IHC | bleibt bei ALK, MET, ROS1 | offen (Onkostar-Lücke) |
| 6.1 | Napsin A mit NTRK-Antikörpern | eigene Liste `napsinAAntibody` | **behoben** |
| 6.2 | Feldname `anitbody` | je Marker eigene Felder (`alkAntibody` …) | **behoben** |
| 6.3 | ISH/FISH-Felder heißen „MET“ | je Gen eigene Namen (`fishEgfr…`, `fishErbb2…`, `fishKras…`) | **behoben** |
| 6.4 | Histologie Code oder Text | Typ „Icd03Morphology“ aus der Terminologie, also Code | **behoben** |

Weitere Klärungen aus E-9: Jeder ISH/FISH-Test hat jetzt ein eigenes Datum („Datum Untersuchungsergebnis“). Damit
entfällt der befürchtete Datumsverlust im Hybridisierungs-Unterformular.

## Neue Fragen

1. **Ab wann gilt NDP 2.0 als Importformat, und kommt dazu ein neues XSD?** Unser Mapping und der Export-Prototyp
   bauen auf Schema 1.39. Der Abgleich mit dem Live-Schema (`schema-abgleich.mjs`) ließ sich am 01.12.2026 nicht
   ausführen: Die Zertifikatsprüfung für `nngm-demo.medicalsyn.com` schlug im Netz fehl.
2. **Werden die Pflicht-Kennzeichen aus NDP 2.0 auch im Importschema umgesetzt** (statt „alles Pflicht“ wie in 1.39)?
3. **Meldung ↔ Onkostar:** Eine Meldung bündelt Anforderung, Untersuchungsart und Befunde. Passt dazu unser Formular
   `NNGM.Anforderung`, oder wird daraus ein Formular „NNGM.Meldung“ mit Meldetyp, Untersuchungsart und Auswertbarkeit?
4. **Testeinträge in der Terminologie:** Die Panelliste enthält „Test NDP 2.0“, „Löschen in NDP 2.0“ und
   „TestTest-Panel“. Werden die vor dem Produktivbetrieb entfernt?

## Empfehlung

- **Therapien, Stammdaten, Vitalstatus:** weiter wie bisher. Hier ändert NDP 2.0 kaum etwas.
- **Molekularpathologie, Histologie, Stadium:** nicht weiter auf Schema 1.39 mappen, sondern auf NDP 2.0 warten bzw.
  direkt auf NDP 2.0 mappen. Der neue Panel-Bogen (Small Variants, CNV, Strukturvarianten) passt besser zu
  OS.Molekulargenetik als die bisherigen Einzelbögen.
- **Fragen-Dokument:** beantwortete Fragen markieren und die neuen Fragen 1–2 ergänzen.

## Umsetzung (01.12.2026)

NDP 2.0 ist jetzt die führende Grundlage (E-12): `node mapping/tools/nngm-ndp.mjs` liest die Excel nach
`mapping/nngm-ndp/`, `node mapping/tools/ndp-mapping.mjs` baut daraus `mapping/feld-mapping-ndp.csv` und überträgt
die bisherigen Entscheidungen (248 gleich, 161 umbenannt, 64 umgezogen, 57 neu). Alte Felder ohne Gegenstück stehen
in `mapping/ndp-entfallen.csv`.
