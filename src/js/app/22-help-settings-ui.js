// ---------- Hilfe ----------
const COLOR_NAMES=['Rot','Gelb','Grün','Blau','Lila','Orange','Pink','Hellgrün','Indigo'];
const CHANGES=[
 ['3.12.1','Spielart Farben: Steine zeigen nur noch Farben, keine Zahlen – übersichtlicher'],
 ['3.12.0','Klassisch-Auswahl neu gestaltet (Karten mit Vorschau, Par, Zielzeit, Rekord und Freischalt-Fortschritt). Zeit wird jetzt je Feldgröße fair bewertet (Zielzeit), mit Punkte-Aufschlüsselung nach dem Lösen. Neu: 🔀 mischt im Klassisch-Spiel ein neues Rätsel'],
 ['3.11.1','Fix: Bei Farben war 9×9 frei, 8×8 aber gesperrt – schon gespielte Größen schalten jetzt auch alle kleineren frei'],
 ['3.11.0','Etappen-Karte wie in KIPPWERK: ein Schlangenpfad von 1-1 bis 10-10, jede Welt mit eigenem Farbton und Motiven, Zacki sitzt an deiner aktuellen Etappe, ‹ › springt zwischen den Welten'],
 ['3.10.0','Einfacherer Einstieg: Klassisch (Sudoku und Farben) wird nach Welt 1 der Etappen frei. Fairer: im gewerteten Tagesspiel läuft die Zeit nach einem Neustart weiter; der ULTRA-Bonus zählt beim lösenden Zug nur noch bei einem außergewöhnlichen Finale'],
 ['3.9.0','Zahnrad-Geräusch ganz zart: feines Ticken wie ein kleines Uhrwerk statt metallischem Klacken'],
 ['3.8.0','Klassisch: Züge (mit Par) und Punkte live oben im Spiel, für Sudoku und Farben. Größen jetzt 4×4, 6×6, 8×8 und 9×9 – 4×4 und 6×6 frei, 8×8 nach 5 gelösten 6×6, 9×9 nach 5 gelösten 8×8 (je Spielart). Tagesspiel ohne 5×5/7×7'],
 ['3.7.0','Tagesspiel als bunte Mischung: täglich wechselnd Sudoku in allen Größen (auch Puzzle-Blöcke) oder 🎨 Farben, nie zweimal dieselbe Art hintereinander; der Wochentag bestimmt die Schwierigkeit'],
 ['3.6.0','Tagesspiel mit neuer Wochenkurve: Mo/Di 4×4, Mi–Fr 5×5, Sa 6×6, So 9×9'],
 ['3.5.0','Neustart beginnt das Rätsel jetzt wirklich neu: Züge, Zeit, Punkte und Combos stehen wieder auf 0'],
 ['3.4.0','Neue Spielart in Klassisch: 🎨 Farben – jeder Block soll einfarbig werden, wie die Seiten eines Zauberwürfels (4×4, 6×6, 9×9, eigene Bestenliste)'],
 ['3.3.0','Neue Feldgrößen 5×5, 7×7 (mit Puzzle-Blöcken) und 8×8 in Klassisch – 4×4 und 5×5 sind frei, jede weitere Größe nach 3 gelösten Rätseln der vorigen. Tagesspiel jetzt 5×5 (sonntags 6×6). Zacki lässt sich antippen und streicheln, zeigt dir die nächste Linie, begrüßt dich je nach Tageszeit und tanzt bei Rekorden'],
 ['3.2.0','ULTRA-Combos (×6 und mehr) geben jetzt +2 Tipps und in Etappen +1 Zug – einmal pro Rätsel. Neu: Zurück-Pfeil ← oben links in jedem Spiel, wie in KIPPWERK'],
 ['3.1.0','Extra-Leben entfernt (Rettung nur noch per Video, vorhandene Leben werden zu Tipps, Bonus und Ranglisten-Belohnungen geben Tipps). Werbebanner unten im Menü und im Spiel. „Weitere Apps“ wie in KIPPWERK und FLUMM. Musik: Pfeifen nur noch in jedem dritten Durchgang, dazwischen Celesta und ruhige Gitarre'],
 ['3.0.0','Neu wie in KIPPWERK: 👥 Freunde per Code oder QR, ⚔️ Duelle (beide lösen dasselbe Klassisch-Rätsel), 25 Abzeichen mit Fortschritt, Profil mit Zacki-Outfits, Rahmen und Titeln, täglicher Bonus. Musik: neues, warmes Pfeifen mit Gitarre'],
 ['2.7.1','Zahnräder deutlich hörbar: jeder Zahn klickt jetzt metallisch und etwa so laut wie die Glocken (vorher viel zu leise) – auch beim Schieben im Menü'],
 ['2.7.0','Zahnräder zum Hören: beim Ziehen greift hörbar jeder Zahn (4 pro Feld, schneller gezogen = kräftiger), nach dem Loslassen laufen die Räder nach und die Sperrklinke rastet ein · Musik: die Melodie wird jetzt zart gepfiffen, die Begleitung ist leiser'],
 ['2.6.0','Neue Musik: der DREHWERK-Uhrwerk-Walzer im 3/4-Takt – Spieluhr, gezupfter Bass, Celesta und Uhr-Ticken statt Schlagzeug; eigene Melodien für Menü (G-Lydisch), Spiel (e-Moll, 5 Schichten) und Boss (e-Phrygisch)'],
 ['2.5.0','Leichterer Einstieg: Welt 1 braucht nur 1–2 Züge, die Einführung führt direkt hinein · Vorschau: beim Ziehen leuchtet grün, was fertig würde · Faires Par: jedes Rätsel wird auf kürzere Wege geprüft · Neu: Zacki ⚙️, das Zahnrad, feuert dich an · Menü: ein Tipp öffnet einen Stein · Fokus: Tagesspiel, Etappen und Klassisch (Training & Blitz kommen später) · Automatische Tests'],
 ['2.4.0','Eigener Sound „Uhrwerk“: Zahnrad-Ratschen beim Drehen, Einrasten, Spieluhr-Glocken für fertige Reihen und eine neue Spieluhr-Musik · 🎨 Sammlung mit 23 eigenen Designs (Messing, Kreidetafel, Mosaik, Schallplatte, Zifferblatt …) – jedes mit eigener Stein-Oberfläche, freigeschaltet durch Welten, Serie, Blitz, Klassisch, Tagesspiele und Feiertage · Bestenliste: „Meine Tage“ und vorbereitet „Gestern“ weltweit · „Was ist neu?“ · Google Play Games vorbereitet (wie KIPPWERK)'],
 ['2.3.3','Hinweis kommt schneller: schon nach 10 Sekunden ohne Zug leuchtet die nächste sinnvolle Reihe/Spalte auf (vorher 20 s)'],
 ['2.3.2','Wartezeit bis zum nächsten Tipp zählt in der Info-Leiste sekündlich herunter (vorher alle 15 s)'],
 ['2.3.1','Tipps laden schneller: jeder verbrauchte Tipp ist nach 10 statt 30 Minuten wieder da'],
 ['2.3.0','Neuer Modus 🧩 Klassisch: ein Rätsel auf 4×4, 6×6 oder 9×9, ohne Zug-Limit, mit Punkten (wie im Tagesspiel) und eigener Bestenliste je Größe · Training bleibt ohne Wertung'],
 ['2.2.0','Neue Modi: 🎯 Training (ohne Zug-Limit und Wertung, Größe und Schwierigkeit wählbar) und ⚡ Blitz (3 Minuten, 4×4 oder 6×6, Bestenliste) ersetzen Endlos · Tagesspiel mit Wochenkurve: montags leicht, samstags schwer, sonntags 9×9 · Etappen sanfter: mehr Züge, jede Welt startet leicht · Menü-Raster mit Training, Blitz 4×4 und Blitz 6×6'],
 ['2.1.0','Tipp-Vorrat: bis zu 5 Tipps, jeder lädt sich nach 30 Minuten wieder auf, per Video sofort +1 · Hinweis nach 20 s ohne Zug: die nächste sinnvolle Reihe/Spalte leuchtet kurz auf (abschaltbar)'],
 ['2.0.3','Hauptmenü wie das App-Symbol: 3×3-Raster aus neun Steinen, jede Reihe und Spalte lässt sich wie im Spiel schieben – Endlos 4×4, 6×6 und 9×9 haben eigene Steine, dazu Serie und Optionen'],
 ['2.0.2','Hauptmenü zum Schieben wie im Spiel: Reihe und Spalte aus Steinen (Tagesspiel, Etappen, Endlos, Hilfe, Bestenliste) ringförmig schieben – der Stein in der Mitte wird gestartet'],
 ['2.0.1','Neues Hauptmenü: Drehscheibe mit vier Segmenten statt Kacheln – innen dreht sich ein Zahlenring, die Scheibe folgt der Handy-Neigung'],
 ['2.0.0','Neues Gesicht nach dem Vorbild von KIPPWERK: Hauptmenü mit Logo-Steinen, 100 Etappen in 10 Welten (4×4 → 6×6 → 9×9) mit Sternen, Endlos-Modus mit Zug-Konto, Combos für gleichzeitig fertige Reihen/Spalten/Blöcke, Serie mit Abzeichen und Designs, Bestenliste, Musik, Erinnerungen, Englisch – Stufen und Einstellungen aus v1.x werden übernommen'],
 ['1.2.0','Einstellungen, Menü-Knopf, Vibration, Android-Zurück-Taste'],
 ['1.1.0','Werbung in der App (freiwillige Videos für weitere Tipps), Datenschutzerklärung'],
 ['1.0.1','Tipp geht immer vom aktuellen Stand aus'],
 ['1.0.0','Erste Version: Sudoku trifft Zauberwürfel – Tagesrätsel, Stufen, freies Spiel']];
