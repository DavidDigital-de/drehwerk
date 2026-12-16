// ---------- Tutorial (erster Start): festes 4×4-Rätsel, zwei Züge ----------
const TUT_MOVES=[{t:'c',i:1,k:1},{t:'r',i:2,k:3}];   // so wird gemischt – gelöst wird rückwärts
const TUT_TXT=['Willkommen bei DREHWERK! Jede Reihe, jede Spalte und jeder dick umrandete Block braucht jede Zahl genau einmal – wie beim Sudoku. Zieh die markierte Reihe zur Seite: Sie dreht sich ringförmig wie eine Würfelscheibe.',
  'Gut! Die grünen Marken am Rand zeigen fertige Reihen und Spalten. Jetzt die markierte Spalte hoch oder runter ziehen.'];
function startTutorial(){tut={step:0};['helpOv','settingsOv','trainOv'].forEach(i=>$(i).classList.add('hidden'));start('training');showTut()}
function tutSetup(){
  setSize(4);const sol=solvedGrid(4,mulberry32(20261120));
  let a=sol;const seen=new Map([[keyOf(a),0]]);TUT_MOVES.forEach((m,i)=>{a=applyMove(a,m);seen.set(keyOf(a),i+1)});
  g=a;startG=copyG(a);scr=TUT_MOVES.slice();pathIdx=seen;par=2;hist=[];used=0;hints=0;solved=false;everDone=new Set(doneUnits(g));lastOk=check(g).ok;
  tAcc=0;ticking=false;movesLeft=99;
}
const tutExpected=()=>{const idx=pathIdx.get(keyOf(g));return idx>0?inv(scr[idx-1]):null};
function tutOk(m){const e=tutExpected();return !!e&&e.t===m.t&&e.i===m.i&&mod(e.k,N)===mod(m.k,N)}
function showTut(){
  const c=$('coach');c.classList.remove('hidden');
  const st=tut.step;$('coachStep').textContent=I18N.t('TUTORIAL · SCHRITT {n} / 3',{n:Math.min(st+1,3)});
  $('coachSkip').style.visibility=st<2?'':'hidden';
  if(st<2){$('coachTxt').textContent=TUT_TXT[st];$('coachGo').style.display='none';hintMv=tutExpected();hintT=performance.now();draw()}
  else{$('coachTxt').textContent='Gelöst! Grüne Rahmen zeigen fertige Blöcke. Werden mit einem Zug mehrere Reihen, Spalten oder Blöcke fertig, gibt es eine Combo. Par = so viele Züge wurden zum Verdrehen gebraucht – schaffst du es in Par, gibt es ★★★.';$('coachGo').style.display=''}
}
function tutNext(){if(!tut)return;tut.step=Math.min(2,tut.step+1);render();setTimeout(()=>{if(tut)showTut()},250)}
function tutDone(){if(!tut)return;tut.step=2;setTimeout(()=>{if(tut)showTut()},700)}
function endTut(go){const was=!!tut;tut=null;$('coach').classList.add('hidden');hintMv=null;try{localStorage.setItem('drehwerk_tutdone','1')}catch(e){}
  if(go&&was&&started){busy=false;if(FEATURES.training){settings.trainN='4';settings.trainD='0';saveSettings();start('training')}else levelIntro(Math.max(1,firstOpenLevel()))}}
// erste noch nicht geschaffte Etappe (für den Start nach der Einführung)
function firstOpenLevel(){for(let i=1;i<=100;i++)if(!LP[i])return i;return 1}
function coachNudge(){const c=$('coach');c.classList.remove('nudge');void c.offsetWidth;c.classList.add('nudge');sfx.bump();if(tut){hintMv=tutExpected();hintT=performance.now();draw()}}
$('coachGo').onclick=()=>endTut(true);
$('coachSkip').onclick=()=>endTut(true);
