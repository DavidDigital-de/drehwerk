// ---------- Audio: das DREHWERK-Klangbild „Uhrwerk“ ----------
// Zahnrad-Ratschen beim Ziehen, ein hölzernes Einrasten bei jeder Drehung, Spieluhr-Glocken für fertige Reihen/Spalten/Blöcke
// und eine Spieluhr-Fanfare beim Lösen. Alles im Gerät erzeugt (Web Audio), keine Sounddateien.
let actx=null,sfxNoise=null;
const sfxVolK=()=>1.6*Math.pow((settings.sfxVol??80)/100,2);
function ac(){actx=actx||new (window.AudioContext||window.webkitAudioContext)();
  if(!sfxNoise){sfxNoise=actx.createBuffer(1,actx.sampleRate*.25,actx.sampleRate);const d=sfxNoise.getChannelData(0);let x=7;for(let i=0;i<d.length;i++){x=(x*16807)%2147483647;d[i]=x/1073741823.5-1}}
  if(actx.state==='suspended')actx.resume();return actx}
// einfacher Ton (Hülle: sofort an, exponentiell aus)
function tone(f,d=.08,type='sine',vol=.08,delay=0){
  if(!sound)return;
  try{ac();const t=actx.currentTime+delay,o=actx.createOscillator(),g=actx.createGain();
    o.type=type;o.frequency.setValueAtTime(f,t);vol*=sfxVolK();if(vol<=0)return;
    g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);
    o.connect(g).connect(actx.destination);o.start(t);o.stop(t+d+.02)}catch(e){}
}
// Spieluhr-Glocke: Grundton + unharmonische Obertöne (wie eine gestimmte Metallzunge)
function bell(f,d=.6,vol=.07,delay=0,bright=1){
  if(!sound)return;
  try{ac();const t=actx.currentTime+delay,v=vol*sfxVolK();if(v<=0)return;
    [[1,1,d],[2.756,.32*bright,d*.45],[5.404,.14*bright,d*.22]].forEach(([m,a,dd])=>{
      const o=actx.createOscillator(),g=actx.createGain();o.type='sine';o.frequency.setValueAtTime(f*m,t);
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*a,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+dd);
      o.connect(g).connect(actx.destination);o.start(t);o.stop(t+dd+.03)})}catch(e){}
}
// Geräusch-Impuls durch einen Filter: Zahnrad-Klick, Holz-Klack
function knock(freq,d=.03,vol=.06,delay=0,q=8,type='bandpass'){
  if(!sound)return;
  try{ac();const t=actx.currentTime+delay,v=vol*sfxVolK();if(v<=0)return;
    const s=actx.createBufferSource(),fl=actx.createBiquadFilter(),g=actx.createGain();
    s.buffer=sfxNoise;fl.type=type;fl.frequency.value=freq;fl.Q.value=q;
    g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);
    s.connect(fl).connect(g).connect(actx.destination);s.start(t,Math.random()*.2);s.stop(t+d+.02)}catch(e){}
}
// Tonleiter der Glocken: D-Dorisch (passt zur Musik in d-Moll)
const BELL=[293.66,329.63,349.23,392,440,493.88,523.25,587.33,659.25,698.46,783.99,880,987.77,1046.5];
// Zahnrad (v3.9): ganz zartes Ticken wie ein feines Uhrwerk – ein kleiner runder Glanzton und ein schmaler, leiser Klick,
// kein Rechteck, kein breitbandiges Rauschen, kein Körper (vorher metallisch-laut, ≈ 20 dB leiser). v = Stärke (Zieh-Tempo)
let gearAlt=0;
function gearTooth(v=1,delay=0){gearAlt^=1;const p=gearAlt?1:1.06;
  tone(2350*p,.016,'sine',.011*v,delay);tone(4700*p,.007,'sine',.0035*v,delay);   // feiner Glanz
  knock(3200*p,.01,.022*v,delay,10)}                                             // leiser, schmaler Klick
// Zahnräder laufen: n Zähne hintereinander (beim Einrasten/Weiterdrehen), leicht langsamer werdend
function gearRun(n,dur,v=1){for(let i=0;i<n;i++){const k=i/Math.max(1,n-1);gearTooth(v*(1-.35*k),dur*Math.pow(k,1.25))}}
const sfx={
  gear:v=>gearTooth(v),                                                                    // Ziehen: jeder Zahn (4 je Feldbreite)
  tick:()=>{knock(3200,.018,.05,0,12);knock(1400,.012,.025,.004,6)},                       // volle Feldbreite (Menü, Countdown)
  turn:i=>{gearRun(3,.09,.7);knock(900,.03,.018,.1,6);tone(320,.035,'sine',.012,.1)},   // Drehung: zwei, drei feine Zähne, dann sanftes Einrasten
  slide:()=>{knock(2600,.02,.04);knock(2200,.02,.035,.035)},
  bump:()=>{knock(500,.08,.08,0,3);tone(85,.1,'sine',.06)},                                // geht nicht: dumpfer Anschlag
  undo:()=>{gearRun(3,.1,.6);knock(800,.03,.016,.11,6)},                                     // zurückgedreht: Zahnräder rückwärts
  unit:k=>{const i=Math.min(k,8)-1;bell(BELL[4+i],.7,.075);if(k>=2)bell(BELL[6+i],.6,.04,.06)},   // Reihe/Spalte/Block fertig
  pop:chain=>bell(BELL[Math.min(4+chain,13)],.6,.07),
  combo:n=>{const top=Math.min(13,6+n*1.5|0);for(let i=0;i<=Math.min(n,5);i++)bell(BELL[Math.max(0,top-(Math.min(n,5)-i)*2)],.55,.055,.1+i*.07,1.2);
    if(n>=4)bell(BELL[0]/2,1.4,.05,.1,.6);if(n>=5)knock(6000,.35,.025,.1,1,'highpass')},
  hint:()=>{bell(BELL[11],.5,.045);bell(BELL[13],.45,.03,.08)},
  level:()=>[7,9,11,14].forEach((n,i)=>bell(BELL[Math.min(n,13)],.8,.06,i*.09)),
  solve:()=>{[0,2,4,7,9,11,13].forEach((n,i)=>bell(BELL[n],.9,.06,i*.075));bell(BELL[0]/2,1.6,.06,.5,.5);knock(5000,.5,.02,.5,1,'highpass')},  // Spieluhr-Lauf + Schlussglocke
  over:()=>{[9,7,4,0].forEach((n,i)=>bell(BELL[n],.7,.05,i*.16,.6));knock(400,.2,.05,.64,2)}
};
