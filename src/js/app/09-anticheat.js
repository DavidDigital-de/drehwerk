// ---------- Punkte & Schutz gegen geschummelte Ranglisten-Einträge ----------
// Punkte: Jede Einheit (Reihe, Spalte, Block), die in einem Rätsel zum ersten Mal fertig wird, zählt.
// Werden mit einem Zug mehrere Einheiten fertig, ist das eine Combo: Punkte = Anzahl² × 10 (gedeckelt bei ×6 = 360).
// Gelöstes Rätsel: Bonus 100 × Par, in Par doppelt. Tagesspiel: zusätzlich Zeitbonus und Abzüge (siehe dailyScore).
const unitPts=k=>Math.min(k,6)**2*10;
const solveBonus=(p,u)=>100*p*(u<=p?2:1);
// Tagesspiel: Combo-Punkte + 1000 − 50 je Zug über Par + 100 je Zug unter Par − 150 je Tipp + Zeitbonus (bis 10 min), mindestens 100
// Zeitwertung (v3.12) je Feldgröße: bis zur Zielzeit volle 600 Punkte, danach linear weniger bis 0 bei der vierfachen Zielzeit.
// Vorher galt für alle Größen dasselbe (600 − Sekunden) – damit war 9×9 gegenüber 4×4 stark benachteiligt.
const TIME_GOAL={4:30,5:45,6:60,7:90,8:120,9:150};
const timePts=(sec,n)=>{const T=TIME_GOAL[n]||60;return Math.round(600*Math.max(0,Math.min(1,(4*T-(sec|0))/(3*T))))};
const timeRate=(sec,n)=>{const T=TIME_GOAL[n]||60;return sec<=T?'⚡ Blitzschnell':sec<=2*T?'👍 Schnell':sec<=3*T?'🙂 Gut':'🐢 Gemütlich'};
// Punkte-Aufschlüsselung (Ergebnis-Fenster) – Summe = dailyScore
const scoreParts=(moves,p,sec,h,pts,n)=>({base:1000,mv:-50*Math.max(0,moves-p)+100*Math.max(0,p-moves),time:timePts(sec,n),combo:pts||0,hint:-150*h});
const dailyScore=(moves,p,sec,h,pts,n=N)=>{const q=scoreParts(moves,p,sec,h,pts,n);return Math.max(100,Math.round(q.base+q.mv+q.time+q.combo+q.hint))};
// 1) Jeder Punktgewinn wird in einem geschlossenen Protokoll nachgerechnet.
//    Weicht der Punktestand am Ende davon ab (z. B. durch Speicher-Manipulation), wird nichts gemeldet.
// 2) Noch nicht gesendete Ergebnisse liegen signiert im Speicher – nachträglich geänderte Werte werden verworfen.
const Audit=(()=>{
  let sc=0,mv=0,bad='',on=false;
  const K=[0x6472,0x6568,0x7765,0x726b].map((x,i)=>x^(0x2d1f*(i+1)));
  function h32(str,seed){let h=seed>>>0;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0;h^=h>>>13}return h>>>0}
  const sign=(...a)=>{const s=a.join('|');return h32(s,K[0]^K[2]).toString(36)+h32(s,K[1]^K[3]).toString(36)};
  return{
    reset(){sc=0;mv=0;bad='';on=true},
    move(){mv++},
    units(k,gained){if(!on)return;if(!(k>=1&&k<=3*N))bad=bad||'units';if(gained!==unitPts(k))bad=bad||'sum';sc+=gained},
    solve(p,u,gained){if(!on)return;if(!(p>=1&&p<=20&&u>=1))bad=bad||'solve';if(gained!==solveBonus(p,u))bad=bad||'bonus';sc+=gained},
    ok(score,moves){if(!on)return false;return !bad&&sc===score&&mv===moves&&score>0},
    okDaily(final,moves,p,sec,h,n=N){if(!on)return false;return !bad&&mv===moves&&final===dailyScore(moves,p,sec,h,sc,n)},
    get pts(){return sc},
    get reason(){return bad||'mismatch'},
    sign,
    off(){on=false}};
})();
