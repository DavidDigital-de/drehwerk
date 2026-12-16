/* ===== Englische Übersetzung: deutscher Originaltext → Englisch ===== */
// ---------- Englische Übersetzung (Deutsch = Quelltext) ----------
const I18N_NAMES={'Erste Schritte':'First Steps','Felsenfeld':'Rock Field','Farbrausch':'Color Rush','Kettenwerk':'Chain Works','Steinbruch':'Quarry','Prismental':'Prism Valley','Sturmzone':'Storm Zone','Tiefenwerk':'Deep Works','Meisterklasse':'Master Class','Finale':'Finale',
  'Funke':'Spark','Eine Woche':'One Week','Zwei Wochen':'Two Weeks','Ein Monat':'One Month','Fünfzig Tage':'Fifty Days','Hundert Tage':'Hundred Days',
  'Standard':'Standard','Neon':'Neon','Pastell':'Pastel','Ozean':'Ocean','Lava':'Lava','Gold':'Gold','Kosmos':'Cosmos',
  'Messing':'Brass','Kreidetafel':'Chalkboard','Mosaik':'Mosaic','Kupfer':'Copper','Jade':'Jade','Blaupause':'Blueprint','Lagune':'Lagoon','Terrazzo':'Terrazzo',
  'Schallplatte':'Vinyl','Tresor':'Vault','Polarlicht':'Aurora','Holzintarsie':'Marquetry','Bernstein':'Amber','Platin':'Platinum','Sternwarte':'Observatory',
  'Porzellan':'Porcelain','Zifferblatt':'Watch face','Supernova':'Supernova','Zeitung':'Newspaper','Lebkuchen':'Gingerbread','Sekt':'Sparkling wine','Ostereier':'Easter eggs',
  'immer':'always','Welt 1 geschafft':'World 1 done','Welt 2 geschafft':'World 2 done','Welt 3 geschafft':'World 3 done','Welt 4 geschafft':'World 4 done','Welt 5 geschafft':'World 5 done',
  'Welt 6 geschafft':'World 6 done','Welt 7 geschafft':'World 7 done','Welt 8 geschafft':'World 8 done','Welt 9 geschafft':'World 9 done','Welt 10 geschafft':'World 10 done',
  '3 Tage Serie':'3-day streak','7 Tage Serie':'7-day streak','14 Tage Serie':'14-day streak','30 Tage Serie':'30-day streak','50 Tage Serie':'50-day streak','100 Tage Serie':'100-day streak',
  'Blitz: 10 Rätsel in einer Runde':'Blitz: 10 puzzles in one round','10 Klassisch-Rätsel gelöst':'10 Classic puzzles solved','Das Zahnrad schaut zu und freut sich mit':'The little gear watches and cheers you on','Dreh mal!':'Give it a turn!','Na, eine Runde?':'Fancy a round?','Klick-klack!':'Click-clack!','Klick!':'Click!','Passt!':'Fits!','Rastet ein!':'Clicks in!','Läuft rund!':'Running smoothly!','Zahn um Zahn!':'Tooth by tooth!','Volle Umdrehung!':'Full turn!','Wahnsinn!':'Amazing!','Rund gelaufen!':'Smooth run!','Geschafft!':'Done!','Tick, tack, gelöst!':'Tick, tock, solved!','Neuer Rekord!':'New record!','Knapp …':'Close …','Jetzt genau!':'Careful now!','Nochmal?':'Again?','Fast!':'So close!','Weiter!':'Onwards!','Designs für Spielfeld und Steine':'Designs for board and stones','freigeschaltet':'unlocked','Einführung':'Introduction','Das Spiel in zwei Zügen lernen':'Learn the game in two moves','jederzeit wiederholbar':'repeat any time','🎓 STARTEN':'🎓 START','🎨 ÖFFNEN':'🎨 OPEN','Klassisch, Tagesspiel & Meine Tage':'Classic, daily game & my days','Klassisch 9×9 gelöst':'Classic 9×9 solved','25 Tagesspiele':'25 daily games',
  'im Dezember spielen':'play in December','an Silvester spielen':"play on New Year's Eve",'an Ostern spielen':'play at Easter',
  'Neues Design':'New design','Sammlung':'Collection','aktiv':'active','frei':'unlocked','🎨 Sammlung':'🎨 Collection','🖌 Design':'🖌 Design',
  'Designs schaltest du frei durch Welten in den Etappen, deine Serie, Klassisch, Tagesspiele und an Feiertagen. Jedes Design verändert Farben, Hintergrund und die Oberfläche der Steine.':'Unlock designs through worlds in the stages, your streak, Classic, daily games and on holidays. Each design changes colours, background and the surface of the stones.',
  'ZURÜCK':'BACK','🆕 Was ist neu?':"🆕 What's new?",'Alle Versionen anzeigen':'Show all versions','aktuell':'current','🗓 Meine Tage':'🗓 My days','Meine Tage':'My days',
  'Deine Spiele, neueste zuerst':'Your games, newest first','Noch kein Spiel gespielt.':'No game played yet.','Spieltage':'Play days','Spiele':'Games','Bestes Tagesspiel':'Best daily game',
  'Bestes Klassisch/Blitz':'Best Classic/Blitz','Bestes Klassisch':'Best Classic','Gestern':'Yesterday','Gestern hat niemand das Tagesspiel gewertet.':'Nobody scored the daily game yesterday.',
  'Rot':'Red','Gelb':'Yellow','Grün':'Green','Blau':'Blue','Lila':'Purple','Orange':'Orange','Grau':'Gray','Weiß':'White',
  'Tagessieg':'Daily win','Tag Top 3':'Day Top 3','Tag Top 10':'Day Top 10','Wochensieg':'Weekly win','Woche Top 3':'Week Top 3','Woche Top 10':'Week Top 10'};
