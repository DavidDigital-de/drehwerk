// ---------- Eingabe: Reihen/Spalten ziehen (ringförmig), Tastatur ----------
const overlayOpen=()=>!!document.querySelector('.overlay:not(.hidden)');
// Zug ausführen – im Tutorial nur der gezeigte Zug
function commitMove(m){
  if(tut&&!tutOk(m)){coachNudge();draw();return}
  doMove(m);
}
function ptIn(e){const r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
cv.addEventListener('pointerdown',e=>{
  if(!started||over||solved||busy||anim||overlayOpen())return;
  const p=ptIn(e),c=Math.floor((p.x-M)/cell),r=Math.floor((p.y-M)/cell);
  if(r<0||c<0||r>=N||c>=N)return;
  try{cv.setPointerCapture(e.pointerId)}catch(_){}
  drag={x:p.x,y:p.y,r,c,axis:null,i:0,off:0,id:e.pointerId};nudgeLine=null;lastAct=performance.now();
});
cv.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const p=ptIn(e),dx=p.x-drag.x,dy=p.y-drag.y;
  if(!drag.axis){
    if(Math.hypot(dx,dy)<Math.max(8,cell*.15))return;
    drag.axis=Math.abs(dx)>=Math.abs(dy)?'r':'c';drag.i=drag.axis==='r'?drag.r:drag.c;
    cv.classList.add('dragging');sel=null;clockOn();
  }
  const off=(drag.axis==='r'?dx:dy)/cell,prevT=Math.floor(drag.off*4);drag.off=off;
  const teeth=Math.floor(off*4);if(teeth!==prevT){const now=performance.now(),sp=Math.min(1,40/Math.max(8,now-(drag.lastT||0)));drag.lastT=now;sfx.gear(.55+.45*sp);if(Math.round(off)!==Math.round(off-(teeth-prevT)/4))haptic('light')}
  draw();
});
function endDrag(e){
  if(!drag||e.pointerId!==drag.id)return;
  const d=drag;cv.classList.remove('dragging');
  if(!d.axis){drag=null;sel={r:d.r,c:d.c};draw();return}
  const to=Math.round(d.off);
  anim={t:d.axis,i:d.i,from:d.off,to,t0:performance.now(),dur:110,done:()=>{const k=mod(to,N);if(k)commitMove({t:d.axis,i:d.i,k});else draw()}};
  drag=null;draw();
}
cv.addEventListener('pointerup',endDrag);
cv.addEventListener('pointercancel',endDrag);
document.addEventListener('keydown',e=>{
  if(!$('rescueOv').classList.contains('hidden'))return;
  if(!$('lvlOv').classList.contains('hidden')){if(e.key==='Enter'||e.key===' '){e.preventDefault();$('lvlMain').click()}else if(e.key==='Escape')$('lvlMap').click();return}
  if(!$('levelsOv').classList.contains('hidden')){if(e.key==='Escape')$('closeLevels').click();return}
  if(!$('settingsOv').classList.contains('hidden')){if(e.key==='Escape')$('closeSettings').click();return}
  if(!$('trainOv').classList.contains('hidden')){if(e.key==='Escape')$('trainBack').click();else if(e.key==='Enter')$('trainGo').click();return}
  if(!$('helpOv').classList.contains('hidden')){if(e.key==='Escape'||e.key==='Enter')$('closeHelp').click();return}
  if(!$('streakOv').classList.contains('hidden')){if(e.key==='Escape')closeStreak();return}
  if(e.target.tagName==='INPUT'){if(e.key==='Enter'){e.preventDefault();e.target.id==='setName'?e.target.blur():$('saveName').click()}return}
  if(!$('scoresOv').classList.contains('hidden')){if(e.key==='Escape')$('closeScores').click();return}
  if(!$('overOv').classList.contains('hidden')){if(e.key==='Enter'||e.key===' '){e.preventDefault();$('againBtn').click()}return}
  if(!$('startOv').classList.contains('hidden'))return;
  if(e.key==='Escape'&&started&&!over){e.preventDefault();handleBack();return}
  const k=e.key;
  if(k==='z'||k==='Z'||((e.ctrlKey||e.metaKey)&&k==='z')){e.preventDefault();undo();return}
  if(k==='h'||k==='H'){hintClicked();return}
  if(k==='r'||k==='R'){resetPuzzle();return}
  const dir={ArrowLeft:['r',-1],ArrowRight:['r',1],ArrowUp:['c',-1],ArrowDown:['c',1],a:['r',-1],d:['r',1],w:['c',-1],s:['c',1]}[k];
  if(!dir||!started||over||solved||busy||anim)return;
  e.preventDefault();
  if(!sel){sel={r:Math.floor(N/2),c:Math.floor(N/2)};draw();return}
  if(e.shiftKey){if(dir[0]==='r')sel.c=mod(sel.c+dir[1],N);else sel.r=mod(sel.r+dir[1],N);draw();return}   // Auswahl bewegen
  const t=dir[0],i=t==='r'?sel.r:sel.c,step=dir[1];
  if(tut&&!tutOk({t,i,k:step})){coachNudge();return}
  anim={t,i,from:0,to:step,t0:performance.now(),dur:110,done:()=>{if(t==='r')sel.c=mod(sel.c+step,N);else sel.r=mod(sel.r+step,N);commitMove({t,i,k:step})}};draw();
});
$('undoBtn').onclick=undo;$('resetBtn').onclick=resetPuzzle;$('hintBtn').onclick=hintClicked;
function start(m){mode=m;paused=false;['startOv','overOv','lvlOv','levelsOv'].forEach(i=>$(i).classList.add('hidden'));started=true;newGame();tone(660,.1,'triangle',.06);musicSync()}

