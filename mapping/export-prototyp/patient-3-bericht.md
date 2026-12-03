# Export-Prototyp: Patient 3

- Datei: `mapping/export-prototyp/patient-3.xml`
- Umfang: Patient, operationTherapy (1 Operation(en)), radioTherapy (2 Strahlentherapie(n))
- Stand: 2026-11-19

## Validierung gegen nngm_schema/schema.xml

```
FEHLER Zeile 108: cvc-datatype-valid.1.2.1: '' is not a valid value for 'decimal'.
FEHLER Zeile 108: cvc-type.3.1.3: The value '' of element 'singleDose' is not valid.
FEHLER Zeile 114: cvc-datatype-valid.1.2.1: '' is not a valid value for 'decimal'.
FEHLER Zeile 114: cvc-type.3.1.3: The value '' of element 'boostDose' is not valid.
UNGUELTIG (4 Meldungen)
```

## Pflichtfelder ohne Wert (11)

Leer geschrieben, weil das Schema sie verlangt (offene Frage 1.1: wie liefern?).

- `data/identifying-data/patient/versicherungsnummer`
- `data/medical-data/operationTherapy/operationList/operation/executionGroup/executionCenter/organization`
- `data/medical-data/operationTherapy/operationList/operation/informationGroup/otherTypeOfResection`
- `data/medical-data/operationTherapy/operationList/operation/localisationGroup/localisationOther`
- `data/medical-data/radioTherapy/radiotherapyList/radiotherapy/executionGroup/executionCenter/organization`
- `data/medical-data/radioTherapy/radiotherapyList/radiotherapy/otherInformationGroup/note`
- `data/medical-data/radioTherapy/radiotherapyList/radiotherapy/executionGroup/executionCenter/organization`
- `data/medical-data/radioTherapy/radiotherapyList/radiotherapy/informationGroup/otherTherapeuticIntention`
- `data/medical-data/radioTherapy/radiotherapyList/radiotherapy/doseGroup/singleDose`
- `data/medical-data/radioTherapy/radiotherapyList/radiotherapy/boostGroup/boostDose`
- `data/medical-data/radioTherapy/radiotherapyList/radiotherapy/otherInformationGroup/note`

## Ableitungen und Hinweise (15)

- `identifying-data/patient`: Klartext-IDAT nur für den Prototyp; produktiv Mainzelliste-Token oder verschlüsselt (encrypted-patient)
- `operation 30/OPS`: Nicht-operative OPS-Codes ignoriert: 1-208.4 (Neurologische Untersuchungen – Registrierung evozierter Potenziale – Motorisch [MEP])
- `operation 30/typeOfResection`: aus OPS/Metastasenresektion abgeleitet (VERMUTUNG): metastasectomy
- `operation 30/localisation`: abgeleitet (VERMUTUNG): Gehirn
- `operation 30/lymphadenectomy`: aus OPS abgeleitet (VERMUTUNG): unknown
- `operation 30/executionCenter`: Organisations-Id aus dem NMS-System unbekannt (offene Frage 2.2) → leer
- `radiotherapy 28/radiationTarget`: Einzelbestrahlung 29: Zielgebiet „1.8“ ist ein CDA-Code, keine Übersetzung nach nNGM (E-6 Frage 1) → nicht gemeldet
- `radiotherapy 28/totalDose`: Hauptformular ohne Gesamtdosis → Summe „Gesamtdosis incl. Boost“ der Einzelbestrahlungen (5 Gy)
- `radiotherapy 28/executionCenter`: Organisations-Id aus dem NMS-System unbekannt (offene Frage 2.2) → leer
- `radiotherapy 21/`: reines OS.Strahlentherapie-Formular – nNGM-Zusatzfelder (Sonstiges, Dosis pro Tag) fehlen
- `radiotherapy 21/radiationTarget`: Einzelbestrahlung 22: Zielgebiet „1.9“ ist ein CDA-Code, keine Übersetzung nach nNGM (E-6 Frage 1) → nicht gemeldet
- `radiotherapy 21/singleDose`: keine Dosis pro Tag dokumentiert und nicht ableitbar (E-6 Frage 3)
- `radiotherapy 21/totalDose`: Hauptformular ohne Gesamtdosis → Summe „Gesamtdosis incl. Boost“ der Einzelbestrahlungen (12 Gy)
- `radiotherapy 21/boostExecuted`: aus „Umfang der Bestrahlung = Bestrahlung ohne Boost“ → no
- `radiotherapy 21/executionCenter`: Organisations-Id aus dem NMS-System unbekannt (offene Frage 2.2) → leer