const I18N_EN=new Map(Object.entries(Object.assign({},I18N_NAMES,{
  'Abgeräumt':'Cleared','abgeräumt':'cleared','nichts':'nothing','Combo':'Combo','Combos':'Combos',
  'Good':'Good','Super':'Super','Mega':'Mega','Monster':'Monster','Ultra':'Ultra',
  'Abzeichen & Designs · tippen zum Anwenden':'Badges & themes · tap to apply',
  'All the best':'All-time best','Alle':'All','Als Nächstes':'Up next','An':'On','Aus':'Off','Auto':'Auto','Anmelden':'Sign in',
  'Beste Tagesspiele aller Zeiten':'Best daily games of all time','Bestenliste':'Leaderboard','Bester':'Best','Bester Tag':'Best day',
  'COMBO ×2':'COMBO ×2',
  'Das neue Tagesspiel wartet auf dich – starte eine Serie! 🔥':'The new daily game is waiting – start a streak! 🔥',
  'Ein neues Tagesspiel ist da – heute schon gekippt? 🧩':'A new daily game is here – tilted yet today? 🧩',
  'Datenschutz':'Privacy','Datenschutz-Einstellungen (Werbung)':'Privacy settings (ads)','🛡 Datenschutz-Einstellungen (Werbung)':'🛡 Privacy settings (ads)',
  'Dein Name':'Your name','Deine Serie':'Your streak','Du':'You',
  'Diese Woche noch kein Tagesspiel gespielt.':'No daily game played this week yet.','Diese Woche noch keine Ergebnisse.':'No results this week yet.',
  'Noch kein Tagesspiel gespielt.':'No daily game played yet.',
  'EINTRAGEN':'SUBMIT','ERGEBNIS TEILEN':'SHARE RESULT','ETAPPE':'STAGE','Etappe':'Stage',
  'Eine Rettung pro Runde · freiwillig':'One rescue per round · optional',
  'Einstellungen':'Settings','Endlos':'Endless','Endlos-Feld':'Endless board','Extra-Leben':'Extra lives',
  'Extra-Leben (für ULTRA-Combos)':'Extra lives (from ULTRA combos)','Extra-Leben gibt es für ULTRA-Combos (×6)':'You earn extra lives with ULTRA combos (×6)',
  'FELD VOLL':'BOARD FULL','FERTIG':'DONE','GESCHAFFT':'COMPLETE','GESCHAFFT!':'COMPLETE!','LEIDER NICHT':'NOT THIS TIME',
  'Farbe abräumen':'Clear color','Farbschwäche':'Color blind','Felsen':'Rocks',
  'Ganze Rangliste ›':'Full leaderboard ›','Gespielt':'Played','Gewertet':'Counted',
  'Heute':'Today','Heute noch nicht gespielt – das Tagesspiel wartet!':'Not played yet today – the daily game is waiting!',
  'Hilfe':'Help','Impressum':'Legal notice','ℹ️ Impressum':'ℹ️ Legal notice','📄 Datenschutzerklärung':'📄 Privacy policy',
  'Kippen. Verbinden. Kettenreaktion.':'Tilt. Connect. Chain reaction.',
  'Level':'Level','MENÜ':'MENU','Meilensteine:':'Milestones:','Menü / Pause':'Menu / Pause','Modi':'Modes',
  'NEIN DANKE':'NO THANKS','NOCHMAL':'AGAIN','↻ NOCHMAL':'↻ AGAIN','Normal':'Normal','Nächster Meilenstein':'Next milestone',
  'Noch eine Chance?':'One more chance?','Pause':'Pause','Prisma':'Prism','Prisma-Steine':'Prism stones','Punkte':'Points',
  'Ranglisten-Erfolge':'Leaderboard achievements','Rekord':'Record','Rekord –':'Record –',
  'Rettet automatisch einen verpassten Tag. Gratis alle 7 Serientage, zusätzlich 1× täglich per Video.':'Automatically saves a missed day. Free every 7 streak days, plus 1× daily via video.',
  'Rettet automatisch einen verpassten Tag. Gratis alle 7 Serientage.':'Automatically saves a missed day. Free every 7 streak days.',
  'SCHLIESSEN':'CLOSE','SERIE':'STREAK','START':'START','▶ START':'▶ START','Schnell':'Fast','Schnitt':'Average','Serie':'Streak','Serienschutz':'Streak shield',
  'Spiel das Tagesspiel, um eine Serie zu starten.':'Play the daily game to start a streak.',
  'Spieler-ID':'Player ID','Spieler-ID kopieren':'Copy player ID','Spielernamen':'player name','Spielmodi':'Game modes',
  'Starte eine Serie mit dem Tagesspiel':'Start a streak with the daily game',
  'TEXT MARKIERT – KOPIEREN':'TEXT SELECTED – COPY','Tage':'Days','Tage in Folge':'days in a row','Tag in Folge':'day in a row',
  'Tagesspiel':'Daily game','Tipp: Wischen funktioniert überall auf dem Bildschirm':'Tip: swipe anywhere on the screen',
  'VERSTANDEN':'GOT IT','Verlauf · letzten 40 Züge':'History · last 40 moves','WEITER ▶':'NEXT ▶','WEITER!':'CONTINUE!','❤ WEITER!':'❤ CONTINUE!',
  'Weiterspielen':'Continue','Woche':'Week','Wochensumme':'Week total','ZURÜCK':'BACK','Ziel':'Goal','Ziele':'Goals','Züge':'Moves',
  'Zurück-Taste':'Back button','übrige Züge':'moves left','heute offen':'open today',
  'Wer im Tagesspiel vorne liegt, bekommt nach Ablauf des Tages bzw. der Woche eine Belohnung:':'Top daily-game players get a reward when the day or week ends:',
  '∞ Endlos':'∞ Endless','⏳ Lade Rangliste …':'⏳ Loading leaderboard …',
  '⏳ Heute noch offen – spiel das Tagesspiel, sonst reißt die Serie (oder ein 🛡 springt ein).':'⏳ Still open today – play the daily game or your streak breaks (unless a 🛡 steps in).',
  '✅ Heute gesichert – bis morgen!':'✅ Secured for today – see you tomorrow!',
  '◆ Symbole auf Steinen':'◆ Symbols on stones','☁ Spielstand mit deinen anderen Geräten abgeglichen':'☁ Progress synced with your other devices',
  '⚙ EINSTELLUNGEN':'⚙ SETTINGS','⚠ Wirklich? Nochmal tippen':'⚠ Sure? Tap again','⚡ Tempo':'⚡ Speed','✓ Gelöscht':'✓ Deleted',
  '❓ HILFE':'❓ HELP','❓ Hilfe & Anleitung':'❓ Help & guide','❤ Extra-Leben':'❤ Extra lives','❤ LEBEN EINSETZEN':'❤ USE A LIFE',
  '🆔 Spieler-ID':'🆔 Player ID','🌍 WELTWEITE RANGLISTE':'🌍 GLOBAL LEADERBOARD','🌍 WELTWEIT · TAGESSPIEL':'🌍 GLOBAL · DAILY GAME',
  '🎨 Farben':'🎨 Colors','🎬 SCHUTZ PER VIDEO HOLEN':'🎬 GET SHIELD VIA VIDEO','🎬 VIDEO ANSEHEN & WEITER':'🎬 WATCH VIDEO & CONTINUE','VIDEO LÄDT …':'VIDEO LOADING …',
  '🎮 Steuerkreuz':'🎮 D-pad','🏆 BESTENLISTE':'🏆 LEADERBOARD','🏆 Bestenliste löschen':'🏆 Clear leaderboard','🏆 Tagesspiel · Top 5':'🏆 Daily game · Top 5',
  '👑 Boss-Etappe – die schwerste der Welt!':'👑 Boss stage – the hardest in the world!','👤 Spielername':'👤 Player name',
  '📅 JETZT TAGESSPIEL SPIELEN':'📅 PLAY DAILY GAME NOW','📅 Tagesspiel':'📅 Daily game','📳 Vibration':'📳 Vibration','🔊 Ton':'🔊 Sound',
  '🔔 Serien-Erinnerung (abends)':'🔔 Streak reminder (evening)','🔥 Serie':'🔥 Streak','🔲 Feldgröße (Endlos)':'🔲 Board size (Endless)','🖌 Design':'🖌 Theme',
  '🗺 ETAPPEN':'🗺 STAGES','🗺 Etappen':'🗺 Stages','🗺 KARTE':'🗺 MAP','🗺 ZUR KARTE':'🗺 TO MAP','🗺 Level-Fortschritt löschen':'🗺 Clear stage progress',
  'Keine Züge mehr übrig.':'No moves left.','Das Feld ist voll.':'The board is full.',
  'Steuerung':'Controls','Combos ·':'Combos ·',
  '📡 Rangliste gerade nicht erreichbar.':'📡 Leaderboard unavailable right now.',
  'Heute hat noch niemand gespielt – sei die/der Erste!':'Nobody has played today yet – be the first!',
  'Benachrichtigungen sind für DREHWERK nicht erlaubt (Handy-Einstellungen).':'Notifications are blocked for DREHWERK (phone settings).',
  '🛡 Serienschutz erhalten!':'🛡 Streak shield earned!','Zum Beenden nochmal „Zurück“ drücken':'Press “Back” again to exit',
  '❤ Du hast schon 9 Extra-Leben – mehr passen nicht in den Vorrat.':'❤ You already have 9 extra lives – that’s the maximum.',
  'Ab Level 30 kommen Felsen dazu – sie zerbrechen, wenn direkt daneben eine Gruppe verschwindet.':'From level 30, rocks appear – they break when a group next to them clears.',
  'Ab Level 40 gibt es eine 6. Farbe: Orange ★.':'From level 40 there is a 6th color: Orange ★.',
  'NEUES ABZEICHEN':'NEW BADGE','AB JETZT IM SPIEL':'NOW IN PLAY','★ NEUE FARBE':'★ NEW COLOR','🪨 FELSEN!':'🪨 ROCKS!','EXTRA-LEBEN':'EXTRA LIFE',
  '💡 Felsen zerbrechen, wenn direkt daneben eine Gruppe verschwindet.':'💡 Rocks break when a group next to them clears.',
  '💡 Eine Kette entsteht, wenn nachrutschende Steine eine neue Gruppe bilden.':'💡 A chain happens when sliding stones form a new group.',
  'Alle Welten geschafft – neue Welten folgen per Update':'All worlds complete – new worlds coming in an update',
  'Video: einmal pro Runde · Leben: so viele du hast':'Video: once per round · Lives: as many as you have',
  'Setz ein ❤ Extra-Leben ein oder schau ein kurzes Video':'Use a ❤ extra life or watch a short video','Setz ein ❤ Extra-Leben ein':'Use a ❤ extra life',
  'extra':'extra','weniger – du spielst weiter.':'fewer – you keep playing.','weniger – du spielst weiter':'fewer – you keep playing',
  'keine Combo':'no combo','🎁 Belohnung!':'🎁 Reward!',
  'Benachrichtigungen':'Notifications','Sprache':'Language','🌐 Sprache':'🌐 Language','Deutsch':'Deutsch','English':'English',
  '⌨ Pfeiltasten oder W A S D':'⌨ Arrow keys or W A S D','📳 Vibration testen':'📳 Test vibration','🌍 Ranglisten prüfen':'🌍 Check leaderboards','angemeldet':'signed in','nicht angemeldet':'not signed in','ausgeschaltet':'switched off','Warteschlange':'Queue','leer':'empty','dein Bestwert':'your best','Platz':'rank','kein Eintrag sichtbar':'no entry visible','Liste':'list','Liste leer':'list empty','Letzte Meldungen':'Last submissions','Nur für dich sichtbar: Stell in der App „Google Play Spiele“ unter Profil → Einstellungen dein Profil auf „Für alle sichtbar“, dann erscheinst du in der weltweiten Liste.':'Only visible to you: in the “Google Play Games” app, set your profile to “Visible to everyone” under Profile → Settings, then you will appear in the worldwide list.','🔒 Nur für dich sichtbar – Profil in „Google Play Spiele“ auf „Für alle sichtbar“ stellen.':'🔒 Only visible to you – set your profile in “Google Play Games” to “Visible to everyone”.','Neuer Tag ab':'New day from','🏆 Top 5':'🏆 Top 5','Weltweit':'Worldwide','Diese Woche':'This week','Gesamt':'All time','🎮 Mit Google Play Games anmelden – weltweite Bestenliste':'🎮 Sign in with Google Play Games – worldwide leaderboard','⏳ Bestenliste wird geladen …':'⏳ Loading leaderboard …','Weltweite Bestenliste gerade nicht erreichbar – hier die Ergebnisse auf diesem Gerät.':'Worldwide leaderboard not reachable right now – showing results on this device.','Heute noch keine Einträge – hol dir Platz 1!':'No entries today yet – grab first place!','Diese Woche noch keine Einträge – hol dir Platz 1!':'No entries this week yet – grab first place!','Noch keine Einträge – hol dir Platz 1!':'No entries yet – grab first place!','Name aus deinem Google Play Games-Profil':'Name from your Google Play Games profile','Grund':'Reason','Anmeldefenster abgebrochen oder sofort geschlossen → meist Konto nicht als Tester eingetragen oder Fingerabdruck (SHA-1) passt nicht':'Sign-in window cancelled or closed at once → usually the account is not a tester or the fingerprint (SHA-1) does not match','Google meldet „nicht angemeldet“ → Tester-Konto bzw. Fingerabdruck prüfen':'Google reports “not signed in” → check tester account and fingerprint','Google Play-Dienste fehlen oder sind veraltet':'Google Play services missing or outdated','Fingerabdruck (SHA-1) oder Paketname passt nicht zu den Anmeldedaten in der Play Console':'Fingerprint (SHA-1) or package name does not match the credentials in the Play Console','gesendet':'sent','✓ Vibration angefordert (Browser)':'✓ Vibration requested (browser)','Dieser Browser kann nicht vibrieren':'This browser can’t vibrate','✓ Vibration gesendet':'✓ Vibration sent','Klingelmodus':'Ringer','lautlos':'silent','vibration':'vibrate','normal':'normal','ohne Stärkeregelung':'no strength control',
  'Bsss! Das neue Tagesspiel ist da – ich hab schon reingeschaut 👀':'Bzzz! The new daily game is here – I already took a peek 👀',
  'Kippi hier! Heute warten neue Steine auf dich – kommst du kippen? 🧩':'Kippi here! New stones are waiting for you today – coming to tilt? 🧩',
  'Bsss… ich sitz schon am Spielfeldrand. Fehlt nur noch du! 😉':'Bzzz… I’m already sitting on the board’s edge. Just missing you! 😉',
  'Bsss… ich vermisse dich! Das Tagesspiel wartet schon. 🪰':'Bzzz… I miss you! The daily game is waiting. 🪰','🪰 Kippi (Maskottchen)':'🪰 Kippi (mascot)','So geht’s':'How to play',
  'Profil':'Profile','Ton & Vibration':'Sound & vibration','Spiel':'Game','Darstellung':'Display','Hilfe & Rechtliches':'Help & legal','Daten':'Data',
  '🔊 Effekte':'🔊 Effects','Sanft':'Soft','Stark':'Strong',
  '🎵 Musik':'🎵 Music','📱 Menü kippt mit dem Handy':'📱 Menu tilts with your phone','Tutorial':'Tutorial','Tutorial überspringen':'Skip tutorial','LOS GEHT’S ▶':'LET’S GO ▶',
  'Hi, ich bin Kippi! Wisch mal nach links: Das ganze Feld kippt und alle Steine rutschen mit. 3 gleiche, die sich berühren, verschwinden!':'Hi, I’m Kippi! Swipe left: the whole board tilts and every stone slides along. 3 matching stones that touch disappear!',
  'Neue Steine kommen immer von der Gegenseite. Jetzt nach unten wischen – rutschen danach wieder 3 gleiche zusammen, gibt’s eine Combo!':'New stones always come from the opposite side. Now swipe down – if 3 matching stones slide together again, that’s a combo!',
  'Bsss, stark! Ist das Feld voll, ist die Runde vorbei. Mein Tipp: Kipp öfter in dieselbe Richtung und schau oben bei „Als Nächstes“, was kommt. Ich schau ab und zu vorbei!':'Bzzz, great! When the board is full, the round is over. My tip: tilt in the same direction more often and check “Up next” at the top. I’ll drop by now and then!',
  'KEINE ZÜGE MEHR':'OUT OF MOVES','Schau ein kurzes Video':'Watch a short video','Ergebnis teilen':'Share result',
  '🖱 Wischen mit gedrückter Maustaste':'🖱 Drag with the mouse button held','☰ Menü / Pause · ❓ Tippen auf den Verlauf':'☰ Menu / Pause · ❓ Tap the history',
  '– kommt ab Level 3 dazu (im Endlos-Modus; auf 7×7 und 8×8 von Anfang an)':'– joins from level 3 (in Endless; on 7×7 and 8×8 from the start)',
  '– nur Endlos auf 7×7 und 8×8, ab Level 40':'– Endless on 7×7 and 8×8 only, from level 40'
})));
const I18N_PATS=(()=>{
  const N=s=>I18N_NAMES[s]||s;
  const num=s=>s.replace(/\.(?=\d{3}\b)/g,',');           // 3.050 → 3,050
  const pl=(n,one,many)=>(+String(n).replace(/\D/g,'')===1?one:many);
  const days=n=>n+' '+pl(n,'day','days');
  const combo=s=>s.replace(/(\d+) Combos?/,(m,n)=>n+' '+pl(n,'combo','combos')).replace(/keine Combo/,'no combo');
  const tail=s=>s.split(' · ').map(p=>{
    let m;
    if(m=p.match(/^(\d+) (Zug|Züge) übrig$/))return m[1]+' '+pl(m[1],'move','moves')+' left';
    if(m=p.match(/^([\d.,]+) Punkte$/))return num(m[1])+' points';
    if(m=p.match(/^(\d+) Steine abgeräumt$/))return m[1]+' stones cleared';
    if(/Combo/.test(p))return combo(p);
    if(p==='neuer Bestwert!')return 'new best!';
    if(p==='Feld voll')return 'board full';
    return p}).join(' · ');
  return [
  [/^Combos(?: (\d+) · beste ×(\d+))? · (\d+) Steine weg(?: · noch (\d+) bis Level (\d+))?$/,(m,c,b,s,r,l)=>'Combos'+(c?` ${c} · best ×${b}`:'')+` · ${s} cleared`+(r?` · ${r} to level ${l}`:'')],
  [/^(\d+) Tage?$/,(m,n)=>days(n)],
  [/^(\d+) (Zug|Züge)$/,(m,n)=>n+' '+pl(n,'move','moves')],
  [/^(\d+) Steine$/,(m,n)=>n+' stones'],
  [/^(\d+) Steine abräumen$/,(m,n)=>`Clear ${n} stones`],
  [/^(✓ )?([\d.,]+) Punkte erreichen$/,(m,c,n)=>(c||'')+`Reach ${num(n)} points`],
  [/^(✓ )?(\d+) Steine dieser Farbe abräumen$/,(m,c,n)=>(c||'')+`Clear ${n} stones of this color`],
  [/^(✓ )?Eine Kette ×(\d+) auslösen$/,(m,c,n)=>(c||'')+`Trigger a ×${n} chain`],
  [/^(✓ )?Alle (\d+) Felsen zerbrechen$/,(m,c,n)=>(c||'')+`Break all ${n} rocks`],
  [/^(✓ )?(\d+) Steine abräumen$/,(m,c,n)=>(c||'')+`Clear ${n} stones`],
  [/^✓ ([\d.,]+) Punkte$/,(m,n)=>`✓ ${num(n)} points`],
  [/^(\d+ (?:Zug|Züge) übrig · .*)$/,(m,s)=>tail(s)],
  [/^· übrige Züge für ★★: (\d+) · ★★★: (\d+)$/,'· moves left for ★★: $1 · ★★★: $2'],
  [/^ETAPPE ([\d-]+)$/,'STAGE $1'],[/^Etappe ([\d-]+)$/,'Stage $1'],
  [/^Etappe ([\d-]+) · noch (\d+) Züge$/,'Stage $1 · $2 moves left'],
  [/^Ziele · Etappe ([\d-]+) · jetzt (★+)$/,'Goals · Stage $1 · now $2'],
  [/^(👑 BOSS · )?WELT (\d+) · (BESTES ERGEBNIS|NEUE ETAPPE)$/,(m,b,w,k)=>(b||'')+`WORLD ${w} · `+(k==='NEUE ETAPPE'?'NEW STAGE':'BEST RESULT')],
  [/^Welt (\d+) · (.+)$/,(m,w,n)=>`World ${w} · ${N(n)}`],
  [/^LEVEL (\d+)$/,'LEVEL $1'],[/^Lvl (\d+)$/,'Lvl $1'],
  [/^\+(\d+) ZÜGE$/,'+$1 MOVES'],
  [/^Endlos (\d+)×(\d+) · ([\d.,]+) Punkte$/,(m,a,b,p)=>`Endless ${a}×${b} · ${num(p)} points`],
  [/^Rekord ([\d.,]+)$/,(m,p)=>'Record '+num(p)],
  [/^Noch keine Einträge auf (\d+)×(\d+) – spiel eine Runde Endlos!$/,'No entries on $1×$2 yet – play a round of Endless!'],
  [/^Nächstes Tagesspiel in (\d+) h (\d+) min$/,'Next daily game in $1 h $2 min'],[/^Nächstes Tagesspiel in (\d+) h (\d+) min · um (.+)$/,'Next daily game in $1 h $2 min · at $3'],[/^offen bis (.+)$/,'open until $1'],
  [/^Noch (\d+) bis (\S+) (.+)$/,(m,n,b,x)=>`${n} more to ${b} ${N(x)}`],
  [/^([✨⚡🌊🌋👑🌌]) (.+)$/u,(m,b,x)=>I18N_NAMES[x]?`${b} ${N(x)}`:undefined],
  [/^– noch (\d+) (Tag|Tage) · Design „(.+)“$/,(m,n,t,d)=>`– ${days(n)} to go · theme “${N(d)}”`],
  [/^Längste Serie: (\d+) (Tag|Tage)$/,(m,n)=>`Longest streak: ${days(n)}`],
  [/^Serie: (\d+) (Tag|Tage) – heute gesichert$/,(m,n)=>`Streak: ${days(n)} – secured today`],
  [/^Serie: (\d+) (Tag|Tage) – heute noch offen!$/,(m,n)=>`Streak: ${days(n)} – still open today!`],
  [/^🔥 Serie: (\d+) (Tag|Tage)!$/,(m,n)=>`🔥 Streak: ${days(n)}!`],
  [/^heute offen · 🔥 (\d+)$/,'open today · 🔥 $1'],
  [/^🛡 \+1 Serienschutz für 7 Tage am Stück!$/,'🛡 +1 streak shield for 7 days in a row!'],
  [/^🛡 Serienschutz eingesetzt – deine 🔥 (\d+)er-Serie lebt weiter!$/,'🛡 Streak shield used – your 🔥 $1-day streak lives on!'],
  [/^Deine 🔥 (\d+)er-Serie ist leider gerissen\. Heute beginnt eine neue!$/,'Your 🔥 $1-day streak has ended. A new one starts today!'],
  [/^Bsss! Deine 🔥 (\d+)er-Serie läuft heute ab – spiel schnell das Tagesspiel, ich halt sie solange fest!$/,'Bzzz! Your 🔥 $1-day streak ends today – play the daily game quickly, I’ll hold on to it!'],
  [/^Bsss… deine 🔥 (\d+)er-Serie wackelt! Ein Tagesspiel heute, und sie bleibt stehen\.$/,'Bzzz… your 🔥 $1-day streak is wobbling! One daily game today keeps it standing.'],
  [/^Woche (.+) – (.+)$/,'Week $1 – $2'],
  [/^Tag (.+)$/,'Day $1'],[/^Übung (.+)$/,'Practice $1'],
  [/^Tagesspiel (.+?) · noch (\d+) Züge$/,'Daily game $1 · $2 moves left'],
  [/^Tagesspiel (.+?) · (\d+) Steine abgeräumt · (.+)$/,(m,d,s,c)=>`Daily game ${d} · ${s} stones cleared · ${combo(c)}`],
  [/^Dein Raster · Tagesspiel (.+)$/,'Your grid · Daily game $1'],
  [/^Tagesspiel (.+)$/,'Daily game $1'],
  [/^Übungsrunde – gewertet bleibt dein erstes Ergebnis: ([\d.,]+)$/,(m,p)=>'Practice round – your first result counts: '+num(p)],
  [/^(🏆 Neuer Rekord! |Platz (\d+) in der Bestenliste! )?Level (\d+) · (\d+) Steine abgeräumt · (.+?)\.( Rekord: ([\d.,]+))?$/,(m,h,r,l,s,c,x,rec)=>
     (h?(r?`#${r} on the leaderboard! `:'🏆 New record! '):'')+`Level ${l} · ${s} stones cleared · ${combo(c)}.`+(x?' Record: '+num(rec):'')],
  [/^(\d+ Combos?|keine Combo)( \(.+\))?$/,(m)=>combo(m)],
  [/^⭐ (\d+) \/ (\d+) Sterne$/,'⭐ $1 / $2 stars'],
  [/^🎉 Welt (\d+) geschafft – weiter nach „(.+)“!$/,(m,w,n)=>`🎉 World ${w} complete – on to “${N(n)}”!`],
  [/^❤ LEBEN EINSETZEN \((\d+) übrig\)$/,'❤ USE A LIFE ($1 left)'],
  [/^KIPPI · SCHRITT (\d) \/ 3$/,'KIPPI · STEP $1 / 3'],
  [/^(Fast geschafft|Noch eine Chance)\? (.*?)( – dafür gibt es)?$/,(m,h,r,y)=>{
    const R={'Setz ein ❤ Extra-Leben ein oder schau ein kurzes Video':'Use a ❤ extra life or watch a short video','Setz ein ❤ Extra-Leben ein':'Use a ❤ extra life','Schau ein kurzes Video':'Watch a short video'};
    return (h==='Fast geschafft'?'Almost there? ':'One more chance? ')+(R[r]||r)+(y?' – you get':'')}],
  [/^(.*) – dafür gibt es$/,(m,a)=>(a==='Setz ein ❤ Extra-Leben ein oder schau ein kurzes Video'?'Use a ❤ extra life or watch a short video':'Use a ❤ extra life')+' – you get'],
  [/^– dafür gibt es$/,'– you get'],
  [/^(\d+) Züge extra$/,'$1 extra moves'],
  [/^🎮 Bei (.+) anmelden, um die Top 5 zu sehen ›$/,'🎮 Sign in to $1 to see the Top 5 ›'],
  [/^✓ angemeldet · ☁ (.*)$/,'✓ signed in · ☁ $1'],
  [/^🎁 Belohnung! (.+)$/,(m,r)=>'🎁 Reward! '+r.replace(/Tagesspiel/g,'Daily game').replace(/Woche/g,'Week').replace(/Platz/g,'Rank')],
  [/^(\S+) (Tagesspiel|Woche): Platz (\d+)(.*)$/u,(m,b,s,r,x)=>`${b} ${s==='Woche'?'Week':'Daily game'}: rank ${r}${x}`],
  [/^(\d+)× (\S+)$/,'$1× $2'],
  [/^Platz (\d+)$/,'Rank $1'],
  [/^Etappe (\d+-\d+) · (.+)$/,(m,e,r)=>`Stage ${e} · ${r}`],
  [/^(.+) \(du\)$/,'$1 (you)'],
  [/^Rekord: (.+)$/,'Record: $1']
  ].map(([re,f])=>[re,typeof f==='function'?(...a)=>{const v=f(...a);return v}:f]);
})();
const HELP_EN=`<div class="toc"><button data-s="hGrund">How to play</button><button data-s="hSteine">Numbers &amp; blocks</button><button data-s="hCombo">Combos &amp; points</button><button data-s="hVerlauf">History</button><button data-s="hModi">Modes</button><button data-s="hSerie">Streak</button><button data-s="hFreunde">Friends</button><button data-s="hTipps">Tips</button><button data-s="hNeu">What's new</button></div>
        <button class="btn lvl tutbtn" id="tutBtn">🎓 START TUTORIAL</button>
        <section id="hGrund"><h3>How to play</h3>
          <p><b>Sudoku rules</b> apply: every <b>row</b>, every <b>column</b> and every thick-framed <b>block</b> contains each number exactly once.</p>
          <p>But you don't write numbers – you <b>turn</b>: drag a row sideways or a column up/down. It <b>wraps around</b> like a slice of a puzzle cube: whatever leaves on the right comes back on the left.</p>
          <p>Green marks on the edge show <b>finished rows and columns</b>, green frames <b>finished blocks</b> – already while you drag. When everything is green, the puzzle is solved. Any valid solution counts.</p>
          <p><b>Par</b> = the number of turns used to scramble. Solve it on par for ★★★.</p>
          <p><b>↶ Undo</b> takes back your last move (counts as a move itself). <b>⟲ Restart</b> starts the puzzle completely anew – moves, points and combos are back to 0, and so is the time (except in the scored daily round, where it keeps running). <b>💡 Hint</b> marks the next useful turn – always from where you are now. Your phone's <b>back button</b> (or Esc) pauses.</p>
          <p>On PC: drag with the mouse button held, or click a cell and use arrow keys/WASD (Shift+arrow only moves the selection). Z = undo, R = restart, H = hint.</p>
        </section>
        <section id="hSteine"><h3>Numbers &amp; blocks</h3>
          <p>Every number has its own color – so you spot doubles at a glance. For color vision deficiency there's a color-safe scheme in ⚙, and “Gray” for pure number Sudoku. Want it harder? Switch numbers off and play by colors only.</p>
          <div class="swrow" id="helpColors"></div>
          <ul>
            <li><b>4×4</b> – numbers 1–4, 2×2 blocks (worlds 1–2)</li>
            <li><b>6×6</b> – numbers 1–6, 2×3 blocks (worlds 3–6)</li>
            <li><b>8×8</b> – numbers 1–8, 2×4 blocks</li>
            <li><b>9×9</b> – numbers 1–9, 3×3 blocks like classic Sudoku (worlds 7–10)</li>
          </ul>
        </section>
        <section id="hCombo"><h3>Combos &amp; points</h3>
          <p>When a row, column or block is finished <b>for the first time</b> in a puzzle, you score. Finish <b>several with one move</b> and it's a <b>combo</b>: points = count² × 10.</p>
          <div class="row"><span class="sw" style="background:var(--c2)">×2</span><span><b>GOOD!</b> – two at once</span></div>
          <div class="row"><span class="sw" style="background:var(--c1)">×3</span><span><b>SUPER!</b> – three at once</span></div>
          <div class="row"><span class="sw" style="background:var(--c0)">×4</span><span><b>MEGA!</b> – with a flash</span></div>
          <div class="row"><span class="sw wild">×5</span><span><b>MONSTER!</b> – the board shakes</span></div>
          <div class="row"><span class="sw" style="background:#fff;color:#000">×6</span><span><b>ULTRA!</b> – from ×6 – it earns you <b>+2 💡 hints</b> and, in stages, <b>+1 move</b> – once per puzzle. The solving move only counts for an exceptional finale (4×4 from ×7, 6×6 from ×10, 8×8 from ×13, 9×9 from ×14).</span></div>
          <p>The final, solving move often closes many units at once – plan it! Solved puzzles also give <b>100 × par</b>, doubled on par.</p>
          <p><b>🎬 Rescue:</b> if you run out of moves in a stage, an optional video gives you 5 extra moves once per round. Not in the daily game.</p>
        </section>
        <section id="hVerlauf"><h3>History &amp; grid</h3>
          <p>In the info bar (and when sharing the daily game) every square stands for <b>one move</b>:</p>
          <div class="row"><span class="sw d" style="background:var(--line)"></span><span><b>Gray</b> (⬛) – nothing newly finished</span></div>
          <div class="row"><span class="sw d" style="background:var(--c3)"></span><span><b>Blue</b> (🟦) – one unit finished</span></div>
          <div class="row"><span class="sw d" style="background:var(--c2)"></span><span><b>Green</b> (🟩) – combo ×2 GOOD</span></div>
          <div class="row"><span class="sw d" style="background:var(--c1)"></span><span><b>Yellow</b> (🟨) – combo ×3 SUPER</span></div>
          <div class="row"><span class="sw d" style="background:var(--c0)"></span><span><b>Red</b> (🟥) – combo ×4 MEGA</span></div>
          <div class="row"><span class="sw d" style="background:var(--c4)"></span><span><b>Purple</b> (🟪) – combo ×5 MONSTER</span></div>
          <div class="row"><span class="sw d" style="background:#fff"></span><span><b>White</b> (⬜) – combo ×6 or more: ULTRA</span></div>
        </section>
        <section id="hModi"><h3>Game modes</h3>
          <ul>
            <li><b>📅 Daily game</b> – new every day, the same puzzle for everyone, as a <b>colourful mix</b> that changes every day: sometimes Sudoku from 4×4 to 9×9, sometimes 🎨 Colors – never the same twice in a row. The weekday sets the difficulty: small and easy on Mondays, bigger towards the weekend, the big Sunday special on Sundays. The new day starts worldwide at midnight Pacific Time. Your first round counts, more rounds are practice. Points: 1,000 + combo points, −50 per move over par, +100 per move under par, −150 per hint, plus a time bonus (up to 10 minutes). Share your grid!</li>
            <li><b>🗺 Stages</b> – 100 stages in 10 worlds: worlds 1–2 on 4×4, 3–6 on 6×6, 7–10 on 9×9. “Stage 2-3” means world 2, third stage. World 1 needs only 1–2 moves per stage – to get you going. Each stage has a generous move limit (twice par + 3), and every world starts gently again; stars: ★★★ on par without hint, ★★ up to par + ½ par + 1, otherwise ★. The 10th stage of every world is a 👑 boss with fewer moves to spare (par + 4).</li>
            <li><b>🧩 Classic</b> – unlocks after <b>world 1 of the stages</b>. One puzzle on 4×4, 6×6, 8×8 or 9×9, <b>no move limit</b>. At the top you see your moves (with par), your <b>points live</b> and the time with a <b>target time</b> (4×4 0:30, 6×6 1:00, 8×8 2:00, 9×9 2:30): up to the target you get the full 600 time points, then fewer. After solving you see how your points add up. <b>🔀 New</b> shuffles a new puzzle. 4×4 and 6×6 are free; you unlock <b>8×8</b> with 5 solved 6×6 puzzles and <b>9×9</b> with 5 solved 8×8 – separately for Sudoku and Colors. As <b>game type</b> you choose <b>🧩 Sudoku</b> or <b>🎨 Colors</b>: in Colors every block has to become a single colour – like the faces of a magic cube, just flat on the board; the stones show only colours, no numbers (own leaderboard). Scored like the daily game: 1,000 + combo points, −50 per move over par, +100 per move under par, −150 per hint, plus a time bonus. Its own leaderboard per board size.</li>
            <li data-feat="training"><b>🎯 Training</b> – no move limit, no scoring. Pick the board size (4×4, 6×6, 9×9) and difficulty (Easy/Medium/Hard) yourself; after every solved puzzle the next one follows right away. Perfect for practice.</li>
            <li data-feat="blitz"><b>⚡ Blitz</b> – 3 minutes on 4×4 or 6×6: solve as many puzzles as you can. They slowly get harder; every solved one earns points (double on par), plus combo points. When time runs out, your score counts for the leaderboard.</li>
          </ul>
          <p><b>👀 Preview:</b> while you drag, the rows, columns and blocks your move would complete light up green – the badge on top shows how many (e.g. “+2 ✓”). Let go when it fits.</p>
          <p><b>🎯 Fair par:</b> every puzzle is checked for shorter routes when it's built (4×4 fully, 6×6 up to 5 moves, 9×9 up to 4 moves) – so par really is the number of moves you need.</p>
          <p><b>⚙️ Zacki:</b> the little gear sits above the stones in the menu, rolls into the game now and then, turns along and cheers finished rows and combos. <b>Tap him</b> – he giggles and spins (five quick taps make him dizzy), <b>swipe over him</b> to pet him. When you are stuck, he peeks in from the edge and points at the row or column. He greets you depending on the time of day, dances at records, loves new outfits and notices when you have been away. Can be switched off in ⚙.</p>
          <p><b>💡 Hints:</b> you have a stock of up to <b>5 hints</b>. Every hint you use recharges after <b>10 minutes</b>; in the app an optional video gives <b>+1 hint</b> right away. In the daily game a hint also costs points, in stages it caps you at ★★.</p>
          <p><b>✨ Nudge:</b> make no move for 10 seconds and the row or column worth turning next lights up briefly – free, without the direction. Can be turned off in ⚙.</p>
          <p><b>🎬 Rescue:</b> out of moves? An optional video gives 5 extra moves (once per round, not in the daily game).</p>
          <p><b>🏆 Leaderboard:</b> top 10 in Classic<span data-feat="blitz"> and Blitz</span> per board size. For the <b>daily game</b> there's <b>Today</b>, <b>Week</b> (all days added up) and <b>All-time best</b> – with your <b>player name</b>. Name and your unique <b>player ID</b> are in ⚙. Worldwide leaderboards via Google Play Games follow in an update.</p>
        </section>
        <section id="hSerie"><h3>🔥 Streak</h3>
          <p>Play the <b>daily game</b> every day (the first, counted round) and your streak grows by one day. The flame at the top shows it: colored = secured today, gray = still open.</p>
          <p><b>🛡 Streak shield:</b> miss a day and a shield saves your streak automatically. You get one free every 7 streak days, plus one per day via an optional video (max. 2 in stock).</p>
          <p><b>Milestones:</b> at 3, 7, 14, 30, 50 and 100 days you get a badge and a new design (Chalkboard, Copper, Lagoon, Vault, Platinum, Supernova) – purely cosmetic.</p>
          <p><b>🎨 Collection</b> (⚙ → Design or 🔥 → Collection): 23 designs, each with its own colours, background and stone surface – Brass, Mosaic, Jade, Terrazzo, Vinyl, Aurora, Amber, Observatory, Porcelain and Watch face (Roman numerals) for the 10 worlds; Blueprint for <span data-feat="blitz">10 puzzles in one Blitz round</span><span data-feat="noblitz">10 solved Classic puzzles</span>; Marquetry for a solved Classic 9×9; Newspaper for 25 daily games; Gingerbread in December, Sparkling wine on New Year's Eve, Easter eggs at Easter. Once unlocked, always unlocked.</p>
          <p><b>🔔 Reminder:</b> in the app, a notification reminds you in the evening if your streak is still open (can be turned off in ⚙).</p>
        </section>
        <section id="hFreunde"><h3>Friends, duels &amp; profile</h3>
          <p><b>👥 Friends</b> (menu stone or 👥 at the top): everyone has a friend code like <b>DREH-7K3D9Q</b> – share it, type it in or scan it as a QR code. Your friends list shows your friends’ streak, stage stars and Classic records, plus a friends ranking for the daily game.</p>
          <p><b>⚔️ Duels:</b> tap ⚔️ next to a friend and choose one of your unlocked sizes. You both get <b>exactly the same Classic puzzle</b> – whoever scores more wins. A duel lasts 3 days; wins count towards the “Challenger” badge. Afterwards you can ask for a rematch.</p>
          <p><b>👤 Profile</b> (your picture at the top left): stats, a showcase of your badges and your best placements. Under <b>✏ Customize</b> you pick Zacki’s outfit, a frame and a title – all purely cosmetic.</p>
          <p><b>🏅 Badges:</b> 25 badges for streaks, combos, stages, Classic, daily games, collecting and friends – with progress bars in the collection (🏅 tab). New items are marked with a red dot.</p>
          <p><b>🎁 Daily bonus:</b> collect something once a day – hints, streak shields, frames, titles and a Zacki outfit on day 7 of each week. A missed day only pauses your progress, nothing is lost.</p>
        </section>
        <section id="hTipps"><h3>Tips</h3>
          <ul>
            <li>Look at the <b>blocks</b> first: turning a row never changes the row itself – only columns and blocks.</li>
            <li>A number twice in a column? Turn one of the two <b>rows</b> to move them apart.</li>
            <li>While you drag, the marks already show the result – drag back and forth before you let go.</li>
            <li>Save the last move for a big <b>combo</b>: many units at once score the most.</li>
            <li>🎵 DREHWERK sounds like clockwork: while you drag you hear every gear tooth catch, after you let go the gears run on and click into place, finished rows, columns and blocks chime like a music box. The music is a clockwork waltz in three-four time: the melody changes with every pass: first whistled (warm, with a light vibrato), then a soft celesta, then a round of guitar only – so it never gets intrusive. The further you get, the more layers join in; boss stages have their own, darker piece.</li>
          </ul>
        </section>
        <section id="hNeu"><h3>What's new</h3><div id="helpChangelog"></div></section>`;
