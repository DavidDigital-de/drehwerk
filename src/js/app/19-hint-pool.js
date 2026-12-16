// ---------- Tipp-Vorrat & Hinweis nach Pause ----------
// Vorrat: höchstens 5 Tipps. Jeder verbrauchte Tipp lädt sich nach 10 Minuten wieder auf (einer nach dem anderen).
// In der App gibt ein freiwilliges Video sofort +1 Tipp. Gilt in allen Modi (im Tagesspiel kostet ein Tipp zusätzlich Punkte).
// Hinweis: nach 10 s ohne Zug leuchtet/wackelt die Linie, die als Nächstes sinnvoll ist – kostenlos, ohne Richtung (abschaltbar).
const HINTS={max:5,regenMs:10*60e3,idleMs:10000};
let HP=(()=>{try{const d=JSON.parse(localStorage.getItem('drehwerk_hints')||'null');
  if(d&&isFinite(d.n)&&isFinite(d.t))return{n:Math.max(0,Math.min(9,d.n|0)),t:+d.t}}catch(e){}return{n:HINTS.max,t:Date.now()}})();
function hpSave(){try{localStorage.setItem('drehwerk_hints',JSON.stringify(HP))}catch(e){}}
// nachgeladene Tipps gutschreiben (auch nach längerer Pause / App geschlossen)
function hpTick(){
  const now=Date.now();if(HP.n>=HINTS.max){HP.t=now;return}
  if(HP.t>now)HP.t=now;     // Uhr zurückgestellt → nicht belohnen
  const k=Math.floor((now-HP.t)/HINTS.regenMs);
  if(k>0){HP.n=Math.min(HINTS.max,HP.n+k);HP.t=HP.n>=HINTS.max?now:HP.t+k*HINTS.regenMs;hpSave()}
}
const hpNext=()=>{hpTick();return HP.n>=HINTS.max?0:Math.max(0,HP.t+HINTS.regenMs-Date.now())};
function hpUse(){hpTick();if(HP.n<=0)return false;if(HP.n>=HINTS.max)HP.t=Date.now();HP.n--;hpSave();return true}
function hpAdd(k,over){hpTick();HP.n=Math.min(over?9:Math.max(HINTS.max,HP.n),HP.n+k);   // over: Bonus darf über den Vorrat hinaus (bis 9)
  if(HP.n>=HINTS.max)HP.t=Date.now();hpSave()}
const fmtWait=ms=>{const s=Math.ceil(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
// Video ansehen → +1 Tipp
async function hintVideo(){
  if(!Ads.canRescue)return false;
  const wasT=ticking;clockOff();const ok=await Ads.showReward();if(wasT&&started&&!solved)clockOn();
  if(!ok){toast(I18N.tr('Video abgebrochen – kein Tipp'));return false}
  hpAdd(1);sfx.hint();toast(I18N.tr('+1 Tipp'));updTools();renderInfo();return true;
}
// Tipp-Knopf
async function hintClicked(){
  if(solved||over||busy||anim||!started||tut)return;
  hpTick();
  if(HP.n<=0){
    if(!Ads.canRescue){toast(I18N.t('Keine Tipps mehr – der nächste ist in {t} wieder da',{t:fmtWait(hpNext())}));updTools();return}
    if(!await hintVideo())return;
  }
  const h=bestHint();if(!h)return;
  hpUse();hints++;hintMv=h.move;hintT=performance.now();nudgeLine=null;lastAct=performance.now();sfx.hint();clockOn();
  toast(I18N.t(h.cost<=1?'Tipp: markierte {w} drehen – dann ist es gelöst!':'Tipp: markierte {w} drehen · noch höchstens {n} Züge',{w:I18N.tr(h.move.t==='r'?'Reihe':'Spalte'),n:h.cost}));
  render();draw();
}
// Beschriftung des Tipp-Knopfs: Vorrat · Video · Wartezeit
function hintLabel(){
  hpTick();
  if(HP.n>0)return'💡 Tipp '+HP.n;
  if(Ads.canRescue)return'🎬 Tipp';
  return'⏳ '+fmtWait(hpNext());
}
// ---------- Hinweis nach Pause ----------
let lastAct=performance.now(),nudgeLine=null;
const NUDGE_MS=1600;
setInterval(()=>{
  const now=performance.now();
  if(!started||over||solved||busy||anim||drag||tut||document.hidden||document.querySelector('.overlay:not(.hidden)')){lastAct=Math.max(lastAct,now-HINTS.idleMs/2);if(!started||document.querySelector('.overlay:not(.hidden)'))lastAct=now;}
  else if(settings.nudge!==false&&!hintMv&&!nudgeLine&&now-lastAct>HINTS.idleMs){
    const h=bestHint();lastAct=now;
    if(h){nudgeLine={t:h.move.t,i:h.move.i,t0:now};haptic('light');draw();try{Fly.point(h.move)}catch(e){}}
  }
  if(started&&!over){const n0=HP.n;updTools();   // Countdown sekündlich; bei neuem Tipp die ganze Leiste
    if(HP.n!==n0||!$('hpWait'))renderInfo();else if(HP.n<HINTS.max)$('hpWait').textContent=I18N.t('+1 in {t}',{t:fmtWait(hpNext())})}
},1000);
// aktuelle Wackel-Verschiebung der Hinweis-Linie (Bruchteil eines Feldes)
function nudgeOffset(){
  if(!nudgeLine)return null;const p=(performance.now()-nudgeLine.t0)/NUDGE_MS;
  if(p>=1){nudgeLine=null;return null}
  return{t:nudgeLine.t,i:nudgeLine.i,off:Math.sin(p*Math.PI*4)*.13*(1-p),glow:Math.sin(p*Math.PI)};
}
