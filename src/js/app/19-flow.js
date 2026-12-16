// ---------- Spielablauf ----------
let totalMoves=0,undoStack=[],lifeThisPuzzle=false;
// Ein Zug (Drehung). undo:true = „Zurück“ – zählt auch als Zug, nimmt aber den letzten eigenen Zug zurück.
function doMove(m,undo){
  if(over||solved||!started||busy)return;
  m={t:m.t,i:m.i,k:mod(m.k,N)};if(!m.k)return;
  g=applyMove(g,m);hist.push(m);used++;totalMoves++;Audit.move();
  if(undo)undoStack.pop();else undoStack.push(m);
  if(mode==='level')movesLeft--;
  clockOn();hintMv=null;nudgeLine=null;lastAct=performance.now();undo?sfx.undo():sfx.turn(m.i);try{Fly.onMove(m.k>N/2?-1:1)}catch(e){}
  // Einheiten, die in diesem Rätsel zum ersten Mal fertig werden → Punkte, Combo
  const fresh=doneUnits(g).filter(u=>!everDone.has(u));fresh.forEach(u=>everDone.add(u));
  const k=fresh.length;history.push(k);
  if(k>0){
    const pts=unitPts(k);score+=pts;Audit.units(k,pts);
    bestChain=Math.max(bestChain,k);try{PStats.combo(k);if(k>=6)Badges.earn('ultra')}catch(e){}if(k===1)combos[1]++;else{combos[TIER(k)]++;combos[0]++;bumpCombo(TIER(k))}
    sfx.unit(k);if(k<2)haptic('light');if(k<2)try{Fly.react('unit')}catch(e){}
    for(const u of fresh)for(const [r,c] of unitCells(u))burstAt(r,c,COLS[g[r][c]],k);
    const [r0,c0]=unitCells(fresh[0])[Math.floor(N/2)];floatAt('+'+pts+(k>1?' ×'+k:''),r0,c0,COLS[g[r0][c0]]);
    comboFx(k);
    // ULTRA (×6+): +2 Tipps (dürfen über den Vorrat hinaus, bis 9) und in Etappen +1 Zug – höchstens einmal pro Rätsel, nicht im Tutorial.
    // Löst der Zug das Rätsel schon, gibt es nur die Tipps (ein Extra-Zug wäre dann nutzlos).
    // v3.10: der lösende Zug schließt fast immer viele Einheiten (4×4 ~6, 6×6 ~8–9, 8×8/9×9 ~10–12) → dort zählt nur ein außergewöhnliches Finale
    const solving0=check(g).solved,ultraOk=k>=6&&(!solving0||k>=({4:7,6:10,8:13,9:14}[N]||99));
    if(ultraOk&&!tut&&!lifeThisPuzzle){lifeThisPuzzle=true;const solving=solving0,mv=mode==='level'&&!solving;
      try{hpAdd(2,true)}catch(e){}if(mv)movesLeft++;
      setTimeout(()=>{banner('+2 💡'+(mv?' · +1 '+I18N.tr('ZUG'):''),'combo c6','ULTRA-BONUS');haptic('win');try{renderInfo()}catch(e){}},solving?300:1500)}
  }
  if(check(g).solved)return puzzleSolved();
  render();draw();musicSync();
  if(mode==='level'&&movesLeft<=0)return gameOver('moves');
  if(tut)tutNext();
}
function undo(){if(!undoStack.length||solved||over||busy||anim||tut)return;try{Fly.chat('undo')}catch(e){}doMove(inv(undoStack[undoStack.length-1]),true)}
// Neustart (v3.5): das Spiel beginnt wirklich neu – dasselbe Rätsel ab der Ausgangslage, Züge, Zeit, Punkte, Combos und Tipps auf 0.
// Etappe → wie bisher ganz von vorn (inkl. Zug-Limit), Blitz → neue Runde.
function resetPuzzle(){
  if(!hist.length||solved||over||busy||anim||tut)return;
  if(mode==='level')return start('level');
  if(mode==='endless')return start('endless');
  const keepT=mode==='daily'&&!practice;   // gewertetes Tagesspiel: Zeit läuft weiter (sonst könnte man erst probieren und dann sauber nachspielen)
  clockOff();g=copyG(startG);hist=[];undoStack=[];hintMv=null;nudgeLine=null;used=0;hints=0;totalMoves=0;
  score=0;bestChain=0;combos=[0,0,0,0,0,0,0];history=[];everDone=new Set(doneUnits(g));lastOk=check(g).ok;lifeThisPuzzle=false;
  if(!keepT){tAcc=0;ticking=false}else clockOn();Audit.reset();lastAct=performance.now();
  sfx.undo();render();draw();musicSync();try{Fly.react('level')}catch(e){}banner('⟲ '+I18N.tr('NEUSTART'),null,keepT?I18N.tr('Zeit läuft weiter'):'');
}
// Rätsel gelöst
function puzzleSolved(){
  solved=true;clockOff();sel=null;hintMv=null;winT=performance.now();busy=true;
  sfx.solve();haptic('win');render();draw();try{Fly.react('win')}catch(e){}
  if(tut)return tutDone();
  if(mode==='daily'||mode==='level'||mode==='classic')try{PStats.solved({inPar:used<=par,noHint:!hints,daily:mode==='daily'&&!practice,secs:Math.round(elapsed()/1000),n:N});setTimeout(()=>Badges.check(),2600)}catch(e){}   // Profil & Abzeichen
  if(mode==='endless'){   // ⚡ Blitz: Punkte, sofort weiter zum nächsten Rätsel (die Uhr läuft weiter)
    const b=solveBonus(par,used);score+=b;Audit.solve(par,used,b);cleared++;
    setTimeout(()=>banner(used<=par?'IN PAR!':'GELÖST!','combo c'+(used<=par?4:3),'+'+fmt(b)),150);
    render();
    setTimeout(()=>{if(over||mode!=='endless'||!started&&!paused)return;level++;nextPuzzle()},900);
    return;
  }
  if(mode==='training'){  // 🎯 Training: kurze Freude, dann das nächste Rätsel
    trainSolved++;setTimeout(()=>banner(used<=par?'IN PAR!':'GELÖST!','combo c'+(used<=par?4:3),I18N.t('{n} gelöst',{n:trainSolved})),150);
    render();
    setTimeout(()=>{if(over||mode!=='training'||!started&&!paused)return;level++;nextPuzzle()},1400);
    return;
  }
  setTimeout(()=>banner(mode==='daily'?'GELÖST!':'GESCHAFFT!'),200);
  busy=false;
  if(mode==='level')return levelWin();
  finishGame('solved');
}
function nextPuzzle(){
  winT=0;busy=false;undoStack=[];
  if(mode==='endless')buildPuzzle(N,blitzPar(level),Math.random);else buildPuzzle(N,TRAIN.par[N][+settings.trainD||0],Math.random);
  $('modeTag').textContent=modeTagText();
  clockOn();render();draw();musicSync();sfx.slide();
}

