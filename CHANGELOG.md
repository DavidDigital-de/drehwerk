# Changelog

## v3.12.1 (Build 34) – 16.12.2026
- **🎨 Farben ohne Zahlen:** In der Spielart Farben zeigen die Steine nur ihre Farbe (auch im Tagesspiel, wenn es ein Farben-Tag ist). Bei Sudoku bleiben die Zahlen wie eingestellt. Hilfe DE/EN, Test ergänzt

## v3.12.0 (Build 33) – 16.12.2026
- **Klassisch-Auswahl neu gestaltet:** zwei Spielart-Karten (🧩 Sudoku / 🎨 Farben) mit Mini-Vorschau und Kurzregel; vier Größen-Karten (2×2) mit Mini-Feld in der gewählten Spielart, Par, Zielzeit und Rekord; gesperrte Größen gestrichelt mit 🔒, Fortschrittsbalken „3 / 5 × 6×6 gelöst“. Hinweiszeile zur Wertung
- **Zeitwertung je Feldgröße** (`TIME_GOAL` 4×4 0:30 · 6×6 1:00 · 8×8 2:00 · 9×9 2:30): bis zur Zielzeit volle 600 Punkte, danach linear weniger bis 0 bei der vierfachen Zielzeit (vorher für alle Größen 600 − Sekunden → 9×9 benachteiligt). Gilt für Klassisch und Tagesspiel. Oben „Zeit · 1:00“, rot ab Zielzeitüberschreitung
- **Punkte-Aufschlüsselung im Ergebnis** (Klassisch und Tagesspiel): Gelöst +1.000 · Züge (unter/über Par) · Zeit mit Zielzeit und Bewertung (⚡ Blitzschnell / 👍 Schnell / 🙂 Gut / 🐢 Gemütlich) · Combos · Tipps
- **🔀 Neu mischen** in Klassisch (Werkzeugleiste, Taste N): neues Rätsel in derselben Größe und Spielart; nach ersten Zügen erst beim zweiten Antippen. Nicht in Duellen, Tagesspiel, Etappen
- Hilfe DE/EN, neuer Test (19 Spieltests)

## v3.11.1 (Build 32) – 16.12.2026
- **Fix Freischaltung:** In 🎨 Farben war 9×9 offen, 8×8 aber gesperrt. Ursache: In v3.4–v3.7 war Farben 9×9 frei; wer es gespielt hatte, behielt es („schon gespielt bleibt offen“), 8×8 kam erst in v3.8 dazu. Jetzt öffnet eine schon gespielte Größe auch alle kleineren (`SizeLock`, gilt für Sudoku und Farben). Test ergänzt

## v3.11.0 (Build 31) – 15.12.2026
- **Etappen-Karte als Schlangenpfad wie in KIPPWERK** (20-level-screens `renderMap`/`mapSync`/`mapGo`, CSS aus KIPPWERK): ein durchgehender, geschwungener Weg von 1-1 (unten) bis 10-10 (oben), geschaffte Abschnitte farbig, Knoten mit Sternen, 👑-Boss, 🔒 gesperrt. Jede Welt mit eigenem Farbton, weichen Hügeln und Motiven; Weltschilder „Welt n · Name · Größe“ mit ⭐ x/30 bzw. „Etappe x bestehen“. Kopfzeile folgt der Welt im Blick, ‹ › springt zur Nachbarwelt. **Zacki** (mit seinem Outfit) sitzt an der aktuellen Etappe. Ersetzt das bisherige Raster
- Neuer Test (18 Spieltests)

## v3.10.0 (Build 30) – 15.12.2026
Umsetzung der Punkte 4 und 5 aus der Bewertung.
- **Einstieg:** Klassisch (Sudoku und 🎨 Farben) wird erst nach **Welt 1 der Etappen** frei (`ClassicGate`). Menü-Stein abgedunkelt mit 🔒, Info „noch n Etappen“, Antippen zeigt Hinweis; beim Freischalten Banner „🧩 KLASSISCH – FREIGESCHALTET“. Wer schon Klassisch gespielt hat, behält es. Duelle (Freunde) gehen weiterhin
- **Tagesspiel fair:** In der gewerteten Runde setzt ⟲ Neustart Züge, Punkte und Combos zurück, die **Zeit läuft aber weiter** (Hinweis „Zeit läuft weiter“). Übungsrunden, Klassisch usw. wie bisher komplett neu
- **ULTRA-Bonus** (+2 Tipps, +1 Zug in Etappen): Beim lösenden Zug zählt er nur noch bei einem außergewöhnlichen Finale (4×4 ab ×7, 6×6 ab ×10, 8×8 ab ×13, 9×9 ab ×14) – gemessen schließt der lösende Zug sonst fast immer 6–12 Einheiten. Vor dem lösenden Zug wie bisher ab ×6
- Hilfe DE/EN angepasst; neuer Test (17 Spieltests)