// ---------- Was ist neu? (eigenes Fenster, nach einem Update einmal automatisch) ----------
const APP_VER=CHANGES[0][0];
const verCmp=(a,b)=>{const x=String(a).split('.').map(Number),y=String(b).split('.').map(Number);for(let i=0;i<3;i++){const d=(x[i]||0)-(y[i]||0);if(d)return d}return 0};
let newsReturn=null;
// Bestandsspieler? Muss vor dem Start geprüft werden – danach legen Serie/Tutorial ihre Daten selbst an
const WAS_KNOWN=(()=>{try{return !!localStorage.getItem('drehwerk_helpseen')&&!!(localStorage.getItem('drehwerk_scores')||localStorage.getItem('drehwerk_levels')||localStorage.getItem('drehwerk_streak'))}catch(e){return false}})();
if(!WAS_KNOWN)try{if(!localStorage.getItem('drehwerk_seenver'))localStorage.setItem('drehwerk_seenver',APP_VER)}catch(e){}   // Neuinstallation: nichts nachholen
function openNews(since,all){
  newsReturn=!$('settingsOv').classList.contains('hidden')?'settings':!$('startOv').classList.contains('hidden')?'start':null;
  const txt=c=>I18N.lang==='en'&&CHANGES_EN[c[0]]||c[1];
  let list=all?CHANGES:since?CHANGES.filter(c=>verCmp(c[0],since)>0).slice(0,8):CHANGES.slice(0,5);if(!list.length)list=CHANGES.slice(0,1);
  $('newsBody').innerHTML=list.map((c,i)=>`<div class="nv${i===0?' cur':''}"><b>v${c[0]}${i===0?' · '+I18N.tr('aktuell'):''}</b><p>${txt(c)}</p></div>`).join('');
  $('newsAll').style.display=all?'none':'';
  ['startOv','settingsOv'].forEach(i=>$(i).classList.add('hidden'));$('newsOv').classList.remove('hidden');$('newsOv').scrollTop=0;
  try{localStorage.setItem('drehwerk_seenver',APP_VER)}catch(e){}}
