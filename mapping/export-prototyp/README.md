# Export-Prototyp

Erster Test, ob das Mapping im echten nNGM-Importformat trägt: Testdaten aus Onkostar lesen, mit
`werte-mapping.csv` übersetzen, als nNGM-XML schreiben und gegen `nngm_schema/schema.xml` validieren.

```sh
node mapping/tools/export-prototyp.mjs <patient_id>    # z. B. 3 (fiktiver Testpatient „test nngm“)
```

Ergebnis je Patient:

- `patient-<id>.xml` – die Exportdatei
- `patient-<id>-bericht.md` – Validierungsergebnis, Pflichtfelder ohne Wert, Ableitungen und Annahmen

**Nur für fiktive Testpatienten.** Die Datei enthält identifizierende Daten im Klartext (`identifying-data/patient`).
Produktiv käme dort ein Mainzelliste-Token oder das verschlüsselte `encrypted-patient` hin.

## Umfang (Stand 19.11.2026)

| Bogen | Quelle in Onkostar | Stand |
|---|---|---|
| Patient (`identifying-data`, `medical-data/patient`) | Patientenstammdaten | umgesetzt |
| `operationTherapy` | NNGM.Operative Therapie bzw. OS.Operative Therapie + OS.OPS | umgesetzt |
| `radioTherapy` | NNGM.Strahlentherapie bzw. OS.Strahlentherapie + OS.StrahlentherapieEinzel | umgesetzt |

Weitere Bögen folgen nach demselben Muster (je Bogen eine Funktion im Skript).

## Aufbau

1. **Je Bogen eine Funktion** liest die Formulardaten (`dk_*`-Tabellen, Merkmale, Unterformulare) und baut einen
   Werte-Baum in nNGM-Struktur. Codes werden über `werte-mapping.csv` übersetzt (Richtung Onkostar → nNGM), nicht im
   Code fest verdrahtet. Abgeleitete Werte (Resektionsart, Lokalisation, Lymphadenektomie aus OPS-Codes) stehen als
   Regeln im Skript und werden im Bericht als VERMUTUNG ausgewiesen.
2. **Ein schemagesteuerter Writer** schreibt den Baum in der Reihenfolge des Schemas. Pflichtfelder ohne Wert werden
   leer geschrieben und im Bericht als Lücke aufgeführt; optionale Bögen ohne Daten entfallen.
3. **Validierung** mit `mapping/tools/ValidateXsd.java` im Onkostar-Container (Java 11 ist dort vorhanden, lokal
   wird kein Java gebraucht). Gemeldet werden alle Fehler, nicht nur der erste.

Für den produktiven Export ist ein Onkostar-Plugin in Java mit dem Maven-Paket `nngm-model` naheliegend (siehe
`nngm_schema/README.md`). Der Prototyp prüft vorher die Mapping-Regeln.

## Erkenntnisse aus dem ersten Lauf (Patient 3, 19.11.2026)

- **Gültig** gegen das Schema beim ersten Versuch. Der Validator erkennt Fehler zuverlässig (Gegenprobe mit
  falschem Datumsformat `03.10.2026` und Code `R1` statt `r1`: 4 Fehlermeldungen).
- **Leere Pflichtfelder sind technisch gültig:** Textfelder dürfen leer sein (`<organization/>`). Das Schema
  erzwingt also keine Inhalte, nur die Elemente. Ob das nNGM leere Elemente so akzeptiert, bleibt offene Frage 1.1.
  Kritisch werden leere **Datums- und Auswahlfelder**: Dort verlangt das Schema ein Muster bzw. einen Wert aus der
  Liste, ein leeres Element wäre ungültig.
- **`operationTherapy` hängt am Patienten, nicht am nNGM-Fall.** Gleiches gilt für Diagnosen, Vitalstatus,
  Strahlen- und Systemtherapie; die Diagnostik-Bögen (Histologie, Molekularpathologie …) liegen dagegen im
  `nngm-case`.
- **Lücken bei der Operation:** durchführende Einrichtung (NMS-Organisations-Id, Frage 2.2) und
  Versicherungsnummer (im Testpatienten nicht gepflegt).
- **OPS-Ableitung im Test:** Der Testeintrag hat nur den Code 1-208.4 (neurologische Untersuchung, kein Eingriff).
  Nicht-operative Codes (außerhalb Kapitel 5) werden deshalb ignoriert. Resektionsart ergibt sich hier nur aus
  „Metastasenresektion = ja“, die Lokalisation aus dem befallenen Organ (Gehirn). Die nNGM-Lokalisation ist eine
  Einfachauswahl; bei mehreren befallenen Organen wird das erste genommen (im Bericht vermerkt).