## v3.9.0 (Build 29) – 15.12.2026
- **Zahnrad-Geräusch ganz zart** (14-audio `gearTooth`): statt metallischem Rechteck-Ton, breitbandigem Klick und Körper nur noch ein kleiner runder Glanzton (Sinus 2,35 kHz + leiser Oberton) und ein schmaler, leiser Klick – rund 20 dB leiser. Beim Loslassen nur noch 3 feine Zähne und ein sanftes Einrasten; Zurück entsprechend leiser

## v3.8.0 (Build 28) – 15.12.2026
- **Klassisch-Anzeige:** oben „Züge x / Par“ und **Punkte live** (Formel wie die Wertung, sinkt mit Zügen über Par, Tipps und Zeit), dazu Zeit und Rekord – für Sudoku und 🎨 Farben (Par steht jetzt bei den Zügen)
- **Klassisch-Größen 4×4, 6×6, 8×8, 9×9** für beide Spielarten (5×5/7×7 vorerst raus, Code bleibt). 4×4 und 6×6 frei; 8×8 nach 5 gelösten 6×6, 9×9 nach 5 gelösten 8×8 – **getrennt für Sudoku und Farben** (Zähler `n` bzw. `cn`). 🎨 Farben neu auch auf 8×8 (Blöcke 2×4). Duelle: Sudoku in freigeschalteten Größen. Bestenliste: 4/6/8/9 und 🎨 4/6/8/9; Play-Games `f8` vorbereitet
- **Tagesspiel-Mischung ohne 5×5/7×7:** Sudoku und Farben aus 4×4, 6×6, 8×8, 9×9 (Mo klein → So 9×9)
- Hilfe DE/EN angepasst, Tests angepasst

## v3.7.0 (Build 27) – 15.12.2026
- **Tagesspiel = bunte Mischung, täglich wechselnd** (`DAILY_POOL`): Sudoku 4×4–9×9 (inkl. Puzzle-Blöcke 5×5/7×7) und 🎨 Farben 4×4/6×6/9×9. Das Datum wählt die Art (für alle Spieler gleich), nie zweimal hintereinander dieselbe; der Wochentag gibt die Schwierigkeit vor (Mo klein/leicht → So Sonntags-Spezial 7×7–9×9). Spielart und Größe stehen im Menü und oben im Spiel („🎨 Farben 6×6“). Ersetzt die feste Wochenkurve aus v3.6
- Hilfe DE/EN angepasst

## v3.6.0 (Build 26) – 15.12.2026
- **Tagesspiel – neue Wochenkurve:** Mo 4×4 (Par 3) · Di 4×4 (Par 4) · Mi 5×5 (Par 3) · Do 5×5 (Par 4) · Fr 5×5 (Par 5) · Sa 6×6 (Par 5) · So 9×9 (Par 4). Die Größe steht jetzt immer neben dem Tagesspiel. Hilfe DE/EN angepasst

## v3.5.0 (Build 25) – 15.12.2026
- **⟲ Neustart = echter Neustart:** Das Rätsel beginnt wieder ganz von vorn – Ausgangslage, Züge, Zeit, Punkte, Combos, Tipp-Zähler, Verlauf und Prüfprotokoll auf 0 (vorher: nur Ausgangslage, Züge zählten weiter). Gilt für Tagesspiel, Klassisch/Farben, Duelle und Training; Etappe wie bisher ganz von vorn, Blitz startet eine neue Runde. Bereits verbrauchte Tipps aus dem Vorrat kommen nicht zurück. Anzeige „⟲ NEUSTART“, Hilfe DE/EN, Knopf-Hinweis angepasst; neuer Test

