// ---------- Grundwerte: Feldgrößen, Farben, Welten, Etappen, Spielzustand ----------
// DREHWERK: Sudoku-Regeln (jede Zahl genau einmal pro Reihe, Spalte, Block) + Zauberwürfel-Mechanik
// (Reihen und Spalten drehen sich ringförmig). Gespielt wird auf 4×4, 6×6 oder 9×9.
const BOX={4:[2,2],6:[2,3],8:[2,4],9:[3,3]};    // [Blockhöhe, Blockbreite] – rechteckige Blöcke
// 5×5 und 7×7 haben keine rechteckigen Blöcke → „Puzzle-Blöcke“ (unregelmäßig, zusammenhängend, je n Felder), geprüft lösbar (tools: /tmp/jig)
const JIG={"5": ["11112|10002|00222|33344|33444", "33332|30022|00042|11142|11444", "44122|41122|41120|43300|33300", "22224|24444|00333|00133|01111", "11000|11200|14222|44233|44333", "33000|33100|43111|42221|44422", "44443|00143|01113|01233|02222", "33011|33011|30012|44022|44422"], "7": ["0003366|0033666|0333665|0411155|4421155|4421155|4422222", "3000000|3304444|3311145|3366145|6662145|6222115|6222555", "3334466|0034466|0033446|0003466|2225555|2211155|2211115", "4333000|4333000|4435550|4411555|2411156|2221666|2221666", "2222266|2111166|2110166|4440006|4400333|4405333|5555553", "2222000|2233300|2333600|1113664|1111664|5555664|5554444", "1111222|1144422|1446622|3446600|3366500|3365500|3355550", "1111000|5511000|5221206|5222266|5554466|3334446|3333446"]};
// Regionen-Karte: Zelle → Block-Nr. (rechteckig: wie bisher Reihe der Blöcke × Blöcke je Reihe + Spalte)
function regMap(n,id){if(BOX[n]){const[br,bc]=BOX[n];return Array.from({length:n},(_,r)=>Array.from({length:n},(_,c)=>Math.floor(r/br)*(n/bc)+Math.floor(c/bc)))}
  return JIG[n][(id|0)%JIG[n].length].split('|').map(r=>[...r].map(Number))}
let REG=null,REGC=[],REGID=0;
// Variante (v3.4): 'sudoku' = jede Reihe/Spalte/Block jede Zahl einmal · 'color' = 🎨 Farben: jeder Block einfarbig (wie die Seiten eines Zauberwürfels)
let VARIANT='sudoku';const COLOR_SIZES=[4,6,8,9];   // = CLASSIC_SIZES
const isColor=()=>VARIANT==='color';
const boardKey=()=>isColor()?100+N:N;   // Bestenliste: Farben-Rätsel getrennt (104/106/109)   // aktuelle Karte, Zellen je Block, Karten-Nr.
const SIZES=[4,5,6,7,8,9];
// Klassisch (v3.8): Sudoku und Farben je 4×4, 6×6, 8×8, 9×9. 4×4 und 6×6 frei; 8×8 nach 5 gelösten 6×6, 9×9 nach 5 gelösten 8×8 – je Spielart getrennt.
// 5×5/7×7 (Puzzle-Blöcke) bleiben im Code für später, werden derzeit nirgends angeboten.
const CLASSIC_SIZES=[4,6,8,9],SIZE_FREE=[4,6],SIZE_NEED=5,SIZE_PREV={8:6,9:8};
const COLORS=['var(--c0)','var(--c1)','var(--c2)','var(--c3)','var(--c4)','var(--c5)','var(--c6)','var(--c7)','var(--c8)'];
const $=id=>document.getElementById(id);
const boardEl=$('board'), cv=$('cv'), ctx=cv.getContext('2d');

// Welten & Etappen: 10 Welten × 10 Etappen. Welt 1–2: 4×4, 3–6: 6×6, 7–10: 9×9. Die 10. Etappe jeder Welt ist ein 👑 Boss.
// Sanfte Kurve (v2.2): jede neue Feldgröße beginnt wieder mit Par 1–3, Zug-Limit großzügig (2 × Par + 3, Boss Par + 4).
const WORLDS=['Erste Drehungen','Viererwerk','Sechserfeld','Blockwerk','Drehmoment','Spiralwerk','Neunerfeld','Großes Rad','Meisterklasse','Finale'];
const WORLD_N=[4,4,6,6,6,6,9,9,9,9];
const WORLD_PAR=[[1,2],[2,4],[1,3],[2,4],[3,5],[4,6],[1,3],[2,4],[3,5],[4,6]];
const LEVELS=Array.from({length:100},(_,i)=>{
  const w=Math.floor(i/10),k=i%10,[lo,hi]=WORLD_PAR[w],boss=k===9;
  const par=boss?(w===0?hi:hi+1):lo+Math.round((hi-lo)*k/8);   // Welt 1: auch der Boss nur 2 Züge – erst gewinnen, dann wird es schwerer
  return{n:WORLD_N[w],par,moves:boss?par+4:par*2+3,boss};
});
// Sterne: ★★★ in Par (ohne Tipp) · ★★ bis Par + ½ Par + 1 · sonst ★
const starsFor=(used,par,hints)=>{let s=used<=par?3:used<=par+Math.ceil(par/2)+1?2:1;if(hints)s=Math.min(s,2);return s};

