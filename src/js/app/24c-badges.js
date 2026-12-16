// ---------- Abzeichen (Erfolge) – lokal, optional zusätzlich als Google-Play-Games-Erfolg (wie KIPPWERK, v3.0) ----------
// Erreicht-Datum in drehwerk_badges {id: 'JJJJ-MM-TT'}. Google-IDs in GAMES_CONFIG.android.ach (leer = nur lokal).
const bestClassicScore=()=>{let m=0;try{for(const x of scores.classic||[])m=Math.max(m,+x.score||0);for(const x of History.all())if(x.t==='c')m=Math.max(m,+x.score||0)}catch(e){}return m};
const classicSolved=()=>{try{return History.all().filter(x=>x.t==='c').length}catch(e){return 0}};
const BADGES=[
  {id:'funke',e:'✨',n:'Funke',d:'3 Tage Serie',pts:10,goal:3,val:()=>ST.best||0},
  {id:'woche',e:'⚡',n:'Eine Woche',d:'7 Tage Serie',pts:20,goal:7,val:()=>ST.best||0},
  {id:'zwei',e:'🌊',n:'Zwei Wochen',d:'14 Tage Serie',pts:40,goal:14,val:()=>ST.best||0},
  {id:'monat',e:'🔐',n:'Ein Monat',d:'30 Tage Serie',pts:75,goal:30,val:()=>ST.best||0},
  {id:'fuenfzig',e:'👑',n:'Fünfzig Tage',d:'50 Tage Serie',pts:100,goal:50,val:()=>ST.best||0},
  {id:'hundert',e:'🌌',n:'Hundert Tage',d:'100 Tage Serie',pts:200,goal:100,val:()=>ST.best||0},
  {id:'mega',e:'⚙️',n:'Kettenreaktion',d:'Combo ×4 – vier Einheiten mit einer Drehung',pts:20,goal:1,val:()=>(PStats.get().combo||0)>=4?1:0},
  {id:'ultra',e:'💥',n:'ULTRA!',d:'Combo ×6 oder mehr',pts:40,goal:1,val:()=>(PStats.get().combo||0)>=6?1:0},
  {id:'welt1',e:'🧩',n:'Welt 1',d:'Etappe 1-10 geschafft',pts:25,goal:1,val:()=>LP[10]?1:0},
  {id:'welt5',e:'🕰',n:'Halbzeit',d:'Etappe 5-10 geschafft',pts:50,goal:1,val:()=>LP[50]?1:0},
  {id:'welten',e:'🏆',n:'Uhrmacher',d:'Etappe 10-10 geschafft',pts:150,goal:1,val:()=>LP[100]?1:0},
  {id:'sterne',e:'⭐',n:'Sternesammler',d:'100 Sterne in den Etappen',pts:50,goal:100,val:()=>totalStars(),unit:'★',inc:true},
  {id:'himmel',e:'🌟',n:'Sternenhimmel',d:'250 Sterne in den Etappen',pts:100,goal:250,val:()=>totalStars(),unit:'★',inc:true},
  {id:'stammgast',e:'📅',n:'Stammgast',d:'25 Tagesspiele gespielt',pts:50,goal:25,val:()=>dailyCount(),inc:true},
  {id:'punkt',e:'🎯',n:'Punktlandung',d:'25 Rätsel in Par gelöst',pts:40,goal:25,val:()=>PStats.get().par||0,inc:true},
  {id:'sauber',e:'🧠',n:'Ohne Hilfe',d:'10 Tagesspiele in Par und ohne Tipp',pts:60,goal:10,val:()=>PStats.get().clean||0,inc:true},
  {id:'klassiker',e:'🧩',n:'Klassiker',d:'25 Klassisch-Rätsel gelöst',pts:40,goal:25,val:()=>classicSolved(),inc:true},
  {id:'neuner',e:'🏔️',n:'Neuner-Profi',d:'Klassisch 9×9 gelöst',pts:50,goal:1,val:()=>classic9()?1:0},
  {id:'profi',e:'💎',n:'Klassisch-Profi',d:'1.800 Punkte in einem Klassisch-Rätsel',pts:60,goal:1800,val:()=>bestClassicScore()},
  {id:'flink',e:'⏱',n:'Flinke Finger',d:'6×6 in unter 30 Sekunden gelöst',pts:40,goal:1,val:()=>{const f=PStats.get().fast6;return f&&f<30?1:0}},
  {id:'sammler',e:'🎨',n:'Sammler',d:'12 Designs freigeschaltet',pts:40,goal:12,val:()=>Unlocks.count()},
  {id:'gesellig',e:'👥',n:'Gesellig',d:'3 Freunde hinzugefügt',pts:20,goal:3,val:()=>Friends.count()},
  {id:'herausforderer',e:'⚔️',n:'Herausforderer',d:'3 Duelle gegen Freunde gewonnen',pts:40,goal:3,val:()=>Friends.wins(),inc:true},
  {id:'sieger',e:'🥇',n:'Tagessieger',d:'Platz 1 im weltweiten Tagesspiel',pts:100,goal:1,val:()=>(Awards.all().d1||0)>0?1:0},
  {id:'wochensieger',e:'🗓️',n:'Wochensieger',d:'Platz 1 in der Tagesspiel-Woche',pts:100,goal:1,val:()=>(Awards.all().w1||0)>0?1:0}];