## v3.4.0 (Build 24) – 15.12.2026
- **🎨 Farben – neue Spielart in Klassisch** (Auswahl „🎲 Spielart: 🧩 Sudoku | 🎨 Farben“): Ziel ist, dass jeder Block einfarbig wird – wie die Seiten eines Zauberwürfels, nur flach auf dem Feld. Gleiche Ring-Drehungen, Par, Tipps, Combos (= Blöcke, die mit einem Zug einfarbig werden), Wertung wie Klassisch. Größen 4×4, 6×6, 9×9 (frei, eigene Größen-Einstellung `classicCN`). Jede Farbverteilung auf die Blöcke zählt als Lösung
- Eigene Bestenliste je Größe (Reiter 🎨 4×4/6×6/9×9; intern Größe 104/106/109), Play-Games-Ranglisten `f4`/`f6`/`f9` vorbereitet, Verlauf „Meine Tage“ mit Typ `f`. Farben zählt nicht für die Feldgrößen-Freischaltung; Duelle bleiben Sudoku
- Fortschritt zeigt bei Farben nur „Einfarbige Blöcke“. Hilfe DE/EN ergänzt; neuer Test

## v3.3.0 (Build 23) – 15.12.2026
- **Neue Feldgrößen in Klassisch: 5×5, 7×7, 8×8** (jetzt 4×4 bis 9×9). 8×8 mit Blöcken 2×4; 5×5 und 7×7 mit **Puzzle-Blöcken** (unregelmäßige, zusammenhängende Formen aus je n Feldern, je 8 geprüft lösbare Karten pro Größe, dicke Grenzlinien). Regeln, Generator (Rückverfolgung für Puzzle-Blöcke), Par-Prüfung (bis 6×6 bis 5 Züge, ab 7×7 bis 4 Züge), Tipps, Darstellung, Combos und fertig-grün laufen über eine allgemeine Block-Karte (`REG`)
- **Freischalten:** 4×4 und 5×5 frei; jede weitere Größe nach 3 gelösten Klassisch-Rätseln der vorigen Größe (5→6→7→8→9), Anzeige 🔒 mit „noch 2× 6×6“, Hinweis beim Antippen, Banner „NEUE FELDGRÖSSE“. Schon gespielte Größen bleiben offen. Fortschritt im Cloud-Spielstand. Duelle bieten nur freigeschaltete Größen an; Bestenliste mit allen 6 Größen; Play-Games-Ranglisten `c5`/`c7`/`c8` vorbereitet
- **Tagesspiel Mo–Sa 5×5** (Par 3–6), sonntags 6×6 (Par 4) statt 9×9
- **Zacki:** antippen (kichern, hüpfen, drehen; 5× schnell = schwindelig), streicheln (drüberwischen → Herzen), zeigt nach 10 s ohne Zug auf die nächste Reihe/Spalte (lugt vom Rand herein, wenn kein Sitzplatz frei ist), Begrüßung nach Tageszeit (morgens Kaffee, nachts müde), Tagesrätsel und Serie, tanzt bei Rekorden mit Konfetti, „Spiegel-Moment“ bei neuem Outfit, begrüßt dich nach längerer Pause, gelegentliche Kommentare (z. B. beim Zurücknehmen). Stimmung steigt durch Zuwendung → mehr Sprüche
- Fix: Variablen in `buildPuzzle` waren durch einen Kommentar nicht deklariert
- Tests: neuer Test für Feldgrößen und Freischaltung; Profil-Test stabilisiert (14 Tests + Freunde-Test)

## v3.2.0 (Build 22) – 15.12.2026
- **ULTRA-Bonus:** Eine Combo ×6 oder mehr gibt +2 Tipps (dürfen über den Vorrat von 5 hinaus, bis 9) und in Etappen +1 Zug (nicht, wenn der Zug das Rätsel schon löst). Höchstens einmal pro Rätsel, nicht im Tutorial; Anzeige „ULTRA-BONUS“. Hilfe DE/EN angepasst
- **Zurück-Pfeil ←** oben links in jedem Spiel (wie KIPPWERK) statt ☰ rechts: führt ins Hauptmenü, die laufende Runde wird pausiert und kann fortgesetzt werden; nach Rundenende direkt ins Menü

