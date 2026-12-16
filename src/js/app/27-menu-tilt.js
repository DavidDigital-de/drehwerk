// ---------- Schiebe-Kreuz im Menü folgt der Handy-Neigung (verschiebt und neigt sich leicht) ----------
const Tilt=(()=>{
  let gx=0,gy=0,cx=0,cy=0,base=null,raf=0,sensor=false,mouse=false,asked=false;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const logo=()=>document.querySelector('#homeTiles .crosswrap');
  const enabled=()=>settings.tilt!==false&&!reduce;
  addEventListener('deviceorientation',e=>{
    if(e.gamma==null||e.beta==null)return;sensor=true;
    base=base==null?e.beta:base+(e.beta-base)*.008;             // Haltung langsam nachführen
    gx=Math.max(-1,Math.min(1,e.gamma/28));gy=Math.max(-1,Math.min(1,(e.beta-base)/15));wake()});
  if(matchMedia('(pointer:fine)').matches)addEventListener('pointermove',e=>{
    if(sensor)return;mouse=true;gx=(e.clientX/innerWidth-.5)*1.2;gy=(e.clientY/innerHeight-.5)*1.2;wake()},{passive:true});
  // iOS: Bewegungssensor braucht einmal eine Erlaubnis (nur nach Tippen möglich)
  $('startOv').addEventListener('pointerdown',()=>{
    if(asked||!enabled())return;asked=true;
    const D=window.DeviceOrientationEvent;if(D&&typeof D.requestPermission==='function')D.requestPermission().catch(()=>{})},{passive:true});
  function frame(){
    const el=logo(),vis=!$('startOv').classList.contains('hidden');
    if(!el||!vis||!enabled()||!(sensor||mouse)){raf=0;if(el)el.style.transform='';return}
    raf=requestAnimationFrame(frame);
    cx+=(gx-cx)*.1;cy+=(gy-cy)*.1;
    el.style.transform=`translate(${(cx*6).toFixed(1)}px,${(cy*6).toFixed(1)}px) rotate(${(cx*4).toFixed(2)}deg)`}
  function wake(){if(!raf)raf=requestAnimationFrame(frame)}
  new MutationObserver(wake).observe($('startOv'),{attributes:true,attributeFilter:['class']});
  return{wake};
})();