function closeNews(){$('newsOv').classList.add('hidden');if(newsReturn==='settings'){renderSettings();$('settingsOv').classList.remove('hidden')}else showMenu()}
$('newsAll').onclick=()=>{const r=newsReturn;openNews(null,true);newsReturn=r};
$('newsClose').onclick=closeNews;
$('settingsNews').onclick=()=>openNews();
// Nach einem Update einmal zeigen (nicht bei Neuinstallation – da kommt das Tutorial)
function newsAfterUpdate(){let seen=null;try{seen=localStorage.getItem('drehwerk_seenver')}catch(e){}
  if(!WAS_KNOWN){try{localStorage.setItem('drehwerk_seenver',APP_VER)}catch(e){}return}
  if(seen===APP_VER||(seen&&verCmp(APP_VER,seen)<=0))return;   // nur nach einem Update auf eine neuere Version
  if(!$('startOv').classList.contains('hidden')&&!document.querySelector('.overlay:not(.hidden):not(#startOv)'))openNews(seen||'2.3.3')}

let helpReturn=null;
function openHelp(section,from){
  helpReturn=from||(!$('startOv').classList.contains('hidden')?'start':!$('settingsOv').classList.contains('hidden')?'settings':'play');
  if(helpReturn==='play'&&started&&!over){paused=true;started=false}
  const hb=$('helpOv').querySelector('.help');if(!hb.dataset.de)hb.dataset.de=hb.innerHTML;
  const hl=I18N.lang==='en'?'en':'de';if(hb.dataset.l!==hl){hb.innerHTML=hl==='en'?HELP_EN:hb.dataset.de;hb.dataset.l=hl}
  $('helpColors').innerHTML=COLOR_NAMES.map((n,i)=>`<span class="sw num" style="background:${COLORS[i]}" title="${I18N.tr(n)}">${i+1}</span>`).join('');
  $('helpChangelog').innerHTML='<ul>'+CHANGES.map(c=>`<li><b>v${c[0]}</b> – ${I18N.lang==='en'&&CHANGES_EN[c[0]]||c[1]}</li>`).join('')+'</ul>';
  ['startOv','settingsOv','overOv'].forEach(i=>$(i).classList.add('hidden'));$('helpOv').classList.remove('hidden');
  const el=section&&$(section);$('helpOv').scrollTop=el?el.offsetTop-20:0;
}
$('helpOv').addEventListener('click',e=>{if(e.target.closest('#tutBtn'))startTutorial()});
$('helpOv').onclick=e=>{const b=e.target.closest('.toc button');if(b){const el=$(b.dataset.s);$('helpOv').scrollTo({top:el.offsetTop-20,behavior:'smooth'})}};
$('closeHelp').onclick=()=>{$('helpOv').classList.add('hidden');
  if(helpReturn==='settings')$('settingsOv').classList.remove('hidden');
  else if(helpReturn==='play'){if(paused){paused=false;started=true}}
  else showMenu()};