const CHANGES_EN={'3.12.1':'Colors game type: stones now show only colours, no numbers – clearer','3.12.0':'Redesigned Classic selection (cards with preview, par, target time, record and unlock progress). Time is now scored fairly per board size (target time), with a points breakdown after solving. New: 🔀 shuffles a new puzzle in Classic','3.11.1':'Fix: in Colors 9×9 was unlocked but 8×8 locked – sizes you have already played now unlock all smaller ones too','3.11.0':'Stage map like in KIPPWERK: a winding path from 1-1 to 10-10, each world with its own colour and motifs, Zacki sits at your current stage, ‹ › jumps between worlds','3.10.0':'Easier start: Classic (Sudoku and Colors) unlocks after world 1 of the stages. Fairer: in the scored daily round the time keeps running after a restart; the ULTRA bonus only counts on the solving move for an exceptional finale','3.9.0':'Very soft gear sound: a fine tick like a little clockwork instead of a metallic clack','3.8.0':'Classic: moves (with par) and points live at the top, for Sudoku and Colors. Sizes now 4×4, 6×6, 8×8 and 9×9 – 4×4 and 6×6 free, 8×8 after 5 solved 6×6, 9×9 after 5 solved 8×8 (per game type). Daily game without 5×5/7×7','3.7.0':'Daily game as a colourful mix: changing every day between Sudoku in all sizes (including jigsaw blocks) and 🎨 Colors, never the same type twice in a row; the weekday sets the difficulty','3.6.0':'Daily game with a new weekly curve: Mon/Tue 4×4, Wed–Fri 5×5, Sat 6×6, Sun 9×9','3.5.0':'Restart now really starts the puzzle anew: moves, time, points and combos are back to 0','3.4.0':'New game type in Classic: 🎨 Colors – make every block a single colour, like the faces of a magic cube (4×4, 6×6, 9×9, own leaderboard)','3.3.0':'New board sizes 5×5, 7×7 (with jigsaw blocks) and 8×8 in Classic – 4×4 and 5×5 are free, each further size after solving 3 puzzles of the previous one. Daily game now 5×5 (6×6 on Sundays). Tap and pet Zacki – he points at the next line, greets you by time of day and dances at records','3.2.0':'ULTRA combos (×6 and up) now give +2 hints and, in stages, +1 move – once per puzzle. New: back arrow ← at the top left of every game, like in KIPPWERK','3.1.0':'Extra lives removed (rescue by video only, existing lives become hints, bonus and ranking rewards give hints). Banner ad at the bottom of the menu and the game. “More apps” like in KIPPWERK and FLUMM. Music: whistling only in every third pass, celesta and calm guitar in between','3.0.0':'New, like in KIPPWERK: 👥 friends by code or QR, ⚔️ duels (both solve the same Classic puzzle), 25 badges with progress, a profile with Zacki outfits, frames and titles, and a daily bonus. Music: a new, warm whistle with guitar','2.7.1':'Gears clearly audible: every tooth now clicks metallically, about as loud as the chimes (was far too quiet) – also when sliding in the menu','2.7.0':'Gears you can hear: while dragging, every gear tooth catches (4 per field, louder when you drag faster); after letting go the gears run on and the pawl clicks in · Music: the melody is now softly whistled, the accompaniment is quieter','2.6.0':'New music: the DREHWERK clockwork waltz in 3/4 time – music box, plucked bass, celesta and ticking clockwork instead of drums; its own melodies for menu (G Lydian), game (E minor, 5 layers) and boss (E Phrygian)','2.5.0':'Easier start: world 1 needs only 1–2 moves, the introduction leads straight into it · Preview: while dragging, everything your move would complete lights up green · Fair par: every puzzle is checked for shorter routes · Meet Zacki ⚙️, the little gear who cheers you on · Menu: one tap opens a stone · Focus: daily game, stages and Classic (Training & Blitz come later) · Automatic tests','2.4.0':'Own “clockwork” sound: gear ratchets when turning, a click into place, music-box bells for finished rows and new music-box music · 🎨 Collection with 23 DREHWERK designs (Brass, Chalkboard, Mosaic, Vinyl, Watch face …) – each with its own stone surface, unlocked through worlds, streak, Blitz, Classic, daily games and holidays · Leaderboard: “My days” and (prepared) “Yesterday” worldwide · “What’s new?” · Google Play Games prepared (like KIPPWERK)','2.3.3':'Faster nudge: after just 10 seconds without a move the next useful row/column lights up (was 20 s)','2.3.2':'The wait until the next hint now counts down every second in the info bar (was every 15 s)','2.3.1':'Hints recharge faster: every used hint is back after 10 instead of 30 minutes','2.3.0':'New mode 🧩 Classic: one puzzle on 4×4, 6×6 or 9×9, no move limit, with points (like the daily game) and its own leaderboard per size · Training stays unscored','2.2.0':'New modes: 🎯 Training (no move limit or scoring, size and difficulty selectable) and ⚡ Blitz (3 minutes, 4×4 or 6×6, leaderboard) replace Endless · Daily game with a weekly curve: easy on Mondays, hard on Saturdays, 9×9 on Sundays · Gentler stages: more moves, every world starts easy · Menu grid with Training, Blitz 4×4 and Blitz 6×6','2.1.0':'Hint stock: up to 5 hints, each recharges after 30 minutes, +1 right away via video · Nudge after 20 s without a move: the next useful row/column lights up briefly (can be turned off)',
 '2.0.3':'Main menu like the app icon: a 3×3 grid of nine stones, every row and column slides like in the game – Endless 4×4, 6×6 and 9×9 get their own stones, plus Streak and Options',
 '2.0.2':'Main menu you slide like the game: a row and a column of stones (daily game, stages, endless, help, leaderboard) wrap around – the stone in the center starts',
 '2.0.1':'New main menu: a turning dial with four segments instead of tiles – a number ring spins inside, the dial follows your phone’s tilt',
 '2.0.0':'A new look modeled on KIPPWERK: main menu with logo stones, 100 stages in 10 worlds (4×4 → 6×6 → 9×9) with stars, Endless mode with a move bank, combos for rows/columns/blocks finished at once, streak with badges and themes, leaderboard, music, reminders, English – levels and settings from v1.x are carried over',
 '1.2.0':'Settings, menu button, vibration, Android back button','1.1.0':'Ads in the app (optional videos for more hints), privacy policy','1.0.1':'Hints always start from the current position','1.0.0':'First version: Sudoku meets puzzle cube – daily puzzle, levels, free play'};

