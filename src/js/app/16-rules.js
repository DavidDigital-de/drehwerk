// ---------- Spielregeln: Dreh-Sudoku ----------
// Ein gelöstes Sudoku-Gitter wird mit Par Zügen „verdreht“ (Reihe seitwärts / Spalte hoch-runter, ringförmig).
// Ziel: jede Reihe, jede Spalte und jeder Block enthält jede Zahl genau einmal – jede gültige Lösung zählt, nicht nur die ursprüngliche.
const range=n=>[...Array(n).keys()];
const copyG=a=>a.map(r=>r.slice());
const keyOf=a=>a.map(r=>r.join('')).join('|');
const mod=(a,n)=>((a%n)+n)%n;
function shuffleR(a,rnd){for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function setSize(n,id){N=n;[BR,BC]=BOX[n]||[0,0];REGID=BOX[n]?0:(id|0)%JIG[n].length;REG=regMap(n,REGID);
  REGC=Array.from({length:n},()=>[]);for(let r=0;r<n;r++)for(let c=0;c<n;c++)REGC[REG[r][c]].push([r,c]);
  SIZES.forEach(s=>boardEl.classList.remove('n'+s));boardEl.classList.add('n'+n);boardEl.classList.toggle('jig',!BOX[n]);try{layout()}catch(e){}}
const regOf=n=>REG&&REG.length===n?REG:regMap(n,0);
// gelöstes Gitter: Grundmuster + Tausch von Zahlen, Reihen im Band, Bändern, Spalten im Stapel, Stapeln
function solvedGrid(n,rnd){
  if(isColor()){const R=regOf(n),perm=shuffleR(range(n),rnd);return R.map(row=>row.map(q=>perm[q]))}   // 🎨 jeder Block eine Farbe
  if(!BOX[n])return solvedJig(n,rnd);
  const [br,bc]=BOX[n];
  const base=(r,c)=>(bc*(r%br)+Math.floor(r/br)+c)%n;
  const sym=shuffleR(range(n),rnd);
  const rows=[].concat(...shuffleR(range(n/br),rnd).map(b=>shuffleR(range(br),rnd).map(i=>b*br+i)));
  const cols=[].concat(...shuffleR(range(n/bc),rnd).map(s=>shuffleR(range(bc),rnd).map(i=>s*bc+i)));
  return rows.map(r=>cols.map(c=>sym[base(r,c)]));
}
// Puzzle-Blöcke: zufällige Lösung per Rückverfolgung (Reihen, Spalten, Blöcke je einmal); bei zu langer Suche neu ansetzen
function solvedJig(n,rnd){const R=regOf(n);
  for(let tries=0;tries<50;tries++){const a=Array.from({length:n},()=>Array(n).fill(-1)),row=Array(n).fill(0),col=Array(n).fill(0),reg=Array(n).fill(0);let steps=0;
    const rec=i=>{if(i===n*n)return true;if(++steps>20000)return false;const r=Math.floor(i/n),c=i%n,q=R[r][c];
      for(const v of shuffleR(range(n),rnd)){const b=1<<v;if(row[r]&b||col[c]&b||reg[q]&b)continue;row[r]|=b;col[c]|=b;reg[q]|=b;a[r][c]=v;
        if(rec(i+1))return true;row[r]^=b;col[c]^=b;reg[q]^=b}return false};
    if(rec(0))return a}
  throw new Error('Keine Lösung für Puzzle-Blöcke '+n)}
// Zug {t:'r'|'c', i:Linie, k:Schritte} – positiv = nach rechts bzw. unten
function applyMove(a,m){
  const b=copyG(a),n=a.length;
  for(let x=0;x<n;x++){
    if(m.t==='r')b[m.i][mod(x+m.k,n)]=a[m.i][x];
    else b[mod(x+m.k,n)][m.i]=a[x][m.i];
  }
  return b;
}
const inv=m=>({t:m.t,i:m.i,k:mod(-m.k,N)});
// Einheiten: r0…, c0…, b0… → welche sind vollständig?
function check(a){
  const n=a.length,R=regOf(n),full=arr=>new Set(arr).size===n;
  if(isColor()){const col=Array(n).fill(-2);for(let r=0;r<n;r++)for(let c=0;c<n;c++){const q=R[r][c];col[q]=col[q]===-2?a[r][c]:col[q]===a[r][c]?col[q]:-1}
    const boxes=col.map(v=>v>=0),ok=boxes.filter(Boolean).length,no=Array(n).fill(false);return{rows:no,cols:no.slice(),boxes,ok,solved:ok===n}}
  const rows=range(n).map(i=>full(a[i])),cols=range(n).map(j=>full(a.map(r=>r[j]))),bm=Array(n).fill(0);
  for(let r=0;r<n;r++)for(let c=0;c<n;c++)bm[R[r][c]]|=1<<a[r][c];
  const F=(1<<n)-1,boxes=bm.map(m=>m===F);
  const ok=rows.filter(Boolean).length+cols.filter(Boolean).length+boxes.filter(Boolean).length;
  return{rows,cols,boxes,ok,solved:ok===3*n};
}
function doneUnits(a){const s=check(a),out=[];s.rows.forEach((v,i)=>v&&out.push('r'+i));s.cols.forEach((v,i)=>v&&out.push('c'+i));s.boxes.forEach((v,i)=>v&&out.push('b'+i));return out}
// mischen: Par Züge, nie zweimal dieselbe Linie hintereinander, kein Zwischenstand doppelt oder schon gelöst
function scramble(sol,k,rnd){
  const n=sol.length;let a=sol,last=null;
  const seen=new Map([[keyOf(a),0]]),mv=[];
  for(let s=0;s<k;s++){
    for(let tries=0;tries<300;tries++){
      const m={t:rnd()<.5?'r':'c',i:Math.floor(rnd()*n),k:1+Math.floor(rnd()*(n-1))};
      if(last&&last.t===m.t&&last.i===m.i)continue;
      const b=applyMove(a,m),kk=keyOf(b);
      if(seen.has(kk)||check(b).solved)continue;
      a=b;mv.push(m);seen.set(kk,mv.length);last=m;break;
    }
  }
  return{grid:a,moves:mv,seen};
}
function allMoves(){const o=[];for(const t of['r','c'])for(let i=0;i<N;i++)for(let k=1;k<N;k++)o.push({t,i,k});return o}
// Tipp: bester nächster Zug VOM AKTUELLEN STAND aus (kürzeste bekannte Restlänge) – nie „X Züge zurück“
function bestHint(){
  const curKey=keyOf(g);let bestH=null;
  const consider=(cost,move)=>{if(move&&(!bestH||cost<bestH.cost))bestH={cost,move}};
  // 1) Stand liegt auf dem Misch-Weg
  const idx=pathIdx.get(curKey);
  if(idx>0)consider(idx,inv(scr[idx-1]));
  // 2) eigener Verlauf: Rückweg als normale Drehung, bis der Misch-Weg erreicht ist
  const states=[startG];for(const m of hist)states.push(applyMove(states[states.length-1],m));
  const cur=states.findIndex(st=>keyOf(st)===curKey);
  for(let j=cur-1;j>=0;j--){const q=pathIdx.get(keyOf(states[j]));if(q!==undefined)consider(cur-j+q,inv(hist[cur-1]))}
  // 3) Vorwärtssuche: direkte Lösung oder Abkürzung auf den Misch-Weg
  const depth=N<=5?3:2,moves=allMoves();
  let frontier=[{a:g,first:null}];const seen=new Set([curKey]);
  for(let d=1;d<=depth;d++){
    if(bestH&&d>=bestH.cost)break;
    const next=[];
    for(const f of frontier)for(const m of moves){
      const b=applyMove(f.a,m),k=keyOf(b);if(seen.has(k))continue;seen.add(k);
      const first=f.first||m;
      if(check(b).solved){consider(d,first);continue}
      const q=pathIdx.get(k);if(q!==undefined)consider(d+q,first);
      if(d<depth)next.push({a:b,first});
    }
    frontier=next;
  }
  return bestH;
}
// Rätsel aufbauen (Größe n, Par p, Zufall rnd)
// ---------- Par prüfen: gibt es einen kürzeren Weg als das Verdrehen? ----------
// Meet-in-the-middle auf Zeichenketten: rückwärts von der Lösung (Tabelle), vorwärts vom Start (Tiefensuche),
// dazu jede ANDERE gültige Lösung in höchstens 2 Zügen. Geprüft wird bis Par−1 (4×4 vollständig, 6×6 bis 5, 9×9 bis 4 Züge).
function applyS(s,n,t,i,k){const a=s.split('');
  if(t==='r'){for(let x=0;x<n;x++)a[i*n+mod(x+k,n)]=s[i*n+x]}else{for(let y=0;y<n;y++)a[mod(y+k,n)*n+i]=s[y*n+i]}
  return a.join('')}
function validS(s,n){const R=regOf(n),F=(1<<n)-1,v=q=>s.charCodeAt(q)-48;
  if(isColor()){const col=Array(n).fill(-1);for(let r=0;r<n;r++)for(let c=0;c<n;c++){const q=R[r][c],x=v(r*n+c);if(col[q]<0)col[q]=x;else if(col[q]!==x)return false}return true}
  for(let i=0;i<n;i++){let r=0,c=0;for(let j=0;j<n;j++){r|=1<<v(i*n+j);c|=1<<v(j*n+i)}if(r!==F||c!==F)return false}
  const bm=Array(n).fill(0);for(let r=0;r<n;r++)for(let c=0;c<n;c++)bm[R[r][c]]|=1<<v(r*n+c);if(bm.some(m=>m!==F))return false
  return true}
function shortestUpTo(start,sol,maxD){
  const n=start.length,S=start.map(r=>r.join('')).join(''),T=sol.map(r=>r.join('')).join('');
  if(maxD<1)return 0;
  const MV=[];for(const t of['r','c'])for(let i=0;i<n;i++)for(let k=1;k<n;k++)MV.push([t,i,k]);
  const fa=Math.ceil(maxD/2),fb=maxD-fa,back=new Map([[T,0]]);let fr=[T];
  for(let d=1;d<=fb;d++){const nx=[];for(const s of fr)for(const[t,i,k]of MV){const u=applyS(s,n,t,i,k);if(!back.has(u)){back.set(u,d);nx.push(u)}}fr=nx}
  let best=0;
  const dfs=(s,d,last)=>{const b=back.get(s);if(b!==undefined&&d+b<=maxD&&(!best||d+b<best))best=d+b;
    if(d>0&&d<=2&&(!best||d<best)&&validS(s,n))best=d;
    if(d>=fa||(best&&d+1>=best))return;
    for(const m of MV){if(last&&last[0]===m[0]&&last[1]===m[1])continue;dfs(applyS(s,n,m[0],m[1],m[2]),d+1,m)}};
  dfs(S,0,null);return best}
function buildPuzzle(n,p,rnd){
  setSize(n,BOX[n]?0:Math.floor(rnd()*JIG[n].length));
  // so oft neu verdrehen, bis kein kürzerer Weg existiert (höchstens 8 Versuche; sonst gilt der gefundene kürzeste Weg als Par)
  const lim=Math.min(p-1,n>=7?4:5);   // Rechenzeit: bis 6×6 bis 5 Züge, ab 7×7 bis 4 Züge (Par 6 auf 5×5/6×6 damit vollständig geprüft)
  let sol,s,real=0;
  for(let a=0;a<8;a++){sol=solvedGrid(n,rnd);s=scramble(sol,p,rnd);real=shortestUpTo(s.grid,sol,Math.min(lim,s.moves.length-1));if(!real)break}
  g=s.grid;startG=copyG(g);scr=s.moves;pathIdx=s.seen;par=real||scr.length;parChecked=lim>=par-1;
  hist=[];used=0;hints=0;solved=false;hintMv=null;everDone=new Set(doneUnits(g));lastOk=check(g).ok;lifeThisPuzzle=false;
  tAcc=0;ticking=false;
}