const EMO=c=>c<=0?'⬛':c===1?'🟦':c===2?'🟩':c===3?'🟨':c===4?'🟥':c===5?'🟪':'⬜';
function shareText(r){
  const rows=[];for(let i=0;i<r.hist.length;i+=10)rows.push(r.hist.slice(i,i+10).map(EMO).join(''));
  const en=I18N.lang==='en';
  return `DREHWERK ${en?'Daily':'Tagesspiel'} ${dayLabel(r.no,true)} · ${r.n}×${r.n}\n${starsHtmlPlain(r.stars)} ${r.moves} ${en?'moves':'Züge'} (Par ${r.par}) · ${fmtT(r.time*1000)}${r.hints?' · 💡'+r.hints:''}\n⭐ ${r.score.toLocaleString(LOC())} ${en?'points':'Punkte'}${r.streak>=2?`\n🔥 ${r.streak} ${en?'days in a row':'Tage in Folge'}`:''}\n${rows.join('\n')}\n${SHARE_URL}`;
}
function countdown(){
  const n=now(),t=nextDayStart();const m=Math.max(0,Math.ceil((t-n)/6e4));
  return I18N.t('Nächstes Tagesspiel in {h} h {m} min · um {t}',{h:Math.floor(m/60),m:m%60,t:dayStartTime()});
}