## v3.1.0 (Build 21) – 15.12.2026
- **Extra-Leben entfernt:** Die Rettung bei „Keine Züge mehr“ gibt es nur noch per Video. ULTRA-Combos geben kein ❤ mehr, die ❤-Anzeige im Menü und in der Info-Leiste ist weg. Vorhandene Leben werden beim ersten Start einmalig in Tipps umgewandelt (max. 9). Login-Bonus Tag 2 = „+3 Tipps“ statt Extraleben; Tages-/Wochenplätze belohnen mit Tipps (Tagessieg +2, Wochensieg +3, Woche Top 3 +2, Top 10 +1). Cloud-Spielstand ohne Leben
- **Werbung komplett:** neues **Banner** unten (wie KIPPWERK: Menü, Etappen, Bestenliste, Ergebnis und im Spiel; Bildschirme und Spielfeld rücken um die Bannerhöhe nach oben, nichts wird verdeckt). Dazu wie bisher: Tipp per Video (+1), Rettung per Video, Vollbild-Werbung zwischen den Runden (jede 3. Runde, nie im Tagesspiel). Noch Google-Test-IDs
- **Einstellungen → Weitere Apps** wie in KIPPWERK und FLUMM: Kachel-Zeilen mit farbigem Symbol, Name, Kurzbeschreibung und Status rechts („Im Play Store“ bzw. „Demnächst verfügbar“) – KIPPWERK, FLUMM, Frieda räumt auf, Alle Apps (die Kachel-Stile fehlten bisher in DREHWERK)
- **Musik:** Das Pfeifen wird nicht mehr aufdringlich – die Melodiestimme wechselt mit jedem Durchgang (gepfiffen → leise Celesta eine Oktave tiefer → nur Begleitung). Pfeifen ~3 dB leiser, zweite Pfeifstimme durch eine leise Celesta-Gegenstimme ersetzt

## v3.0.0 (Build 20) – 15.12.2026
Funktionen aus KIPPWERK übernommen (Freunde, Erfolge, Duelle, Darstellungen) und neue Musik.
- **👥 Freunde** (24g-friends, Firebase REST wie KIPPWERK): Freundescode `DREH-XXXXXX`, Hinzufügen per Code, Teilen-Link oder QR (Android: Google Code Scanner `@capacitor-mlkit/barcode-scanning` 8.2.2, ohne Kamera-Berechtigung), Freundesliste mit Serie/Sternen/Klassisch-Rekorden, Freundes-Rangliste fürs Tagesspiel, Hinweise („hat dich überholt“), Freunde-Daten löschen. **Ohne Firebase-Daten (`FB.key/pid` leer) zeigt die Seite „bald verfügbar“** – die Zugangsdaten werden nachgetragen
- **⚔️ Duelle:** Größe 4×4/6×6/9×9 wählen; beide bekommen dasselbe Klassisch-Rätsel (Seed → `mulberry32`), 3 Tage gültig, Ergebnis + Revanche im Ergebnis-Fenster, Siege zählen fürs Abzeichen „Herausforderer“
- **🏅 Erfolge** (24c-badges): 25 Abzeichen (Serie, Combos, Etappen, Klassisch, Tagesspiele, Sammeln, Freunde, Ranglisten) mit Fortschrittsbalken; vorbereitet für Google-Play-Games-Erfolge (`GAMES_CONFIG.android.ach`)
- **Darstellungen:** Profil (Statistik, Vitrine, Platzierungen), Anpassen mit 15 Zacki-Outfits, 10 Rahmen, 11 Titeln; Sammlung mit Reitern Designs / Zacki / Abzeichen und roten Neu-Punkten; täglicher Login-Bonus (7-Tage-Wochen, 4 Wochen); Einstellungen mit „Unterstützen“ (bewerten, teilen) und „Weitere Apps“
- **Menü:** neuer Stein 👥 Freunde (statt Einführung, die über ❓ erreichbar bleibt), rote Zähler auf Sammlung und Freunde, Profilbild oben links mit 🎁-Hinweis
- **🎵 Musik v3 – Pfeifen** (15-music): echte Pfeif-Stimme (Sinus + leise Oktave, Anschleifen von unten, Legato-Gleiten, spätes Vibrato, schmalbandiger Atem), eigener Hall (synthetischer Raum 2,2 s), gezupfte Gitarre statt Spieluhr-Begleitung; Schichten: Besen · zweite Pfeifstimme · Celesta · Spieluhr. `tools/hoerprobe.mjs` rendert eine Hörprobe offline
- **Cloud-Spielstand:** gleicht jetzt auch Abzeichen, Profil-Statistik, Login-Bonus und Outfit/Rahmen/Titel ab
- **Datenschutz** (DE/EN) um Firebase und QR-Scanner ergänzt, neue Seite `daten-loeschen.html`, Einladungsseite `f/index.html`, `firestore.rules` (wie KIPPWERK)
- Hilfe DE/EN: neuer Abschnitt „Freunde, Duelle & Profil“; alle neuen Texte auf Englisch
- Tests: neuer Freunde-/Duell-Test mit Firebase-Attrappe (`tests/friends.mjs`, zwei Spieler, gleiches Rätsel, Ergebnis-Rückmeldung, Löschen)

