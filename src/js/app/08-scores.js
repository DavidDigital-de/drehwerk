// ---------- Bestenliste ----------
const TOP=10;
function loadScores(){let d=null;try{d=JSON.parse(localStorage.getItem('drehwerk_scores')||'null')}catch(e){}
  // beschädigte/fremde Daten abfangen: nur gültige Einträge behalten
  if(!d||typeof d!=='object'||Array.isArray(d))d={};
  const ok=x=>x&&typeof x==='object'&&isFinite(x.score);
  d.endless=Array.isArray(d.endless)?d.endless.filter(ok):[];d.classic=Array.isArray(d.classic)?d.classic.filter(ok):[];d.daily=Array.isArray(d.daily)?d.daily.filter(x=>ok(x)&&isFinite(x.no)):[];
  // v2.2: „Endlos“ wurde zu „Blitz“ (andere Punkte) → alte Endlos-Einträge einmalig entfernen
  try{if(!localStorage.getItem('drehwerk_v22')){d.endless=[];localStorage.setItem('drehwerk_v22','1');localStorage.setItem('drehwerk_scores',JSON.stringify(d))}}catch(e){}
  return d}
function saveScores(){try{localStorage.setItem('drehwerk_scores',JSON.stringify(scores))}catch(e){}}
// Verlauf aller Blitz- und Klassisch-Runden (für „Meine Tage“) – nur auf diesem Gerät, die letzten 400
const History={K:'drehwerk_history',
  all(){try{const a=JSON.parse(localStorage.getItem(this.K)||'[]');return Array.isArray(a)?a.filter(x=>x&&isFinite(x.score)&&typeof x.d==='string'):[]}catch(e){return[]}},
  add(e){const a=this.all();a.push(e);try{localStorage.setItem(this.K,JSON.stringify(a.slice(-400)))}catch(x){}}};
let scores=loadScores(), lastEntry=null;
let playerName='';try{playerName=localStorage.getItem('drehwerk_name')||''}catch(e){}
// Einmalige Spieler-ID (zufällig, 128 Bit) – wird einmal pro Installation erzeugt und nie geändert
function makeId(){try{if(crypto.randomUUID)return crypto.randomUUID()}catch(e){}
  const a=new Uint8Array(16);try{crypto.getRandomValues(a)}catch(e){for(let i=0;i<16;i++)a[i]=Math.random()*256|0}
  a[6]=a[6]&15|64;a[8]=a[8]&63|128;const h=[...a].map(x=>x.toString(16).padStart(2,'0')).join('');
  return `${h.slice(0,8)}-${h.slice(8,12)}-${h.slice(12,16)}-${h.slice(16,20)}-${h.slice(20)}`}
let playerId='';try{playerId=localStorage.getItem('drehwerk_pid')||'';if(!playerId){playerId=makeId();localStorage.setItem('drehwerk_pid',playerId)}}catch(e){playerId=playerId||makeId()}
const shortId=id=>'DW-'+String(id).replace(/-/g,'').slice(0,8).toUpperCase().replace(/(.{4})(.{4})/,'$1-$2');
const myTag=()=>'#'+String(playerId).replace(/-/g,'').slice(0,4).toUpperCase();
// ---------- Feldgrößen freischalten (Klassisch, v3.8) ----------
// 4×4 und 6×6 frei; 8×8 nach SIZE_NEED gelösten 6×6, 9×9 nach SIZE_NEED gelösten 8×8 – getrennt für Sudoku und Farben.
// Zähler: Sudoku unter „n“ (wie bis v3.7), Farben unter „cn“. Schon gespielte Größen bleiben offen.
const SizeLock=(()=>{const K='drehwerk_csz';
  const load=()=>{try{const o=JSON.parse(localStorage.getItem(K)||'{}');return o&&typeof o==='object'?o:{}}catch(e){return{}}};
  let C=load();const save=()=>{try{localStorage.setItem(K,JSON.stringify(C))}catch(e){}};
  const vk=(n,v)=>((v||VARIANT)==='color'?'c':'')+n,cnt=(n,v)=>+C[vk(n,v)]||0;
  const played=(n,v)=>(scores.classic||[]).some(x=>+x.size===((v||VARIANT)==='color'?100+n:n));
  // schon gespielt (alte Versionen, in denen die Größe frei war) → diese Größe UND alle kleineren bleiben offen,
  // sonst entstehen Lücken wie „9×9 offen, 8×8 gesperrt“ (Fix v3.11.1)
  const legacy=(n,v)=>cnt(n,v)>0||played(n,v)||(n===9&&(v||VARIANT)!=='color'&&!!localStorage.getItem('drehwerk_c9'));
  const open=(n,v)=>SIZE_FREE.includes(n)||(SIZE_PREV[n]&&cnt(SIZE_PREV[n],v)>=SIZE_NEED)||CLASSIC_SIZES.some(s=>s>=n&&legacy(s,v));
  return{open,count:cnt,need:(n,v)=>Math.max(0,SIZE_NEED-cnt(SIZE_PREV[n],v)),prev:n=>SIZE_PREV[n],
    solved(n,v){const was=CLASSIC_SIZES.filter(s=>open(s,v));C[vk(n,v)]=cnt(n,v)+1;save();return CLASSIC_SIZES.filter(s=>open(s,v)&&!was.includes(s))},
    best:v=>CLASSIC_SIZES.filter(s=>open(s,v)).pop(),all:()=>({...C}),
    merge(o){if(!o||typeof o!=='object')return;for(const k in o)C[k]=Math.max(+C[k]||0,+o[k]||0);save()}}})();

// ---------- Einstieg (v3.10): Klassisch (Sudoku & Farben) erst nach Welt 1 der Etappen ----------
// Neue Spieler sehen zuerst nur Tagesspiel und Etappen. Wer schon Klassisch gespielt hat, behält es.
const ClassicGate={K:'drehwerk_cl_open',
  open(){try{if(localStorage.getItem(this.K))return true;
    const ok=(typeof LP!=='undefined'&&LP&&LP[10]>0)||(scores.classic||[]).length>0||History.all().some(x=>x.t==='c'||x.t==='f');
    if(ok)localStorage.setItem(this.K,'1');return ok}catch(e){return true}},
  // Etappen bis zur Freischaltung (für die Anzeige)
  left(){let n=0;try{for(let i=1;i<=10;i++)if(!(LP[i]>0))n++}catch(e){}return n},
  announce(){try{if(this.open()&&!localStorage.getItem(this.K+'_msg')){localStorage.setItem(this.K+'_msg','1');
    if(localStorage.getItem('drehwerk_cl_was_locked')){setTimeout(()=>{banner('🧩 '+I18N.tr('KLASSISCH'),'combo c4',I18N.tr('FREIGESCHALTET'));toast('🧩 '+I18N.tr('Klassisch ist frei – Sudoku und 🎨 Farben in 4×4 und 6×6!'));try{Fly.react('record')}catch(e){}},700)}}}catch(e){}}};