/* ===== DREHWERK: eigene Begriffe & Muster (gehen den KIPPWERK-Einträgen vor) ===== */
Object.assign(I18N_NAMES,{'Erste Drehungen':'First Turns','Viererwerk':'Four Works','Sechserfeld':'Six Field','Blockwerk':'Block Works','Drehmoment':'Torque','Spiralwerk':'Spiral Works','Neunerfeld':'Nine Field','Großes Rad':'Big Wheel','Meisterklasse':'Master Class','Finale':'Finale',
  'Pink':'Pink','Hellgrün':'Light green','Indigo':'Indigo'});
for(const [k,v] of Object.entries(I18N_NAMES))I18N_EN.set(k,v);
for(const [k,v] of Object.entries({
  'Spielfeld':'Board','Etappen':'Stages','Letzten Zug zurücknehmen (Z) – zählt als Zug':'Undo last move (Z) – counts as a move','Zur Ausgangslage (R)':'Back to the start position (R)','Rätsel neu beginnen (R)':'Start the puzzle anew (R)','NEUSTART':'RESTART','Tipp (H)':'Hint (H)',
  'Zug-Konto':'Move bank','Züge übrig':'Moves left','Züge':'Moves','Sterne':'Stars','Zeit':'Time','Tipps':'Hints','Schritt':'Step','Punkte':'Points','Gewertet':'Counted','Rekord':'Record',
  'Drehen. Ordnen. Lösen.':'Turn. Sort. Solve.','GELÖST!':'SOLVED!','IN PAR!':'ON PAR!','ZÜGE':'MOVES','KEINE ZÜGE MEHR':'NO MOVES LEFT','GESCHAFFT!':'DONE!',
  '↶ Zurück':'↶ Undo','⟲ Neustart':'⟲ Restart','💡 Tipp':'💡 Hint','🎬 Tipp':'🎬 Hint',
  'Reihen':'Rows','Spalten':'Columns','Blöcke':'Blocks','Reihe':'row','Spalte':'column','Fertig':'Done','1 fertig':'1 done','gelöst':'solved',
  'Tipp: Ziehe eine Reihe seitwärts oder eine Spalte hoch/runter':'Tip: drag a row sideways or a column up/down',
  '🟩 Fortschritts-Anzeige':'🟩 Progress markers','Grüne Randmarken und Blockrahmen':'Green edge marks and block frames','Bunt':'Colorful','Farbsicher':'Color-safe','Grau':'Gray',
  '🔢 Zahlen auf Steinen':'🔢 Numbers on stones','Aus = nur nach Farben spielen':'Off = play by colors only','📱 Menü bewegt sich mit dem Handy':'📱 Menu moves with your phone',
  '🗺 Etappen-Fortschritt löschen':'🗺 Reset stage progress','🔲 Feldgröße (Endlos)':'🔲 Board size (Endless)',
  'Willkommen bei DREHWERK! Jede Reihe, jede Spalte und jeder dick umrandete Block braucht jede Zahl genau einmal – wie beim Sudoku. Zieh die markierte Reihe zur Seite: Sie dreht sich ringförmig wie eine Würfelscheibe.':
    'Welcome to DREHWERK! Every row, every column and every thick-framed block needs each number exactly once – just like Sudoku. Drag the marked row sideways: it turns around like a slice of a puzzle cube.',
  'Gut! Die grünen Marken am Rand zeigen fertige Reihen und Spalten. Jetzt die markierte Spalte hoch oder runter ziehen.':'Nice! The green marks on the edge show finished rows and columns. Now drag the marked column up or down.',
  'Gelöst! Grüne Rahmen zeigen fertige Blöcke. Werden mit einem Zug mehrere Reihen, Spalten oder Blöcke fertig, gibt es eine Combo. Par = so viele Züge wurden zum Verdrehen gebraucht – schaffst du es in Par, gibt es ★★★.':
    'Solved! Green frames show finished blocks. Finish several rows, columns or blocks with one move and you get a combo. Par = the number of moves used to scramble – solve it on par for ★★★.',
  'TUTORIAL · SCHRITT {n} / 3':'TUTORIAL · STEP {n} / 3','Tutorial':'Tutorial','Rätsel {n}':'Puzzle {n}',
  'Tipp: markierte {w} drehen · noch höchstens {n} Züge':'Hint: turn the marked {w} · at most {n} moves to go','Tipp: markierte {w} drehen – dann ist es gelöst!':'Hint: turn the marked {w} – and it’s solved!',
  'Video abgebrochen – kein Tipp':'Video cancelled – no hint','Nächstes Tagesspiel in {h} h {m} min · um {t}':'Next daily game in {h} h {m} min · at {t}',
  'in Par lösen: höchstens {n} Züge, ohne Tipp':'solve on par: at most {n} moves, no hint','in Par lösen: mit 1 Zug, ohne Tipp':'solve on par: in 1 move, no hint',
  'höchstens {n} Züge':'at most {n} moves','lösen, bevor die {n} Züge alle sind':'solve before your {n} moves run out',
  '💡 Ziehe eine Reihe seitwärts oder eine Spalte hoch/runter – sie dreht sich ringförmig.':'💡 Drag a row sideways or a column up/down – it wraps around.',
  '👑 Boss-Etappe – die schwerste der Welt, mit knappen Zügen!':'👑 Boss stage – the hardest of the world, with few moves to spare!',
  'Keine Züge mehr übrig. Tipp: Achte auf die grünen Marken – und nutze 💡, wenn du feststeckst.':'No moves left. Tip: watch the green marks – and use 💡 when you’re stuck.',
  '🎉 Du hast alle 100 Etappen geschafft! Neue Welten kommen mit den nächsten Updates – bis dahin: fehlende Sterne holen oder im ∞ Endlos-Modus weiterdrehen.':'🎉 You completed all 100 stages! New worlds are coming with the next updates – until then: collect missing stars or keep turning in ∞ Endless.',
  '🖱 Reihe/Spalte mit gedrückter Maustaste ziehen':'🖱 Drag a row/column with the mouse button held','⌨ Feld anklicken, dann Pfeiltasten (Umschalt+Pfeil = Auswahl bewegen)':'⌨ Click a cell, then arrow keys (Shift+arrow = move selection)',
  'Z zurück · R Neustart · H Tipp · Esc Menü':'Z undo · R restart · H hint · Esc menu','Steuerung':'Controls',
  'Noch keine – landet im Tagesspiel vorne: Tagessieg +2 💡 · Wochensieg +3 💡 · Woche Top 3 +2 💡':'None yet – finish at the top of the daily game: daily win +2 💡 · weekly win +3 💡 · week top 3 +2 💡',
  'Das neue Tagesspiel ist da – heute schon gedreht? 🔄':'The new daily game is here – turned anything yet today? 🔄','Neue Zahlen, neues Glück: Das Tagesspiel wartet auf dich. 🧩':'New numbers, new luck: the daily game is waiting for you. 🧩',
  'Reihen drehen, Blöcke ordnen – das heutige Rätsel ist bereit. 🔄':'Turn rows, sort blocks – today’s puzzle is ready. 🔄','Lange nicht gedreht! Das Tagesspiel wartet schon auf dich. 🔄':'Haven’t turned in a while! The daily game is waiting for you. 🔄',
  'Extra-Leben gibt es für ULTRA-Combos (×6)':'Extra lives come from ULTRA combos (×6)','Pause':'Pause',
  'Bestenliste':'Leaderboard','✨ Hinweis nach 10 s':'✨ Nudge after 10 s','Ohne Zug leuchtet die nächste sinnvolle Reihe/Spalte kurz auf':'Without a move, the next useful row/column lights up briefly',
  '+1 Tipp':'+1 hint','Keine Tipps mehr – der nächste ist in {t} wieder da':'No hints left – the next one is back in {t}','+1 in {t}':'+1 in {t}','voll':'full','Endlos & Tagesspiel':'Endless & daily game','{n} Einträge':'{n} entries','noch leer':'still empty','▶ SPIELEN':'▶ PLAY','🗺 ZUR KARTE':'🗺 TO THE MAP','📖 ÖFFNEN':'📖 OPEN','🏆 ÖFFNEN':'🏆 OPEN',
  'Reihen und Spalten schieben wie im Spiel – Mitte antippen startet':'Slide rows and columns like in the game – tap the center to start','Stein antippen öffnet ihn – Reihen und Spalten lassen sich schieben wie im Spiel':'Tap a stone to open it – rows and columns slide like in the game','Menü: Reihen und Spalten schieben, Mitte antippen':'Menu: slide rows and columns, tap the center',
  'Endlos {n}×{n}':'Endless {n}×{n}','Endlos 4×4':'Endless 4×4','Endlos 6×6':'Endless 6×6','Endlos 9×9':'Endless 9×9','Rätsel für Rätsel, mit Zug-Konto':'Puzzle after puzzle, with a move bank','Rekord {p}':'Record {p}','Rekord –':'Record –',
  'Serie':'Streak','🔥 {n} Tage in Folge':'🔥 {n} days in a row','Spiel das Tagesspiel, um sie zu starten':'Play the daily game to start one','Abzeichen & Designs':'Badges & themes','Optionen':'Options','Einstellungen':'Settings','Ton, Vibration, Farben, Sprache':'Sound, vibration, colors, language','Profil & Daten':'Profile & data','🔥 ÖFFNEN':'🔥 OPEN','⚙ ÖFFNEN':'⚙ OPEN'
}))I18N_EN.set(k,v);
for(const [k,v] of Object.entries({
  'Blitz':'Blitz','Training':'Training','Restzeit':'Time left','Gelöst':'Solved','ZEIT UM!':"TIME'S UP!",'{n} gelöst':'{n} solved',
  'Training {n}×{n} · {d}':'Training {n}×{n} · {d}','Blitz {n}×{n} · Rätsel {k}':'Blitz {n}×{n} · puzzle {k}','Blitz {n}×{n}':'Blitz {n}×{n}','Blitz 4×4':'Blitz 4×4','Blitz 6×6':'Blitz 6×6',
  'Leicht':'Easy','Mittel':'Medium','Schwer':'Hard','leicht':'easy','mittel':'medium','knifflig':'tricky','schwer':'hard','Sonntags-Spezial':'Sunday special',
  '🎯 TRAINING':'🎯 TRAINING','Ohne Zug-Limit und ohne Wertung – zum Üben in Ruhe. Nach jedem gelösten Rätsel kommt sofort das nächste.':'No move limit and no scoring – practice at your own pace. After every solved puzzle the next one follows right away.',
  '🔲 Feldgröße':'🔲 Board size','📈 Schwierigkeit':'📈 Difficulty','▶ LOS GEHT\'S':"▶ LET'S GO",'‹ MENÜ':'‹ MENU','Par {p} · {n}×{n}':'Par {p} · {n}×{n}',
  '⚡ Blitz-Feld':'⚡ Blitz board','Blitz-Feld':'Blitz board','Blitz & Tagesspiel':'Blitz & daily game','{m} Minuten – so viele Rätsel wie möglich':'{m} minutes – as many puzzles as you can',
  'Ohne Zug-Limit, in Ruhe üben':'No move limit, practice calmly','🎯 AUSWÄHLEN':'🎯 CHOOSE','⚡ LOS':'⚡ GO','⚡ Blitz':'⚡ Blitz',
  'Sudoku trifft Zauberwürfel: Drehe Reihen und Spalten, bis jede Zahl passt. Mit Tagesspiel, 100 Etappen, Training und Blitz.':'Sudoku meets Rubik\'s Cube: turn rows and columns until every number fits. With a daily game, 100 stages, Training and Blitz.',
  '🎉 Du hast alle 100 Etappen geschafft! Neue Welten kommen mit den nächsten Updates – bis dahin: fehlende Sterne holen oder im ⚡ Blitz Rekorde jagen.':'🎉 You completed all 100 stages! New worlds are coming with the next updates – until then: collect missing stars or chase records in ⚡ Blitz.'
  ,'Blitz {n}×{n} · Rätsel {k}':'Blitz {n}×{n} · puzzle {k}'
  ,'Klassisch':'Classic','🧩 Klassisch':'🧩 Classic','🧩 KLASSISCH':'🧩 CLASSIC','Klassisch {n}×{n}':'Classic {n}×{n}','🧩 AUSWÄHLEN':'🧩 CHOOSE'
  ,'Ein Rätsel ohne Zug-Limit – gewertet wie im Tagesspiel: wenige Züge, schnell, ohne Tipps. Mit Bestenliste je Größe.':'One puzzle, no move limit – scored like the daily game: few moves, fast, no hints. With a leaderboard per size.'
  ,'Ein Rätsel, ohne Zug-Limit, mit Punkten':'One puzzle, no move limit, with points','Klassisch, Blitz & Tagesspiel':'Classic, Blitz & daily game'
  ,'Sudoku trifft Zauberwürfel: Drehe Reihen und Spalten, bis jede Zahl passt. Mit Tagesspiel, 100 Etappen und Klassisch-Modus.':'Sudoku meets Rubik\'s Cube: turn rows and columns until every number fits. With a daily game, 100 stages and Classic mode.'
}))I18N_EN.set(k,v);
I18N_PATS.unshift(
  [/^Training (\d)×(\d) · (Leicht|Mittel|Schwer)$/,(m,a,b,d)=>`Training ${a}×${b} · ${({Leicht:'Easy',Mittel:'Medium',Schwer:'Hard'})[d]}`],
  [/^Blitz (\d)×(\d) · Rätsel (\d+)$/,'Blitz $1×$2 · puzzle $3'],
  [/^Noch keine Einträge auf (\d)×(\d) – spiel eine Runde Klassisch!$/,'No entries on $1×$2 yet – play a round of Classic!'],
  [/^Klassisch (\d)×(\d) · (\d+) Züge · Par (\d+)$/,'Classic $1×$2 · $3 moves · par $4'],
  [/^Platz (\d+) in der Bestenliste!$/,'Rank $1 on the leaderboard!'],
  [/^🏆 Neuer Rekord!$/,'🏆 New record!'],
  [/^Rekord: ([\d.,]+)$/,(m,x)=>'Record: '+x.replace(/\.(?=\d{3}\b)/g,',')],
  [/^(\d+) gelöst$/,'$1 solved'],
  [/^Blitz (\d)×(\d) · Rätsel (\d+) · ([\d.,]+) Punkte$/,(m,a,b,r,p)=>`Blitz ${a}×${b} · puzzle ${r} · ${p.replace(/\.(?=\d{3}\b)/g,',')} points`],
  [/^Noch keine Einträge auf (\d)×(\d) – spiel eine Runde Blitz!$/,'No entries on $1×$2 yet – play a round of Blitz!']
);
I18N_PATS.unshift(...(()=>{
  const N=s=>I18N_NAMES[s]||s,num=s=>s.replace(/\.(?=\d{3}\b)/g,','),pl=(n,one,many)=>(+String(n).replace(/\D/g,'')===1?one:many);
  const combo=s=>s.replace(/(\d+) Combos?/,(m,n)=>n+' '+pl(n,'combo','combos')).replace(/keine Combo/,'no combo');
  // „5 Züge · Par 5 · 1:12 · 1 Tipp · 3 Combos (…)“ und ähnliche Zusammenfassungen
  const parts=s=>s.split(' · ').map(p=>{let m;
    if(m=p.match(/^(\d+) (Zug|Züge)$/))return m[1]+' '+pl(m[1],'move','moves');
    if(m=p.match(/^(\d+) (Tipp|Tipps)$/))return m[1]+' '+pl(m[1],'hint','hints');
    if(m=p.match(/^(\d+) Rätsel gelöst$/))return m[1]+' '+pl(m[1],'puzzle','puzzles')+' solved';
    if(m=p.match(/^([\d.,]+) Punkte$/))return num(m[1])+' points';
    if(/Combo/.test(p))return combo(p);
    if(p==='neuer Bestwert!')return 'new best!';
    return p}).join(' · ');
  return [
  [/^Fortschritt · (Klassisch|Classic) · (\d)×(\d)$/,'Progress · Classic · $2×$3'],
  [/^(.*) · (leicht|mittel|knifflig|schwer|Sonntags-Spezial)( · (?:🎨 Farben )?\d×\d)?$/,(m,d,l,n)=>`${d} · ${({leicht:'easy',mittel:'medium',knifflig:'tricky',schwer:'hard','Sonntags-Spezial':'Sunday special'})[l]}${(n||'').replace('Farben','Colors')}`],
  [/^Fortschritt · (Rätsel (\d+)|Etappe ([\d-]+)|Tagesspiel (.+?)) · (\d)×(\d)$/,(m,x,r,e,d,a,b)=>'Progress · '+(r?'Puzzle '+r:e?'Stage '+e:'Daily game '+d)+` · ${a}×${b}`],
  [/^Ziel · Etappe ([\d-]+)( · 👑 Boss)?$/,(m,e,b)=>`Goal · Stage ${e}`+(b?' · 👑 Boss':'')],
  [/^in Par: (mit 1 Zug|höchstens (\d+) Züge)( \(mit Tipp max\. ★★\))?$/,(m,a,n,t)=>'on par: '+(n?`at most ${n} moves`:'in 1 move')+(t?' (with hint max. ★★)':'')],
  [/^(✓ )?(.+)$/,(m,c,r)=>{if(!c)return undefined;const v=I18N_EN.get(r);if(v)return c+v;
     let x;if(x=r.match(/^höchstens (\d+) Züge$/))return c+`at most ${x[1]} moves`;if(x=r.match(/^lösen, bevor die (\d+) Züge alle sind$/))return c+`solve before your ${x[1]} moves run out`;
     if(x=r.match(/^in Par lösen: höchstens (\d+) Züge, ohne Tipp$/))return c+`solve on par: at most ${x[1]} moves, no hint`;if(r==='in Par lösen: mit 1 Zug, ohne Tipp')return c+'solve on par: in 1 move, no hint';return undefined}],
  [/^(\d)×(\d) · Rätsel (\d+)$/,'$1×$2 · Puzzle $3'],
  [/^höchstens (\d+) Züge$/,'at most $1 moves'],[/^💡 Tipp (\d)$/,'💡 Hint $1'],[/^💡 Tipps (\d)\/(\d)$/,'💡 Hints $1/$2'],[/^lösen, bevor die (\d+) Züge alle sind$/,'solve before your $1 moves run out'],
  [/^Combos(?: (\d+) · beste ×(\d+))?(?: · (\d+) gelöst)?$/,(m,c,b,s)=>'Combos'+(c?` ${c} · best ×${b}`:'')+(s!==undefined?` · ${s} solved`:'')],
  [/^Endlos (\d)×(\d) · Rätsel (\d+) · ([\d.,]+) Punkte$/,(m,a,b,r,p)=>`Endless ${a}×${b} · Puzzle ${r} · ${num(p)} points`],
  [/^Tagesspiel (.+?) · (\d+) Züge · Par (\d+)$/,'Daily game $1 · $2 moves · Par $3'],
  [/^✓ ([\d.,]+) Punkte · (\d+) (Zug|Züge)$/,(m,p,n)=>`✓ ${num(p)} points · ${n} ${pl(n,'move','moves')}`],
  [/^(\d+ (?:Zug|Züge) · Par \d+ · .*)$/,(m,s)=>parts(s)],
  [/^(🏆 Neuer Rekord! |Platz (\d+) in der Bestenliste! )?(\d+) Rätsel gelöst · (\d+) Züge · (.+?)\.( Rekord: ([\d.,]+))?$/,(m,h,r,s,z,c,x,rec)=>
     (h?(r?`#${r} on the leaderboard! `:'🏆 New record! '):'')+`${s} ${pl(s,'puzzle','puzzles')} solved · ${z} moves · ${combo(c)}.`+(x?' Record: '+num(rec):'')],
  [/^(👑 BOSS · )?WELT (\d+) · (\d)×(\d) · (BESTES ERGEBNIS|NEUE ETAPPE)$/,(m,b,w,a,c,k)=>(b||'')+`WORLD ${w} · ${a}×${c} · `+(k==='NEUE ETAPPE'?'NEW STAGE':'BEST RESULT')],
  [/^Welt (\d+) · (.+) · (\d)×(\d)$/,(m,w,n,a,b)=>`World ${w} · ${N(n)} · ${a}×${b}`],
  [/^(.+) · (\d)×(\d)$/,(m,n,a,b)=>I18N_NAMES[n]?`${N(n)} · ${a}×${b}`:undefined],
  [/^· (\d+) Züge stehen zur Verfügung$/,'· $1 moves available'],
  [/^🆕 Ab jetzt (\d)×(\d): Blöcke mit (\d)×(\d) Feldern(.*)\.$/,(m,a,b,c,d,x)=>`🆕 From now on ${a}×${b}: blocks of ${c}×${d} cells${x?' – like classic Sudoku':''}.`],
  [/^\+([\d.,]+) · \+(\d+) ZÜGE$/,(m,p,z)=>`+${num(p)} · +${z} MOVES`],
  [/^Noch keine Einträge auf (\d)×(\d) – dreh eine Runde Endlos!$/,'No entries on $1×$2 yet – play a round of Endless!'],
  [/^Deine 🔥 (\d+)er-Serie läuft heute ab – ein Tagesspiel, und sie dreht sich weiter!$/,'Your 🔥 $1-day streak ends today – one daily game keeps it turning!'],
  [/^Deine 🔥 (\d+)er-Serie wackelt! Ein paar Drehungen heute, und sie bleibt stehen\.$/,'Your 🔥 $1-day streak is wobbling! A few turns today keep it standing.'],
  [/^(Tag|Übung) (.+?) · ((?:🎨 Farben )?\d×\d)$/,(m,t,d,n)=>(t==='Tag'?'Day ':'Practice ')+d+' · '+n.replace('Farben','Colors')],
  [/^(.+?) · (?:🎨 Farben )?\d×\d$/,(m,d)=>undefined]
  ]})());
