// ---------- Darstellung: Spielfeld (Canvas), Anzeigen, Info-Leiste, Effekte ----------
let S=0,M=0,cell=0,raf=0,COLS=[],drag=null,anim=null,sel=null,hintMv=null,hintT=0,winT=0,lastOk=0;
function readColors(){const cs=getComputedStyle(document.body);COLS=range(9).map(i=>(cs.getPropertyValue('--c'+i)||'#888').trim()||'#888')}
function layout(){
  const r=cv.getBoundingClientRect(),dpr=window.devicePixelRatio||1;
  S=r.width||300;cv.width=Math.round(S*dpr);cv.height=Math.round(S*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
  M=Math.max(12,S*.042);cell=(S-2*M)/N;draw();
}
function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function hexRgb(c){c=c.replace('#','');if(c.length===3)c=c.split('').map(x=>x+x).join('');const n=parseInt(c,16);return[n>>16,n>>8&255,n&255]}
function shade(c,f){try{let[r,gg,b]=hexRgb(c);const t=f<0?0:255,p=Math.abs(f);return`rgb(${Math.round((t-r)*p+r)},${Math.round((t-gg)*p+gg)},${Math.round((t-b)*p+b)})`}catch(e){return c}}
function lum(c){try{const[r,gg,b]=hexRgb(c);return(.299*r+.587*gg+.114*b)/255}catch(e){return .6}}
// Stein im aktuellen Design (Oberfläche siehe 11b-designs.js)
function drawTile(x,y,v,sc=1){
  const gap=Math.max(2,cell*.07),w=(cell-2*gap)*sc,ox=x+(cell-w)/2,oy=y+(cell-w)/2,col=COLS[v]||'#888';
  paintStone(ctx,ox,oy,w,col,v);if(settings.numbers&&!isColor())stoneNum(ctx,ox,oy,w,col,v);   // 🎨 Farben: nur Farben, keine Zahlen (v3.12.1)
}
function curOffset(){
  if(anim){const p=Math.min(1,(performance.now()-anim.t0)/anim.dur),e=1-Math.pow(1-p,3);return{t:anim.t,i:anim.i,off:anim.from+(anim.to-anim.from)*e}}
  if(drag&&drag.axis)return{t:drag.axis,i:drag.i,off:drag.off};
  const nd=nudgeOffset();if(nd)return nd;   // Hinweis nach Pause: Linie wackelt leicht
  return null;
}
function draw(){
  if(!S||!g.length)return;
  const now=performance.now(),o=curOffset(),cs=getComputedStyle(document.body);
  const preview=o&&mod(Math.round(o.off),N)?applyMove(g,{t:o.t,i:o.i,k:mod(Math.round(o.off),N)}):g;
  const st=check(preview),okC=(cs.getPropertyValue('--c2')||'#3ddc97').trim(),line=(cs.getPropertyValue('--line')||'#262b45').trim();
  ctx.clearRect(0,0,S,S);
  const IW=N*cell;
  ctx.fillStyle='rgba(0,0,0,.22)';rr(M-3,M-3,IW+6,IW+6,12);ctx.fill();
  // leere Felder (wie KIPPWERK-Zellen)
  const cellC=(cs.getPropertyValue('--cell')||'#1d2238').trim()||'#1d2238';
  for(let r=0;r<N;r++)for(let c=0;c<N;c++){const gap=Math.max(2,cell*.07);ctx.fillStyle=cellC;rr(M+c*cell+gap,M+r*cell+gap,cell-2*gap,cell-2*gap,(cell-2*gap)*.22);ctx.fill()}
  // Randmarken: fertige Reihen/Spalten
  const mk=(x,y,w,h,ok)=>{ctx.fillStyle=ok&&settings.marks?okC:line;rr(x,y,w,h,Math.min(w,h)/2);ctx.fill()};
  const mw=Math.max(3,M*.3),ml=cell*.46;
  for(let i=0;i<N;i++){
    const c=M+i*cell+(cell-ml)/2;
    mk((M-mw)/2-1,c,mw,ml,st.rows[i]);mk(S-M+(M-mw)/2+1,c,mw,ml,st.rows[i]);
    mk(c,(M-mw)/2-1,ml,mw,st.cols[i]);mk(c,S-M+(M-mw)/2+1,ml,mw,st.cols[i]);
  }
  // Steine (die gezogene Linie läuft ringförmig durch)
  ctx.save();ctx.beginPath();ctx.rect(M,M,IW,IW);ctx.clip();
  const wave=winT?(now-winT):0;
  for(let r=0;r<N;r++)for(let c=0;c<N;c++){
    let sc=1;
    if(winT){const d=wave-(r+c)*45;if(d>0&&d<380)sc=1+.16*Math.sin(d/380*Math.PI)}
    if(o&&o.t==='r'&&o.i===r){const p=mod(c+o.off,N);drawTile(M+p*cell,M+r*cell,g[r][c],sc);if(p>N-1)drawTile(M+(p-N)*cell,M+r*cell,g[r][c],sc)}
    else if(o&&o.t==='c'&&o.i===c){const p=mod(r+o.off,N);drawTile(M+c*cell,M+p*cell,g[r][c],sc);if(p>N-1)drawTile(M+c*cell,M+(p-N)*cell,g[r][c],sc)}
    else drawTile(M+c*cell,M+r*cell,g[r][c],sc);
  }
  if(o){ctx.fillStyle=o.glow!=null?`rgba(255,193,69,${.28*o.glow})`:'rgba(255,255,255,.07)';if(o.t==='r')ctx.fillRect(M,M+o.i*cell,IW,cell);else ctx.fillRect(M+o.i*cell,M,cell,IW)}
  ctx.restore();
  // Vorschau beim Ziehen: was würde durch diese Drehung fertig? (Einstiegshilfe – leuchtet grün, bevor man loslässt)
  if(o&&preview!==g&&settings.marks){const cur=check(g),pulse=.55+.45*Math.sin(now/140),GL=`rgba(61,220,151,${.05+.05*pulse})`;
    ctx.save();ctx.fillStyle=GL;ctx.strokeStyle=okC;ctx.lineWidth=2.4;ctx.shadowColor=okC;ctx.shadowBlur=10;
    for(let i=0;i<N;i++){
      if(st.rows[i]&&!cur.rows[i]){rr(M+1,M+i*cell+1,IW-2,cell-2,10);ctx.fill();ctx.stroke()}
      if(st.cols[i]&&!cur.cols[i]){rr(M+i*cell+1,M+1,cell-2,IW-2,10);ctx.fill();ctx.stroke()}}
    if(BR){let bb=0;for(let by=0;by<N/BR;by++)for(let bx=0;bx<N/BC;bx++,bb++)if(st.boxes[bb]&&!cur.boxes[bb]){rr(M+bx*BC*cell+2,M+by*BR*cell+2,BC*cell-4,BR*cell-4,10);ctx.fill();ctx.stroke()}}
    else for(let q=0;q<N;q++)if(st.boxes[q]&&!cur.boxes[q])regionPath(q,M,cell,3,true);
    ctx.restore();
    const gain=st.ok-cur.ok;if(gain>0&&!o.glow){const lbl='+'+gain+' ✓';ctx.font=`700 ${Math.round(Math.max(13,cell*.3))}px "Space Grotesk",sans-serif`;
      const tw=ctx.measureText(lbl).width+14,th=Math.max(20,cell*.42);ctx.fillStyle=okC;rr(S/2-tw/2,2,tw,th,th/2);ctx.fill();ctx.fillStyle='#062014';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(lbl,S/2,2+th/2+1)}}
  // Blockrahmen: grün = Block fertig
  if(BR){let b=0;
  for(let by=0;by<N/BR;by++)for(let bx=0;bx<N/BC;bx++,b++){
    const bok=st.boxes[b]&&settings.marks;ctx.strokeStyle=bok?okC:'rgba(233,236,255,.26)';ctx.lineWidth=bok?2.6:2;
    rr(M+bx*BC*cell+1.5,M+by*BR*cell+1.5,BC*cell-3,BR*cell-3,9);ctx.stroke();
  }}else{
    // Puzzle-Blöcke (5×5, 7×7): kräftige Linien an jeder Blockgrenze, fertige Blöcke grün
    ctx.save();ctx.lineCap='round';ctx.strokeStyle='rgba(233,236,255,.62)';ctx.lineWidth=Math.max(3,cell*.06);ctx.beginPath();
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){if(c<N-1&&REG[r][c]!==REG[r][c+1]){ctx.moveTo(M+(c+1)*cell,M+r*cell+2);ctx.lineTo(M+(c+1)*cell,M+(r+1)*cell-2)}
      if(r<N-1&&REG[r][c]!==REG[r+1][c]){ctx.moveTo(M+c*cell+2,M+(r+1)*cell);ctx.lineTo(M+(c+1)*cell-2,M+(r+1)*cell)}}
    ctx.stroke();ctx.restore();
    if(settings.marks)for(let q=0;q<N;q++)if(st.boxes[q]){ctx.save();ctx.strokeStyle=okC;ctx.lineWidth=2.6;regionPath(q,M,cell,1.5,false);ctx.restore()}}
  // Auswahl (Tastatur)
  if(sel&&!o&&!solved){ctx.strokeStyle=(cs.getPropertyValue('--c1')||'#ffc145').trim();ctx.lineWidth=2.5;rr(M+sel.c*cell+2,M+sel.r*cell+2,cell-4,cell-4,cell*.2);ctx.stroke()}
  // Tipp: markierte Linie + Richtung
  if(hintMv&&!o){
    const pulse=.35+.25*Math.sin((now-hintT)/180),m=hintMv,amber='255,193,69';
    ctx.fillStyle=`rgba(${amber},${pulse*.45})`;ctx.strokeStyle=`rgba(${amber},${.5+pulse})`;ctx.lineWidth=2.5;
    const k=m.k>N/2?m.k-N:m.k;let x,y,w,h;
    if(m.t==='r'){x=M;y=M+m.i*cell;w=IW;h=cell}else{x=M+m.i*cell;y=M;w=cell;h=IW}
    rr(x+1,y+1,w-2,h-2,10);ctx.fill();ctx.stroke();
    const lbl=(m.t==='r'?(k>0?'→':'←'):(k>0?'↓':'↑'))+' '+Math.abs(k);ctx.font=`700 ${Math.round(Math.max(14,cell*.34))}px "Space Grotesk",sans-serif`;
    const tw=ctx.measureText(lbl).width+16,th=Math.max(22,cell*.5),cx=x+w/2,cy=y+h/2;
    ctx.fillStyle=`rgb(${amber})`;rr(cx-tw/2,cy-th/2,tw,th,th/2);ctx.fill();
    ctx.fillStyle='#1a1300';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(lbl,cx,cy+1);
  }
  if(o&&o.glow!=null){ctx.strokeStyle=`rgba(255,193,69,${.85*o.glow})`;ctx.lineWidth=2.5;if(o.t==='r')rr(M+1,M+o.i*cell+1,IW-2,cell-2,10);else rr(M+o.i*cell+1,M+1,cell-2,IW-2,10);ctx.stroke()}
  if(anim||hintMv||nudgeLine||(winT&&wave<2*N*45+400)){cancelAnimationFrame(raf);raf=requestAnimationFrame(frame)}
}
function frame(){if(anim&&performance.now()-anim.t0>=anim.dur){const a=anim;anim=null;if(a.done)a.done()}draw()}
addEventListener('resize',()=>{try{layout();renderInfo()}catch(e){}});
$('infobar').addEventListener('click',e=>{if(e.target.id==='hpVid')hintVideo()});

