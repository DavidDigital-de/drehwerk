# DREHWERK – Aufbau des Quellcodes (ab v2.0.0, Gerüst von DREHWERK)

Bearbeitet wird **nur `src/`**. `www/index.html` wird daraus gebaut (eine Datei – offline, schnell, wie die App sie lädt).

```bash
npm run build          # src/ → www/index.html
npm run build:check    # prüft, ob www/index.html zu src/ passt (läuft auch in der CI)
npm run sync           # bauen + Capacitor-Sync
```
Die CI („Apps bauen“) bricht ab, wenn `www/index.html` nicht zu `src/` passt – also nach Änderungen in `src/` immer `npm run build` und beides committen.

## Bausteine
| Datei | Inhalt |
|---|---|
| `src/index.html` | HTML-Gerüst: Kopf, Spielfeld (Canvas), Werkzeuge, alle Overlays (Menü, Einstellungen, Hilfe, Serie, Bestenliste, Etappen …). Marker `<!-- @include … -->` |
| `src/build.json` | Reihenfolge der Module (die Reihenfolge ist wichtig!) |
| `tools/build.mjs` | Baut die Datei, ohne Abhängigkeiten (nur Node) |

### Gestaltung (`src/css/`)
| Datei | Inhalt |
|---|---|
| `base.css` | Schriften, Grundlayout, Kopfzeile, HUD, Spielfeld, Steine, Erscheinen/Platzen, Punkte-Text |
| `combos-board.css` | Combo-Banner und -Effekte (Blitz, Beben, Partikel), Tutorial-Hinweis, Overlays, Knöpfe, Tabs, Bestenliste, Einstellungen, Etappen |
| `themes.css` | Designs (Neon, Pastell, Ozean, Lava, Gold, Kosmos) |
| `streak.css` · `sizes.css` · `help.css` | Serien-Seite · Feldgrößen · Hilfe |
| `menu.css` | Hauptmenü (Logo-Steine als Knöpfe, Top 5, Neigung) |
| `small-screens.css` | Anpassungen für kleine Displays |
| `drehwerk.css` | DREHWERK-Ergänzungen: 9 Farben, Canvas-Feld, Werkzeugleiste, Fortschritt, drehendes Logo, Layout |
| `infobar.css` · `wide-screens.css` | Info-Leiste (Combos, Verlauf) · PC/Tablet quer |

### Logik (`src/js/`)
`i18n-en.js` – englisches Wörterbuch, Muster, englische Hilfe und Neuigkeiten (am Ende ein eigener DREHWERK-Block).

`app/` – wird zu **einem** Programmblock zusammengesetzt (gemeinsame Variablen); Reihenfolge = Nummer:
| Modul | Aufgabe |
|---|---|
| `00-core` | Grundwerte: Feldgrößen/Blöcke, Farben, Welten, 100 Etappen, Training/Blitz-Regeln, Tagesspiel-Wochenkurve, Spielzustand |
| `01-ads` | AdMob (Einwilligung, Belohnungsvideo, Zwischenwerbung) |
| `02-rng` | Zufall mit Startwert (Tagesspiel für alle gleich) |
| `03-settings` · `05-settings-apply` | Einstellungen laden/migrieren · speichern/anwenden |
| `04-i18n` | Sprache: Erkennung, Übersetzen der Oberfläche, Datumsformate |
| `06-haptics` | Vibration (eigenes Android-Plugin `KwVibe`, iOS Taptic, Diagnose) |
| `07-level-progress` · `08-scores` | Etappen-Fortschritt (inkl. Übernahme der Stufen aus v1.x) · lokale Bestenliste |
| `09-anticheat` | Punkte-Formeln (Combos, Bonus, Tagesspiel) + Prüfprotokoll, Signatur wartender Ergebnisse |
| `10-play-games` | Google Play Games / Game Center (vorbereitet, aus – siehe game-services.md) |
| `11-streak` | Serie, Serienschutz, Meilensteine |
| `11b-designs` | 23 Designs als Daten (Farben, Hintergrund, Stein-Oberfläche), CSS-Erzeugung, `paintStone`/`stoneNum` für Spielfeld, Menü und Vorschau |
| `12-back-pause` | Zurück-Taste, Pause, App im Hintergrund |
| `13-reminder` | Erinnerungen am Abend (lokale Benachrichtigung), Tagesspiel-Statistik |
| `14-audio` · `15-music` | Klangbild „Uhrwerk“: Zahnrad-Zähne, Einrasten, Spieluhr-Glocken · Walzer mit gepfiffener Melodie (Pfeif-Stimme, Hall, Gitarre), Menü/Spiel mit Schichten/Boss, `renderOffline` für Hörproben |
| `16-rules` | Dreh-Sudoku: Gitter erzeugen, mischen, drehen, prüfen, Tipp vom aktuellen Stand (Suche) |
| `17-render` | Canvas-Spielfeld (ringförmiges Ziehen), HUD, Info-Leiste, Partikel, Combo-Effekte |
| `18-level-goals` | Etappen-Ziele (Par, Sterne-Grenzen) |
| `19-flow` | Spielablauf: Zug, fertige Einheiten/Combos, Zurück, Neustart, Tipp, gelöst, Blitz-Uhr/Training-Kette, Rettung |
| `19-hint-pool` | Tipp-Vorrat (5, 10 min Nachladen, Video +1), Tipp-Knopf, Hinweis nach 10 s ohne Zug |
| `20-level-screens` | Etappen-Karte, Start-/Ergebnis-Bildschirme, Spielende, Tagesspiel-Wertung, `newGame` |
| `21-input` | Ziehen am Feld, Tasten, Hauptmenü, Einstellungen |
| `22-help-settings-ui` | Hilfe, Einstellungen, Bestenliste, Teilen, Hauptmenü |
| `23-top5` · `24-rewards` · `24b-unlocks` | Top 5 im Menü · Belohnungen für Tages-/Wochenplätze · Freischaltungen (Designs + Zacki-Outfits `z:`), Sammlung mit Reitern und Neu-Punkten (`CollSeen`) |
| `24a-login` | Rahmen, Titel, Profil-Statistik `PStats`, täglicher Login-Bonus (`drehwerk_login`) |
| `24c-badges` | 25 Abzeichen mit Fortschritt (`drehwerk_badges`), Google-Erfolge vorbereitet |
| `24e-profile` | Profil, Avatar-Chip, Anpassen (Zacki/Rahmen/Titel) |
| `24g-friends` | Freunde & Duelle über Firebase REST (`FB`), QR, Freundes-Rangliste, Duell-Seed für Klassisch |
| `25-cloud-save` | Spielstand in der Cloud |
| `26-tutorial` | Geführtes Tutorial (festes 4×4-Rätsel, 2 Züge) |
| `27-menu-tilt` | Menü-Steine folgen der Handy-Neigung |
| `28-maskottchen` | Zacki, das Zahnrad-Maskottchen (Schnittstelle `Fly`), Outfits über `applyZacki` |
| `27-menu-raster` | Hauptmenü: 3×3-Schieberaster wie das App-Symbol (Reihen/Spalten ringförmig, Mitte startet) |
| `29-boot` | Start: Sprache, Testschnittstelle `window.__dw` |

### Nativ
- `android/app/src/main/java/de/daviddigital/kippwerk/MainActivity.java` – Vollbild, registriert `KwVibePlugin`
- `KwVibePlugin.java` – Vibration als Spiel-/Medien-Vibration + Geräte-Info für die Diagnose