// Daten-Bereich (v2.4.1)
[['Eigene Bestenliste löschen','Delete your leaderboard'],['Deine Ergebnisse und Rekorde auf diesem Gerät','Your results and records on this device'],
 ['Etappen zurücksetzen','Reset stages'],['Alle Sterne weg – du beginnst wieder bei 1-1','All stars gone – you start again at 1-1'],
 ['Freunde-Daten löschen','Delete friends data'],['Freundesliste, Freundescode und Profil','Friends list, friend code and profile'],
 ['⚠ Wirklich? Nochmal tippen','⚠ Sure? Tap again'],['✓ Gelöscht','✓ Deleted']].forEach(([a,b])=>{if(!I18N_EN.has(a))I18N_EN.set(a,b)});
// Duelle & QR (v2.4)
[['Auf dem iPhone bitte den Code eingeben','On iPhone, please enter the code'],['Das ist kein DREHWERK-Freundescode','That is not a DREHWERK friend code'],
 ['Dieses Duell ist nicht mehr offen','This duel is no longer open'],['Duell','Duel'],['Duell aufgegeben','Duel given up'],['Duell gesendet an','Duel sent to'],
 ['Duell gewonnen','Duel won'],['Duell verloren','Duel lost'],['Feldgröße wählen','choose board size'],['QR scannen','Scan QR'],
 ['QR-Scannen gibt es nur in der App','QR scanning is only available in the app'],['Scannen nicht möglich','Scanning not possible'],
 ['Scanner wird eingerichtet – gleich nochmal tippen','Setting up the scanner – tap again in a moment'],['eine Runde, keine Rettung','one round, no rescue'],
 ['fordert dich zum Duell','challenges you to a duel'],['hat dein Duell gewonnen','won your duel'],['{n} muss {s} schlagen','{n} has to beat {s}'],['Endlos','Endless'],['Tagesspiel','Daily game'],['heute','today']].forEach(([a,b])=>{if(!I18N_EN.has(a))I18N_EN.set(a,b)});
