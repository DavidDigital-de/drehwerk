# Weltweite Ranglisten & Cloud-Spielstand (Plugin installiert, noch aus)

DREHWERK enthält den kompletten Code aus KIPPWERK für **Google Play Games** (Android) und **Apple Game Center** (iOS):
Anmeldung, weltweite Bestenliste in 🏆, Top 5 im Hauptmenü, Belohnungen für Tages-/Wochenplätze und Spielstand in der Cloud.
Solange `GAMES_CONFIG` auf `on:false` steht, ist alles ausgeblendet und die App nutzt die lokale Bestenliste.

## Einschalten (Android)
1. **Play Console** → DREHWERK-App anlegen (`de.daviddigital.drehwerk`) → *Play Games-Dienste* → Projekt anlegen.
2. **Anmeldedaten**: Android-Clients für die SHA-1 von App-Signaturschlüssel (Play Store), Upload-Schlüssel (`DREHWERK-release.apk`) und Debug-Schlüssel (`DREHWERK.apk`) anlegen. SHA-1 des Debug-Schlüssels: `keytool -list -v -keystore android/app/drehwerk-debug.keystore -storepass android`.
3. **Bestenlisten** anlegen (Standardsprache Englisch, Deutsch als Übersetzung), Reihenfolge „Größer ist besser“:
   | Schlüssel | Name | Inhalt |
   |---|---|---|
   | `e4` | Blitz 4×4 | Punkte einer Blitz-Runde (3 Minuten) |
   | `e6` | Blitz 6×6 | 〃 |
   | `c4` | Klassisch 4×4 | Punkte eines Klassisch-Rätsels |
   | `c6` | Klassisch 6×6 | 〃 |
   | `c9` | Klassisch 9×9 | 〃 |
   | `daily` | Daily game / Tagesspiel | Punkte des gewerteten Tagesspiels |
   Grenzwerte gegen Schummeln: Tagesspiel max. 6.000, Klassisch max. 6.000, Blitz großzügig (z. B. 100.000). Manipulationsschutz einschalten.
   Optional für „Gestern (weltweit)“: 7 Listen „Daily Monday … Daily Sunday“ / „Tagesspiel Montag … Sonntag“ (wie Tagesspiel) → IDs in `GAMES_CONFIG.android.wd` (Mo … So). Erst wenn alle 7 gesetzt sind, erscheint „Gestern“.
4. ✅ Erledigt (v2.4.0): Plugin `@idleflowgames/capacitor-play-games@0.3.3` + Patch (`patches/`, `postinstall: patch-package`) wie in KIPPWERK.
5. Projekt-ID (nur Ziffern) in `android/app/src/main/res/values/games-ids.xml` eintragen (Datei und `APP_ID`-meta-data im Manifest sind schon da).
6. In `src/js/app/10-play-games.js` → `GAMES_CONFIG.android`: `on:true` und die sechs Bestenlisten-IDs (e4, e6, c4, c6, c9, daily) eintragen → `npm run build` → pushen.
7. Datenschutzerklärung: den Hinweis „in Vorbereitung“ im Abschnitt Ranglisten entfernen (`www/datenschutz.html`, `www/privacy.html`).

## Technik (wie KIPPWERK)
- Score-Tag je Ergebnis: `c<Combo>m<Züge>s<gelöste Rätsel>l<Rätsel-Nr.>t<Zeit s>d<JJJJMMTT>` – `ScoreTag` in `10-play-games.js`.
- Punkte werden vor dem Senden nachgerechnet (`09-anticheat.js`); nicht gesendete Ergebnisse liegen signiert im Speicher.
- Spieltag in **America/Los_Angeles** (`todayKey()`), passend zu Googles „Heute“ – Wechsel um 9:00 Uhr deutscher Zeit.
- Cloud-Spielstand (`25-cloud-save.js`, Name `drehwerk-spielstand`): Etappen/Sterne, Rekorde, Tagesspiele, Serie, Name, Einstellungen – es zählt jeweils das Bessere.