function showMenu(){
  try{if(!ClassicGate.open())localStorage.setItem('drehwerk_cl_was_locked','1');ClassicGate.announce()}catch(e){}
  if(tut)endTut();
  setTimeout(musicSync,0);
  const done=loadDaily(),cur=ST?ST.cur:0,ds=dailySpec();
  // Tagesspiel
  $('dailyNoTxt').textContent=I18N.tr(dayLabel(dailyNo()))+' · '+I18N.tr(ds.label)+' · '+(ds.v==='color'?'🎨 '+I18N.tr('Farben')+' ':'')+ds.n+'×'+ds.n;
  $('dailyHint').textContent=done?`✓ ${done.score.toLocaleString(LOC())} Punkte · ${done.moves} Züge`:'offen bis '+dayStartTime();
  $('dailyBtn').classList.toggle('open',!done);
  // Level
  const un=unlocked(),all=!!LP[LEVELS.length],w=Math.ceil(Math.min(un,LEVELS.length)/10);
  $('levelTitle').textContent=all?'Etappen ✓':'Etappe '+stg(un);
  $('levelSub').textContent=(WORLDS[w-1]||'Welt '+w)+' · '+WORLD_N[w-1]+'×'+WORLD_N[w-1];$('levelStars').textContent='⭐ '+totalStars();
  $('levelBar').style.width=Math.max(3,Object.keys(LP).length/LEVELS.length*100)+'%';
  // Blitz
  const sz=+settings.size===6?6:4,bs=bestFor(sz);
  $('endlessSize').textContent=sz+'×'+sz;
  $('endlessSub').textContent=bs?'Rekord '+bs.toLocaleString(LOC()):'Rekord –';
  document.querySelectorAll('.seg[data-key="size"] button').forEach(b=>b.classList.toggle('on',b.dataset.v===String(settings.size)));
  // Serie, Pause, Fußzeile
  renderStreakChip();$('menuStreakNum').textContent=cur;$('menuStreak').className='streakchip'+(ST&&ST.last===todayKey()?' done':cur>0?' open':'');
  $('startOv').classList.toggle('paused',!!paused);$('resumeBtn').style.display=paused?'':'none';
  if(paused)$('resumeInfo').textContent=(mode==='daily'?`Tagesspiel ${dayLabel(dailyNo())} · ${used} Züge · Par ${par}`:mode==='level'?`Etappe ${stg(lvNo)} · noch ${movesLeft} Züge`:mode==='classic'?I18N.t('Klassisch {n}×{n}',{n:N})+` · ${used} Züge · Par ${par}`:mode==='training'?I18N.t('Training {n}×{n} · {d}',{n:N,d:I18N.tr(TRAIN.names[+settings.trainD||0])}):`Blitz ${N}×${N} · Rätsel ${level} · ${score.toLocaleString(LOC())} Punkte`);
  $('heroTag').textContent=paused?'Pause':'Drehen. Ordnen. Lösen.';
  if(paused)clockOff();
  $('privacyBtn').style.display=Ads.privacyRequired?'':'none';
  $('homeVer').textContent=(document.querySelector('footer')||{}).textContent?.split('·').slice(0,2).join('·').trim()||'';
  ['overOv','lvlOv','levelsOv','settingsOv','streakOv','friendsOv','profOv','custOv','loginOv','collOv'].forEach(i=>$(i).classList.add('hidden'));$('startOv').classList.remove('hidden');
  try{Cloud.onMenu()}catch(e){}
  try{Top5.refresh()}catch(e){}
  try{Awards.check()}catch(e){}
  try{Kreuz.info();Kreuz.wake()}catch(e){}   // Schiebe-Kreuz (Modul 27) zeigt die Daten des Steins in der Mitte
  try{renderAvatarChip();maybeShowLogin()}catch(e){}
  try{setTimeout(()=>{Friends.showNote();Friends.sync()},300)}catch(e){}   // Freunde: Hinweise & Abgleich (nur wenn Freunde schon genutzt)
}
$('dailyBtn').onclick=()=>start('daily');
$('endlessBtn').onclick=()=>start('endless');
$('resumeBtn').onclick=()=>{paused=false;started=true;$('startOv').classList.add('hidden');if(hist.length&&!solved)clockOn();layout();musicSync()};
$('againBtn').onclick=()=>{maybeInter();start(mode)};
$('menuBtn').onclick=()=>{maybeInter();started=false;showMenu()};
$('levelBtn').onclick=()=>{if(paused){paused=false}openLevels()};
$('lvGrid').onclick=e=>{const b=e.target.closest('.lvbtn');if(b&&!b.disabled)levelIntro(+b.dataset.n)};
$('closeLevels').onclick=()=>showMenu();
$('lvlMain').onclick=()=>lvlMainFn&&lvlMainFn();
$('lvlRetry').onclick=()=>{maybeInter();start('level')};
$('lvlMap').onclick=()=>{maybeInter();openLevels()};
// Einstellungen
let settingsReturn=null,resetArm={};
function renderSettings(){
  $('setName').value=playerName;$('pidText').textContent=shortId(playerId)+' '+myTag();
  $('themeName').textContent=I18N.tr(THEME_NAMES[settings.theme]||'Standard')+' · '+Unlocks.count()+'/'+REWARDS.length;$('verName').textContent='v'+APP_VER;
  $('remindRow').style.display=Reminder.native?'':'none';$('setRemind').checked=!!settings.remind;
  $('setZacki').checked=settings.zacki!==false;$('setSfxVol').value=settings.sfxVol;$('setMusicVol').value=settings.musicVol;volTxt();$('setTilt').checked=settings.tilt!==false;$('setNumbers').checked=settings.numbers;$('setMarks').checked=settings.marks;$('setNudge').checked=settings.nudge!==false;
  $('rowNumbers').classList.toggle('off',settings.palette==='mono');
  document.querySelectorAll('.seg[data-key]').forEach(sg=>sg.querySelectorAll('button').forEach(b=>b.classList.toggle('on',settings[sg.dataset.key]===b.dataset.v)));
  $('privacyBtn2').style.display=Ads.privacyRequired?'':'none';
  renderGamesRow();
  $('resetScores').textContent='🏆 Bestenliste löschen';$('resetLevels').textContent='🗺 Etappen-Fortschritt löschen';$('resetFriends').textContent='👥 Freunde-Daten löschen';resetArm={};
}
function openSettings(from){
  settingsReturn=from;
  if(from==='play'){paused=true;started=false}
  renderSettings();['startOv','overOv'].forEach(i=>$(i).classList.add('hidden'));$('settingsOv').classList.remove('hidden');
}
function volTxt(){$('sfxVolTxt').textContent=settings.sfxVol?settings.sfxVol+' %':I18N.tr('Aus');$('musicVolTxt').textContent=settings.musicVol?settings.musicVol+' %':I18N.tr('Aus')}
$('setSfxVol').oninput=e=>{settings.sfxVol=+e.target.value;settings.sound=settings.sfxVol>0;volTxt()};
$('setSfxVol').onchange=()=>{saveSettings();applySettings();tone(660,.1,'triangle',.06)};
$('setMusicVol').oninput=e=>{settings.musicVol=+e.target.value;settings.music=settings.musicVol>0;volTxt();settings.musicVol>0?(Music.playing?Music.volume():Music.start()):Music.stop()};
$('setMusicVol').onchange=()=>saveSettings();
$('setTilt').onchange=e=>{settings.tilt=e.target.checked;saveSettings();Tilt.wake()};
$('vibeTest').onclick=testVibration;
$('gamesTest').onclick=async()=>{const o=$('gamesDiag');o.textContent='…';try{o.textContent=await Games.diag()}catch(e){o.textContent='⚠ '+(e&&e.message||e)}renderGamesRow()};
$('setNumbers').onchange=e=>{settings.numbers=e.target.checked;saveSettings();applySettings()};
$('setMarks').onchange=e=>{settings.marks=e.target.checked;saveSettings();applySettings()};
$('setNudge').onchange=e=>{settings.nudge=e.target.checked;saveSettings()};
$('setZacki').onchange=e=>{settings.zacki=e.target.checked;saveSettings();if(!settings.zacki)Fly.away(true)};
document.querySelectorAll('.seg').forEach(sg=>sg.onclick=e=>{const b=e.target.closest('button');if(!b)return;
  settings[sg.dataset.key]=b.dataset.v;saveSettings();applySettings();renderSettings();
  if(sg.dataset.key==='size'&&!$('startOv').classList.contains('hidden'))showMenu();
  if(sg.dataset.key==='lang')applyLang();
  if(sg.dataset.key==='palette'){$('rowNumbers').classList.toggle('off',settings.palette==='mono');renderSettings()}
  if(sg.dataset.key==='vibe')haptic('heavy')});
