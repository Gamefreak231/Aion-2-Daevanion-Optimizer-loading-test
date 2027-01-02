# AION 2 Optimizers · Share Build und Armory

## GitHub Pages

Kopiere `index.html`, `armory-config.js` und den kompletten Ordner `media/` in das Verzeichnis, das GitHub Pages veröffentlicht. Die Datei `ICON-SOURCES.md` enthält die Bildquellen. Der Ordner `worker/` ist für den separaten Server gedacht. Lege persönliche Board-Dateien außerhalb des öffentlichen Repositorys ab.

## Share build

Öffne den gewünschten Tab und wähle **Share build**. Der Link enthält den aktuellen Tab und die Klasse.

- **Daevanion** teilt alle vier Budgets, Prioritäten, Zielmengen und die sieben aktuell berechneten Routen. Warte für das Endergebnis bis zum Abschluss der Berechnung. Ohne berechnete Route teilst du nur die Einstellungen. Die Links sind für den mitgelieferten Board-Datensatz ausgelegt.
- **Combined** teilt die Skillziele einschließlich Ausrüstung, passiver Reihenfolge, Ignore Board, Zusatzrollen und gemeinsamem Budget.
- **Arcana** teilt Kartenvarianten und die gewählten Skilllevel.

Der Teil nach `#a2=` enthält die Build-Daten. Er ist lesbar für alle, die den Link besitzen. Name, Charakter-ID, importierte Vergleichsknoten und persönliche Profildaten bleiben außen vor. Die Vorschau arbeitet in einem temporären Speicher. Mit **Back to my build** öffnest du deine lokale Konfiguration wieder. Ein öffentlicher Link muss auf der veröffentlichten Website erstellt werden.

## Aktuelle Boards vergleichen

1. Öffne Daevanion und wähle **Import character**.
2. Lade eine gespeicherte Vergleichsdatei unter **Board file** oder nutze den unten beschriebenen Import.
3. Überprüfe Klasse, Anzahl und Punkte. **Use spent points as budgets** ersetzt die Budgets vollständig importierter Gruppen durch die ausgegebenen Punkte. Beispielsweise brauchen die vier gemeinsamen Boards alle vier Detailantworten. Ungenutzte Kristalle sind unbekannt. Die Option ist standardmäßig aus.
4. Wähle **Compare with my plan**. Bei gleicher Klasse bleibt deine vorhandene Zielroute erhalten, solange du die Budgets nicht änderst. Ändere Prioritäten nach Bedarf und warte, bis die Optimierung abgeschlossen ist.
5. Grün mit Plus bedeutet hinzufügen, Rot mit Minus entfernen. **Node changes** zeigt Zeile und Spalte, gezählt ab 1 auf dem sichtbaren Board. Die Liste ist ein Mengenvergleich. Eine zulässige Reihenfolge zum Umbauen im Spiel wird daraus nicht berechnet. Gleichwertige Routen können abweichen. Ein Strich in der Board-Auswahl steht für fehlende Vergleichsdaten.
6. **Save board file** speichert Klasse und aktuelle Knoten ohne Profil-ID oder Namen. Die Vergleichsdaten bleiben sonst nur für den Tab verfügbar. **Clear** beendet den Vergleich. Die Marker sind auch im PNG enthalten, solange sie sichtbar sind.

## Import ohne Worker

Kopiere den offiziellen Global-Charakterlink mit Region in **Import character**. Wähle **Get JSON links** und öffne **Profile JSON**. Kopiere die JSON-Antwort ins Textfeld und bestätige mit **Read JSON**. Die Links zu den einzelnen Boards werden angezeigt. Speichere die Antworten als JSON-Dateien und wähle sie zusammen unter **Board file** aus. Du kannst sie auch einzeln im Textfeld einlesen. Nur die Übersicht reicht nicht aus, da sie die Positionen nicht enthält.

## Live-Suche und Direktimport einrichten

GitHub Pages stellt die statische Oberfläche bereit. Für die automatischen Anfragen an die Armory liegt ein separater Cloudflare Worker bei. Er verwendet ausschließlich feste öffentliche PlayNC-Endpunkte für Global. Kein Spiel-Login und keine Cookies erforderlich.

1. Erstelle in Cloudflare unter **Workers & Pages** einen Worker. Kopiere den Inhalt von `worker/worker.mjs` in den Editor des Workers und veröffentliche ihn.
2. Setze unter **Settings → Variables and Secrets** die Textvariable `SITE_ORIGIN` auf die exakte Herkunft deiner Website. Für `https://beispiel.github.io/optimizer/` ist das `https://beispiel.github.io` ohne Pfad und ohne abschließenden Schrägstrich. Bei eigener Domain verwende deren Herkunft. Stelle die Änderung bereit.
3. Kopiere die HTTPS-Adresse des Workers in die Datei `armory-config.js`. Beispiel für die vollständige Zeile

   ```js
   window.ARMORY_ENDPOINT = "https://mein-worker.beispiel.workers.dev"
   ```

4. Aktualisiere die Datei auf GitHub Pages. Lade die Website neu. Unter **Import character** kannst du jetzt den offiziellen Link einfügen oder mit Region und Namen suchen. Bei mehreren Treffern wähle deinen Server. Wenn die Namenssuche keinen passenden Treffer enthält, verwende den Link. Die Suche zeigt maximal 20 Treffer.
5. Prüfe vor dem öffentlichen Betrieb die Limits und Protokollierung deines Workers. Eine Herkunftsprüfung beschränkt Browserzugriffe und ersetzt keine Zugriffskontrolle oder Ratenbegrenzung. Setze bei Bedarf ein Anfragelimit. Eine Vollabfrage benötigt bis zu acht Abrufe plus optionaler Suche. Suchbegriff, Region und Profilkennungen werden bei Live-Abfragen an den konfigurierten Dienst übermittelt. Verwende nur einen Worker, dem du vertraust.

Mit einer leeren Adresse kannst du jederzeit zum Dateimodus zurückkehren. Die Armory-Endpunkte gehören zur offiziellen Website und können sich ändern. Die App akzeptiert nur vollständige, zum Layout passende Knotenlisten je Board. Prüfe die Ergebnisse bei Spielupdates erneut.

[GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) · [Worker-Variablen](https://developers.cloudflare.com/workers/configuration/environment-variables/) · [Offizielle Charaktersuche](https://aion2.plaync.com/en-us/characters/index)