## Strahlentherapie (19.11.2026)

Regeln im Prototyp, weil nNGM je Strahlentherapie nur **einen** Wert kennt, Onkostar aber je Einzelbestrahlung
(offene Frage 3.2):

| nNGM-Feld | Quelle | Regel bei mehreren Einzelbestrahlungen |
|---|---|---|
| `radiationTarget` | „Zielgebiet LK“ (oBDS-Codes) | alle sammeln (Mehrfachauswahl). Das Hauptfeld „Zielgebiet“ (CDA-Codes) ist nicht übersetzbar und wird nur gemeldet (E-6 Frage 1) |
| `radiationTargetSide` | Seite | gleich → dieser Wert; links + rechts → beidseits (Annahme); sonst erster + Hinweis |
| `singleDose` | nNGM-Zusatzfeld „Dosis pro Tag“ | sonst Einzeldosis pro Fraktion, aber nur bei konventioneller Fraktionierung. Das Feld „Konventionelle Fraktionierung“ ist in OS.Strahlentherapie nur bei Melanom sichtbar, für Lungenkrebs greift die Regel also nie |
| `totalDose` | Gesamtdosis im Hauptformular | sonst Summe „Gesamtdosis incl. Boost“ der Einzelbestrahlungen |
| `boostExecuted` | Boost | erster Wert ≠ nein; „Umfang = Bestrahlung ohne Boost“ gilt als nein |
| `boostDoseInTotalDose` | abgeleitet | durch Vergleich der Gesamtdosis mit den Dosen mit/ohne Boost |
| `boostDose` | Dosis Boost appliziert | erste + Hinweis |
| `endOfRadiotherapy` | Beendigungsstatus + Abbruchgrund + Unterbrechung | wie in `werte-mapping.csv` |
| `therapyEnd` | Ende | leer → `ongoing` |

Ergebnis für Patient 3 (2 Strahlentherapien): **ungültig, 10 Meldungen**. Alle gehen auf leere Pflichtfelder zurück:

- **Lücken in den Testdaten:** Die Seite ist in keiner Einzelbestrahlung dokumentiert. Der reine OS-Eintrag (ID 21)
  hat überhaupt keine Dosen.
- **Schema verlangt Werte, die es fachlich nicht gibt:** `boostDose` ist eine Pflicht-Dezimalzahl, auch wenn kein
  Boost gegeben wurde. Leer ist ungültig, also müssten wir eine Zahl erfinden (0?). Gleiches gilt für
  `singleDose`, wenn die Dosis pro Tag nicht dokumentiert ist. → konkretes Beispiel für offene Frage 1.1.
- Anders als Textfelder lassen sich **Auswahl- und Zahlenfelder nicht leer liefern**. Für den Export brauchen wir also
  je Pflichtfeld eine Regel, was bei fehlenden Daten geliefert wird.
- **Werteübersetzung je Bogen:** Gleichnamige Felder (z. B. Intention „O“) werden in verschiedenen Bögen
  unterschiedlich übersetzt. Das Skript sucht deshalb nur in den Zeilen des jeweiligen Bogens. Regelzeilen mit
  „wie systemicTherapy“ werden aufgelöst (Stellung zur OP).
- Testdaten am Rande: Die Einzelbestrahlung 29 hat „Gesamtdosis incl. Boost“ 5 Gy bei 4 Gy ohne Boost und 40 Gy
  Boost. Das Skript übernimmt die Werte ungeprüft; eine Plausibilitätsprüfung wäre für den echten Export sinnvoll.

**Nach dem Nachtragen der Testdaten (19.11.2026): 4 Meldungen**, beide Felder in der reinen OS-Strahlentherapie (ID 21):

- `singleDose`: Ohne das nNGM-Zusatzfeld „Dosis pro Tag“ ist der Wert nicht ableitbar. Die Ausweichregel über
  „Konventionelle Fraktionierung“ greift bei Lungenkrebs nicht, weil das Feld nur bei Melanom eingeblendet ist
  (Filter `getCurrentDisease().getCategoryNames()->includes('Melanom.maligne')`). Folgerung: nNGM-Strahlentherapien
  sollten immer im abgeleiteten Formular NNGM.Strahlentherapie dokumentiert werden.
- `boostDose`: Bestrahlung ohne Boost, das Schema verlangt trotzdem eine Zahl (Frage 1.1).

Die Gesamtdosis wurde in der Einzelbestrahlung („Gesamtdosis incl. Boost“, 12 Gy) eingetragen statt im
Hauptformular. Die Ausweichregel hat sie korrekt übernommen.