$('menuHelp').onclick=()=>openHelp(null,'start');
$('settingsHelp').onclick=()=>openHelp(null,'settings');
$('infobar').addEventListener('click',e=>{const b=e.target.closest('[data-help]');if(b&&!busy&&!over)openHelp(b.dataset.help,'play')});
try{if(!localStorage.getItem('drehwerk_helpseen')){localStorage.setItem('drehwerk_helpseen','1');if(!localStorage.getItem('drehwerk_level'))setTimeout(()=>{if(!$('startOv').classList.contains('hidden'))startTutorial()},900)}}catch(e){}
$('menuScores').onclick=()=>openScores('endless');
$('rescueBtn').onclick=rescue;
$('noRescueBtn').onclick=()=>{$('rescueOv').classList.add('hidden');endRound('moves')};
$('privacyBtn').onclick=()=>Ads.privacy();
$('shareBtn').onclick=async()=>{
  const txt=$('shareBox').textContent,b=$('shareBtn');
  const C=window.Capacitor;
  const Native=C&&C.isNativePlatform&&C.isNativePlatform()&&((C.Plugins&&C.Plugins.Share)||(C.registerPlugin&&C.registerPlugin('Share')));
  if(Native){try{await Native.share({text:txt,dialogTitle:I18N.tr('Ergebnis teilen')})}catch(e){}return}
  try{if(navigator.share&&matchMedia('(hover:none)').matches){await navigator.share({text:txt});return}}catch(e){if(e&&e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(txt);b.textContent='✓ KOPIERT'}
  catch(e){const r=document.createRange();r.selectNodeContents($('shareBox'));const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='TEXT MARKIERT – KOPIEREN'}
  setTimeout(()=>b.textContent='ERGEBNIS TEILEN',2000);
};
$('saveName').onclick=()=>{
  const n=$('nameInput').value.trim().slice(0,12)||'Spieler';playerName=n;
  try{localStorage.setItem('drehwerk_name',n);localStorage.setItem('drehwerk_name_at',String(Date.now()))}catch(e){}
  if(lastEntry){lastEntry.name=n;saveScores()}
  for(const l of [scores.endless,scores.daily])for(const x of l)if(x.pid===playerId&&(x.name==='Spieler'||!x.name))x.name=n;saveScores();
  $('nameInput').blur();$('saveName').textContent='✓ GESPEICHERT';try{$('setName').value=n}catch(e){}};
let scoresTab=FEATURES.blitz?'endless':'classic',scoresReturn=null,scoresSize=6,scoresPeriod='day';
let endlessSpan='all';   // Zeitraum der weltweiten Endlos-Listen (Tagesspiel nutzt scoresPeriod)
$('periodTabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(scoresTab!=='daily')endlessSpan=b.dataset.p;else scoresPeriod=b.dataset.p;renderScores()};
const PERIOD_TXT={day:()=>'Tagesspiel '+dayLabel(dailyNo()),week:()=>'Woche '+dayShort(weekOf(dailyNo()))+' – '+dayShort(weekOf(dailyNo())+6),all:()=>'Beste Tagesspiele aller Zeiten'};
// Mit Play Games: EINE Bestenliste = die weltweite. Ohne Anmeldung (oder offline/Web): die Liste dieses Geräts.
const onlineOn=()=>Games.available&&Games.signedIn;
function renderGamesBtn(){const b=$('gamesBoard');b.style.display=Games.available&&!Games.signedIn?'':'none';
  b.textContent=I18N.tr('🎮 Mit Google Play Games anmelden – weltweite Bestenliste');b.title=Games.label}
$('gamesBoard').onclick=async()=>{const b=$('gamesBoard');b.textContent='⏳';await Games.signIn();renderScores()};
const onlineCache={};let onlineReq=0;
function clearOnline(){for(const k in onlineCache)delete onlineCache[k]}
const SPAN_TXT={day:'Heute',yday:'Gestern',week:'Diese Woche',all:'Gesamt'};
// „Gestern“: Liste des gestrigen Wochentags; nur Einträge mit gestrigem Datum (Score-Tag d…). Erst Woche, sonst Gesamt (Wochenwechsel)
async function loadYesterday(){const yk=addDays(todayKey(),-1),k='wd'+wdOf(yk),d8=yk.replace(/-/g,'');
  const pick=d=>{const en=(d&&d.entries||[]).filter(x=>ScoreTag.dec(x.tag).day===d8).map((x,i)=>({...x,rank:i+1}));
    const me=d&&d.me&&ScoreTag.dec(d.me.tag).day===d8?{...d.me,rank:(en.find(x=>x.playerId===d.me.playerId)||{}).rank||d.me.rank}:null;return{entries:en,me}};
  let r=pick(await Games.top(k,'week',25));if(!r.entries.length&&!r.me)r=pick(await Games.top(k,'all',25));return r}
function renderOnline(){
  const k=scoresTab==='daily'?'daily':scoresTab==='classic'&&scoresSize>100?'f'+(scoresSize-100):(scoresTab==='classic'?'c':'e')+scoresSize,sp=scoresTab!=='daily'?endlessSpan:scoresPeriod,ck=k+'|'+sp;
  $('periodTabs').style.display='';$('periodTabs').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.p===sp));
  $('dailyStats').style.display='none';
  const ds=sp==='day'&&googleDayStart();$('periodInfo').textContent='🌍 '+I18N.tr('Weltweit')+' · '+I18N.tr(SPAN_TXT[sp])+(sp==='yday'?' · '+dayLabel(dailyNo()-1):'')+(ds?' · '+I18N.tr('Neuer Tag ab')+' '+ds:'');$('periodInfo').style.display='';
  const c=onlineCache[ck];
  if(c)drawOnline(c.d);else{$('scoresTable').innerHTML='';$('scoresEmpty').style.display='';$('scoresEmpty').textContent=I18N.tr('⏳ Bestenliste wird geladen …')}
  if(!c||Date.now()-c.t>30000){const my=++onlineReq;
    (sp==='yday'?loadYesterday():Games.top(k,sp,25)).then(d=>{onlineCache[ck]={t:Date.now(),d};if(my===onlineReq&&onlineOn())drawOnline(d)})
      .catch(()=>{if(my===onlineReq&&!c)renderLocal(I18N.tr('Weltweite Bestenliste gerade nicht erreichbar – hier die Ergebnisse auf diesem Gerät.'))})}}