// Einstellungen (v2.3.1)
[['Unterstützen','Support'],['Weitere Apps von david.digital','More apps by david.digital'],['DREHWERK bewerten','Rate DREHWERK'],['Öffnet den Play Store','Opens the Play Store'],
 ['DREHWERK teilen','Share DREHWERK'],['Link an Freunde schicken','Send the link to friends'],['Was ist neu?','What’s new?'],['Hilfe & Anleitung','Help & guide'],
 ['Problem melden','Report a problem'],['mit Fehlerprotokoll','with error log'],['Feedback geben','Give feedback'],['5 kurze Fragen','5 quick questions'],
 ['Datenschutz-Einstellungen','Privacy settings'],['Werbung','Ads'],['Datenschutzerklärung','Privacy policy'],['Impressum','Legal notice'],
 ['Demnächst verfügbar','Coming soon'],['Dein Hüpfball zum Pflegen','Your bouncy ball to look after'],['Sudoku trifft Zauberwürfel','Sudoku meets the magic cube'],
 ['Zusammenfügen und Haus aufräumen','Merge items, tidy the house'],['Alle Apps','All apps'],['david.digital im Play Store','david.digital on Google Play'],
 ['Kennst du DREHWERK? Kippen, verbinden, Kettenreaktion – kostenlos im Play Store:','Do you know DREHWERK? Tilt, connect, chain reaction – free on Google Play:']].forEach(([a,b])=>{if(!I18N_EN.has(a))I18N_EN.set(a,b)});