// ⚡ Blitz (intern mode='endless'): 3 Minuten, so viele Rätsel wie möglich, auf 4×4 oder 6×6. Alle drei Rätsel steigt das Par.
const BLITZ={secs:180,sizes:[4,6],parStart:{4:2,6:2},parMax:{4:4,6:5}};
const blitzPar=k=>Math.min(BLITZ.parStart[N]+Math.floor((k-1)/3),BLITZ.parMax[N]);
let blitzMs=0;
// 🎯 Training: kein Zug-Limit, keine Wertung – Größe und Schwierigkeit frei wählbar
// Fokus fürs erste Store-Release: Tagesspiel, Etappen, Klassisch. Training und Blitz sind fertig, kommen aber später als „neu“ (true = sichtbar).
const FEATURES={training:false,blitz:false};
const CLASSIC={par:{4:3,5:3,6:4,7:4,8:4,9:4}};   // 🧩 Klassisch: ein Rätsel, kein Zug-Limit, Punkte wie im Tagesspiel
const TRAIN={par:{4:[2,3,4],5:[2,3,5],6:[2,4,6],7:[2,4,5],8:[2,4,5],9:[2,4,6]},names:['Leicht','Mittel','Schwer']};
let trainSolved=0;

// Tagesspiel (v3.7): bunte Mischung, die täglich wechselt – Sudoku in allen Größen (auch Puzzle-Blöcke) und 🎨 Farben.
// Der Wochentag gibt nur die Schwierigkeit vor (Mo leicht … So groß); welche Art es wird, entscheidet das Datum – für alle Spieler gleich,
// nie zweimal hintereinander dieselbe Art. Einträge: [Größe, Par, 's' Sudoku | 'c' Farben]
const DAILY_POOL={1:[[4,3,'s'],[4,4,'s'],[4,3,'c'],[6,3,'c']],2:[[4,4,'s'],[6,3,'s'],[4,4,'c'],[6,3,'c']],3:[[6,3,'s'],[6,4,'s'],[6,4,'c'],[8,3,'c']],
  4:[[6,4,'s'],[8,3,'s'],[6,4,'c'],[9,3,'c']],5:[[6,5,'s'],[8,3,'s'],[6,5,'c'],[8,4,'c']],6:[[6,5,'s'],[8,4,'s'],[8,4,'c'],[9,4,'c']],0:[[9,4,'s'],[8,4,'s'],[9,4,'c'],[9,5,'c']]};   // ohne 5×5/7×7 (v3.8)
const DAILY_LABEL=['Sonntags-Spezial','leicht','leicht','mittel','mittel','knifflig','schwer'];
function dailyPick(no){const d=noDate(no).getDay(),P=DAILY_POOL[d];return{d,P,i:hashStr('drehwerk-mix-'+no)%P.length}}
const dailySpec=(no=dailyNo())=>{const t=dailyPick(no),y=dailyPick(no-1),yv=y.P[y.i];let i=t.i;
  if(t.P[i][0]===yv[0]&&t.P[i][2]===yv[2])i=(i+1)%t.P.length;   // nicht dieselbe Art wie gestern
  const[n,par,v]=t.P[i];return{n,par,v:v==='c'?'color':'sudoku',label:DAILY_LABEL[t.d],sunday:t.d===0}};

let N=6,BR=2,BC=3;
let g=[],startG=[],scr=[],pathIdx=new Map(),par=0,parChecked=false;          // Feld, Startlage, Misch-Züge, Weg → Index, Par
let hist=[],used=0,hints=0,freeHints=1,everDone=new Set();  // Züge (auch Zurück zählt), Tipps, je Rätsel bereits fertige Einheiten
let score=0,level=1,busy=false,over=false,started=false,sound=true,best=0,solved=false;
let mode='endless',movesLeft=0,history=[],bestChain=0,combos=[0,0,0,0,0,0,0],practice=false,paused=false;
let cleared=0;      // gelöste Rätsel (Endlos) bzw. fertige Einheiten
let tAcc=0,tStart=0,ticking=false;
const SHARE_URL='https://benlukan.github.io/drehwerk/';