function applyLang(boot){
  if(!boot)I18N.setLang(I18N.resolve(settings.lang));
  const en=I18N.lang==='en';
  document.querySelectorAll('a[href^="datenschutz"],a[href^="privacy"]').forEach(a=>a.href=en?'privacy.html':'datenschutz.html');
  document.querySelectorAll('a[href^="impressum"],a[href^="legal-notice"]').forEach(a=>a.href=en?'legal-notice.html':'impressum.html');
  if(boot)return;
  try{render()}catch(e){}try{renderStreakChip()}catch(e){}
  try{if(!$('startOv').classList.contains('hidden'))showMenu()}catch(e){}}
function armReset(id,label,fn){
  if(resetArm[id]){fn();$(id).textContent='✓ Gelöscht';resetArm[id]=false;return}
  resetArm[id]=true;$(id).textContent='⚠ Wirklich? Nochmal tippen';
  setTimeout(()=>{if(resetArm[id]){resetArm[id]=false;$(id).textContent=label}},3000)}
$('resetScores').onclick=()=>armReset('resetScores','🏆 Bestenliste löschen',()=>{scores={endless:[],classic:[],daily:[]};saveScores();best=0;try{render()}catch(e){}});
$('resetLevels').onclick=()=>armReset('resetLevels','🗺 Etappen-Fortschritt löschen',()=>{LP={};saveLP()});
$('resetFriends').onclick=()=>armReset('resetFriends','👥 Freunde-Daten löschen',()=>{try{Friends.wipe()}catch(e){}});
$('setProfile').onclick=()=>{$('settingsOv').classList.add('hidden');openProfile()};
$('privacyBtn2').onclick=()=>Ads.privacy();
function renderGamesRow(){$('gamesRow').style.display=Games.available?'':'none';$('gamesDiagRow').style.display=Games.available?'':'none';
  $('gamesName').textContent='🎮 '+Games.label;$('gamesState').textContent=Games.signedIn?('✓ angemeldet'+(Games.savesOn?' · ☁ '+(Cloud.last||'…'):'')):'Anmelden'}