function drawOnline(d){
  const me=Games.player,mid=me&&me.id,en=d&&d.entries||[],esc=escH;
  const row=(x,mine)=>{const r=x.rank|0,medal=r>0?(['🥇','🥈','🥉'][r-1]||r+'.'):'–',t=ScoreTag.dec(x.tag);
    const name=mine?(me&&me.name||x.name||playerName||'Spieler'):(x.name||'Spieler');
    return `<tr class="${mine?'me':''}"><td class="rank">${medal}</td><td>${esc(name)}${(m=>m?'<small class="sub">'+m+'</small>':'')(metaLine(t,t.cleared?t.cleared+' '+I18N.tr('gelöst'):ScoreTag.date(t),''))}</td><td class="r">${(+x.score||0).toLocaleString(LOC())}</td></tr>`};
  let h=en.map(x=>row(x,!!mid&&x.playerId===mid)).join('');
  const my=d&&d.me;if(my&&!en.some(x=>x.playerId===my.playerId))h+=(en.length?`<tr class="gap"><td colspan="3">⋯</td></tr>`:'')+row(my,true);
  // Platz ≤ 0: Google wertet den Eintrag nicht öffentlich (meist Play-Games-Profil nicht „für alle sichtbar“)
  if(my&&!((my.rank|0)>0))h+=`<tr class="gap"><td colspan="3"><small class="sub">${I18N.tr('Nur für dich sichtbar: Stell in der App „Google Play Spiele“ unter Profil → Einstellungen dein Profil auf „Für alle sichtbar“, dann erscheinst du in der weltweiten Liste.')}</small></td></tr>`;
  $('scoresTable').innerHTML=h;
  const sp=scoresTab!=='daily'?endlessSpan:scoresPeriod;
  $('scoresEmpty').style.display=h?'none':'';
  $('scoresEmpty').textContent=I18N.tr(sp==='yday'?'Gestern hat niemand das Tagesspiel gewertet.':sp==='day'?'Heute noch keine Einträge – hol dir Platz 1!':sp==='week'?'Diese Woche noch keine Einträge – hol dir Platz 1!':'Noch keine Einträge – hol dir Platz 1!')}