## v2.7.1 (Build 19) – 21.11.2026
- **Behoben: Zahnräder beim Drehen nicht zu hören.** Der Zahn-Klick bestand nur aus sehr schmalbandigem Rauschen und lag gemessen rund 30 dB unter den Glocken (Spitze −49 dB statt −19 dB). Jetzt: metallischer Zahnton (Rechteck 1650 Hz + Oberton), breitbandiger Klick und kleiner Körper – Spitze ≈ −16 dB, so laut wie die Glocken
- Im Menü-Raster greifen beim Schieben jetzt ebenfalls die Zahnräder (vorher ein Klick pro Stein)

## v2.7.0 (Build 18) – 21.11.2026
- **Zahnräder zum Hören** (14-audio `gearTooth`/`gearRun`): beim Ziehen klickt jeder Zahn (4 je Feldbreite, Stärke nach Zieh-Tempo), nach dem Loslassen laufen 5 Zähne nach, dann rastet die Sperrklinke ein; Zurück = Räder rückwärts; leichte Vibration je volles Feld
- **Musik: zartes Pfeifen** (15-music `whistle`): Melodie als Pfeifton mit Gleiten, spätem Vibrato und etwas Atem; Spieluhr, Bass und Ticken leiser

## v2.6.0 (Build 17) – 21.11.2026
- **Neue Musik – der DREHWERK-Uhrwerk-Walzer** (15-music komplett neu): 3/4-Takt mit Spieluhr, gezupftem „Umm-pa-pa“-Bass, Celesta und Uhrwerk-Ticken statt Schlagzeug; Menü G-Lydisch, Spiel e-Moll (5 Schichten), Boss e-Phrygisch

## v2.5.0 (Build 16) – 21.11.2026
Umsetzung der Bewertung:
- **Einstieg:** Welt 1 = 4×4 mit 1–2 Zügen; die Einführung führt direkt in die erste offene Etappe
- **Vorschau beim Ziehen:** fertig werdende Reihen/Spalten/Blöcke leuchten grün, oben „+N ✓“
- **Faires Par:** Prüfer `shortestUpTo` (Meet-in-the-middle) – 4×4 vollständig, 6×6 bis 5, 9×9 bis 4 Züge; Abkürzung → neu verdrehen
- **Fokus:** `FEATURES` in `00-core.js` – Training und Blitz fürs erste Release ausgeblendet; Menü mit Sammlung und Einführung
- **Menü:** ein Tipp öffnet einen Stein · **Maskottchen Zacki ⚙️** · **automatische Tests** (`tests/run.mjs`) · **Store-Vorbereitung** (`docs/play-store.md`)