$('gamesRow').onclick=async()=>{if(Games.signedIn){Games.show(null);return}$('gamesState').textContent='⏳';await Games.signIn();renderGamesRow()};
// Angemeldet bei Play Games: Spielername kommt aus dem Google-Profil (Feld gesperrt)
function applyGoogleName(){const g=Games.signedIn&&Games.player&&Games.player.name,inp=$('setName');
  inp.readOnly=!!g;inp.title=g?I18N.tr('Name aus deinem Google Play Games-Profil'):'';
  if(g&&g!==playerName){playerName=g.slice(0,24);try{localStorage.setItem('drehwerk_name',playerName);localStorage.setItem('drehwerk_name_at',String(Date.now()))}catch(e){}}
  if(g)inp.value=playerName}
Games.onChange=()=>{try{applyGoogleName();renderGamesRow();renderGamesBtn();if(!$('scoresOv').classList.contains('hidden'))renderScores();if(!$('startOv').classList.contains('hidden'))Top5.refresh()}catch(e){}};
$('setName').onchange=e=>{if(e.target.readOnly)return;const n=e.target.value.trim().slice(0,12);if(!n)return;playerName=n;try{localStorage.setItem('drehwerk_name',n);localStorage.setItem('drehwerk_name_at',String(Date.now()))}catch(x){}
  for(const l of [scores.endless,scores.daily])for(const x of l)if(x.pid===playerId)x.name=n;saveScores()};