// Freunde (v2.3)
[['👥 FREUNDE','👥 FRIENDS'],['👥 Freunde','👥 Friends'],['Freunde','Friends'],['🏆 Rangliste','🏆 Ranking'],['⚔️ Duelle','⚔️ Challenges'],['👥 Freunde-Daten löschen','👥 Delete friends data'],
 ['Ablehnen','Decline'],['An dich','For you'],['Annehmen','Accept'],['Auch hinzufügen','Add back'],['Code eines Freundes, z. B. DREH-7K3D9Q','Friend code, e.g. DREH-7K3D9Q'],
 ['Das ist dein eigener Code','That is your own code'],['Dein Freundescode','Your friend code'],['Deine Freunde','Your friends'],['Diesen Code gibt es nicht','This code does not exist'],
 ['Dieses Tagesspiel ist schon vorbei','This daily game is already over'],['Ein Freundescode hat 6 Zeichen','A friend code has 6 characters'],['Entfernen','Remove'],['Entfernen?','Remove?'],
 ['Etappen · Sterne','Stages · stars'],['Etappen','Stages'],['Feld noch nicht freigeschaltet','board not unlocked yet'],['Fordere Freunde über ⚔️ in der Freundesliste zum Duell.','Challenge friends to a duel with ⚔️ in your friends list.'],
 ['Freund','Friend'],['Freunde-Daten gelöscht','Friends data deleted'],['Füge Freunde hinzu, um dich mit ihnen zu messen.','Add friends to compete with them.'],
 ['Herausfordern mit …','Challenge with …'],['Herausfordern','Challenge'],['Herausforderung gesendet!','Challenge sent!'],['Herausforderung gewonnen','Challenge won'],['Herausforderung verloren','Challenge lost'],
 ['Duelle gelten 3 Tage. Beide spielen dasselbe Feld mit denselben Steinen, ohne Rettung. Siege zählen für das Abzeichen „Herausforderer“.','Duels last 3 days. Both play the same board with the same stones, without rescue. Wins count towards the “Challenger” badge.'],
 ['Höchstens 100 Freunde','100 friends at most'],['Ihr seid schon befreundet','You are already friends'],['Keine Freunde-Daten vorhanden','No friends data stored'],
 ['Keine Verbindung – Freunde werden geladen, sobald du online bist.','No connection – friends will load once you are online.'],['Keine Verbindung','No connection'],
 ['Keine offenen Duelle.','No open duels.'],['Kopiert','Copied'],['Lädt …','Loading …'],['lädt …','loading …'],
 ['Noch keine Freunde. Teile deinen Code oder gib den Code eines Freundes ein.','No friends yet. Share your code or enter a friend’s code.'],
 ['Revanche','Rematch'],['Senden fehlgeschlagen','Sending failed'],['Spiel mit mir DREHWERK! Mein Freundescode:','Play DREHWERK with me! My friend code:'],
 ['Spiel zuerst eine Runde – dann kannst du herausfordern','Play a round first – then you can challenge'],['Tagesspiel heute','Daily game today'],['Tagesspiel · Heute','Daily game · Today'],
 ['Teilen','Share'],['Von dir gesendet','Sent by you'],['fordert dich heraus','challenges you'],['gegen','against'],['gestern zuletzt','last played yesterday'],['gewonnen','won'],
 ['hat deine Herausforderung geschafft','beat your challenge'],['hat dich als Freund hinzugefügt','added you as a friend'],['hat dich überholt','overtook you'],
 ['heute gespielt','played today'],['heute noch nicht','not yet today'],['ist jetzt dein Freund!','is now your friend!'],['noch nicht freigeschaltet','not unlocked yet'],
 ['noch nicht','not yet'],['noch 0 Tage','0 days left'],['noch 1 Tag','1 day left'],['noch 2 Tage','2 days left'],['noch 3 Tage','3 days left'],['offen','open'],['abgelaufen','expired'],['schaffen','to reach'],['schlage','beat'],['statt deiner','instead of your'],['verloren','lost'],
 ['Herausforderer','Challenger'],['3 Duelle gegen Freunde gewonnen','Win 3 duels against friends']].forEach(([a,b])=>{if(!I18N_EN.has(a))I18N_EN.set(a,b)});
// ---------- 2.1: Profil, Profil anpassen, täglicher Login-Bonus ----------
[['👤 Profil','👤 Profile'],['Profil','Profile'],['Täglicher Bonus','Daily bonus'],['🎁 Täglicher Bonus','🎁 Daily bonus'],['Bereit zum Abholen','Ready to collect'],['Morgen wieder','Again tomorrow'],
 ['Vitrine','Showcase'],['Beste Platzierungen','Best placements'],['✏ Anpassen','✏ Customize'],['Profil anpassen','Customize profile'],['⭕ Rahmen','⭕ Frames'],['🏷 Titel','🏷 Titles'],
 ['Rahmen','Frame'],['Titel','Title'],['Extraleben','Extra life'],['Serienschutz','Streak shield'],['Leben schon voll','lives already full'],['Schutz schon voll','shield already full'],['hast du schon','already owned'],
 ['HEUTE','TODAY'],['MORGEN','TOMORROW'],['SPÄTER','LATER'],['abholen','collect'],['Monat','Month'],['Tag 7 · Wochenbelohnung','Day 7 · weekly reward'],['Nur über den Login-Bonus erhältlich','Only available through the daily bonus'],
 ['Tag verpasst? Kein Problem – dein Fortschritt pausiert nur und läuft beim nächsten Besuch weiter.','Missed a day? No problem – your progress just pauses and continues on your next visit.'],
 ['Rahmen, Zacki-Outfits und Titel sind rein optisch. Freischalten über Welten, Serie, Abzeichen, den Login-Bonus – oder später ein Paket.','Frames, Zacki outfits and titles are purely cosmetic. Unlock them through worlds, your streak, badges, the daily bonus – or later a pack.'],
 ['Etappe','Stage'],['Sterne','Stars'],['Beste Kombo','Best combo'],['Endlos-Rekord','Endless record'],['Tagesspiele','Daily games'],['Serie','Streak'],['Tag','day'],['alle','all'],['Spieler','Player'],
 ['Tagesspiel · Tag','Daily game · day'],['Tagesspiel · Woche','Daily game · week'],['Tagessiege','Daily wins'],['Wochensiege','Weekly wins'],
 ['Noch keine Abzeichen – spiel einfach los!','No badges yet – just start playing!'],['Noch keine Platzierung – spiel das Tagesspiel mit Google Play Games.','No placement yet – play the daily game with Google Play Games.'],
 ['Schlicht','Plain'],['Regenbogen','Rainbow'],['Minze','Mint'],['Sonne','Sun'],['Sternenstaub','Stardust'],['Smaragd','Emerald'],['Zielscheibe','Bullseye'],['Glut','Ember'],
 ['Neuling','Newcomer'],['Serienheld','Streak Hero'],['Kombo-König','Combo King'],['Weitblick','Far Sight'],['Weltenbummler','Globetrotter'],['Frühaufsteher','Early Bird'],['Stammspieler','Regular Player'],['Bonusjäger','Bonus Hunter'],['Treue Seele','Faithful Soul'],['Feuerteufel','Fire Devil'],
 ['Zylinder','Top hat'],['Wollmütze','Beanie'],['Fliege','Bow tie'],['Sternenreif','Star circlet'],['Piratenhut','Pirate hat'],
 ['Abzeichen „Endlos-Profi“','“Endless Pro” badge'],['Abzeichen „Sternesammler“','“Star Collector” badge'],['Combo ×8 oder mehr','Combo ×8 or more'],['9×9 freigeschaltet','9×9 unlocked'],
 ['Platz 1 im Tagesspiel','Rank 1 in the daily game'],['Alle Welten geschafft','All worlds complete'],['Paket „Feuer“ – bald','“Fire” pack – coming soon'],['Paket „Abenteuer“ – bald','“Adventure” pack – coming soon']
].forEach(([k,v])=>{if(!I18N_EN.has(k))I18N_EN.set(k,v)});
I18N_PATS.push(
  [/^Login-Bonus Woche (\d) · Tag (\d)$/,(m,w,d)=>`Daily bonus week ${w} · day ${d}`],
  [/^Woche (\d+) · Tag (\d+)$/,(m,w,d)=>`Week ${w} · Day ${d}`],
  [/^Tag (\d+)$/,(m,d)=>`Day ${d}`],
  [/^Welt (\d+)$/,(m,w)=>`World ${w}`],
  [/^Platz (\d+)$/,(m,r)=>`Rank ${r}`],
  [/^Morgen wieder · Woche (\d+)$/,(m,w)=>`Again tomorrow · week ${w}`],
  [/^(\d+) Tage?$/,(m,n)=>n+(n==='1'?' day':' days')],
  [/^(\d+) \/ (\d+) Abzeichen ›$/,(m,a,b)=>`${a} / ${b} badges ›`],
  [/^(.+) abholen$/,(m,x)=>`Collect ${x}`]);

