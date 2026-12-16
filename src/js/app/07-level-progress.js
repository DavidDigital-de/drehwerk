// ---------- Etappen-Fortschritt ----------
function loadLP(){try{const d=JSON.parse(localStorage.getItem('drehwerk_levels')||'{}');return d&&typeof d==='object'&&!Array.isArray(d)?d:{}}catch(e){return{}}}
let LP=loadLP();
function saveLP(){try{localStorage.setItem('drehwerk_levels',JSON.stringify(LP))}catch(e){}}
// Übernahme aus DREHWERK v1.x („Stufe 1, 2, 3 …“: 1–5 = 4×4, 6–14 = 6×6, ab 15 = 9×9):
// jede geschaffte alte Stufe schaltet zwei Etappen der passenden Feldgröße frei (Sterne werden mitgenommen).
(function migrateStufen(){
  try{
    if(localStorage.getItem('drehwerk_lp_migrated')||Object.keys(LP).length)return;
    const old=+JSON.parse(localStorage.getItem('drehwerk_level')||'1');localStorage.setItem('drehwerk_lp_migrated','1');
    if(!(old>1))return;
    const stars=JSON.parse(localStorage.getItem('drehwerk_stars')||'{}')||{};
    const give=(from,to,st)=>{for(let n=from;n<=to&&n<=LEVELS.length;n++)LP[n]=Math.max(LP[n]||0,Math.max(1,Math.min(3,st||1)))};
    for(let L=1;L<old;L++){
      const st=stars[L];
      if(L<=5)give((L-1)*2+1,L*2,st);                                   // Welt 1 (4×4)
      else if(L<=14){give(1,20,1);give(20+(L-6)*2+1,20+(L-5)*2,st)}     // Welt 1–2 fertig, dann 6×6
      else{give(1,60,1);give(60+(L-15)*2+1,60+(L-14)*2,st)}           // Welt 1–6 fertig, dann 9×9
    }
    saveLP();
  }catch(e){}
})();
// Etappen-Bezeichnung: Welt-Etappe, z. B. Etappe 13 → „2-3“
const stg=n=>Math.ceil(n/10)+'-'+((n-1)%10+1);
const unlocked=()=>{let n=1;while(LP[n]&&n<LEVELS.length)n++;return LP[n]?LEVELS.length:n};
const totalStars=()=>Object.values(LP).reduce((a,b)=>a+b,0);