$('pidRow').onclick=async()=>{try{await navigator.clipboard.writeText(playerId);$('pidText').textContent='✓ kopiert'}catch(e){$('pidText').textContent=playerId}
  setTimeout(()=>$('pidText').textContent=shortId(playerId)+' '+myTag(),1800)};
$('closeSettings').onclick=()=>{$('settingsOv').classList.add('hidden');
  if(settingsReturn==='play'){paused=false;started=true;if(hist.length&&!solved)clockOn();draw()}else showMenu()};
$('settingsBtn').onclick=()=>{if(busy||over||anim||document.querySelector('.overlay:not(.hidden)'))return;clockOff();openSettings('play')};
$('menuSettings').onclick=()=>openSettings('menu');
$('streakBtn').onclick=()=>{if(busy||!$('rescueOv').classList.contains('hidden'))return;openStreak()};
$('closeStreak').onclick=closeStreak;
$('menuStreak').onclick=()=>openStreak();

$('stkPlay').onclick=()=>{$('streakOv').classList.add('hidden');start('daily')};
$('stkMs').onclick=e=>{const b=e.target.closest('.ms');if(!b||b.disabled)return;if(b.dataset.coll){openCollection();return}setTheme(b.dataset.th);renderStreak()};
$('stkAd').onclick=async()=>{const b=$('stkAd');b.disabled=true;b.textContent='VIDEO LÄDT …';const ok=await Ads.showReward();b.disabled=false;b.textContent='🎬 SCHUTZ PER VIDEO HOLEN';
  if(ok&&ST.shields<MAX_SHIELDS){ST.shields++;ST.adDay=todayKey();saveStreak();toast('🛡 Serienschutz erhalten!')}renderStreak()};