$('sizeTabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;scoresSize=+b.dataset.n;renderScores()};
const tag=x=>x.pid?`<small class="ptag">#${String(x.pid).replace(/-/g,'').slice(0,4).toUpperCase()}</small>`:'';
const escH=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// Zusatzzeile in der Bestenliste: Level · beste Combo · Züge · abgeräumte Steine · Datum
function metaLine(x,lvl,date){const en=I18N.lang==='en',p=[];
  if(lvl)p.push(lvl);
  if(x.chain>0)p.push(`<span class="cb">Combo ×${x.chain}</span>`);
  if(x.moves>0)p.push(`${x.moves} ${en?(x.moves===1?'move':'moves'):(x.moves===1?'Zug':'Züge')}`);
  if(x.time>0)p.push(fmtT(x.time*1000));
  if(date)p.push(date);return p.join(' · ')}
function renderScores(){
  $('tabEndless').classList.toggle('on',scoresTab==='endless');$('tabDaily').classList.toggle('on',scoresTab==='daily');$('tabClassic').classList.toggle('on',scoresTab==='classic');$('tabMine').classList.toggle('on',scoresTab==='mine');
  if(!FEATURES.blitz&&scoresTab==='endless')scoresTab='classic';$('tabEndless').style.display=FEATURES.blitz?'':'none';
  if(scoresTab==='endless'&&scoresSize===9)scoresSize=6;
  $('sizeTabs').style.display=scoresTab==='endless'||scoresTab==='classic'?'':'none';
  // „Gestern“ nur weltweit und nur, wenn die Wochentags-Listen eingerichtet sind
  const yd=onlineOn()&&Games.hasWd;$('pYday').style.display=yd?'':'none';if(!yd&&scoresPeriod==='yday')scoresPeriod='day';
  if(scoresTab==='mine'){renderMine();return}$('sizeTabs').querySelectorAll('button').forEach(b=>b.style.display=scoresTab==='classic'||['4','6'].includes(b.dataset.n)?'':'none');
  $('sizeTabs').querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.n===scoresSize));
  renderGamesBtn();
  if(onlineOn())renderOnline();else renderLocal()}
// ---------- Meine Tage: eigene Tagesspiele, Klassisch- und Blitz-Runden, Tag für Tag ----------
function myDays(){const days={},put=(k,x)=>{if(!k)return;(days[k]=days[k]||[]).push(x)};
  for(const x of scores.daily)put(dk(noDate(x.no)),{...x,t:'d'});
  for(const x of History.all())put(x.d,x);
  const ord={d:0,c:1,e:2};
  return Object.keys(days).sort().reverse().map(k=>({k,items:days[k].sort((a,b)=>a.t===b.t?b.score-a.score:ord[a.t]-ord[b.t])}))}
function renderMine(){
  $('periodTabs').style.display='none';$('gamesBoard').style.display='none';
  const list=myDays(),all=list.flatMap(d=>d.items),best=t=>all.filter(x=>x.t===t).reduce((a,x)=>Math.max(a,x.score),0),bd=best('d'),bc=best('c'),bf=best('f'),be=best('e');
  $('dailyStats').style.display='';
  $('dailyStats').innerHTML=`<div><b>${list.length}</b><small>Spieltage</small></div><div><b>${all.length}</b><small>Spiele</small></div><div><b>${bd.toLocaleString(LOC())}</b><small>Bestes Tagesspiel</small></div><div><b>${Math.max(bc,be).toLocaleString(LOC())}</b><small>${FEATURES.blitz?'Bestes Klassisch/Blitz':'Bestes Klassisch'}</small></div>`;
  $('periodInfo').textContent=I18N.tr('Deine Spiele, neueste zuerst');$('periodInfo').style.display='';
  const row=x=>{const top=x.score>0&&x.score===(x.t==='d'?bd:x.t==='c'?bc:x.t==='f'?bf:be);
    const what=x.t==='d'?'📅 '+I18N.tr('Tagesspiel'):x.t==='c'?'🧩 '+I18N.tr('Klassisch')+' '+x.size+'×'+x.size:x.t==='f'?'🎨 '+I18N.t('Farben {n}×{n}',{n:x.size}):'⚡ '+I18N.tr('Blitz')+' '+x.size+'×'+x.size;
    return `<tr class="${x===lastEntry?'me':''}"><td class="rank">${top?'🏆':''}</td><td>${what}<small class="sub">${metaLine(x,x.t==='e'&&x.level?x.level+' '+I18N.tr('gelöst'):'','')||'&nbsp;'}</small></td><td class="r">${x.score.toLocaleString(LOC())}</td></tr>`};
  $('scoresTable').innerHTML=list.slice(0,45).map(d=>`<tr class="dayhd"><td colspan="3">${dayLabel(noOfKey(d.k))}</td></tr>`+d.items.map(row).join('')).join('');
  $('scoresEmpty').style.display=list.length?'none':'';$('scoresEmpty').textContent=I18N.tr('Noch kein Spiel gespielt.')}