// ---------- 3.0: Freunde, Duelle, Abzeichen, Profil, Login-Bonus (DREHWERK-eigene Texte) ----------
[['Code eines Freundes, z. B. DREH-7K3D9Q','Friend code, e.g. DREH-7K3D9Q'],['Code teilen und loslegen','Share your code to get started'],
 ['Diese Herausforderung wird nicht unterstützt','This challenge is not supported'],['bald verfügbar','coming soon'],['ein Rätsel, so viele Punkte wie möglich','one puzzle, as many points as possible'],
 ['Mit dem nächsten Update kannst du hier Freunde per Code oder QR hinzufügen, eure Serien vergleichen und dich in Duellen messen – beide lösen dasselbe Rätsel.','With the next update you can add friends here by code or QR, compare your streaks and face off in duels – both of you solve the same puzzle.'],
 ['Duelle gelten 3 Tage. Beide lösen dasselbe Klassisch-Rätsel – wer mehr Punkte holt, gewinnt. Siege zählen für das Abzeichen „Herausforderer“.','Duels last 3 days. Both solve the same Classic puzzle – whoever scores more wins. Wins count towards the “Challenger” badge.'],
 ['Spiel mit mir DREHWERK! Mein Freundescode:','Play DREHWERK with me! My friend code:'],['Das ist kein DREHWERK-Freundescode','That is not a DREHWERK friend code'],
 ['Gewonnene Duelle','Duels won'],['Klassisch-Rekord','Classic record'],['Klassisch','Classic'],['Welt','World'],
 ['Noch keine Platzierung – spiel das Tagesspiel oder fordere Freunde zum Duell.','No placement yet – play the daily game or challenge friends to a duel.'],
 ['Tag verpasst? Kein Problem – dein Fortschritt pausiert nur und läuft beim nächsten Besuch weiter.','Missed a day? No problem – your progress just pauses and continues on your next visit.'],
 ['Rahmen, Zacki-Outfits und Titel sind rein optisch. Freischalten über Welten, Serie, Abzeichen und den täglichen Bonus.','Frames, Zacki outfits and titles are purely cosmetic. Unlock them through worlds, your streak, badges and the daily bonus.'],
 ['Designs und Zacki-Outfits schaltest du frei durch Welten in den Etappen, deine Serie, Klassisch, Tagesspiele, den täglichen Bonus und an Feiertagen.','Unlock designs and Zacki outfits through worlds in the stages, your streak, Classic, daily games, the daily bonus and on holidays.'],
 ['👤 Profil, Rahmen & Titel','👤 Profile, frame & title'],['🖌 Design & Zacki','🖌 Theme & Zacki'],['⚙️ Zacki','⚙️ Zacki'],['🎨 Designs','🎨 Themes'],['Zacki:','Zacki:'],
 ['Neues Outfit für Zacki','New outfit for Zacki'],['🏅 Neues Abzeichen','🏅 New badge'],['Freunde-Daten löschen','Delete friends data'],
 ['DREHWERK bewerten','Rate DREHWERK'],['sobald DREHWERK im Play Store ist','once DREHWERK is on Google Play'],['Sterne im Play Store vergeben','Leave stars on Google Play'],
 ['Bewerten geht, sobald DREHWERK im Play Store ist','Rating works once DREHWERK is on Google Play'],['bald','soon'],['DREHWERK teilen','Share DREHWERK'],
 ['Kennst du DREHWERK? Sudoku trifft Zauberwürfel – Reihen und Spalten drehen, bis alles passt:','Do you know DREHWERK? Sudoku meets the magic cube – turn rows and columns until everything fits:'],
 ['Kippen, verbinden, Kettenreaktion','Tilt, connect, chain reaction'],['Frieda räumt auf','Frieda Tidies Up'],['👥 ÖFFNEN','👥 OPEN'],
 ['Ohne','None'],['Sonnenbrille','Sunglasses'],['Schutzbrille','Goggles'],['Uhrmacherlupe','Watchmaker’s loupe'],['Monokel','Monocle'],['Weihnachtsmütze','Santa hat'],['Partyhut','Party hat'],['Hasenohren','Bunny ears'],['Sternreif','Star circlet'],
 ['Zahnkranz','Gear ring'],['Messing','Brass'],['Uhrwerk','Clockwork'],['Feinmechaniker','Precision Mechanic'],['Uhrmacher','Watchmaker'],['Tagessieger','Daily Winner'],['Sternesammler','Star Collector'],
 ['Kettenreaktion','Chain Reaction'],['ULTRA!','ULTRA!'],['Halbzeit','Halftime'],['Sternenhimmel','Starry Sky'],['Stammgast','Regular'],['Punktlandung','Bang On'],['Ohne Hilfe','No Help Needed'],
 ['Klassiker','Classicist'],['Neuner-Profi','Nine Pro'],['Klassisch-Profi','Classic Pro'],['Flinke Finger','Nimble Fingers'],['Sammler','Collector'],['Gesellig','Sociable'],['Wochensieger','Weekly Winner'],
 ['Combo ×4 – vier Einheiten mit einer Drehung','Combo ×4 – four units with one turn'],['Combo ×6 oder mehr','Combo ×6 or more'],['25 Rätsel in Par gelöst','25 puzzles solved in par'],
 ['10 Tagesspiele in Par und ohne Tipp','10 daily games in par without hints'],['25 Klassisch-Rätsel gelöst','25 Classic puzzles solved'],['1.800 Punkte in einem Klassisch-Rätsel','1,800 points in one Classic puzzle'],
 ['6×6 in unter 30 Sekunden gelöst','6×6 solved in under 30 seconds'],['3 Freunde hinzugefügt','3 friends added'],['Platz 1 in der Tagesspiel-Woche','Rank 1 in the daily-game week'],
 ['100 Sterne in den Etappen','100 stars in the stages'],['250 Sterne in den Etappen','250 stars in the stages'],['12 Designs freigeschaltet','12 themes unlocked'],['25 Tagesspiele gespielt','25 daily games played'],
 ['Etappe 1-10 geschafft','Stage 1-10 done'],['Etappe 5-10 geschafft','Stage 5-10 done'],['Etappe 10-10 geschafft','Stage 10-10 done'],['Platz 1 im weltweiten Tagesspiel','Rank 1 in the worldwide daily game'],
 ['Abzeichen „Punktlandung“','“Bang On” badge'],['Abzeichen „Uhrmacher“','“Watchmaker” badge'],['Abzeichen „ULTRA!“','“ULTRA!” badge'],['Abzeichen „Sternesammler“','“Star Collector” badge'],
 ['⚔️ Duelle','⚔️ Duels']
].forEach(([a,b])=>I18N_EN.set(a,b));
I18N_PATS.push(
  [/^Rahmen „(.+)“$/,(m,x)=>`Frame “${I18N_EN.get(x)||x}”`],[/^Titel „(.+)“$/,(m,x)=>`Title “${I18N_EN.get(x)||x}”`],
  [/^Rahmen “(.+)”$/,(m,x)=>`Frame “${I18N_EN.get(x)||x}”`],[/^Titel “(.+)”$/,(m,x)=>`Title “${I18N_EN.get(x)||x}”`],
  [/^🔒 (.+)$/,(m,x)=>I18N_EN.has(x)?'🔒 '+I18N_EN.get(x):undefined],
  [/^(.+) · bald$/,(m,x)=>I18N_EN.has(x)?I18N_EN.get(x)+' · soon':undefined],
  [/^⚔️ Duell · (\d)×\d$/,(m,n)=>`⚔️ Duel · ${n}×${n}`]);
[['Woche {w} · Tag {d}','Week {w} · Day {d}'],['Neues Abzeichen','New badge'],['Abzeichen','Badges'],['🏅 Abzeichen','🏅 Badges'],['Kopfhörer','Headphones'],['Schal','Scarf'],['Krone','Crown'],['Zylinder','Top hat'],['Wollmütze','Beanie'],['Fliege','Bow tie']].forEach(([a,b])=>I18N_EN.set(a,b));

[['+3 Tipps','+3 hints'],['Video: einmal pro Runde','Video: once per round'],['Fast geschafft? Schau ein kurzes Video – dafür gibt es 5 Züge extra.','Almost there? Watch a short video – you get 5 extra moves.'],['Extra-Leben gibt es nicht mehr – du hast dafür {n} Tipps bekommen','Extra lives are gone – you got {n} hints instead']].forEach(([a,b])=>I18N_EN.set(a,b));
[['ZUG','MOVE'],['Zurück zum Hauptmenü','Back to main menu'],['Im Play Store','On Google Play'],['Das Kipp-Puzzle mit Kippi','The tilt puzzle with Kippi']].forEach(([a,b])=>I18N_EN.set(a,b));
[['Puzzle-Blöcke','jigsaw blocks'],['NEUE FELDGRÖSSE','NEW BOARD SIZE']].forEach(([a,b])=>I18N_EN.set(a,b));
[['noch {k}× {m}×{m}','{k}× more {m}×{m}'],['{n}×{n} freigeschaltet – jetzt in Klassisch spielbar!','{n}×{n} unlocked – now playable in Classic!'],
 ['Löse noch {k}× Klassisch {m}×{m}, dann ist {n}×{n} frei','Solve {k} more Classic {m}×{m} to unlock {n}×{n}'],['Schalte zuerst {m}×{m} frei','Unlock {m}×{m} first']].forEach(([a,b])=>I18N_EN.set(a,b));
// ---------- 3.3: Zacki-Sprüche ----------
[['Gähn … noch eine Runde?','Yawn … one more round?'],['Schon spät … ich bin müde 😴','It’s late … I’m sleepy 😴'],['Psst – alle schlafen schon.','Shh – everyone’s asleep.'],
 ['Guten Morgen! ☕','Good morning! ☕'],['Frisch geölt in den Tag!','Freshly oiled for the day!'],['Morgens dreht es sich am besten.','Mornings turn best.'],
 ['Das neue Tagesrätsel wartet!','The new daily puzzle is waiting!'],['Heute schon gedreht?','Turned anything today?'],['Tagesrätsel? Ich bin bereit!','Daily puzzle? I’m ready!'],
 ['🔥 {n} Tage am Stück – stark!','🔥 {n} days in a row – great!'],['Ich hab Lust auf ein Rätsel.','I feel like a puzzle.'],
 ['Surrr … schön!','Whirrr … nice!'],['Hihi, das kitzelt!','Hehe, that tickles!'],['Mehr davon!','More please!'],
 ['Mir ist schwindelig! 😵','I’m dizzy! 😵'],['Nicht so schnell drehen!','Don’t spin me so fast!'],['Uiuiui …','Whoa whoa …'],
 ['Hihi!','Hehe!'],['Hallo du!','Hi there!'],['Ich bin Zacki!','I’m Zacki!'],['Noch ein Rätsel?','Another puzzle?'],['Zahnrad-High-Five! ✋','Gear high five! ✋'],
 ['Reihe {n}?','Row {n}?'],['Spalte {n}?','Column {n}?'],['Steht mir! ✨','Suits me! ✨'],['Schick, oder?','Snazzy, huh?'],['Wie seh ich aus?','How do I look?'],['Ganz natürlich 😊','All natural 😊'],
 ['Da bist du ja wieder!','There you are again!'],['Ich hab gewartet! ⚙️','I waited for you! ⚙️'],['Schön, dass du da bist!','Nice to see you!'],
 ['Zurück ist auch ein Weg.','Going back is a way too.'],['Umdenken erlaubt!','Rethinking allowed!'],['Gähn …','Yawn …'],['Ich denke mit …','I’m thinking too …'],['Das sieht gut aus!','Looking good!'],['Fast alles grün!','Almost all green!'],['Hmm … knifflig.','Hmm … tricky.']].forEach(([a,b])=>I18N_EN.set(a,b));
// ---------- 3.4: 🎨 Farben ----------
[['🎲 Spielart','🎲 Game type'],['🧩 Sudoku','🧩 Sudoku'],['🎨 Farben','🎨 Colors'],['Farben {n}×{n}','Colors {n}×{n}'],['Einfarbige Blöcke','Single-colour blocks'],
 ['Jeder Block soll einfarbig werden – wie die Seiten eines Zauberwürfels','Make every block a single colour – like the faces of a magic cube'],['Jede Zahl einmal je Reihe, Spalte und Block','Each number once per row, column and block']].forEach(([a,b])=>I18N_EN.set(a,b));
I18N_PATS.push([/^Noch keine Einträge auf 🎨 (\d)×\d – spiel eine Runde Farben!$/,(m,n)=>`No entries on 🎨 ${n}×${n} yet – play a round of Colors!`]);
[['Farben','Colors']].forEach(([a,b])=>I18N_EN.set(a,b));
[['KLASSISCH','CLASSIC'],['FREIGESCHALTET','UNLOCKED'],['Klassisch ist frei – Sudoku und 🎨 Farben in 4×4 und 6×6!','Classic is unlocked – Sudoku and 🎨 Colors on 4×4 and 6×6!'],
 ['Klassisch wird nach Welt 1 der Etappen frei – noch {n} Etappen','Classic unlocks after world 1 of the stages – {n} stages to go'],['Sudoku und 🎨 Farben – frei nach Welt 1 der Etappen','Sudoku and 🎨 Colors – unlocked after world 1 of the stages'],
 ['noch {n} Etappen','{n} stages to go'],['Zeit läuft weiter','time keeps running']].forEach(([a,b])=>I18N_EN.set(a,b));
[['Etappe {s} bestehen','Pass stage {s}'],['Bald verfügbar','Coming soon'],['Neue Welten folgen per Update','New worlds will follow in an update'],['Vorherige Welt','Previous world'],['Nächste Welt','Next world']].forEach(([a,b])=>I18N_EN.set(a,b));
// ---------- 3.12 ----------
[['Gelöst','Solved'],['Züge','Moves'],['Zeit','Time'],['Ziel','target'],['Combos','Combos'],['Tipps','Hints'],['{k} unter Par','{k} under par'],['{k} über Par','{k} over par'],['genau Par','exactly par'],
 ['⚡ Blitzschnell','⚡ Lightning fast'],['👍 Schnell','👍 Fast'],['🙂 Gut','🙂 Good'],['🐢 Gemütlich','🐢 Leisurely'],['🔀 Neu','🔀 New'],['Nochmal tippen für ein neues Rätsel','Tap again for a new puzzle'],['NEU GEMISCHT','NEW PUZZLE'],
 ['Neues Rätsel in derselben Größe (N)','New puzzle in the same size (N)'],['Feldgröße','Board size'],['noch kein Rekord','no record yet'],['{k} / {m} × {p}×{p} gelöst','{k} / {m} × {p}×{p} solved'],['erst {p}×{p} freischalten','unlock {p}×{p} first'],
 ['Jeder Block einfarbig – wie ein Zauberwürfel','Every block one colour – like a magic cube'],['Wertung: wenige Züge, schnell (Zielzeit je Größe), ohne Tipps. 🔀 mischt im Spiel ein neues Rätsel.','Scoring: few moves, fast (target time per size), no hints. 🔀 shuffles a new puzzle in the game.']].forEach(([a,b])=>I18N_EN.set(a,b));
I18N_PATS.push([/^Zeit ⏱(\d+:\d\d)$/,(m,t)=>'Time ⏱'+t]);