// Keine Züge mehr (Etappe) → Rettung per Video anbieten, sonst Ende
function gameOver(reason){
  over=true;busy=false;clockOff();sfx.over();haptic('heavy');musicSync();try{Fly.react('over')}catch(e){}
  const canVideo=!rescued&&Ads.canRescue;
  if(canVideo){
    $('rescueTitle').textContent='KEINE ZÜGE MEHR';
    $('rescueScore').textContent=mode==='level'?'ETAPPE '+stg(lvNo):fmt(score);
    const gain=`<b>${ADS_CONFIG.rescueMoves} Züge</b> extra`;
    $('rescueText').innerHTML='Fast geschafft? Schau ein kurzes Video'+` – dafür gibt es ${gain}.`;
    $('rescueBtn').style.display='';
    $('rescueBtn').disabled=false;$('rescueBtn').textContent='🎬 VIDEO ANSEHEN & WEITER';
    $('rescueHint').textContent='Video: einmal pro Runde';
    setTimeout(()=>$('rescueOv').classList.remove('hidden'),500);return;
  }
  endRound(reason);
}
function endRound(reason){mode==='level'?levelFail(reason):finishGame(reason)}
async function rescue(){
  $('rescueBtn').disabled=true;$('rescueBtn').textContent='VIDEO LÄDT …';
  const earned=await Ads.showReward();
  $('rescueOv').classList.add('hidden');
  if(!earned)return endRound('moves');
  rescued=true;applyRescue();
}
function applyRescue(msg){
  movesLeft+=ADS_CONFIG.rescueMoves;over=false;busy=false;started=true;render();draw();
  banner(msg||'+'+ADS_CONFIG.rescueMoves+' '+I18N.tr('ZÜGE'));sfx.level();musicSync();
}
function countRound(){gamesDone++;pendingInter=!!ADS_CONFIG.interstitialEvery&&Ads.native&&gamesDone%ADS_CONFIG.interstitialEvery===0&&!rescued&&!(mode==='level'&&lvNo<ADS_CONFIG.firstLevelWithAds)}
let adBusy=false;
function maybeInter(){if(pendingInter){pendingInter=false;adBusy=true;Promise.resolve(Ads.showInter()).finally(()=>setTimeout(()=>adBusy=false,1500))}}

// ⚡ Blitz-Uhr: läuft nur, solange gespielt wird (Menü, Einstellungen, Werbung → Pause)
let blitzLast=performance.now();
setInterval(()=>{const now=performance.now(),dt=now-blitzLast;blitzLast=now;
  if(mode!=='endless'||!started||over||paused||document.hidden||document.querySelector('.overlay:not(.hidden)'))return;
  blitzMs=Math.max(0,blitzMs-dt);
  const e=$('h1');if(e){e.textContent=fmtT(blitzMs+999);const br=$('h1bar');if(br)br.style.width=(blitzMs/(BLITZ.secs*1000)*100)+'%';e.classList.toggle('warn',blitzMs<15000)}
  if(blitzMs<=10000&&blitzMs>0&&Math.floor(blitzMs/1000)!==Math.floor((blitzMs+dt)/1000))sfx.tick();
  if(blitzMs<=0){busy=false;solved=false;finishGame('time')}else musicSync();
},200);
function modeTagText(){
  if(tut)return'Tutorial';
  if(mode==='daily')return(practice?'Übung ':'Tag ')+dayShort(dailyNo())+' · '+(isColor()?'🎨 '+I18N.tr('Farben')+' ':'')+N+'×'+N;
  if(mode==='level')return'Etappe '+stg(lvNo);
  if(mode==='classic'){let d=false;try{d=Friends.inDuel()}catch(e){}return (d?'⚔️ '+I18N.tr('Duell')+' · ':'')+(isColor()?'🎨 '+I18N.t('Farben {n}×{n}',{n:N}):I18N.t('Klassisch {n}×{n}',{n:N}))}
  if(mode==='training')return I18N.t('Training {n}×{n} · {d}',{n:N,d:I18N.tr(TRAIN.names[+settings.trainD||0])});
  return I18N.t('Blitz {n}×{n} · Rätsel {k}',{n:N,k:level});
}

// 🔀 Neu mischen (Klassisch, v3.12): neues Rätsel in derselben Größe und Spielart. Nach den ersten Zügen erst nach zweitem Antippen (Schutz vor Versehen).
let shufArm=0;
function shuffleNew(){if(mode!=='classic'||busy||anim||tut)return;try{if(Friends.inDuel())return}catch(e){}   // duelCfg() hat Nebenwirkungen (Aufgabe) – nur lesen
  if(hist.length&&!solved&&!over&&Date.now()-shufArm>2500){shufArm=Date.now();toast('🔀 '+I18N.tr('Nochmal tippen für ein neues Rätsel'));return}
  shufArm=0;['overOv','lvlOv'].forEach(i=>$(i).classList.add('hidden'));start('classic');banner('🔀 '+I18N.tr('NEU GEMISCHT'))}
$('shuffleBtn').onclick=shuffleNew;
document.addEventListener('keydown',e=>{if((e.key==='n'||e.key==='N')&&!e.ctrlKey&&!e.metaKey&&!document.querySelector('.overlay:not(.hidden)')&&e.target===document.body)shuffleNew()});