function renderLocal(note){
  const t=$('scoresTable'),esc=escH;
  $('periodTabs').style.display=scoresTab==='daily'?'':'none';
  $('periodTabs').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.p===scoresPeriod));
  $('sizeTabs').querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.n===scoresSize));
  renderGamesBtn();
  const today=dailyNo(),wk=weekOf(today);
  const dl=scores.daily.filter(x=>scoresPeriod==='day'?x.no===today:scoresPeriod==='week'?x.no>=wk&&x.no<wk+7:true);
  const list=(scoresTab!=='daily'?sizeList(scoresSize,scoresTab):dl).slice(0,TOP);
  $('dailyStats').style.display=scoresTab==='daily'?'':'none';
  if(scoresTab==='daily'&&scoresPeriod==='week'){const sum=dl.reduce((a,x)=>a+x.score,0),bst=dl.reduce((a,x)=>Math.max(a,x.score),0);
    $('dailyStats').innerHTML=`<div><b>${sum.toLocaleString(LOC())}</b><small>Wochensumme</small></div><div><b>${dl.length}/7</b><small>Tage</small></div><div><b>${bst.toLocaleString(LOC())}</b><small>Bester Tag</small></div>`}
  else if(scoresTab==='daily'){const st=dailyStats();
    $('dailyStats').innerHTML=`<div><b>${st.played}</b><small>Gespielt</small></div><div><b>${st.streak}🔥</b><small>Serie</small></div><div><b>${st.best.toLocaleString(LOC())}</b><small>Bester</small></div><div><b>${st.avg.toLocaleString(LOC())}</b><small>Schnitt</small></div>`}
  t.innerHTML=list.map((x,i)=>{const medal=['🥇','🥈','🥉'][i]||(i+1)+'.';
    return scoresTab!=='daily'
      ?`<tr class="${x===lastEntry?'me':''}"><td class="rank">${medal}</td><td>${esc(x.name)}${tag(x)}<small class="sub">${metaLine(x,x.cleared?x.cleared+' '+I18N.tr('gelöst'):'',esc(x.date))}</small></td><td class="r">${x.score.toLocaleString(LOC())}</td></tr>`
      :`<tr class="${x===lastEntry?'me':''}"><td class="rank">${medal}</td><td>${esc(x.name||playerName||'Spieler')}${tag(x)}<small class="sub">${metaLine(x,'',dayLabel(x.no))}</small></td><td class="r">${x.score.toLocaleString(LOC())}</td></tr>`}).join('');
  $('scoresEmpty').style.display=list.length?'none':'';
  $('scoresEmpty').textContent=scoresTab==='classic'?(scoresSize>100?`Noch keine Einträge auf 🎨 ${scoresSize-100}×${scoresSize-100} – spiel eine Runde Farben!`:`Noch keine Einträge auf ${scoresSize}×${scoresSize} – spiel eine Runde Klassisch!`):scoresTab==='endless'?`Noch keine Einträge auf ${scoresSize}×${scoresSize} – spiel eine Runde Blitz!`:scoresPeriod==='day'?'Heute noch nicht gespielt – das Tagesspiel wartet!':scoresPeriod==='week'?'Diese Woche noch kein Tagesspiel gespielt.':'Noch kein Tagesspiel gespielt.';
  $('periodInfo').textContent=scoresTab==='daily'?PERIOD_TXT[scoresPeriod]():'';$('periodInfo').style.display=scoresTab==='daily'?'':'none';
  if(note){$('periodInfo').textContent=note+(scoresTab==='daily'?' · '+PERIOD_TXT[scoresPeriod]():'');$('periodInfo').style.display=''}
}
function openScores(tab){
  scoresReturn=!$('overOv').classList.contains('hidden')?'over':!$('startOv').classList.contains('hidden')?'start':null;
  if(started&&!over){paused=true;started=false;scoresReturn='pause'}
  $('overOv').classList.add('hidden');$('startOv').classList.add('hidden');
  scoresTab=(tab==='level'||tab==='training'?(FEATURES.blitz?'endless':'classic'):tab)||scoresTab;scoresSize=mode==='classic'?boardKey():mode==='endless'?N:scoresTab==='classic'?(+settings.classicN||6):(+settings.size===6?6:4);renderScores();$('scoresOv').classList.remove('hidden')}
