## Verzeichnis für Plugins

Legen Sie hier die JAR-Dateien der Plugins ab, die beim Starten der von
Onkostar verwendet werden sollen.

## DNPMHelper (onkostar-plugin-dnpm) – ATC-Wirkstoffliste

Seit 03.12.2026 lokal installiert: `DNPMHelper-2.3.0.jar` aus https://github.com/pcvolkmer/onkostar-plugin-dnpm
(Release 2.3.0, LGPL-3.0). Genutzt wird der Wirkstoffdienst `AtcCodesHelper` (ATC-Liste 2026, identisch mit der
ATC-Terminologie in NDP 2.0) für die Wirkstofferfassung in den nNGM-Formularen (E-4 in `mapping/entscheidungen.md`).

Es gibt kein fertiges JAR im Repository – selbst bauen (JDK 11, Internetzugang ohne TLS-Aufbruch nötig):

```sh
git clone https://github.com/pcvolkmer/onkostar-plugin-dnpm.git && cd onkostar-plugin-dnpm
docker cp docker-onkostar-onkostar-1:/usr/local/tomcat/webapps/onkostar/WEB-INF/lib/onkostar-api-2.14.4.jar libs/
sed -i 's#libs/onkostar-api-2.14.0.jar#libs/onkostar-api-2.14.4.jar#' build.gradle
docker run --rm -v "$PWD:/src" -w /src eclipse-temurin:11-jdk sh -c 'sed -i "s/\r$//" gradlew && ./gradlew --no-daemon build'
cp build/libs/DNPMHelper-2.3.0.jar <dieses Verzeichnis>/   # danach Onkostar-Container neu starten
```

Erwartete Log-Meldungen beim Start: `Adding external jar: …DNPMHelper-2.3.0.jar...OK`, rund 820 Warnungen
„Unusable ATC code 'A01' - ignored“ (Oberebenen der ATC-Liste werden bewusst übersprungen) und „Skipping database
migration“ (die Migration betrifft nur DNPM-Formulare).