const Badges=(()=>{
  const K='drehwerk_badges';
  const load=()=>{try{const o=JSON.parse(localStorage.getItem(K)||'{}');return o&&typeof o==='object'&&!Array.isArray(o)?o:{}}catch(e){return{}}};
  let got=load();const save=()=>{try{localStorage.setItem(K,JSON.stringify(got))}catch(e){}};
  const gid=id=>{try{return (GAMES_CONFIG.android.ach||{})[id]||''}catch(e){return ''}};
  // Google: Standard-Erfolge freischalten, hochzählende mit Schritten (nur Android, nur mit ID, nur angemeldet)
  function google(b,steps){const id=gid(b.id);if(!id||!Games.available||!Games.signedIn||!Games.plugin)return;
    try{if(b.inc){const sent=+(localStorage.getItem('drehwerk_ach_'+b.id)||0),add=Math.min(b.goal,steps)-sent;
        if(add>0)Games.plugin.incrementAchievement({id,steps:add}).then(()=>localStorage.setItem('drehwerk_ach_'+b.id,String(sent+add))).catch(()=>{})}
      else Games.plugin.unlockAchievement({id}).catch(()=>{})}catch(e){}}
  function check(silent){const neu=[];
    for(const b of BADGES){let v=0;try{v=+b.val()||0}catch(e){}
      if(b.inc)google(b,v);
      if(got[b.id])continue;
      if(v>=b.goal){got[b.id]=todayKey();neu.push(b);if(!b.inc)google(b,v)}}
    if(neu.length){save();if(!silent)neu.slice(0,3).forEach((b,i)=>setTimeout(()=>{toast('🏅 '+I18N.tr('Neues Abzeichen')+': '+b.e+' '+I18N.tr(b.n));try{sfx.combo(4);Fly.react('record')}catch(e){}},400+i*1800));try{collBadge()}catch(e){}}
    return neu}
  function earn(id){const b=BADGES.find(x=>x.id===id);if(!b||got[id])return;got[id]=todayKey();save();google(b,b.goal);
    toast('🏅 '+I18N.tr('Neues Abzeichen')+': '+b.e+' '+I18N.tr(b.n));try{collBadge()}catch(e){}}
  function resync(){for(const b of BADGES)if(got[b.id]&&!b.inc)google(b,b.goal);check(true)}
  return{check,earn,resync,has:id=>!!got[id],date:id=>got[id]||'',all:()=>({...got}),
    merge(o){let ch=false;for(const k in o||{})if(!got[k]&&BADGES.some(b=>b.id===k)){got[k]=o[k];ch=true}if(ch)save()}};
})();