## v2.4.0 (Build 15) – 21.11.2026
- **Eigener Sound „Uhrwerk“** (14-audio): Zahnrad-Ratsche beim Ziehen, hölzernes Einrasten jeder Drehung, Spieluhr-Glocken (D-Dorisch) für fertige Reihen/Spalten/Blöcke, Combo-Glockenläufe, Spieluhr-Fanfare beim Lösen – alles im Gerät erzeugt
- **Eigene Musik-Klangfarbe** (15-music): Spieluhr-Zungen für Melodie und Begleitung, Uhr-Ticken (Tick/Tack) statt Hi-Hats, Turmglocke im Boss-Stück; Gefahr = doppelt so dichtes Ticken
- **🎨 Sammlung mit 23 eigenen Designs** (wie KIPPWERK, aber andere): Messing, Kreidetafel, Mosaik, Kupfer, Jade, Blaupause, Lagune, Terrazzo, Schallplatte, Tresor, Polarlicht, Holzintarsie, Bernstein, Platin, Sternwarte, Porzellan, Zifferblatt (römische Ziffern), Supernova, Zeitung, Lebkuchen, Sekt, Ostereier – jedes mit eigenen Farben, Hintergrund und eigener Stein-Oberfläche auf Spielfeld und Menü-Steinen
- **Freischaltung:** Welten 1–10, Serie 3/7/14/30/50/100 Tage, Blitz (10 Rätsel in einer Runde), Klassisch 9×9 gelöst, 25 Tagesspiele, Dezember/Silvester/Ostern; Hinweis per Einblendung, Cloud-Sicherung führt zusammen (`drehwerk_unlocks`). Alte Designs (Neon … Kosmos) werden auf die neuen Meilenstein-Designs umgestellt
- **Ranglisten wie KIPPWERK:** Play-Games-Plugin + Patch installiert, Wochentags-Listen für „Gestern (weltweit)“ vorbereitet, Tagesspiel wird zusätzlich an die Wochentags-Liste gemeldet; Cloud-Sicherung jetzt auch mit Klassisch-Bestenliste
- **🗓 Meine Tage** in der Bestenliste: Tagesspiele, Klassisch- und Blitz-Runden Tag für Tag (Verlauf `drehwerk_history`, letzte 400)
- **🆕 Was ist neu?** in ⚙ und einmal automatisch nach einem Update
- Werbung: Aufbau wie KIPPWERK (Belohnungsvideo, Vollbild nach jedem 3. Spiel); weiterhin Google-Test-IDs, bis die DREHWERK-AdMob-IDs da sind

## v2.3.3 (Build 14) – 21.11.2026
- Hinweis kommt schneller: nach **10 Sekunden** ohne Zug (vorher 20) leuchtet die nächste sinnvolle Reihe/Spalte auf; Einstellung heißt jetzt „✨ Hinweis nach 10 s“

## v2.3.2 (Build 13) – 21.11.2026
- Wartezeit „+1 in mm:ss“ in der Info-Leiste zählt sekündlich herunter (vorher nur alle 15 s); ist ein Tipp aufgeladen, aktualisiert sich der Vorrat sofort

## v2.3.1 (Build 12) – 21.11.2026
- Tipp-Vorrat lädt schneller: jeder verbrauchte Tipp ist nach **10 Minuten** wieder da (vorher 30); Countdown im Tipp-Knopf entsprechend

## v2.3.0 (Build 11) – 21.11.2026
- **Neuer Modus 🧩 Klassisch**: ein Rätsel auf 4×4, 6×6 oder 9×9, ohne Zug-Limit, mit Punkten wie im Tagesspiel (1.000 + Combos, −50 je Zug über Par, +100 je Zug unter Par, −150 je Tipp, Zeitbonus) und eigener Bestenliste je Größe (lokal + vorbereitet für Play Games: c4/c6/c9)
- Training bleibt ohne Wertung; gemeinsames Auswahlfenster für Training und Klassisch
- Menü-Raster: Stein „Klassisch“ statt „Serie“ (die Serie bleibt über 🔥 oben links erreichbar)
- Bestenliste mit Reitern Klassisch · Blitz · Tagesspiel

## v2.2.0 (Build 10) – 21.11.2026
- **Neue Modi statt Endlos**: 🎯 **Training** (ohne Zug-Limit und Wertung; Feldgröße 4×4/6×6/9×9 und Schwierigkeit Leicht/Mittel/Schwer wählbar, nach jedem Rätsel sofort das nächste) und ⚡ **Blitz** (3 Minuten auf 4×4 oder 6×6, so viele Rätsel wie möglich, langsam steigend, Punkte + Bestenliste)
- **Tagesspiel mit Wochenkurve**: Mo/Di leicht (Par 3), Mi/Do mittel (Par 4), Fr knifflig (Par 5), Sa schwer (Par 6), So 9×9 (Par 4); Schwierigkeit im Menü sichtbar
- **Etappen sanfter**: Zug-Limit doppeltes Par + 3 (Boss: Par + 4), jede Welt beginnt wieder leicht
- Menü-Raster: Training, Blitz 4×4 und Blitz 6×6 ersetzen die drei Endlos-Steine (gespeicherte Anordnung wird zurückgesetzt)
- Tutorial endet im Training 4×4 (leicht); Einstellung „Feldgröße“ jetzt nur für Blitz (4×4/6×6)
- Alte Endlos-Bestenliste wird einmalig geleert (andere Punktewertung); Play-Games-Ranglisten e4/e6 = Blitz, e9 entfällt