$('scoresBtn').onclick=()=>{if(busy||anim||document.querySelector('.overlay:not(.hidden)'))return;clockOff();openScores(mode==='level'?'endless':mode)};
$('overScoresBtn').onclick=()=>openScores(mode);
$('tabEndless').onclick=()=>{scoresTab='endless';renderScores()};
$('tabDaily').onclick=()=>{scoresTab='daily';renderScores()};
$('tabMine').onclick=()=>{scoresTab='mine';renderScores()};
$('tabClassic').onclick=()=>{scoresTab='classic';if(!CLASSIC_SIZES.includes(scoresSize)&&!(scoresSize>100))scoresSize=6;renderScores()};
$('closeScores').onclick=()=>{$('scoresOv').classList.add('hidden');
  if(scoresReturn==='over')$('overOv').classList.remove('hidden');else if(scoresReturn==='start'||scoresReturn==='pause')showMenu()};
// ← oben links (wie KIPPWERK): aus jedem Spiel zurück ins Hauptmenü – laufende Runde wird pausiert und kann fortgesetzt werden
$('helpBtn').onclick=()=>{if(busy||anim)return;if(over){if(!document.querySelector('.overlay:not(.hidden)')){started=false;showMenu()}return}
  if(started){paused=true;started=false}
  showMenu()};

initStreak();
applySettings();
newGame();showMenu();
setTimeout(()=>Reminder.schedule(),2000);
try{const A=AppPlugin();if(A)A.addListener('backButton',()=>handleBack())}catch(e){}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&started&&!over&&!adBusy){const go=()=>{if(busy)return setTimeout(go,200);pauseToMenu()};go()}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ST){const m=checkStreak();renderStreakChip();if(m&&!$('startOv').classList.contains('hidden'))showMenu()}});

// ---------- Unterstützen & weitere Apps (wie KIPPWERK, v3.0) ----------
const PLAY='https://play.google.com/store/apps/details?id=',DW_ID='de.daviddigital.drehwerk',DW_LIVE=false;   // DW_LIVE=true, sobald DREHWERK im Store ist
const MORE_APPS=[   // wie in KIPPWERK und FLUMM: Symbol, Name, Kurzbeschreibung, rechts der Status
  {n:'KIPPWERK',e:'🧱',c:'var(--c0)',d:'Das Kipp-Puzzle mit Kippi',id:'de.daviddigital.kippwerk'},
  {n:'FLUMM',e:'🟣',c:'var(--c4)',d:'Dein Hüpfball zum Pflegen',id:''},
  {n:'Frieda räumt auf',e:'🧹',c:'var(--c2)',d:'Zusammenfügen und Haus aufräumen',id:''}];
(function(){const box=$('moreApps');if(!box)return;
  box.innerHTML=MORE_APPS.map((a,i)=>`<${a.id?'a':'button'} class="set" data-app="${i}"${a.id?` href="${PLAY+a.id}" target="_blank" rel="noopener"`:''}><span class="si" style="--t:${a.c}">${a.e}</span><span class="st"><b>${a.n}</b><small>${a.d}</small></span>${a.id?'<span class="ok">Im Play Store</span>':'<span class="soon">Demnächst verfügbar</span>'}</${a.id?'a':'button'}>`).join('')+
    `<a class="set" href="https://play.google.com/store/apps/developer?id=david.digital" target="_blank" rel="noopener"><span class="si" style="--t:var(--c3)">📱</span><span class="st"><b>Alle Apps</b><small>david.digital im Play Store</small></span><span class="go">↗</span></a>`;
  box.addEventListener('click',e=>{const b=e.target.closest('button[data-app]');if(b)toast('⏳ '+MORE_APPS[+b.dataset.app].n+' – '+I18N.tr('Demnächst verfügbar'))})})();
if(DW_LIVE)$('rateSub').textContent=I18N.tr('Sterne im Play Store vergeben');
$('rateApp').onclick=()=>{if(!DW_LIVE){toast('⏳ '+I18N.tr('Bewerten geht, sobald DREHWERK im Play Store ist'));return}try{window.open(PLAY+DW_ID,'_blank')}catch(e){}};
$('shareApp').onclick=()=>{const txt=I18N.tr('Kennst du DREHWERK? Sudoku trifft Zauberwürfel – Reihen und Spalten drehen, bis alles passt:')+'\n'+(DW_LIVE?PLAY+DW_ID:'https://daviddigital-de.github.io/drehwerk/');
  try{const C=window.Capacitor,P=C&&C.isNativePlatform&&C.isNativePlatform()&&((C.Plugins&&C.Plugins.Share)||(C.registerPlugin&&C.registerPlugin('Share')));
    if(P){P.share({title:'DREHWERK',text:txt,dialogTitle:I18N.tr('Teilen')}).catch(()=>{});return}}catch(e){}
  if(navigator.share){navigator.share({text:txt}).catch(()=>{});return}
  try{navigator.clipboard.writeText(txt);toast(I18N.tr('Kopiert'))}catch(e){}};
$('tabFriends').onclick=()=>{try{Friends.open('rank')}catch(e){}};
