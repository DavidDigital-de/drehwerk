// Musik während Werbung leise
{const sr=Ads.showReward,si=Ads.showInter;
 Ads.showReward=async(...a)=>{Music.hold(true);try{return await sr(...a)}finally{Music.hold(false)}};
 Ads.showInter=async(...a)=>{Music.hold(true);try{return await si(...a)}finally{Music.hold(false)}};}
try{if(localStorage.getItem('drehwerk_i18n_collect'))I18N.collect(true)}catch(e){}
I18N.init(settings.lang,I18N_EN,I18N_PATS);applyLang(true);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{try{draw()}catch(e){}});
document.body.classList.toggle('no-blitz',!FEATURES.blitz);document.body.classList.toggle('no-training',!FEATURES.training);
setTimeout(()=>Unlocks.check(),2500);setTimeout(newsAfterUpdate,1200);   // Feiertage, Welten, Serie … (Hinweis bei Neuem)
try{applyZacki();renderAvatarChip()}catch(e){}
window.__dw={redraw:()=>draw(),timePts,sizes:SizeLock,friends:Friends,badges:Badges,login:Login,pstats:PStats,openProfile,openLogin,openCustom,zackiSvg,ZACKI_SVG,FB_CFG:FB,zacki:Fly,sfx,buildPuzzle,shortestUpTo,validS,unlocks:Unlocks,openCollection,holiday:Holiday,THEMES,setTheme,get menu(){return Kreuz},hp:{get HP(){return HP},HINTS,hpTick,hpSave,get nudge(){return nudgeLine}},games:Games,i18n:I18N,music:Music,startTutorial,handleBack,doMove,undo,hintClicked,bestHint,applyMove,check,LEVELS,openHelp,start,levelIntro,openTraining,openClassic,setBlitzMs:v=>{blitzMs=v},DAILY_POOL,dailySpec,dailyNo,
  auditOk:()=>Audit.ok(score,totalMoves),get ST(){return ST},checkStreak,initStreak,get settings(){return settings},
  get state(){return{N,par,used,movesLeft,score,level,cleared,solved,over,busy,mode,lvNo,hints,hintMv,LP,bestChain,combos,blitzMs,trainSolved,history:history.slice(),grid:copyG(g),scr:scr.slice(),tut:!!tut}}};
// v3.1: Extra-Leben abgeschafft → vorhandene Leben einmalig als Tipps gutschreiben
try{if(lives>0){const n=Math.min(lives,9);hpAdd(n,true);lives=0;localStorage.removeItem('drehwerk_lives');localStorage.removeItem('drehwerk_lives_at');setTimeout(()=>toast('💡 '+I18N.t('Extra-Leben gibt es nicht mehr – du hast dafür {n} Tipps bekommen',{n})),1500)}}catch(e){}
