// ---------- Hauptmenü: 3×3-Schieberaster (wie das App-Symbol) ----------
// Neun Steine. Jede Reihe lässt sich seitwärts, jede Spalte hoch/runter schieben – ringförmig wie im Spielfeld.
// Der Stein im gerahmten Mittelfeld ist gewählt: antippen (oder ▶) startet ihn. Einen anderen Stein antippen schiebt ihn in die Mitte.
const Kreuz=(()=>{
  const cvK=$('crossCv'),k2=cvK.getContext('2d');
  const blitz=n=>()=>{settings.size=String(n);saveSettings();$('endlessBtn').click()};
  const blitzInfo=n=>{const b=bestFor(n);return`<b>${I18N.t('Blitz {n}×{n}',{n})}</b><small>${I18N.t('{m} Minuten – so viele Rätsel wie möglich',{m:BLITZ.secs/60})}</small><small>${b?I18N.t('Rekord {p}',{p:b.toLocaleString(LOC())}):I18N.tr('Rekord –')}</small>`};
  const trainInfo=()=>{const n=+settings.trainN||6;return`<b>${I18N.tr('Training')}</b><small>${I18N.tr('Ohne Zug-Limit, in Ruhe üben')}</small><small>${n}×${n} · ${I18N.tr(TRAIN.names[+settings.trainD||0])}</small>`};
  const TILES={
    daily:{icon:()=>String(noDate(dailyNo()).getDate()),name:'Tagesspiel',c:0,go:()=>$('dailyBtn').click(),info:'.hl[data-for="dailyBtn"]',btn:'▶ SPIELEN'},
    level:{icon:'★',name:'Etappen',c:1,go:()=>$('levelBtn').click(),info:'.hl[data-for="levelBtn"]',btn:'🗺 ZUR KARTE'},
    classic:{icon:'🧩',name:'Klassisch',c:3,lock:()=>!ClassicGate.open(),
      go:()=>{if(ClassicGate.open())return openClassic();try{localStorage.setItem('drehwerk_cl_was_locked','1')}catch(e){}toast('🔒 '+I18N.t('Klassisch wird nach Welt 1 der Etappen frei – noch {n} Etappen',{n:ClassicGate.left()}));try{sfx.bump()}catch(e){}},
      info:()=>{if(!ClassicGate.open())return`<b>🔒 ${I18N.tr('Klassisch')}</b><small>${I18N.tr('Sudoku und 🎨 Farben – frei nach Welt 1 der Etappen')}</small><small>${I18N.t('noch {n} Etappen',{n:ClassicGate.left()})}</small>`;const n=+settings.classicN||6,b=bestFor(n,'classic');return`<b>${I18N.tr('Klassisch')}</b><small>${I18N.tr('Ein Rätsel, ohne Zug-Limit, mit Punkten')}</small><small>${n}×${n} · ${b?I18N.t('Rekord {p}',{p:b.toLocaleString(LOC())}):I18N.tr('Rekord –')}</small>`},btn:'🧩 AUSWÄHLEN'},
    coll:{icon:'🎨',name:'Sammlung',c:6,go:()=>openCollection(),btn:'🎨 ÖFFNEN',dot:()=>{try{return CollSeen.fresh().length}catch(e){return 0}},
      info:()=>`<b>${I18N.tr('Sammlung')}</b><small>${I18N.tr('Designs, Zacki-Outfits und Abzeichen')}</small><small>${Unlocks.count()+Unlocks.countZ()} ${I18N.tr('freigeschaltet')} · 🏅 ${BADGES.filter(b=>Badges.has(b.id)).length}/${BADGES.length}</small>`},
    friends:{icon:'👥',name:'Freunde',c:4,go:()=>Friends.open(),btn:'👥 ÖFFNEN',dot:()=>{try{return Friends.pending()}catch(e){return 0}},
      info:()=>`<b>${I18N.tr('Freunde')}</b><small>${I18N.tr('Rangliste, Serien und Duelle')}</small><small>${(()=>{try{return Friends.summary()}catch(e){return''}})()}</small>`},
    tut:{icon:'🎓',name:'Einführung',c:7,go:()=>startTutorial(),btn:'🎓 STARTEN',
      info:()=>`<b>${I18N.tr('Einführung')}</b><small>${I18N.tr('Das Spiel in zwei Zügen lernen')}</small><small>${I18N.tr('jederzeit wiederholbar')}</small>`},
    train:{icon:'🎯',name:'Training',c:2,go:()=>openTraining(),info:trainInfo,btn:'🎯 AUSWÄHLEN'},
    b4:{grid:4,bolt:true,name:'Blitz 4×4',c:7,go:blitz(4),info:()=>blitzInfo(4),btn:'⚡ LOS'},
    b6:{grid:6,bolt:true,name:'Blitz 6×6',c:6,go:blitz(6),info:()=>blitzInfo(6),btn:'⚡ LOS'},
    scores:{icon:'🏆',name:'Bestenliste',c:4,go:()=>$('menuScores').click(),btn:'🏆 ÖFFNEN',
      info:()=>{const b=scores.endless.length+scores.classic.length+scores.daily.length;return`<b>${I18N.tr('Bestenliste')}</b><small>${I18N.tr(FEATURES.blitz?'Klassisch, Blitz & Tagesspiel':'Klassisch, Tagesspiel & Meine Tage')}</small><small>${b?I18N.t('{n} Einträge',{n:b}):I18N.tr('noch leer')}</small>`}},
    streak:{icon:'🔥',name:'Serie',c:5,go:()=>$('menuStreak').click(),btn:'🔥 ÖFFNEN',
      info:()=>{const c=ST?ST.cur:0;return`<b>${I18N.tr('Serie')}</b><small>${c?I18N.t('🔥 {n} Tage in Folge',{n:c}):I18N.tr('Spiel das Tagesspiel, um sie zu starten')}</small><small>${I18N.tr('Abzeichen & Designs')}</small>`}},
    settings:{icon:'⚙',name:'Optionen',c:8,go:()=>$('menuSettings').click(),btn:'⚙ ÖFFNEN',
      info:()=>`<b>${I18N.tr('Einstellungen')}</b><small>${I18N.tr('Ton, Vibration, Farben, Sprache')}</small><small>${I18N.tr('Profil & Daten')}</small>`},
    help:{icon:'?',name:'Hilfe',c:3,go:()=>$('menuHelp').click(),info:'.hl[data-for="menuHelp"]',btn:'📖 ÖFFNEN'}};
  if(!FEATURES.training)delete TILES.train;if(!FEATURES.blitz){delete TILES.b4;delete TILES.b6}
  const DEF=FEATURES.blitz?[['help','scores','classic'],['train','daily','level'],['b4','settings','b6']]:[['help','scores','streak'],['classic','daily','level'],['coll','settings','friends']];
  let G=DEF.map(r=>r.slice());
  try{const s=JSON.parse(localStorage.getItem('drehwerk_menu3')||'null');if(s&&![].concat(...s).includes('friends'))for(const r of s)for(let c=0;c<3;c++)if(r[c]==='tut')r[c]='friends';   // v3.0: Freunde statt Einführung (die ist in der Hilfe)
    const f=s&&[].concat(...s);
    if(f&&f.length===9&&new Set(f).size===9&&f.every(t=>TILES[t])&&f.includes('classic'))G=s}catch(e){}
  let KS=0,KC=0,kdrag=null,kanim=null,raf=0,lastTouch=performance.now(),nudge=null,queue=[];
  const save=()=>{try{localStorage.setItem('drehwerk_menu3',JSON.stringify(G))}catch(e){}};
  const center=()=>G[1][1];
  function size(){const r=cvK.getBoundingClientRect(),dpr=window.devicePixelRatio||1;KS=r.width||240;cvK.width=Math.round(KS*dpr);cvK.height=Math.round(KS*dpr);k2.setTransform(dpr,0,0,dpr,0,0);KC=KS/3}
  // Linie i ringförmig um k Felder schieben (t='r' Reihe nach rechts, t='c' Spalte nach unten)
  function shift(t,i,k){k=mod(k,3);if(!k)return;
    if(t==='r'){const r=G[i].slice();for(let x=0;x<3;x++)G[i][mod(x+k,3)]=r[x]}
    else{const c=G.map(r=>r[i]);for(let y=0;y<3;y++)G[mod(y+k,3)][i]=c[y]}
    save();info();sfx.turn(1);haptic('light');slid()}
  function slid(){try{localStorage.setItem('drehwerk_kreuz_ok','1')}catch(e){}$('crossHint').style.display='none'}
  function offOf(){
    if(kanim){const p=Math.min(1,(performance.now()-kanim.t0)/kanim.dur),e=1-Math.pow(1-p,3);return{t:kanim.t,i:kanim.i,off:kanim.from+(kanim.to-kanim.from)*e}}
    if(nudge){const p=(performance.now()-nudge.t0)/900;if(p>=1){nudge=null;return null}return{t:nudge.t,i:nudge.i,off:Math.sin(p*Math.PI*2)*.2*nudge.dir}}
    if(kdrag&&kdrag.axis)return{t:kdrag.axis,i:kdrag.i,off:kdrag.off};return null}
  function rrK(x,y,w,h,r){k2.beginPath();k2.moveTo(x+r,y);k2.arcTo(x+w,y,x+w,y+h,r);k2.arcTo(x+w,y+h,x,y+h,r);k2.arcTo(x,y+h,x,y,r);k2.arcTo(x,y,x+w,y,r);k2.closePath()}
  function tile(x,y,id){
    const T=TILES[id],gap=KC*.065,w=KC-2*gap,ox=x+gap,oy=y+gap,rad=w*.22,col0=COLS[T.c]||'#888';
    const SK=skinOf(),T0=SK.skin==='grooves'||SK.skin==='watch'?{...SK,skin:SK.skin==='watch'?'metal':'gloss',rad:.22}:SK;   // runde Designs: Menü-Steine eckig
    paintStone(k2,ox,oy,w,col0,T.c,T0);
    const ink=stoneInk(col0,T0),dark=lum(col0)<.45;k2.textAlign='center';k2.textBaseline='middle';
    if(T.grid){ // Blitz: Mini-Spielfeld in der jeweiligen Größe
      const n=T.grid,gw=w*.42,cs=gw/n,g0x=ox+(w-gw)/2,g0y=oy+w*.19;k2.fillStyle=ink;
      for(let r=0;r<n;r++)for(let c=0;c<n;c++){const pad=Math.max(.6,cs*.14);k2.fillRect(g0x+c*cs+pad,g0y+r*cs+pad,cs-2*pad,cs-2*pad)}
      if(T.bolt){k2.font=`700 ${Math.round(w*.24)}px system-ui,sans-serif`;k2.fillText('⚡',ox+w*.8,oy+w*.2)}}
    else{k2.font=`700 ${Math.round(w*.36)}px "Space Grotesk",system-ui,sans-serif`;k2.fillStyle=ink;k2.fillText(typeof T.icon==='function'?T.icon():T.icon,ox+w/2,oy+w*.41)}
    let lbl=I18N.tr(T.name).toUpperCase(),fs=Math.max(9,w*.125);k2.font=`700 ${fs}px "Space Grotesk",system-ui,sans-serif`;
    while(k2.measureText(lbl).width>w*.9&&fs>8){fs-=.5;k2.font=`700 ${fs}px "Space Grotesk",system-ui,sans-serif`}
    k2.fillStyle=ink;k2.globalAlpha=.9;k2.fillText(lbl,ox+w/2,oy+w*.8);k2.globalAlpha=1;
    if(T.lock&&T.lock()){k2.fillStyle='rgba(13,15,26,.55)';k2.beginPath();k2.roundRect?k2.roundRect(ox,oy,w,w,rad):k2.rect(ox,oy,w,w);k2.fill();
      k2.font=`${Math.round(w*.26)}px system-ui,sans-serif`;k2.fillText('🔒',ox+w-w*.2,oy+w*.2)}
    const n=T.dot?T.dot():0;if(n>0){const r=Math.max(8,w*.15),cx=ox+w-r*.55,cy=oy+r*.55;   // roter Punkt mit Anzahl (Neues)
      k2.fillStyle='#ff5d73';k2.beginPath();k2.arc(cx,cy,r,0,7);k2.fill();k2.strokeStyle='#fff';k2.lineWidth=1.5;k2.stroke();
      k2.fillStyle='#fff';k2.font=`700 ${Math.round(r*1.15)}px "Space Grotesk",sans-serif`;k2.fillText(n>9?'9+':String(n),cx,cy+.5)}
  }
  function draw(){
    if(!KS)size();const now=performance.now(),o=offOf(),cs=getComputedStyle(document.body);
    k2.clearRect(0,0,KS,KS);
    for(let r=0;r<3;r++)for(let c=0;c<3;c++){if(o&&((o.t==='r'&&o.i===r)||(o.t==='c'&&o.i===c)))continue;tile(c*KC,r*KC,G[r][c])}
    if(o){k2.save();k2.beginPath();   // gezogene Linie läuft ringförmig durch
      if(o.t==='r'){k2.rect(0,o.i*KC,KS,KC);k2.clip();for(let c=0;c<3;c++){const p=mod(c+o.off,3);tile(p*KC,o.i*KC,G[o.i][c]);if(p>2)tile((p-3)*KC,o.i*KC,G[o.i][c])}}
      else{k2.rect(o.i*KC,0,KC,KS);k2.clip();for(let r=0;r<3;r++){const p=mod(r+o.off,3);tile(o.i*KC,p*KC,G[r][o.i]);if(p>2)tile(o.i*KC,(p-3)*KC,G[r][o.i])}}
      k2.restore()}
    // Rahmen ums Mittelfeld = Auswahl; offenes Tagesspiel in der Mitte leuchtet
    const pulse=.5+.5*Math.sin(now/420),amber=(cs.getPropertyValue('--c1')||'#ffc145').trim(),glow=center()==='daily'&&$('dailyBtn').classList.contains('open');
    k2.strokeStyle='#fff';k2.lineWidth=3.5;k2.shadowColor=amber;k2.shadowBlur=glow?10+12*pulse:8;
    rrK(KC+1.5,KC+1.5,KC-3,KC-3,KC*.21);k2.stroke();k2.shadowBlur=0;
  }
  function loop(){
    raf=0;if($('startOv').classList.contains('hidden'))return;
    if(kanim&&performance.now()-kanim.t0>=kanim.dur){const a=kanim;kanim=null;a.done&&a.done();if(!kanim&&queue.length)queue.shift()()}
    // ohne Bedienung: alle paar Sekunden schiebt eine Linie kurz an, damit man sieht, dass es geht
    if(!kdrag&&!kanim&&!nudge&&performance.now()-lastTouch>7000){lastTouch=performance.now();nudge={t:Math.random()<.5?'r':'c',i:Math.floor(Math.random()*3),dir:Math.random()<.5?1:-1,t0:performance.now()}}
    draw();raf=requestAnimationFrame(loop)}
  function wake(){if(!raf)raf=requestAnimationFrame(loop)}
  function info(){
    const T=TILES[center()],box=$('crossInfo');
    if(typeof T.info==='function')box.innerHTML=T.info();
    else{const src=document.querySelector(T.info);box.innerHTML=src?src.innerHTML.replace(/ id="[^"]*"/g,''):''}
    box.style.setProperty('--c',`var(--c${T.c})`);$('crossGo').textContent=I18N.tr(T.btn);$('crossGo').style.setProperty('--c',`var(--c${T.c})`);
  }
  const animTo=(t,i,from,to,done,dur)=>{kanim={t,i,from,to,t0:performance.now(),dur:dur||140,done};wake()};
  // Stein an (r,c) in die Mitte holen: erst in die mittlere Spalte (Reihe schieben), dann in die Mitte (Spalte schieben)
  function bring(r,c,cb){
    const steps=[];if(c!==1)steps.push(['r',r,1-c]);if(r!==1)steps.push(['c',1,1-r]);
    const run=()=>{const s=steps.shift();if(!s)return;animTo(s[0],s[1],0,s[2],()=>{shift(s[0],s[1],s[2]);if(steps.length)queue.push(run);else if(cb)setTimeout(cb,120)},170)};run()}
  // ---------- Bedienung (wie im Spielfeld) ----------
  const pt=e=>{const r=cvK.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
  cvK.addEventListener('pointerdown',e=>{
    if(kanim||queue.length)return;const p=pt(e),c=Math.floor(p.x/KC),r=Math.floor(p.y/KC);
    if(r<0||c<0||r>2||c>2)return;
    try{cvK.setPointerCapture(e.pointerId)}catch(_){}
    kdrag={x:p.x,y:p.y,r,c,axis:null,i:0,off:0,id:e.pointerId};nudge=null;lastTouch=performance.now();wake()});
  cvK.addEventListener('pointermove',e=>{
    if(!kdrag||e.pointerId!==kdrag.id)return;const p=pt(e),dx=p.x-kdrag.x,dy=p.y-kdrag.y;
    if(!kdrag.axis){if(Math.hypot(dx,dy)<Math.max(8,KC*.12))return;kdrag.axis=Math.abs(dx)>=Math.abs(dy)?'r':'c';kdrag.i=kdrag.axis==='r'?kdrag.r:kdrag.c}
    const off=(kdrag.axis==='r'?dx:dy)/KC,prevT=Math.floor(kdrag.off*4);kdrag.off=off;if(Math.floor(off*4)!==prevT)sfx.gear(.8)});   // auch im Menü greifen die Zahnräder
  function end(e){
    if(!kdrag||e.pointerId!==kdrag.id)return;const d=kdrag;kdrag=null;lastTouch=performance.now();
    if(!d.axis){if(d.r===1&&d.c===1)TILES[center()].go();else{const id=G[d.r][d.c];bring(d.r,d.c,()=>{if(center()===id&&!$('startOv').classList.contains('hidden'))TILES[id].go()})}return}   // antippen: Stein rutscht in die Mitte und öffnet sich (v2.5: ein Tipp genügt)
    const to=Math.round(d.off);animTo(d.axis,d.i,d.off,to,()=>shift(d.axis,d.i,to))}
  cvK.addEventListener('pointerup',end);cvK.addEventListener('pointercancel',end);
  $('crossGo').onclick=()=>TILES[center()].go();
  // Tastatur im Menü: Pfeile schieben die mittlere Reihe/Spalte, Enter startet
  document.addEventListener('keydown',e=>{
    if($('startOv').classList.contains('hidden')||document.querySelectorAll('.overlay:not(.hidden)').length>1||e.target.tagName==='INPUT'||kanim)return;
    const m={ArrowLeft:['r',-1],ArrowRight:['r',1],ArrowUp:['c',-1],ArrowDown:['c',1]}[e.key];
    if(m){e.preventDefault();lastTouch=performance.now();animTo(m[0],1,0,m[1],()=>shift(m[0],1,m[1]))}
    else if(e.key==='Enter'&&e.target===document.body){e.preventDefault();TILES[center()].go()}});
  addEventListener('resize',()=>{KS=0;wake()});
  new MutationObserver(()=>{if(!$('startOv').classList.contains('hidden')){KS=0;readColors();info();wake()}}).observe($('startOv'),{attributes:true,attributeFilter:['class']});
  try{if(localStorage.getItem('drehwerk_kreuz_ok'))$('crossHint').style.display='none'}catch(e){}
  if(!$('startOv').classList.contains('hidden')){info();wake()}
  return{info,wake,draw:()=>{if(!$('startOv').classList.contains('hidden'))draw()},get center(){return center()},get grid(){return G.map(r=>r.slice())},shift,bring,TILES};
})();
