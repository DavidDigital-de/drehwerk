// ---------- Musik: der DREHWERK-Uhrwerk-Walzer (prozedural, 3/4-Takt) ----------
// Bewusst anders als KIPPWERK (4/4, Synth-Lead, Bass-Drum, Hi-Hats): hier ein Walzer im Dreiertakt –
// v3.0: Die Melodie wird PFIFFEN wie von einem Menschen – eine Oktave höher (660–2200 Hz, echter Pfeifbereich), mit Anschleifen
// von unten, spätem Vibrato, Luft im Ton und Raumhall. Darunter nur eine leise gezupfte Gitarre; Ticken erst bei Gefahr und im Boss.
// v3.1: Damit das Pfeifen auf Dauer nicht nervt, wechselt die Melodie-Stimme mit jedem Durchgang des Stücks:
// 1. Durchgang gepfiffen · 2. Durchgang leise Celesta eine Oktave tiefer · 3. Durchgang nur Begleitung (Luft zum Atmen) · dann von vorn.
// Menü: G-Lydisch, ruhig (84). Spiel: e-Moll-Walzer in 5 Stufen (96–124), jede Stufe legt eine Schicht dazu
// (Ticken → Gegenstimme → Aufzieh-Rasseln → Turmglocke + Oktave). Boss: e-Phrygisch, treibendes Ostinato. Gefahr = Ticken verdoppelt.
const Music=(()=>{
  let on=false,hold=0,timer=null,step=0,next=0,g=null,f=null,noise=null,wb=null,rv=null;
  let cur='menu',stage=0,danger=false,E=60/84/2;
  const _=0,P=-1;
  // Akkorde (MIDI, Grundton zuerst)
  const C={G:[43,47,50],A:[45,49,52],Em:[40,43,47],D:[38,42,45],C:[36,40,43],Am:[45,48,52],B7:[35,39,42,45],F:[41,45,48]};
  const TR={
    menu:{bpm:[84],ch:['G','A','Em','D','G','A','Em','D'],mel:[
      [79,_,_,78,76,_],[76,_,73,_,69,_],[71,_,74,_,79,_],[78,_,_,_,P,P],
      [79,_,_,81,83,_],[81,_,_,78,76,_],[74,_,71,_,67,_],[66,_,_,_,P,P]]},
    game:{bpm:[96,102,108,116,124],ch:['Em','C','Am','B7','Em','C','Am','B7','G','D','Em','B7','G','D','C','B7'],mel:[
      [71,_,67,_,64,_],[72,_,71,_,67,_],[69,_,72,_,76,_],[75,_,_,_,71,P],
      [71,_,67,_,64,_],[72,_,76,_,79,_],[76,_,74,_,72,_],[71,_,_,_,P,P],
      [74,_,79,_,74,_],[78,_,_,76,74,_],[76,_,79,_,83,_],[81,_,78,_,75,_],
      [74,_,79,_,83,_],[81,_,78,_,74,_],[76,_,72,_,67,_],[71,_,_,_,P,P]]},
    boss:{bpm:[128],ch:['Em','F','Em','D','Em','F','C','B7'],mel:[
      [76,_,77,76,_,71],[77,_,76,74,_,72],[76,_,79,77,76,74],[74,_,72,71,_,69],
      [76,_,77,79,_,81],[82,_,81,79,_,77],[76,_,74,72,_,71],[71,_,_,75,_,P]]}};
  // Melodie-Längen vorberechnen (0 = halten)
  for(const t of Object.values(TR))t.notes=t.mel.map(b=>b.map((n,i)=>{if(n<=0)return null;let l=1;while(i+l<b.length&&b[i+l]===0)l++;return{n,l}}));
  const hz=m=>440*Math.pow(2,(m-69)/12);
  function note(fr,t,d,type,vol,dest){const o=actx.createOscillator(),e=actx.createGain();o.type=type;o.frequency.value=fr;
    e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(vol,t+.008);e.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(e).connect(dest||f);o.start(t);o.stop(t+d+.05)}
  // Spieluhr-Zunge (Glocken-Obertöne), Celesta (weicher), gezupfter Bass, Turmglocke
  const box=(fr,t,d,v)=>{note(fr,t,d,'sine',v);note(fr*2.756,t,d*.38,'sine',v*.3);note(fr*5.404,t,d*.16,'sine',v*.12)};
  const cel=(fr,t,d,v)=>{note(fr,t,d,'sine',v);note(fr*2,t,d*.5,'sine',v*.35);note(fr*4.02,t,d*.2,'sine',v*.1)};
  const pizz=(fr,t,v)=>{note(fr,t,.32,'triangle',v);note(fr*2,t,.12,'sine',v*.4)};
  // Pfeifen (v3.0): Sinus mit leiser Oktave, Anschleifen von unten (legato: Gleiten vom vorigen Ton), spätes Vibrato mit
  // etwas Lautstärke-Zittern, am Tonende leichtes Absinken; dazu schmalbandige Luft genau auf der Tonhöhe. Läuft über den Hall-Bus.
  let lastWh=0,lastEnd=0;
  function whistle(fr,t,d,v){d=Math.max(.14,d);
    const o=actx.createOscillator(),o2=actx.createOscillator(),e=actx.createGain(),e2=actx.createGain(),lfo=actx.createOscillator(),lg=actx.createGain(),lg2=actx.createGain(),la=actx.createGain();
    const leg=lastWh&&t-lastEnd<.09&&Math.abs(Math.log2(lastWh/fr))<.75,from=leg?lastWh:fr*.972,end=t+d;
    for(const[x,m]of[[o,1],[o2,2]]){x.type='sine';x.frequency.setValueAtTime(from*m,t);x.frequency.exponentialRampToValueAtTime(fr*m,t+(leg?.05:.09));
      x.frequency.setValueAtTime(fr*m,end-.05);x.frequency.exponentialRampToValueAtTime(fr*m*.986,end+.09)}
    lfo.frequency.value=5.4+Math.random()*.5;
    lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(fr*.009,t+Math.min(.4,d*.55));lfo.connect(lg).connect(o.frequency);
    lg2.gain.setValueAtTime(0,t);lg2.gain.linearRampToValueAtTime(fr*.018,t+Math.min(.4,d*.55));lfo.connect(lg2).connect(o2.frequency);
    e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v,t+(leg?.03:.055));e.gain.linearRampToValueAtTime(v*.82,end-.02);e.gain.linearRampToValueAtTime(.0001,end+.11);
    la.gain.value=v*.07;lfo.connect(la).connect(e.gain);                                   // leichtes Zittern der Lautstärke
    e2.gain.value=.035;o.connect(e).connect(wb);o2.connect(e2).connect(e);
    o.start(t);o2.start(t);lfo.start(t);o.stop(end+.15);o2.stop(end+.15);lfo.stop(end+.15);
    nz(t,d+.08,v*.22,'bandpass',fr,28,wb);if(!leg)nz(t,.05,v*.025,'highpass',4000,1,wb);   // Luft im Ton + (nur bei neuem Ansatz) leiser Anblas-Hauch
    lastWh=fr;lastEnd=end}
  // gezupfte Gitarre (Dreieck + Oktave durch sich schließenden Tiefpass) – leise Begleitung
  function gtr(fr,t,v){const o=actx.createOscillator(),o2=actx.createOscillator(),fl=actx.createBiquadFilter(),e=actx.createGain(),e2=actx.createGain();
    o.type='triangle';o.frequency.value=fr;o2.type='sine';o2.frequency.value=fr*2.003;fl.type='lowpass';fl.Q.value=.7;
    fl.frequency.setValueAtTime(Math.min(9000,fr*7),t);fl.frequency.exponentialRampToValueAtTime(Math.max(200,fr*1.4),t+.45);
    e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v,t+(fr<120?.014:.008));e.gain.exponentialRampToValueAtTime(.0001,t+1.5);e2.gain.value=.22;
    o.connect(fl);o2.connect(e2).connect(fl);fl.connect(e).connect(f);o.start(t);o2.start(t);o.stop(t+1.6);o2.stop(t+1.6)}
  // zweite Pfeifstimme: nächster Akkordton unterhalb der Melodie (Terz/Quinte)
  const below=(n,ch)=>{for(let k=n-1;k>n-10;k--)if(ch.some(c=>((k-c)%12+12)%12===0))return k;return n-4};
  const brush=(t,v)=>nz(t,.07,v,'highpass',6500,1);
  const toll=(fr,t,v)=>{[[1,1,2.6],[2.0,.5,1.6],[2.76,.35,1.1],[5.4,.15,.5]].forEach(([m,a,d])=>note(fr*m,t,d,'sine',v*a))};
  function nz(t,d,vol,type,freq,q,dest){const src=actx.createBufferSource(),fl=actx.createBiquadFilter(),e=actx.createGain();src.buffer=noise;fl.type=type;fl.frequency.value=freq;fl.Q.value=q||6;
    e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(vol,t+Math.min(.02,d/3));e.gain.exponentialRampToValueAtTime(.0001,t+d);src.connect(fl).connect(e).connect(dest||g);src.start(t,Math.random()*.2);src.stop(t+d+.02)}
  const tik=(t,v)=>nz(t,.022,v,'bandpass',3600,9),tok=(t,v)=>nz(t,.04,v,'bandpass',1100,5),rassel=(t,v)=>nz(t,.07,v,'highpass',5200,1);
  function bar0(){const tr=TR[cur];E=60/tr.bpm[Math.min(stage,tr.bpm.length-1)]/2}
  function tick(){
    if(!actx||actx.state!=='running')return;
    if(next<actx.currentTime)next=actx.currentTime+.05;
    sched(actx.currentTime+.3)}
  function sched(until){
    while(next<until){
      const s=step%6;if(s===0)bar0();
      const tr=TR[cur],b=Math.floor(step/6)%tr.ch.length,ch=C[tr.ch[b]],m=tr.notes[b][s],t=next;
      const ARP=[null,1,2,'o',2,1];                                             // gebrochener Akkord: Bass · auf · ab
      const pick=k=>k==='o'?ch[0]+24:ch[k]+12;
      const voice=Math.floor(step/(6*tr.ch.length))%3;                         // 0 Pfeifen · 1 Celesta · 2 Pause
      const mel=(n,d,v)=>{if(voice===0)whistle(hz(n+12),t,d,v);else if(voice===1)cel(hz(n),t,d*1.25,v*1.1)};
      if(cur==='menu'){
        if(s===0)gtr(hz(ch[0]),t,.05);else if(s%2===0)gtr(hz(pick(ARP[s])),t,.022);
        if(m)mel(m.n,E*m.l*.97,.019);
      }else if(cur==='game'){
        if(s===0)gtr(hz(ch[0]),t,.056);else gtr(hz(pick(ARP[s])),t,s%2?.016:.021);  // leise Gitarre, jede Achtel
        if(m)mel(m.n,E*m.l*.97,.02);                                             // Melodie: gepfiffen / Celesta / Pause
        if(m&&stage>=2&&voice!==2)cel(hz(below(m.n,ch)),t+.012,E*m.l*1.1,.006);  // Stufe 2: leise Gegenstimme (Terz/Quinte darunter)
        if(stage>=1&&(s===2||s===4))brush(t,.006);                              // Stufe 1: Besen
        if(stage>=3&&s===0)ch.forEach(n=>cel(hz(n+12),t,E*6,.006));             // Stufe 3: weicher Klangteppich
        if(m&&stage>=4)box(hz(m.n+12),t,E*m.l,.008);                            // Stufe 4: Spieluhr spielt mit
        if(danger){brush(t+E/2,.008);if(s%2===0)tik(t,.01)}                     // Gefahr: dichter, leises Ticken
      }else{   // Boss: e-Phrygisch, Ostinato in jeder Achtel
        gtr(hz(ch[s%2?2:0]),t,.06);
        if(s===0){toll(hz(ch[0]),t,.04);ch.forEach(n=>cel(hz(n+12),t,E*6,.01))}
        if(m)mel(m.n,E*m.l*.95,.02);
        s===0?tok(t,.018):tik(t,.008);if(s===3)rassel(t,.02);
        if(danger)tik(t+E/2,.018);
      }
      step++;next+=E}}
  function ensure(){actx=actx||new (window.AudioContext||window.webkitAudioContext)();
    if(!g){g=actx.createGain();g.gain.value=.0001;f=actx.createBiquadFilter();f.type='lowpass';f.frequency.value=3200;f.connect(g);g.connect(actx.destination);
      // Raumhall (künstliche Impulsantwort, 2,2 s) – Pfeifen stärker im Hall als die Gitarre
      rv=actx.createConvolver();const L=Math.floor(actx.sampleRate*2.2),ir=actx.createBuffer(2,L,actx.sampleRate);
      for(let c=0;c<2;c++){const d=ir.getChannelData(c);let lp=0;for(let i=0;i<L;i++){lp=lp*.6+(Math.random()*2-1)*.4;d[i]=lp*Math.pow(1-i/L,3.2)}}
      rv.buffer=ir;const rg=actx.createGain();rg.gain.value=.55;rv.connect(rg).connect(g);
      const fs=actx.createGain();fs.gain.value=.25;f.connect(fs).connect(rv);
      wb=actx.createGain();const hp=actx.createBiquadFilter();hp.type='highpass';hp.frequency.value=380;wb.connect(hp);hp.connect(g);const ws=actx.createGain();ws.gain.value=.5;hp.connect(ws).connect(rv);
      noise=actx.createBuffer(1,actx.sampleRate*.3,actx.sampleRate);const d=noise.getChannelData(0);let x=1;for(let i=0;i<d.length;i++){x=(x*16807)%2147483647;d[i]=x/1073741823.5-1}}}
  function fade(v,s){const t=actx.currentTime;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(Math.max(.0001,g.gain.value),t);g.gain.linearRampToValueAtTime(v,t+s)}
  const level=()=>3.0*Math.pow((settings.musicVol??70)/100,2);   // Walzer ist zarter instrumentiert → etwas mehr Grundpegel
  function play(){try{ensure();if(actx.state==='suspended')actx.resume();if(!timer){next=actx.currentTime+.1;timer=setInterval(tick,100)}fade(level(),1.6)}catch(e){}}
  function pause(){if(!g)return;try{fade(.0001,.3)}catch(e){}setTimeout(()=>{if(!(on&&!hold&&!document.hidden)){clearInterval(timer);timer=null}},350)}
  const want=()=>on&&!hold&&!document.hidden;
  function sync(){want()?play():pause()}
  document.addEventListener('visibilitychange',sync);
  // Stückwechsel: kurz leiser, neues Stück beginnt mit einem neuen Takt
  function setTrack(t,st){st=st|0;
    if(t===cur&&st===stage)return;
    if(t===cur&&t==='game'&&st<stage)return;                        // innerhalb einer Partie wird es nie wieder langsamer
    if(t!==cur){cur=t;step=0;stage=st;if(g&&want())try{const v=level(),n=actx.currentTime;g.gain.cancelScheduledValues(n);g.gain.setValueAtTime(Math.max(.0001,g.gain.value),n);g.gain.linearRampToValueAtTime(v*.25,n+.2);g.gain.linearRampToValueAtTime(v,n+1.2)}catch(e){}}
    else stage=st}
  return{start(){on=true;sync()},stop(){on=false;sync()},volume(){if(want()&&g)try{fade(level(),.15)}catch(e){}},hold(b){hold=Math.max(0,hold+(b?1:-1));sync()},
    track:setTrack,danger(b){danger=!!b},
    // Hörprobe ohne Echtzeit (für tools/hoerprobe.mjs): plan = [[Stück, Stufe, Sekunden], …] → AudioBuffer
    async renderOffline(plan){const sr=44100,total=plan.reduce((a,x)=>a+x[2],0),off=new OfflineAudioContext(2,Math.ceil(sr*(total+2.5)),sr),keep=actx;
      actx=off;g=null;noise=null;ensure();g.gain.value=level();step=0;next=.05;let t0=0;
      for(const[tk,st,dur]of plan){if(tk!==cur)step=0;cur=tk;stage=st;danger=false;step-=step%6;sched(t0+dur);t0+=dur}
      const buf=await off.startRendering();actx=keep;g=null;noise=null;return buf},get playing(){return want()},get state(){return{track:cur,stage,danger,bpm:Math.round(30/E),meter:'3/4'}}};
})();
// Welches Stück passt gerade? (Menü · Spiel mit Stufe · Boss) – aufgerufen bei Start, nach jedem Zug, bei Menü/Ende
function musicSync(){
  const menu=!$('startOv').classList.contains('hidden')||!started||over;
  if(menu){Music.track('menu');Music.danger(false);return}
  if(mode==='level'&&lvNo%10===0)Music.track('boss',0);
  else{let st=0;
    if(mode==='endless')st=blitzMs>120e3?1:blitzMs>60e3?2:blitzMs>30e3?3:4;
    else if(mode==='training')st=0;
    else if(mode==='level')st=Math.min(4,Math.floor((Math.ceil(lvNo/10)-1)/2));
    else if(mode==='daily'||mode==='classic'){st=used<par?0:used<par*2?1:2}
    Music.track('game',st)}
  const dg=mode==='level'?movesLeft<=3:mode==='endless'?blitzMs<15e3:false;if(dg&&!musicSync.dg)try{Fly.react('danger')}catch(e){}musicSync.dg=dg;
  Music.danger(dg);
}
['pointerdown','keydown'].forEach(ev=>addEventListener(ev,()=>{if(settings.musicVol>0&&!Music.playing)Music.start()},{passive:true}));