// ---------- Zeit ----------
const elapsed=()=>tAcc+(ticking?Date.now()-tStart:0);
const fmtT=ms=>{const s=Math.floor(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function clockOn(){if(!ticking&&!solved&&started){ticking=true;tStart=Date.now()}}
function clockOff(){if(ticking){tAcc+=Date.now()-tStart;ticking=false}}
let timeSlot=0;   // welche HUD-Kachel die Zeit zeigt (0 = keine)
const liveScore=()=>solved?score:dailyScore(used,par,Math.round(elapsed()/1000),hints,Audit.pts);
setInterval(()=>{if(ticking&&timeSlot)$('h'+timeSlot).textContent=fmtT(elapsed());if(ticking&&mode==='classic'&&!solved){$('h2').textContent=fmt(liveScore());$('h3').classList.toggle('warn',elapsed()/1000>(TIME_GOAL[N]||60))}},250);

// ---------- Anzeigen oben (HUD) ----------
const fmt=n=>(+n||0).toLocaleString(LOC());
function hudSet(i,label,val,bar){$('h'+i+'l').textContent=label;$('h'+i).textContent=val;
  const br=$('h'+i+'bar');if(br){br.parentNode.style.display=bar==null?'none':'';if(bar!=null)br.style.width=Math.max(0,Math.min(100,bar))+'%'}}
function render(){
  const t=fmtT(elapsed());
  if(tut){hudSet(1,'Züge',used,null);hudSet(2,'Par',par);hudSet(3,'Schritt',Math.min(tut.step+1,3)+'/3');hudSet(4,'Punkte',fmt(score))}
  else if(mode==='level'){
    hudSet(1,'Züge übrig',movesLeft,movesLeft/LV.moves*100);hudSet(2,'Par',par);hudSet(3,'Zeit',t);hudSet(4,'Sterne',starsHtmlPlain(starsFor(Math.max(used,1),par,hints)));
    $('h1').classList.toggle('warn',movesLeft<=3);
  }else if(mode==='daily'){
    const od=practice&&loadDaily();
    hudSet(1,'Züge',used);hudSet(2,'Par',par);hudSet(3,'Zeit',t);hudSet(4,od?'Gewertet':'Tipps',od?fmt(od.score):hints);
    $('h1').classList.toggle('warn',used>par);
  }else if(mode==='classic'){
    // v3.8: Züge mit Par und Punkte live (sinken mit Zügen über Par, Tipps und Zeit) – für Sudoku und Farben
    hudSet(1,'Züge',used+' / '+par);hudSet(2,'Punkte',fmt(liveScore()));hudSet(3,I18N.tr('Zeit')+' ⏱'+fmtT((TIME_GOAL[N]||60)*1000),t);hudSet(4,'Rekord',best?fmt(best):'–');
    $('h1').classList.toggle('warn',used>par);
  }else if(mode==='training'){
    hudSet(1,'Züge',used,null);hudSet(2,'Par',par);hudSet(3,'Zeit',t);hudSet(4,'Gelöst',trainSolved);$('h1').classList.remove('warn');
  }else{   // ⚡ Blitz
    hudSet(1,'Restzeit',fmtT(blitzMs+999),blitzMs/(BLITZ.secs*1000)*100);hudSet(2,'Par',par);hudSet(3,'Punkte',fmt(score));hudSet(4,'Rekord',fmt(Math.max(best,score)));
    $('h1').classList.toggle('warn',blitzMs<15000);
  }
  timeSlot=mode==='endless'||tut?0:3;
  updTools();renderInfo();
}
const starsHtmlPlain=n=>'★'.repeat(n)+'☆'.repeat(3-n);
function updTools(){
  $('undoBtn').disabled=!hist.length||solved||over;$('resetBtn').disabled=!hist.length||solved||over;$('hintBtn').disabled=solved||over;{const sh=$('shuffleBtn');let du=false;try{du=Friends.inDuel()}catch(e){}sh.style.display=mode==='classic'&&!du&&!tut?'':'none';sh.disabled=busy}
  const hl=hintLabel();if($('hintBtn').textContent!==hl)$('hintBtn').textContent=hl;
}

// ---------- Info-Leiste unter dem Feld ----------
const LEGEND='<div class="ib-legend"><span><i style="background:var(--line)"></i>nichts</span><span><i style="background:var(--c3)"></i>1 fertig</span><span><i style="background:var(--c2)"></i>×2</span><span><i style="background:var(--c1)"></i>×3</span><span><i style="background:var(--c0)"></i>×4</span><span><i style="background:var(--c4)"></i>×5</span><span><i style="background:#fff"></i>×6+</span><span>· ❓</span></div>';
function bumpCombo(t){setTimeout(()=>{const e=document.querySelector('#infobar .cc[data-t="'+t+'"] b');if(e){e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump')}},0)}
const comboSummary=()=>combos[0]?`${combos[0]} ${combos[0]===1?'Combo':'Combos'} (`+[6,5,4,3,2].filter(k=>combos[k]).map(k=>combos[k]+'× '+COMBOS[k].replace('!','')).join(', ')+')':'keine Combo';
function renderInfo(){
  const ib=$('infobar');if(!ib||getComputedStyle(ib).display==='none'||!g.length)return;
  const st=check(g),[nb]=[N];
  const bar=(l,v,max)=>`<div class="pg${v>=max?' ok':''}"><span>${l}</span><b>${v}/${max}</b><div class="bar"><i style="width:${v/max*100}%"></i></div></div>`;
  const prog=`<div class="ib-box"><small><span>Fortschritt · ${mode==='level'?'Etappe '+stg(lvNo):mode==='daily'?'Tagesspiel '+dayLabel(dailyNo()):mode==='classic'?I18N.tr(isColor()?'🎨 Farben':'Klassisch'):'Rätsel '+level} · ${N}×${N}</span></small><div class="pgs${isColor()?' one':''}">${isColor()?bar('Einfarbige Blöcke',st.boxes.filter(Boolean).length,nb):bar('Reihen',st.rows.filter(Boolean).length,N)+bar('Spalten',st.cols.filter(Boolean).length,N)+bar('Blöcke',st.boxes.filter(Boolean).length,nb)}</div></div>`;
  const CC=[[1,'Fertig','k1'],[2,'Good','k2'],[3,'Super','k3'],[4,'Mega','k4'],[5,'Monster','k5'],[6,'Ultra','k6']];
  const counter=`<div class="ib-box cbox"><small><span>Combos${combos[0]?' '+combos[0]+' · beste ×'+bestChain:''}${mode==='endless'?' · '+cleared+' gelöst':mode==='training'?' · '+trainSolved+' gelöst':''}</span></small><div class="ccs">${CC.map(([i,l,k])=>`<div class="cc ${k}${combos[i]?' on':''}" data-t="${i}"><b>${combos[i]}</b><small>${l}</small></div>`).join('')}</div></div>`;
  const dots=(arr,max)=>{const a=arr.slice(-max);return `<div class="ib-dots">${a.map(c=>`<span class="k${Math.min(c,6)}"></span>`).join('')}${'<span class="e"></span>'.repeat(max-a.length)}</div>`};
  let h=prog;
  if(mode==='level'){const p=par,two=p+Math.ceil(p/2)+1;
    h+=`<div class="ib-box"><small>Ziel · Etappe ${stg(lvNo)}${LV.boss?' · 👑 Boss':''}</small><div class="ib-goal${used<=p?' ok':''}"><span>★★★</span><span>${p===1?'in Par: mit 1 Zug':'in Par: höchstens '+p+' Züge'}${hints?' (mit Tipp max. ★★)':''}</span><b>${used}/${p}</b></div><div class="ib-goal${used<=two?' ok':''}"><span>★★</span><span>höchstens ${two} Züge</span><b>${used}/${two}</b></div><div class="ib-goal"><span>★</span><span>lösen, bevor die ${LV.moves} Züge alle sind</span><b>${movesLeft}</b></div></div>`;
  }
  h+=counter;
  {hpTick();const nx=hpNext(),canV=Ads.canRescue&&HP.n<HINTS.max;
   h+=`<div class="ib-box hpbox"><small><span>💡 Tipps ${HP.n}/${HINTS.max}</span><span id="hpWait">${HP.n<HINTS.max?I18N.t('+1 in {t}',{t:fmtWait(nx)}):I18N.tr('voll')}</span></small><div class="hpbar">${Array.from({length:HINTS.max},(_,i)=>`<i class="${i<HP.n?'on':''}"></i>`).join('')}${canV?`<button class="hpvid" id="hpVid">🎬 +1</button>`:''}</div></div>`}
  h+=`<div class="ib-box tap" data-help="hVerlauf"><small>${mode==='daily'?'Dein Raster · Tagesspiel '+dayLabel(dailyNo()):'Verlauf · letzten 40 Züge'}</small>${dots(history,40)}${LEGEND}</div>`;
  const wide=matchMedia('(min-aspect-ratio:1/1) and (min-width:760px) and (min-height:520px)').matches;
  if(wide)h+=`<div class="ib-box"><small>Steuerung</small><div class="ib-hint" style="text-align:left;margin-top:6px">🖱 Reihe/Spalte mit gedrückter Maustaste ziehen<br>⌨ Feld anklicken, dann Pfeiltasten (Umschalt+Pfeil = Auswahl bewegen)<br>Z zurück · R Neustart · H Tipp · Esc Menü</div></div>`;
  else h+=`<div class="ib-hint" style="visibility:${history.length<2?'visible':'hidden'}">Tipp: Ziehe eine Reihe seitwärts oder eine Spalte hoch/runter</div>`;
  ib.innerHTML=h;
}

// ---------- Effekte ----------
// Position eines Feldes in Pixeln (relativ zum Spielfeld)
const cellPx=(r,c)=>({x:M+(c+.5)*cell,y:M+(r+.5)*cell});
function floatAt(txt,r,c,color){
  const f=document.createElement('div');f.className='float';f.textContent=txt;f.style.color=color||'#fff';
  const p=cellPx(r,c);f.style.left=p.x+'px';f.style.top=p.y+'px';boardEl.appendChild(f);setTimeout(()=>f.remove(),950);
}
// Partikel bei fertigen Einheiten – mehr und weiter bei Combos
let ptAlive=0,ptSeed=12345;
const ptRnd=()=>(ptSeed=(ptSeed*1103515245+12345)>>>0)/4294967296;
function burstAt(r,c,col,chain){
  if(ptAlive>160||document.hidden)return;
  const n=chain>=4?6:chain>=2?4:3,reach=22+Math.min(chain,6)*8,p0=cellPx(r,c);
  for(let k=0;k<n;k++){
    const p=document.createElement('i');p.className='pt';const a=ptRnd()*6.2832,d=reach*(.55+ptRnd()*.7);
    p.style.cssText=`left:${p0.x}px;top:${p0.y}px;background:${col};color:${col};--dx:${(Math.cos(a)*d).toFixed(1)}px;--dy:${(Math.sin(a)*d).toFixed(1)}px`;
    boardEl.appendChild(p);ptAlive++;setTimeout(()=>{p.remove();ptAlive--},800)}}
// Umriss eines Puzzle-Blocks (Kanten zu Nachbarn außerhalb des Blocks), etwas eingerückt; fill = Felder einfärben
function regionPath(q,M,cell,ins,fill){const inR=(r,c)=>r>=0&&c>=0&&r<N&&c<N&&REG[r][c]===q;
  if(fill)for(const[r,c]of REGC[q])ctx.fillRect(M+c*cell+1,M+r*cell+1,cell-2,cell-2);
  ctx.beginPath();for(const[r,c]of REGC[q]){const x0=M+c*cell,y0=M+r*cell,x1=x0+cell,y1=y0+cell;
    if(!inR(r-1,c)){ctx.moveTo(x0+(inR(r,c-1)?0:ins),y0+ins);ctx.lineTo(x1-(inR(r,c+1)?0:ins),y0+ins)}
    if(!inR(r+1,c)){ctx.moveTo(x0+(inR(r,c-1)?0:ins),y1-ins);ctx.lineTo(x1-(inR(r,c+1)?0:ins),y1-ins)}
    if(!inR(r,c-1)){ctx.moveTo(x0+ins,y0+(inR(r-1,c)?0:ins));ctx.lineTo(x0+ins,y1-(inR(r+1,c)?0:ins))}
    if(!inR(r,c+1)){ctx.moveTo(x1-ins,y0+(inR(r-1,c)?0:ins));ctx.lineTo(x1-ins,y1-(inR(r+1,c)?0:ins))}}
  ctx.stroke()}
function unitCells(u){const t=u[0],i=+u.slice(1),out=[];
  if(t==='r')for(let c=0;c<N;c++)out.push([i,c]);else if(t==='c')for(let r=0;r<N;r++)out.push([r,i]);
  else out.push(...REGC[i].map(x=>x.slice()))
  return out}
function banner(txt,cls,sub){const b=document.createElement('div');b.className='banner'+(cls?' '+cls:'');b.textContent=txt;
  if(sub){const s=document.createElement('small');s.textContent=sub;b.appendChild(s)}
  boardEl.appendChild(b);setTimeout(()=>b.remove(),cls==='combo c5'?1650:cls==='combo c4'?1350:1150)}
const COMBOS=[null,null,'GOOD!','SUPER!','MEGA!','MONSTER!','ULTRA!'];
const TIER=n=>Math.min(n,6);   // 2 GOOD · 3 SUPER · 4 MEGA · 5 MONSTER · 6+ ULTRA
function comboFx(n){
  if(n<2)return;const lv=TIER(n);
  banner(COMBOS[lv],'combo c'+lv,'COMBO ×'+n);sfx.combo(Math.min(lv,5));try{Fly.react(lv>=5?'ultra':'combo')}catch(e){}
  if(lv>=4){boardEl.classList.remove('flash');void boardEl.offsetWidth;boardEl.classList.add('flash');setTimeout(()=>boardEl.classList.remove('flash'),500)}
  const fx=c=>{boardEl.classList.remove('jolt','quake','ultra');void boardEl.offsetWidth;boardEl.classList.add(c);setTimeout(()=>boardEl.classList.remove(c),820)};
  if(lv>=6)fx('ultra');else if(lv>=5)fx('quake');else if(lv>=4)fx('jolt');
  haptic(lv>=5?'win':lv>=4?'heavy':'medium');
}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