$('overOv').addEventListener('click',e=>{const b=e.target.closest('#applyMsTheme');if(b){setTheme(b.dataset.th);b.textContent='✓ angewendet'}});
$('setTheme').onclick=()=>openCollection();
$('setRemind').onchange=async e=>{if(e.target.checked){const ok=await Reminder.enable();settings.remind=ok;e.target.checked=ok;if(!ok)toast('Benachrichtigungen sind für DREHWERK nicht erlaubt (Handy-Einstellungen).')}else settings.remind=false;
  saveSettings();Reminder.schedule()};

// ---------- 🎯 Training / 🧩 Klassisch: Auswahlfenster (Größe, ggf. Schwierigkeit) ----------
let pickMode='training';
function trainParInfo(){const cl=pickMode==='classic';
  $('pickTitle').textContent=I18N.tr(cl?'🧩 KLASSISCH':'🎯 TRAINING');
  $('pickText').textContent=I18N.tr(cl?'Ein Rätsel ohne Zug-Limit – gewertet wie im Tagesspiel: wenige Züge, schnell, ohne Tipps. Mit Bestenliste je Größe.':'Ohne Zug-Limit und ohne Wertung – zum Üben in Ruhe. Nach jedem gelösten Rätsel kommt sofort das nächste.');
  // v3.12: Klassisch-Auswahl als Karten – Spielart mit Vorschau, Feldgrößen mit Mini-Feld, Par, Zielzeit, Rekord bzw. Freischalt-Fortschritt
  $('clPick').style.display=cl?'':'none';$('rowClassicN').style.display=$('rowClassicV').style.display='none';$('rowTrainN').style.display=$('rowTrainD').style.display=cl?'none':'';
  if(cl){const col=settings.classicV==='color',v=col?'color':'sudoku',key=col?'classicCN':'classicN';
    if(!SizeLock.open(+settings[key],v)){settings[key]=String(SizeLock.best(v));saveSettings()}
    const cur=+settings[key]||6;
    const vc=(id,t,d)=>`<button class="vcard${settings.classicV===id||(id==='sudoku'&&!col)?' on':''}" data-cv="${id}">${miniBoard(4,id==='color',58)}<b>${t}</b><small>${I18N.tr(d)}</small></button>`;
    const sc=s=>{const o=SizeLock.open(s,v),pv=SizeLock.prev(s),b=bestFor(col?100+s:s,'classic');
      if(!o){const k=SizeLock.count(pv,v),pvOpen=SizeLock.open(pv,v);
        return`<button class="scard lock" data-cn="${s}">${miniBoard(s,col,46)}<b>🔒 ${s}×${s}</b><small>${pvOpen?I18N.t('{k} / {m} × {p}×{p} gelöst',{k:Math.min(k,SIZE_NEED),m:SIZE_NEED,p:pv}):I18N.t('erst {p}×{p} freischalten',{p:pv})}</small><i class="pbar"><i style="width:${pvOpen?Math.min(100,k/SIZE_NEED*100):0}%"></i></i></button>`}
      return`<button class="scard${s===cur?' on':''}" data-cn="${s}">${miniBoard(s,col,46)}<b>${s}×${s}</b><small>Par ${CLASSIC.par[s]} · ⏱ ${fmtT((TIME_GOAL[s]||60)*1000)}</small><em>${b?'🏆 '+b.toLocaleString(LOC()):I18N.tr('noch kein Rekord')}</em></button>`};
    $('clPick').innerHTML=`<div class="clp-v">${vc('sudoku','🧩 Sudoku','Jede Zahl einmal je Reihe, Spalte und Block')}${vc('color','🎨 Farben','Jeder Block einfarbig – wie ein Zauberwürfel')}</div>`+
      `<div class="clp-h">${I18N.tr('Feldgröße')}</div><div class="clp-s">${CLASSIC_SIZES.map(sc).join('')}</div>`+
      `<p class="clp-i">${I18N.tr('Wertung: wenige Züge, schnell (Zielzeit je Größe), ohne Tipps. 🔀 mischt im Spiel ein neues Rätsel.')}</p>`}
  else{const n=+settings.trainN||6,d=+settings.trainD||0;$('trainParTxt').textContent=I18N.t('Par {p} · {n}×{n}',{p:TRAIN.par[n][d],n})}
  document.querySelectorAll('#trainOv .seg[data-key]').forEach(sg=>sg.querySelectorAll('button').forEach(b=>b.classList.toggle('on',String(settings[sg.dataset.key])===b.dataset.v)))}