## v2.1.0 (Build 9) – 21.11.2026
- **Tipp-Vorrat**: bis zu 5 Tipps; jeder verbrauchte Tipp lädt sich nach 30 Minuten wieder auf (auch während die App zu ist). In der App gibt ein freiwilliges Video sofort +1 Tipp – über den Tipp-Knopf bei leerem Vorrat oder „🎬 +1“ in der Info-Leiste. Ersetzt „1 Tipp pro Rätsel gratis“
- Tipp-Knopf zeigt den Vorrat (💡 Tipp 3), bei leerem Vorrat 🎬 bzw. die Wartezeit (⏳ 12:34); Info-Leiste mit Vorrats-Balken und Countdown
- **Hinweis nach 20 s ohne Zug**: die nächste sinnvolle Reihe/Spalte leuchtet kurz auf und wackelt (leichte Vibration) – kostenlos, ohne Richtung; in ⚙ abschaltbar

## v2.0.3 (Build 8) – 21.11.2026
- Hauptmenü **wie das App-Symbol**: 3×3-Raster aus neun Steinen – jede Reihe seitwärts, jede Spalte hoch/runter schiebbar, ringförmig und einrastend wie im Spielfeld
- Steine: Tagesspiel (mit heutigem Tag), Etappen, Endlos 4×4 / 6×6 / 9×9 (je eigener Stein mit Mini-Spielfeld, ersetzt den Schalter „Endlos-Feld“), Bestenliste, Serie, Optionen, Hilfe
- Stein in der gerahmten Mitte ist gewählt: antippen oder ▶ startet; jeden anderen Stein antippen holt ihn in die Mitte (eine oder zwei Schiebebewegungen); Anordnung wird gemerkt
- Ersetzt das Schiebe-Kreuz aus v2.0.2

## v2.0.2 (Build 7) – 21.11.2026
- Hauptmenü **zum Schieben wie im Spiel**: ein Kreuz aus Reihe und Spalte mit fünf Steinen (Tagesspiel, Etappen, Endlos, Hilfe, Bestenliste). Reihe seitwärts, Spalte hoch/runter – ringförmig, rastet ein wie im Spielfeld
- Der Stein im gerahmten Mittelfeld ist gewählt: antippen oder ▶ startet; einen äußeren Stein antippen schiebt ihn in die Mitte; Pfeiltasten + Enter am PC
- Info zum gewählten Stein unter dem Kreuz; Tagesspiel-Stein zeigt den heutigen Tag und leuchtet, solange das Rätsel offen ist; Anordnung wird gemerkt
- Ersetzt die Drehscheibe aus v2.0.1

## v2.0.1 (Build 6) – 21.11.2026
- Neues Hauptmenü: **Drehscheibe** statt der KIPPWERK-Kacheln – vier Ringsegmente (Tagesspiel, Etappen, Endlos, Hilfe) sind die Knöpfe, innen dreht sich ein Zahlenring wie bei einem Zahlenschloss, ab und zu dreht sich die ganze Scheibe einmal herum
- Die Scheibe folgt der Handy-Neigung (abschaltbar), Segmente auch per Tastatur bedienbar

