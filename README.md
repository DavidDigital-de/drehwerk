# DREHWERK

Sudoku trifft Zauberwürfel – ein Rätselspiel von david.digital, gestaltet nach dem Vorbild von [KIPPWERK](https://github.com/Benlukan/kippwerk).
Jede Reihe, jede Spalte und jeder Block muss jede Zahl genau einmal enthalten. Du schreibst aber keine Zahlen ein, sondern **drehst ganze Reihen und Spalten ringförmig** – wie die Scheiben eines Zauberwürfels.

**Web-Version:** https://benlukan.github.io/drehwerk/ (GitHub Pages muss einmalig aktiviert sein: Settings → Pages → Source „GitHub Actions“)

## Modi
- **📅 Tagesspiel** – jeden Tag dasselbe Rätsel für alle (6×6, sonntags 9×9), Wechsel um 9:00 Uhr; Punkte mit Zeitbonus, Raster zum Teilen, Serie
- **🗺 Etappen** – 100 Etappen in 10 Welten (4×4 → 6×6 → 9×9), Zug-Limit, 1–3 Sterne, Boss je Welt
- **🧩 Klassisch** – ein Rätsel auf 4×4/6×6/9×9, ohne Zug-Limit, Punkte wie im Tagesspiel; Bestenliste je Größe
- **🎯 Training** – ohne Zug-Limit und Wertung, 4×4/6×6/9×9, Leicht/Mittel/Schwer
- **⚡ Blitz** – 3 Minuten, so viele Rätsel wie möglich, 4×4 oder 6×6; Bestenliste je Größe

**Par** = Anzahl Drehungen, mit denen gemischt wurde. **Combos**: mehrere Reihen/Spalten/Blöcke mit einem Zug fertig. **Tipp** zeigt immer die nächste Drehung vom aktuellen Stand aus.

## Projektstruktur
| Pfad | Inhalt |
|---|---|
| `src/` | **Quellcode** (Module) – hier wird bearbeitet, siehe [docs/architektur.md](docs/architektur.md) |
| `www/` | Gebaute Web-App (`index.html` aus `src/`), Rechtstexte, PWA-Dateien |
| `android/`, `ios/` | Native Capacitor-Projekte (Vibrations-Plugin `KwVibe`, Vollbild) |
| `tools/build.mjs` | baut `www/index.html` (`npm run build`, Prüfung: `npm run build:check`) |
| `docs/` | Aufbau, Play-Games-Einrichtung |
| `.github/workflows/` | Builds: APK/AAB, iOS-IPA (optional), GitHub Pages |

Nach Änderungen in `src/` immer `npm run build` und `www/index.html` mit committen – die CI prüft das.

## Builds
Jeder Push auf `main` baut automatisch – **Actions → letzter Lauf → Artifacts**, zusätzlich als GitHub-Release.
- `DREHWERK.apk` – Testversion zum direkten Installieren
- `DREHWERK-release.apk` / `DREHWERK-playstore.aab` – mit Release-Schlüssel (Secrets sind hinterlegt)
- iOS (unsigniert) nur bei manuellem Start: Actions → „Apps bauen“ → Run workflow → „iOS-Build mitbauen“

## Werbung (nur App)
Google AdMob, **noch Test-IDs** (`src/js/app/01-ads.js`, `ADS_CONFIG`). Tagesspiel und Web bleiben werbefrei.
Banner unten (Menü, Etappen, Bestenliste, Ergebnis, im Spiel – Bildschirme rücken nach oben) · Tipp-Vorrat 5 (lädt alle 10 min einen nach, Video = +1 sofort) · Rettung (+5 Züge) nur per Video · Vollbild-Werbung zwischen den Runden nach jeder 3. Runde (Etappen erst ab 1-5). Keine Extra-Leben (seit v3.1).
Für echte Werbung: AdMob-Apps + Werbeblöcke anlegen → IDs in `ADS_CONFIG` und App-ID in `android/app/src/main/res/values/strings.xml` bzw. `ios/App/App/Info.plist`, `testing:false` erst zum öffentlichen Start, `app-ads.txt` hinterlegen.

## Freunde & Duelle (Firebase)
Wie KIPPWERK: Firebase REST ohne SDK (`src/js/app/24g-friends.js`). Solange `FB={key:'',pid:''}` leer ist, zeigt 👥 „bald verfügbar“.
Einrichten: Firebase-Projekt „drehwerk“ → Firestore (europe-west3) → Authentication: **Anonym** aktivieren → Web-App anlegen → **Web-API-Schlüssel** und **Projekt-ID** in `FB` eintragen → Regeln aus `firestore.rules` veröffentlichen. Einladungslinks zeigen auf `https://daviddigital-de.github.io/drehwerk/f/?c=…` (GitHub Pages).
QR-Scan: Android über Google Code Scanner (`@capacitor-mlkit/barcode-scanning`, keine Kamera-Berechtigung); iPhone: Code eintippen.

## Tests
`npm test` = Build-Prüfung + `tests/run.mjs` (12 Spieltests) + `tests/friends.mjs` (Freunde/Duelle mit Firebase-Attrappe, zwei Spieler). Playwright 1.63.0.
`node tools/hoerprobe.mjs` rendert eine Musik-Hörprobe (WAV, offline).

## Version
Aktuell **v3.12.1 · Build 34** – siehe [CHANGELOG.md](CHANGELOG.md). Bei jeder Auslieferung hochzählen in: Footer in `src/index.html`, `package.json`, `android/app/build.gradle` (`versionCode`!), `ios/App/App.xcodeproj/project.pbxproj`, `www/sw.js` (Cache-Name), Neuigkeiten in `src/js/app/22-help-settings-ui.js` (+ `CHANGES_EN`), `CHANGELOG.md`.