// Mini-Spielfeld als SVG (Vorschau in der Auswahl): Sudoku = Zahlenfarben im gültigen Muster, Farben = jeder Block eine Farbe
function miniBoard(n,color,px){const R=regMap(n,0),[br,bc]=BOX[n]||[1,n],c=px/n;let o='';
  for(let r=0;r<n;r++)for(let k=0;k<n;k++){const v=color?R[r][k]:(bc*(r%br)+Math.floor(r/br)+k)%n;
    o+=`<rect x="${(k*c+.6).toFixed(1)}" y="${(r*c+.6).toFixed(1)}" width="${(c-1.2).toFixed(1)}" height="${(c-1.2).toFixed(1)}" rx="${(c*.22).toFixed(1)}" style="fill:var(--c${v%9})"/>`}
  let ln='';if(br>1)for(let i=1;i<n/br;i++)ln+=`<line x1="0" x2="${px}" y1="${i*br*c}" y2="${i*br*c}"/>`;for(let i=1;i<n/bc;i++)ln+=`<line y1="0" y2="${px}" x1="${i*bc*c}" x2="${i*bc*c}"/>`;
  return`<svg class="mini" width="${px}" height="${px}" viewBox="0 0 ${px} ${px}" aria-hidden="true">${o}<g style="stroke:var(--bg);stroke-width:2">${ln}</g></svg>`}
$('clPick').addEventListener('click',e=>{const v=e.target.closest('[data-cv]'),z=e.target.closest('[data-cn]');
  if(v){settings.classicV=v.dataset.cv;saveSettings();try{sfx.tap&&sfx.tap()}catch(x){}trainParInfo();return}
  if(z){const s=+z.dataset.cn,col=settings.classicV==='color',vv=col?'color':'sudoku';
    if(z.classList.contains('lock')){const pv=SizeLock.prev(s);toast('🔒 '+(SizeLock.open(pv,vv)?I18N.t('Löse noch {k}× Klassisch {m}×{m}, dann ist {n}×{n} frei',{k:SizeLock.need(s,vv),m:pv,n:s}):I18N.t('Schalte zuerst {m}×{m} frei',{m:pv})));return}
    settings[col?'classicCN':'classicN']=String(s);saveSettings();trainParInfo()}});
function openPick(m){pickMode=m;trainParInfo();$('startOv').classList.add('hidden');$('trainOv').classList.remove('hidden')}
const openTraining=()=>openPick('training'),openClassic=()=>openPick('classic');
document.querySelectorAll('#trainOv .seg').forEach(sg=>sg.addEventListener('click',()=>setTimeout(trainParInfo,0)));
// gesperrte Größe: nur Hinweis, keine Auswahl (fängt den Klick vor dem allgemeinen .seg-Handler ab)
$('trainOv').addEventListener('click',e=>{const b=e.target.closest('#classicSizes button.lock');if(!b)return;e.stopPropagation();e.preventDefault();
  const s=+b.dataset.v,v=settings.classicV==='color'?'color':'sudoku',pv=SizeLock.prev(s);toast('🔒 '+(SizeLock.open(pv,v)?I18N.t('Löse noch {k}× Klassisch {m}×{m}, dann ist {n}×{n} frei',{k:SizeLock.need(s,v),m:pv,n:s}):I18N.t('Schalte zuerst {m}×{m} frei',{m:pv})));try{sfx.err&&sfx.err()}catch(x){}},true);
$('trainGo').onclick=()=>{$('trainOv').classList.add('hidden');start(pickMode)};
$('trainBack').onclick=()=>{$('trainOv').classList.add('hidden');showMenu()};
