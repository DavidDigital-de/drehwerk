// ---------- Erinnerung (nur App) ----------
const Reminder=(()=>{
  const C=window.Capacitor,native=!!(C&&C.isNativePlatform&&C.isNativePlatform());
  const P=native?((C.Plugins&&C.Plugins.LocalNotifications)||(C.registerPlugin&&C.registerPlugin('LocalNotifications'))):null;
  const HOUR=19;
  async function schedule(){
    if(!P)return;
    try{await P.cancel({notifications:[{id:7001},{id:7002}]})}catch(e){}
    if(!settings.remind||!ST)return;
    const n=now(),t=todayKey(),done=ST.last===t;
    let first=new Date(n);first.setHours(HOUR,0,0,0);
    if(done||n>=first)first.setDate(first.getDate()+1);
    const second=new Date(first);second.setDate(second.getDate()+1);
    const streakAt=d=>{const k=dk(d);return (ST.last===addDays(k,-1))?ST.cur:0};
    // Texte wechseln von Tag zu Tag, damit es nicht eintönig wird
    const KS=[c=>`Deine 🔥 ${c}er-Serie läuft heute ab – ein Tagesspiel, und sie dreht sich weiter!`,
              c=>`Deine 🔥 ${c}er-Serie wackelt! Ein paar Drehungen heute, und sie bleibt stehen.`];
    const K0=['Das neue Tagesspiel ist da – heute schon gedreht? 🔄','Neue Zahlen, neues Glück: Das Tagesspiel wartet auf dich. 🧩','Reihen drehen, Blöcke ordnen – das heutige Rätsel ist bereit. 🔄'];
    const body=d=>{const c=streakAt(d),k=Math.floor(d.getTime()/864e5);return I18N.tr(c>0?KS[k%KS.length](c):K0[k%K0.length])};
    try{
      await P.schedule({notifications:[
        {id:7001,title:'🔄 DREHWERK',body:body(first),schedule:{at:first,allowWhileIdle:true},smallIcon:'ic_stat_drehwerk',isExactNotification:false},
        {id:7002,title:'🔄 DREHWERK',body:I18N.tr('Lange nicht gedreht! Das Tagesspiel wartet schon auf dich. 🔄'),schedule:{at:second,allowWhileIdle:true},smallIcon:'ic_stat_drehwerk',isExactNotification:false}]});
    }catch(e){console.warn('Erinnerung',e)}
  }
  async function enable(){if(!P)return false;try{const r=await P.requestPermissions();return r.display==='granted'}catch(e){return false}}
  return{native,schedule,enable};
})();

function dailyStats(){
  const keys=[];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('drehwerk_daily_'))keys.push(k.slice(15))}}catch(e){}
  const set=new Set(keys);let streak=0,k=todayKey();   // Spieltage (siehe todayKey), nicht Kalendertage
  if(!set.has(k))k=addDays(k,-1);
  while(set.has(k)){streak++;k=addDays(k,-1)}
  const sc=scores.daily.map(x=>x.score);
  return{played:keys.length,streak,best:sc.length?Math.max(...sc):0,avg:sc.length?Math.round(sc.reduce((a,b)=>a+b,0)/sc.length):0}}

