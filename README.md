# AION 2 · Alle sieben Boards zusammen importieren

## Für deinen eigenen PC

1. Entpacke die ZIP vollständig. Installiere bei Bedarf [Node.js LTS](https://nodejs.org/) ab Version 22.
2. Unter Windows doppelklicke auf `Start-Optimizer.cmd`. Unter macOS oder Linux starte im entpackten Ordner `node local.mjs` und öffne [den lokalen Optimizer](http://127.0.0.1:42715).
3. Wähle **Import character**, füge deinen offiziellen Global-Charakterlink ein und drücke Enter. Alternativ wähle Region, Name und Treffer. Alle sieben Detailabfragen laufen automatisch.
4. Kontrolliere **7/7 boards** und wähle **Compare with my plan**. Mit **Save board file** bekommst du alle Boards zusammen als eine JSON-Datei für deine GitHub-Pages-Version.

Lass das Terminal während der Nutzung geöffnet. Strg+C beendet den lokalen Dienst. Dieser läuft nur auf dem eigenen Gerät. Die lokale Website und GitHub Pages haben getrennte Browserspeicher. Wenn du bereits persönliche Prioritäten auf GitHub Pages hast, kannst du dort direkt die eine gespeicherte Board-Datei laden. Die lokale URL ist kein öffentlicher Share-Link.

Alternativ lädt `node import-boards.mjs` die sieben Boards direkt als eine lokale Datei herunter und zeigt einen Importcode an. Füge bei der Abfrage den Profillink mit Region ein. Persönliche Dateien werden nicht für die Website benötigt.

## Nur GitHub · für Personen mit Schreibrechten

1. Lege den Inhalt des Pakets im Root deines Repos ab. Prüfe, dass auch `.github/workflows/import-boards.yml` aus dem versteckten Ordner auf dem Standardbranch liegt. Zum Abruf braucht der Workflow `import-boards.mjs` und `worker/worker.mjs`. Aktiviere GitHub Actions, sofern deaktiviert. Veröffentliche die aktuelle `index.html` mit den zugehörigen Medien auf GitHub Pages.
2. Optional speicherst du unter **Settings → Secrets and variables → Actions → Secrets** ein Repository-Secret namens `ARMORY_URL` mit deinem offiziellen Global-Charakterlink inklusive Region. Dadurch musst du den Link nicht jedes Mal einfügen. Verwende das Eingabefeld beim Start nur für absichtlich öffentliche Links.
3. Für eine eigene Domain oder einen anderen Seitenpfad setze unter **Variables** die Variable `OPTIMIZER_URL` auf die vollständige HTTPS-Adresse deiner Seite. Für die Standardadresse des GitHub-Pages-Projekts ist das unnötig.
4. Wähle **Actions → Import all boards → Run workflow**. Lass das Linkfeld leer, wenn du das Secret verwendest. Bestätige die Sichtbarkeit des Ergebnisses mit der Checkbox und starte den Lauf.
5. Öffne den abgeschlossenen Lauf und klicke in der Zusammenfassung auf **Open all seven boards in the optimizer**. Die Vorschau zeigt alle Boards auf einmal. Falls deine Seite an einer anderen Adresse liegt, kopiere den Code ab `arm1=` in die Charaktersuche und drücke Enter.

**Sichtbarkeit** – Der Lauf speichert keine Profildatei im Repo. Der Ergebnislink enthält die Klasse und die belegten Knoten. Wer die Zusammenfassung lesen kann, kann die Boards sehen. Bei einem öffentlichen Repo kann das öffentlich sein. Ein Secret schützt nur die Eingabe. Nutze für private Ergebnisse den lokalen Start.

## Für alle Besucher der Website

GitHub Pages stellt die Oberfläche bereit. Für die öffentliche Live-Suche kann ein aus GitHub bereitgestellter Cloudflare Worker die PlayNC-Daten abrufen. Eine Aktion im Optimizer lädt automatisch alle sieben Boards. Nutzer müssen keine JSON-Dateien einsammeln.

- Verbinde das Repo über die [Git-Integration von Cloudflare Workers](https://developers.cloudflare.com/workers/ci-cd/builds/) und wähle das Stammverzeichnis mit `wrangler.jsonc`. Der konfigurierte Name ist `aion2-armory`. Bei einem anderen Namen passe die Konfiguration an. Der Einstiegspunkt ist `worker/entry.mjs`.
- Hinterlege im Worker die Variable `SITE_ORIGIN` mit deiner GitHub-Pages-Herkunft ohne Pfad und trage die Worker-Adresse in `armory-config.js` ein. Die Details stehen weiter unten. Wenn du schon einen funktionierenden Worker hast, behalte deine bestehende `armory-config.js`.
- Ohne konfigurierten Dienst akzeptiert die Website auch einen Importcode, eine gemeinsame Board-Datei oder die einzelnen JSON-Antworten.

[GitHub Actions manuell starten](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)

## GitHub Pages

Kopiere `index.html`, `armory-config.js` und den kompletten Ordner `media/` in das Verzeichnis, das GitHub Pages veröffentlicht. Die Datei `ICON-SOURCES.md` enthält die Bildquellen. Der Ordner `worker/` wird auch für die lokalen Abfragen und GitHub Actions benötigt. Lege persönliche Board-Dateien außerhalb des öffentlichen Repositorys ab.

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

Unter **Import character** wählst du zuerst die Region und bei Bedarf einen Server. Standardmäßig ist **Europe** und **All Servers in Region** ausgewählt. Die Serverliste liegt lokal bei.

Ohne Worker kannst du einen Namen eingeben, Enter drücken und **Open search JSON** öffnen. Füge die Antwort unter **Paste JSON** ein und wähle **Read JSON**. Klicke den passenden Treffer an. Alternativ kannst du direkt den offiziellen Global-Charakterlink mit Region einfügen und Enter drücken.

Öffne **Profile JSON**. Kopiere die JSON-Antwort ins Textfeld und bestätige mit **Read JSON**. Die Links zu den einzelnen Boards werden angezeigt. Speichere die Antworten als JSON-Dateien und wähle sie zusammen unter **Board file** aus. Du kannst sie auch einzeln im Textfeld einlesen. Nur die Übersicht reicht nicht aus, da sie die Positionen nicht enthält.

## Live-Suche und Direktimport einrichten

GitHub Pages stellt die statische Oberfläche bereit. Für die automatischen Anfragen an die Armory liegt ein separater Cloudflare Worker bei. Er verwendet ausschließlich feste öffentliche PlayNC-Endpunkte für Global. Kein Spiel-Login und keine Cookies erforderlich.

1. Verbinde den Worker mit deinem GitHub-Repo wie oben beschrieben und stelle ihn bereit.
2. Setze unter **Settings → Variables and Secrets** die Textvariable `SITE_ORIGIN` auf die exakte Herkunft deiner Website. Für `https://beispiel.github.io/optimizer/` ist das `https://beispiel.github.io` ohne Pfad und ohne abschließenden Schrägstrich. Bei eigener Domain verwende deren Herkunft. Stelle die Änderung bereit.
3. Kopiere die HTTPS-Adresse des Workers in die Datei `armory-config.js`. Beispiel für die vollständige Zeile

   ```js
   window.ARMORY_ENDPOINT = "https://mein-worker.beispiel.workers.dev"
   ```

4. Aktualisiere die Datei auf GitHub Pages. Lade die Website neu. Unter **Import character** kannst du jetzt den offiziellen Link einfügen oder mit Region und Namen suchen. Ab zwei Zeichen werden nach 400 ms Vorschläge geladen. Enter oder die Lupe sucht direkt. Mit den Pfeiltasten wechselst du zwischen Treffern. Der Serverfilter links neben dem Suchfeld grenzt die Ergebnisse ein. Profilbilder lädt der Browser von profileimg.plaync.com. Fehlt das Bild, erscheint die Initiale. Wenn die Namenssuche keinen passenden Treffer enthält, verwende den Link. Die Suche zeigt maximal 20 Treffer.
5. Prüfe vor dem öffentlichen Betrieb die Limits und Protokollierung deines Workers. Eine Herkunftsprüfung beschränkt Browserzugriffe und ersetzt keine Zugriffskontrolle oder Ratenbegrenzung. Setze bei Bedarf ein Anfragelimit. Eine Vollabfrage benötigt bis zu acht Abrufe plus optionaler Suche. Suchbegriff, Region und Profilkennungen werden bei Live-Abfragen an den konfigurierten Dienst übermittelt. Verwende nur einen Worker, dem du vertraust.

Mit einer leeren Adresse kannst du jederzeit zum Dateimodus zurückkehren. Die Armory-Endpunkte gehören zur offiziellen Website und können sich ändern. Die App akzeptiert nur vollständige, zum Layout passende Knotenlisten je Board. Prüfe die Ergebnisse bei Spielupdates erneut.

[GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) · [Worker-Variablen](https://developers.cloudflare.com/workers/configuration/environment-variables/) · [Offizielle Charaktersuche](https://aion2.plaync.com/en-us/characters/index)
