# Dein Adventskalender 2026

Eine minimalistische, responsive Adventskalender-Website für GitHub Pages. Sie funktioniert ohne Framework und ohne Build-Schritt.

## Dateien

- `index.html` – Kalenderübersicht mit 24 Türchen
- `tuerchen.html` – einzelne Türchen, aufrufbar über `tuerchen.html?tag=1` bis `?tag=24`
- `style.css` – Gestaltung für Desktop und Smartphone
- `script.js` – Texte, Namen und Datumslogik

## Vor dem Veröffentlichen anpassen

Öffne `script.js` und ändere ganz oben:

```js
const YEAR = 2026;
const RECIPIENT = "PLATZHALTER";
```

Ersetze `PLATZHALTER` durch den Namen oder Spitznamen deiner Freundin.

Weiter unten findest du `MESSAGES` und `TITLES`. Ersetze die Beispieltexte durch deine 24 persönlichen Nachrichten. Die Reihenfolge entspricht den Türchen 1 bis 24. Am besten lässt du die Anführungszeichen stehen und änderst nur den Text darin. Wenn du Anführungszeichen innerhalb eines Textes brauchst, schreibe davor einen Backslash (`\"`).

## Lokal testen

Öffne `index.html` im Browser. Für einen Test der späteren Türchen kannst du das Datum deines Geräts vorübergehend ändern oder in `script.js` die Funktion `localToday()` testweise anpassen. Vergiss nicht, die Teständerung vor dem Veröffentlichen rückgängig zu machen.

## Auf GitHub Pages veröffentlichen

1. Melde dich bei GitHub an und erstelle ein neues Repository, zum Beispiel `adventskalender-2026`.
2. Lade die vier Dateien (`index.html`, `tuerchen.html`, `style.css`, `script.js`) in das Hauptverzeichnis des Repositorys hoch. Die `README.md` kannst du ebenfalls hochladen.
3. Öffne im Repository **Settings → Pages**.
4. Unter **Build and deployment** wählst du **Deploy from a branch**.
5. Wähle den Branch `main` und als Ordner `/(root)`, dann **Save**.
6. Nach kurzer Zeit ist die Seite unter `https://DEIN-GITHUB-NAME.github.io/adventskalender-2026/` erreichbar.

Die einzelne Nachricht für Tag 7 ist zum Beispiel unter:
`https://DEIN-GITHUB-NAME.github.io/adventskalender-2026/tuerchen.html?tag=7`

## Wie funktioniert die Datumssperre?

Ein Türchen wird geöffnet, sobald das lokale Datum auf dem Gerät mindestens dem jeweiligen Dezembertag im Jahr 2026 entspricht. Frühere Türchen bleiben auch an späteren Tagen geöffnet. Nach dem 24. Dezember sind alle Türchen zugänglich.

**Wichtig:** Das ist eine freundliche Sperre, kein sicherer Zugriffsschutz. Sie basiert auf Datum und Uhrzeit des Geräts und kann durch Ändern der Geräteuhr oder des JavaScript-Codes umgangen werden. Für einen privaten Überraschungskalender ist das normalerweise ausreichend.

## Hinweis zu Schriftarten

Die Website lädt DM Sans und Playfair Display von Google Fonts. Ohne Internetverbindung verwendet sie automatisch gut lesbare lokale Ersatzschriften.