## v2.0.0 (Build 5) – 20.11.2026
**Neues Gesicht und Menüführung nach dem Vorbild von KIPPWERK** – das Spielprinzip bleibt.
- Hauptmenü mit Logo-Steinen als Knöpfe (Tagesspiel, Etappen, Endlos, Hilfe), Pause-Karte „Weiterspielen“, Top-5-Bereich (vorbereitet)
- **100 Etappen in 10 Welten**: Welt 1–2 auf 4×4, 3–6 auf 6×6, 7–10 auf 9×9; Zug-Limit, 1–3 Sterne, Boss-Etappe je Welt, Etappen-Karte
- **Endlos-Modus** mit Zug-Konto: jedes gelöste Rätsel füllt es auf, jedes Rätsel wird schwerer (ersetzt „Frei“)
- **Combos**: Werden mit einem Zug mehrere Reihen/Spalten/Blöcke erstmals fertig → GOOD bis ULTRA mit Effekten; ❤ Extra-Leben für ULTRA vor dem letzten Zug
- Punkte, Info-Leiste (Fortschritt, Combos, Verlauf-Raster), Tagesspiel-Wertung mit Zeitbonus, Raster zum Teilen
- Tagesspiel wechselt wie bei KIPPWERK um 9:00 Uhr (Mitternacht Pazifikzeit), sonntags 9×9
- Serie mit Serienschutz, Meilensteinen, Abzeichen und 6 Designs; abendliche Erinnerung (App)
- Bestenliste (Endlos je Feldgröße, Tagesspiel Heute/Woche/Alle), Spielername und Spieler-ID
- Weltweite Ranglisten und Cloud-Spielstand über Google Play Games **vorbereitet, noch aus** (siehe docs/game-services.md)
- Musik mit eigener DREHWERK-Melodie, Lautstärkeregler, Vibration Aus/Sanft/Stark (eigenes Android-Plugin)
- Englisch (folgt der Systemsprache, umschaltbar), Hilfe neu, geführtes Tutorial beim ersten Start
- Einstellungen nach KIPPWERK-Muster; Farben Bunt/Farbsicher/Grau, Zahlen an/aus, Fortschritts-Anzeige an/aus
- Impressum und englische Rechtstexte; Quellcode in Module aufgeteilt (`src/` → `www/index.html`)
- Übernahme aus v1.x: erreichte Stufen → Etappen (mit Sternen), Einstellungen, heutiges Tagesergebnis

## v1.2.0 (Build 4) – 30.10.2026
- Neu: **Einstellungen** (⚙ oben rechts und im Menü)
  - Ton, Vibration (Haptik in der App), Animation Normal/Schnell
  - Farben: Bunt / Farbsicher (für Farbsehschwäche) / Grau (reines Zahlen-Sudoku)
  - Zahlen auf Steinen an/aus (nur nach Farben spielen), Fortschritts-Anzeige an/aus
  - Stufen-Fortschritt löschen (mit Bestätigung), Werbe-Einstellungen, Datenschutzerklärung
- Neu: **„‹ Menü“-Knopf** oben links – pausiert das Rätsel, „Weiter“ setzt es fort
- Android: Zurück-Taste führt ins Menü bzw. schließt Einstellungen; im Menü beendet sie die App
- Einstellungen werden gespeichert; bisherige Ton-Einstellung wird übernommen

## v1.1.0 (Build 3) – 30.10.2026
- Werbung in der Android-/iOS-App über Google AdMob (vorerst Test-IDs); Web-Version und Tagesrätsel bleiben werbefrei
  - 1 Tipp pro Rätsel gratis, weitere per freiwilligem Video (ohne verfügbares Video gratis)
  - Vollbild-Werbung nach jedem 3. gelösten Rätsel, in den Stufen erst ab Stufe 5, nie mitten im Rätsel
  - Einwilligungsfenster (Google UMP) beim ersten Start, „Werbe-Einstellungen“ im Menü; iOS-Tracking-Abfrage
- Neue Datenschutzerklärung (`datenschutz.html`), Link im Menü und in der Fußzeile
- Schrift liegt jetzt lokal in der App (keine Verbindung zu Google Fonts)

## v1.0.1 (Build 2) – 30.10.2026
- Tipp geht jetzt immer vom aktuellen Stand aus: zeigt die nächste Drehung auf dem kürzesten bekannten Weg (Vorwärtssuche + Abkürzungen), kein „Züge zurücknehmen“ mehr
- Tipp nennt die Restlänge („noch höchstens X Züge“)

## v1.0.0 (Build 1) – 30.10.2026
- Erste Version: Sudoku-Regeln mit Zauberwürfel-Mechanik – Reihen und Spalten ringförmig drehen
- Spielfelder 4×4, 6×6 und 9×9 mit Blöcken (2×2, 2×3, 3×3)
- Modi: Tagesrätsel (sonntags 9×9) mit Teilen-Funktion, 30+ Stufen, Freies Spiel
- Live-Anzeige: grüne Randmarken für fertige Reihen/Spalten, grüne Rahmen für fertige Blöcke – schon während des Ziehens
- Par-Wertung mit Sternen, Zähler, Zeit, Zurück, Neustart, Tipp
- Tastatursteuerung am PC
- Installierbar als Web-App (PWA, offline spielbar), Android- und iOS-App (Capacitor), nur Hochformat
