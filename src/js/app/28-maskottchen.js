// ---------- Maskottchen: Zacki, das Zahnrad ----------
// Ein kleines Zahnrad mit Gesicht. Im Menü sitzt es über dem Raster und schaut zu; im Spiel rollt es ab und zu herein,
// setzt sich auf eine Kante (Info-Boxen, Fußzeile, neben dem Spielfeld) – nie auf das Spielfeld. Es dreht sich mit,
// wenn du eine Linie drehst, freut sich über fertige Reihen und Combos, zittert bei Gefahr. Abschaltbar in ⚙.
const Fly=(()=>{
  let zs=(Date.now()^0x2545f491)>>>0;const zr=()=>(zs=(Math.imul(zs,1664525)+1013904223)>>>0)/4294967296;   // eigener Zufall
  const el=$('zacki'),bub=$('zackiBubble'),body=el.querySelector('.z-gear'),pup=el.querySelector('.z-pupils'),mouth=el.querySelector('.z-mouth');
  const W=56,MOUTH={happy:'M23 34q5 4 10 0',big:'M22 33q6 7 12 0z',sad:'M23 36q5-4 10 0',oh:'M26.2 34.5a1.8 2.2 0 1 0 3.6 0a1.8 2.2 0 1 0-3.6 0'};
  let curScene=null,x=-90,y=200,rot=0,state='away',raf=0,sitT=0,nextVisit=Date.now()+1200,lastSc=null,lastReact=0,bubT=0,last=null;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const enabled=()=>settings.zacki!==false&&!reduce&&!tut;
  function scene(){const ov=[...document.querySelectorAll('.overlay')].filter(o=>!o.classList.contains('hidden'));
    if(!ov.length)return !over?'game':null;return ov.length===1&&ov[0].id==='startOv'?'menu':null}
  const vis=sel=>[...document.querySelectorAll(sel)].map(e=>e.getBoundingClientRect()).filter(r=>r.width>0&&r.height>0);
  const hit=(a,b,m=3)=>a.x<b.right-m&&a.x+W>b.left+m&&a.y<b.bottom-m&&a.y+W>b.top+m;
  // Sitzplätze: Menü = über dem Raster; Spiel = auf Oberkanten der Info-Boxen/Fußzeile oder neben dem Spielfeld
  function perches(sc){
    if(sc==='menu'){const r=$('crossCv').getBoundingClientRect();if(!r.width)return[];return[{x:r.left+r.width*(.2+zr()*.6)-W/2,y:r.top-W-4}]}
    const solid=vis('header .icon-btn,header .chip,#hud .stat,#board,.ib-box,#coach,.tools,.banner'),pts=[];
    vis('.ib-box,footer').forEach(r=>{for(let f=.1;f<=.9;f+=.2){const p={x:r.left+r.width*f-W/2,y:r.top-W+3};
      if(p.x>=4&&p.x+W<=innerWidth-4&&p.y>4&&!solid.some(o=>o!==r&&hit(p,o)))pts.push(p)}});
    vis('#board').forEach(r=>{[{x:r.left-W-10,y:r.bottom-W},{x:r.right+10,y:r.bottom-W}].forEach(p=>{if(p.x>=4&&p.x+W<=innerWidth-4&&!solid.some(o=>hit(p,o)))pts.push(p)})});
    return pts.filter(p=>!last||Math.hypot(p.x-last.x,p.y-last.y)>40)}
  const put=()=>{el.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;body.style.transform=`rotate(${rot.toFixed(1)}deg)`};
  function look(tx,ty){const dx=tx-(x+W/2),dy=ty-(y+W/2),d=Math.hypot(dx,dy)||1;pup.style.transform=`translate(${(dx/d*1.6).toFixed(2)}px,${(dy/d*1.4).toFixed(2)}px)`}
  function face(m){mouth.setAttribute('d',MOUTH[m]||MOUTH.happy)}
  function say(t,ms=1600){bub.textContent=I18N.tr(t);bub.classList.add('on');clearTimeout(bubT);bubT=setTimeout(()=>bub.classList.remove('on'),ms)}
  // rollen/hüpfen: Bogen, dabei dreht sich das Zahnrad passend zur Strecke (Abrollen)
  function rollTo(tx,ty,done){
    el.classList.remove('hidden');state='roll';const x0=x,y0=y,dist=Math.hypot(tx-x0,ty-y0),dur=Math.min(1600,Math.max(500,dist/0.5)),hop=Math.min(90,30+Math.abs(ty-y0)*.4);
    const r0=rot,t0=performance.now();cancelAnimationFrame(raf);
    const step=now=>{const k=Math.min(1,(now-t0)/dur),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
      x=x0+(tx-x0)*e;y=y0+(ty-y0)*e-Math.sin(e*Math.PI)*hop;rot=r0+(x-x0)/(W/2)*57.3;put();
      if(k<1)raf=requestAnimationFrame(step);else{raf=0;state='sit';done&&done()}};
    raf=requestAnimationFrame(step)}
  function land(){
    const sc=scene();if(!sc||!enabled())return away(true);
    const ps=perches(sc);if(!ps.length)return away();
    const p=ps[Math.floor(zr()*ps.length)];last=p;curScene=sc;el.classList.toggle('top',sc==='menu');
    rollTo(p.x,p.y,()=>{face('happy');if(pendMirror!==null&&sc==='menu'){const id=pendMirror;pendMirror=null;setTimeout(()=>mirror(id),300)}const b=sc==='menu'?$('crossCv').getBoundingClientRect():boardEl.getBoundingClientRect();look(b.left+b.width/2,b.top+b.height/2);
      if(sc==='menu'&&zr()<.45+mood*.04)say(greet(),2200);else if(sc==='game'&&night()&&zr()<.25)say('Gähn …');
      clearTimeout(sitT);sitT=setTimeout(()=>scene()==='menu'?land():zr()<.5?land():away(),sc==='menu'?9000+zr()*6000:12000+zr()*8000)})}
  function enter(){const fromLeft=zr()<.5;x=fromLeft?-W-20:innerWidth+20;y=Math.max(60,innerHeight*.35);put();land()}
  function away(now){
    clearTimeout(sitT);nextVisit=Date.now()+(scene()==='menu'?2500:15000)+zr()*10000;
    if(state==='away')return;
    if(now){cancelAnimationFrame(raf);raf=0;state='away';el.classList.add('hidden');return}
    const right=x>innerWidth/2;rollTo(right?innerWidth+30:-W-30,y,()=>{state='away';el.classList.add('hidden')})}
  // Reaktionen
  const SAY={unit:['Klick!','Passt!','Rastet ein!'],combo:['Klick-klack!','Läuft rund!','Zahn um Zahn!'],ultra:['Volle Umdrehung!','Wahnsinn!'],
    win:['Rund gelaufen!','Geschafft!','Tick, tack, gelöst!'],record:['Neuer Rekord!'],danger:['Knapp …','Jetzt genau!'],over:['Nochmal?','Fast!'],level:['Weiter!']};
  function react(kind){
    if(!enabled())return;const now=Date.now();
    if(state==='away'){if(['win','record','ultra','combo'].includes(kind)&&scene()){enter();setTimeout(()=>react(kind),1300)}return}
    if(state!=='sit'||now-lastReact<700)return;lastReact=now;
    const L=SAY[kind];if(L)say(L[Math.floor(zr()*L.length)]);
    el.classList.remove('jump','shake','spin');void el.offsetWidth;
    if(kind==='danger'){face('oh');el.classList.add('shake')}
    else if(kind==='over'){face('sad')}
    else if(kind==='record'){dance();moodUp(2)}
    else{face(kind==='unit'?'happy':'big');el.classList.add(kind==='win'||kind==='ultra'?'spin':'jump');if(kind==='win'||kind==='ultra'){sparks('✨',2);moodUp(1)}}
    setTimeout(()=>{if(state==='sit')face('happy')},1800)}
  // eine Linie wird gedreht: Zacki dreht sich ein Stück mit (wie ein eingreifendes Zahnrad)
  function onMove(dir){if(state!=='sit')return;const t0=performance.now(),r0=rot,d=(dir>0?1:-1)*36;
    const st=now=>{const k=Math.min(1,(now-t0)/260);rot=r0+d*(1-Math.pow(1-k,3));put();if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)}
  // ---------- v3.3: mehr Zacki ----------
  const pick=a=>a[Math.floor(zr()*a.length)];
  const hour=()=>new Date().getHours(),night=()=>hour()>=22||hour()<5,morning=()=>hour()>=5&&hour()<10;
  function anim(c,ms){el.classList.remove('jump','shake','spin','dance','dizzy','pet');void el.offsetWidth;el.classList.add(c);if(ms)setTimeout(()=>el.classList.remove(c),ms)}
  // kleine Herzen/Funken über Zacki
  function sparks(ch,n){for(let i=0;i<n;i++){const s=document.createElement('i');s.className='z-spark';s.textContent=ch;
      s.style.cssText=`left:${(x+W/2-8+(zr()-.5)*30).toFixed(0)}px;top:${(y+6).toFixed(0)}px;--dx:${((zr()-.5)*50).toFixed(0)}px;animation-delay:${i*90}ms`;
      document.body.appendChild(s);setTimeout(()=>s.remove(),1500+i*90)}}
  // Begrüßung im Menü je nach Tageszeit, Serie und Anlass
  function greet(){const st=(typeof ST!=='undefined'&&ST)?ST.cur||0:0,done=(()=>{try{return!!loadDaily()}catch(e){return true}})();
    if(night()){face('oh');return pick(['Gähn … noch eine Runde?','Schon spät … ich bin müde 😴','Psst – alle schlafen schon.'])}
    if(morning())return pick(['Guten Morgen! ☕','Frisch geölt in den Tag!','Morgens dreht es sich am besten.']);
    if(!done)return pick(['Das neue Tagesrätsel wartet!','Heute schon gedreht?','Tagesrätsel? Ich bin bereit!']);
    if(st>=3&&zr()<.5)return I18N.t('🔥 {n} Tage am Stück – stark!',{n:st});
    return pick(['Dreh mal!','Na, eine Runde?','Klick-klack!','Ich hab Lust auf ein Rätsel.'])}
  // Antippen: kichern, drehen; schnell hintereinander = schwindelig. Über Zacki wischen = streicheln.
  let taps=[],pd=null,petted=0;
  const zin=el.querySelector('.z-in');
  zin.addEventListener('pointerdown',e=>{if(state!=='sit')return;e.stopPropagation();e.preventDefault();pd={x:e.clientX,y:e.clientY,d:0,t:Date.now()};try{zin.setPointerCapture(e.pointerId)}catch(x){}});
  zin.addEventListener('pointermove',e=>{if(!pd)return;pd.d+=Math.hypot(e.clientX-pd.x,e.clientY-pd.y);pd.x=e.clientX;pd.y=e.clientY;
    if(pd.d>60&&Date.now()-petted>1200){petted=Date.now();face('big');anim('pet',900);sparks('💛',3);say(pick(['Surrr … schön!','Hihi, das kitzelt!','Mehr davon!']));haptic('light');moodUp(2)}});
  zin.addEventListener('pointerup',e=>{if(!pd)return;const tap=pd.d<15&&Date.now()-pd.t<400;pd=null;e.stopPropagation();if(!tap)return;
    const now=Date.now();taps=taps.filter(t=>now-t<1800);taps.push(now);clearTimeout(sitT);sitT=setTimeout(()=>scene()==='menu'?land():away(),14000);
    if(taps.length>=5){taps=[];face('oh');anim('dizzy',1600);say(pick(['Mir ist schwindelig! 😵','Nicht so schnell drehen!','Uiuiui …']));haptic('heavy');try{sfx.combo(2)}catch(x){}setTimeout(()=>face('happy'),1700);return}
    face('big');anim(taps.length%2?'jump':'spin',900);try{sfx.unit(1)}catch(x){}haptic('light');moodUp(1);
    say(pick(['Hihi!','Hallo du!','Klick!','Ich bin Zacki!','Noch ein Rätsel?','Zahnrad-High-Five! ✋']));setTimeout(()=>{if(state==='sit')face('happy')},1200)});
  zin.addEventListener('pointercancel',()=>pd=null);
  // Stimmung: steigt durch Antippen, Streicheln, Combos, Siege; sinkt langsam. Hohe Stimmung = mehr Hüpfer und Sprüche
  let mood=+(localStorage.getItem('drehwerk_zmood')||5);
  function moodUp(k){mood=Math.min(10,mood+k);try{localStorage.setItem('drehwerk_zmood',String(Math.round(mood)))}catch(e){}}
  setInterval(()=>{mood=Math.max(0,mood-.2)},60000);
  // Tipp zeigen: Zacki rollt herein (falls weg), schaut auf die Linie und sagt, welche es ist
  function point(m){if(!enabled()||scene()!=='game'||!m)return;
    const go=()=>{const b=boardEl.getBoundingClientRect(),cell=b.width/N,cx=m.t==='r'?b.left+4:b.left+(m.i+.5)*cell,cy=m.t==='r'?b.top+(m.i+.5)*cell:b.top+4;
      look(cx,cy);face('oh');anim('jump');say((m.t==='r'?'👉 '+I18N.t('Reihe {n}?',{n:m.i+1}):'👇 '+I18N.t('Spalte {n}?',{n:m.i+1})),2600);setTimeout(()=>{if(state==='sit')face('happy')},2600)};
    if(state==='sit')return go();
    if(state!=='away')return;
    // kein Sitzplatz frei (Handy: Spielfeld füllt die Breite) → Zacki lugt kurz vom Rand herein, genau auf Höhe der Linie
    const b=boardEl.getBoundingClientRect(),cell=b.width/N,row=m.t==='r';
    const px=row?innerWidth-W*.5:b.left+(m.i+.5)*cell-W/2,py=row?b.top+(m.i+.5)*cell-W/2:b.bottom-W*.38;
    x=row?innerWidth+20:px;y=row?py:innerHeight+20;put();el.classList.add('peek');el.classList.toggle('peekr',row);clearTimeout(sitT);
    rollTo(px,py,()=>{state='peek';go();sitT=setTimeout(()=>{rollTo(row?innerWidth+30:px,row?py:innerHeight+30,()=>{state='away';el.classList.add('hidden');el.classList.remove('peek','peekr');nextVisit=Date.now()+15000})},2800)})}
  // Mini-Momente
  function dance(){if(state!=='sit')return;anim('dance',1800);face('big');sparks('🎉',3);setTimeout(()=>sparks('✨',3),500)}
  let pendMirror=null;
  function mirror(id){if(!enabled())return;if(!scene()){pendMirror=id;return}const go=()=>{anim('spin',900);face('big');sparks('✨',4);say(id&&id!=='none'?pick(['Steht mir! ✨','Schick, oder?','Wie seh ich aus?']):'Ganz natürlich 😊',2200)};
    if(state==='away'&&scene()){enter();setTimeout(go,1400)}else if(state==='sit')go()}
  let hiddenAt=0;document.addEventListener('visibilitychange',()=>{if(document.hidden){hiddenAt=Date.now();return}
    if(hiddenAt&&Date.now()-hiddenAt>5*60000&&enabled())setTimeout(()=>{const g=pick(['Da bist du ja wieder!','Ich hab gewartet! ⚙️','Schön, dass du da bist!']);
      if(state==='sit'){say(g,2200);anim('jump')}else if(scene()){enter();setTimeout(()=>say(g,2200),1400)}},800)});
  // ab und zu im Spiel: kleiner Kommentar zum Fortschritt (nicht zu oft)
  let lastTalk=0;
  function chat(kind){if(state!=='sit'||Date.now()-lastTalk<25000||zr()>.35+mood*.03)return;lastTalk=Date.now();
    const T={undo:['Zurück ist auch ein Weg.','Umdenken erlaubt!'],think:['Hmm … knifflig.','Ich denke mit …'],good:['Das sieht gut aus!','Fast alles grün!']};
    if(T[kind])say(pick(T[kind]),1800)}
  setInterval(()=>{const sc=scene();
    if(!enabled()||!sc){if(state!=='away')away(true);return}
    if(sc!==lastSc){lastSc=sc;if(state==='away')nextVisit=Math.min(nextVisit,Date.now()+(sc==='menu'?800:5000+zr()*6000))}
    if(state==='away'&&Date.now()>nextVisit)enter();
    if(state==='sit'&&sc!==curScene){curScene=sc;sc==='menu'?land():zr()<.5?land():away()}},1000);
  addEventListener('resize',()=>{if(state==='sit')land()});
  return{react,onMove,away,point,mirror,dance,chat,get mood(){return mood},get state(){return state}};
})();
