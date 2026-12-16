// ---------- Freischaltungen & Sammlung (wie KIPPWERK, mit eigenen DREHWERK-Designs) ----------
// Quellen: Welten (Etappen), Serie, Blitz, Klassisch, Anzahl Tagesspiele und Feiertage (Dezember, Silvester, Ostern).
// Einmal freigeschaltet bleibt freigeschaltet (drehwerk_unlocks, auch in der Cloud-Sicherung).
function easterSunday(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),
  h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;
  return new Date(y,mo-1,da)}
const Holiday={
  now:()=>new Date(),
  december(){return this.now().getMonth()===11},
  silvester(){const d=this.now();return (d.getMonth()===11&&d.getDate()===31)||(d.getMonth()===0&&d.getDate()===1)},
  easter(){const d=this.now(),e=easterSunday(d.getFullYear()),t=new Date(d.getFullYear(),d.getMonth(),d.getDate());
    const diff=Math.round((t-e)/864e5);return diff>=-2&&diff<=1}};           // Karfreitag bis Ostermontag
const worldDone=w=>!!LP[w*10];
const dailyCount=()=>{let n=0;try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('drehwerk_daily_'))n++}}catch(e){}return n};
const bestBlitzSolved=()=>{let m=0;for(const x of scores.endless||[])m=Math.max(m,+x.level||+x.cleared||0);return m};
const classic9=()=>(scores.classic||[]).some(x=>x.size===9)||!!localStorage.getItem('drehwerk_c9');
const msHas=d=>!!(ST&&ST.ms&&ST.ms.includes(d));

// ---------- Zacki-Outfits (v3.0) – SVG im Koordinatensystem des Zahnrads (56×56, Augen bei y 25) ----------
const ZACKI_NAMES={none:'Ohne',brille:'Sonnenbrille',kopfhoerer:'Kopfhörer',schutzbrille:'Schutzbrille',lupe:'Uhrmacherlupe',schal:'Schal',krone:'Krone',
  monokel:'Monokel',weihnacht:'Weihnachtsmütze',partyhut:'Partyhut',hasen:'Hasenohren',zylinder:'Zylinder',muetze:'Wollmütze',fliege:'Fliege',sternreif:'Sternenreif'};
const ZACKI_SVG={none:'',
  brille:'<rect x="15.5" y="20.5" width="12.5" height="8.5" rx="3.5" fill="#111"/><rect x="28" y="20.5" width="12.5" height="8.5" rx="3.5" fill="#111"/><path d="M27 23h2" stroke="#111" stroke-width="2"/><path d="M18 22.5h4" stroke="#fff6" stroke-width="1.4"/>',
  kopfhoerer:'<path d="M6 27q0-26 22-26t22 26" fill="none" stroke="#4cc9f0" stroke-width="3.4"/><rect x="1.5" y="21" width="8" height="12" rx="3.5" fill="#4cc9f0"/><rect x="46.5" y="21" width="8" height="12" rx="3.5" fill="#4cc9f0"/>',
  schutzbrille:'<path d="M5 15q23-9 46 0" stroke="#5a3a1a" stroke-width="3.4" fill="none"/><circle cx="21" cy="12.5" r="5.6" fill="#9fd8ff" fill-opacity=".75" stroke="#c9952e" stroke-width="2.2"/><circle cx="35" cy="12.5" r="5.6" fill="#9fd8ff" fill-opacity=".75" stroke="#c9952e" stroke-width="2.2"/><path d="M19 10.5l2.5-1.5" stroke="#fff" stroke-width="1.2"/>',
  lupe:'<rect x="29" y="18" width="10.5" height="12" rx="2.2" fill="#2b2f3a" stroke="#c9952e" stroke-width="1.4"/><ellipse cx="34.2" cy="30" rx="5.6" ry="1.8" fill="#9fd8ff" fill-opacity=".7"/><path d="M30.5 21h7" stroke="#fff3" stroke-width="1.2"/>',
  schal:'<path d="M12 40q16 9 32 0l1.5 4.5q-17.5 10-35 0z" fill="#ff5d73"/><path d="M36 44l5 10-5.5 1.5-4-10z" fill="#ff5d73"/><path d="M16 42.5l2 1M22 45l2 .5M30 45.5l2-.4M37 44l2-1" stroke="#fff8" stroke-width="1.2"/>',
  krone:'<path d="M14 9l2.5-13 7.5 7 4-9.5 4 9.5 7.5-7 2.5 13z" fill="#ffc145" stroke="#e0a52e" stroke-width="1"/><circle cx="28" cy="2" r="1.8" fill="#ff5d73"/><circle cx="20" cy="4.5" r="1.3" fill="#4cc9f0"/><circle cx="36" cy="4.5" r="1.3" fill="#3ddc97"/>',
  monokel:'<circle cx="34" cy="25" r="6.6" fill="#ffffff22" stroke="#e8b04a" stroke-width="1.8"/><path d="M40 28q6 6 3 16" stroke="#e8b04a" stroke-width="1" fill="none" stroke-dasharray="1.6 1.4"/>',
  weihnacht:'<path d="M11 9q5-17 23-14q10 2 13 15" fill="#e0453a"/><path d="M47 10q3 6-1 9" stroke="#e0453a" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="45.5" cy="20" r="3.6" fill="#fffbf2"/><rect x="9" y="6.5" width="38" height="6" rx="3" fill="#fffbf2"/>',
  partyhut:'<path d="M20 8l8-20 8 20z" fill="#ff5d73"/><path d="M22.4 2.5h11.2M24.7-3.2h6.6" stroke="#ffd23f" stroke-width="2"/><circle cx="28" cy="-13" r="2.8" fill="#ffd23f"/><path d="M18 8h20" stroke="#4cc9f0" stroke-width="2.4" stroke-linecap="round"/>',
  hasen:'<ellipse cx="19" cy="-4" rx="4.6" ry="12.5" fill="#f4f0ff" transform="rotate(-14 19 -4)"/><ellipse cx="19" cy="-3" rx="2.2" ry="9" fill="#ffb3c8" transform="rotate(-14 19 -3)"/><ellipse cx="37" cy="-4" rx="4.6" ry="12.5" fill="#f4f0ff" transform="rotate(14 37 -4)"/><ellipse cx="37" cy="-3" rx="2.2" ry="9" fill="#ffb3c8" transform="rotate(14 37 -3)"/>',
  zylinder:'<rect x="18" y="-13" width="20" height="18" rx="2" fill="#1b1d2e"/><rect x="18" y="0" width="20" height="3.6" fill="#ff5d73"/><ellipse cx="28" cy="6.5" rx="15" ry="3.2" fill="#1b1d2e"/><path d="M21.5 -11v9" stroke="#fff3" stroke-width="2"/>',
  muetze:'<path d="M12 9q0-15 16-15t16 15z" fill="#3ddc97"/><path d="M19-3l1 11M28-6v14M37-3l-1 11" stroke="#2bb07a" stroke-width="1.4"/><rect x="10.5" y="6" width="35" height="6" rx="3" fill="#2bb07a"/><circle cx="28" cy="-7" r="4" fill="#f4f0ff"/>',
  fliege:'<path d="M28 49l-9-4.8v9.6z" fill="#ff5d73"/><path d="M28 49l9-4.8v9.6z" fill="#ff5d73"/><circle cx="28" cy="49" r="2.5" fill="#d8405a"/>',
  sternreif:'<path d="M10 9q18-9 36 0" stroke="#b57bff" stroke-width="2.8" fill="none"/><path d="M15 -2l1.1 2.5 2.7.2-2.1 1.8.7 2.6-2.4-1.4-2.4 1.4.7-2.6-2.1-1.8 2.7-.2z" fill="#ffc145"/><path d="M28 -8l1.3 3 3.3.3-2.5 2.2.8 3.2-2.9-1.7-2.9 1.7.8-3.2-2.5-2.2 3.3-.3z" fill="#ffc145"/><path d="M41 -2l1.1 2.5 2.7.2-2.1 1.8.7 2.6-2.4-1.4-2.4 1.4.7-2.6-2.1-1.8 2.7-.2z" fill="#ffc145"/>'};
function applyZacki(){const id=Unlocks.hasZ(settings.outfit)?settings.outfit:'none';document.querySelectorAll('.z-acc').forEach(g=>g.innerHTML=ZACKI_SVG[id]||'')}
// statische Zacki-Kopie für Karten, Profil und Login-Bonus (ohne Blinzeln/Animation)
function zackiSvg(id){const s=document.querySelector('#zacki svg');if(!s)return '';const c=s.cloneNode(true);const a=c.querySelector('.z-acc');if(a)a.innerHTML=ZACKI_SVG[id]||'';
  c.querySelectorAll('.z-lid').forEach(l=>l.remove());c.removeAttribute('class');return c.outerHTML}

// Reihenfolge = Anzeige in der Sammlung
const REWARDS=[
  {id:'std',how:'immer',test:()=>true},
  {id:'messing',how:'Welt 1 geschafft',test:()=>worldDone(1)},
  {id:'kreide',how:'3 Tage Serie',test:()=>msHas(3)},
  {id:'mosaik',how:'Welt 2 geschafft',test:()=>worldDone(2)},
  {id:'kupfer',how:'7 Tage Serie',test:()=>msHas(7)},
  {id:'jade',how:'Welt 3 geschafft',test:()=>worldDone(3)},
  FEATURES.blitz?{id:'blaupause',how:'Blitz: 10 Rätsel in einer Runde',test:()=>bestBlitzSolved()>=10}:{id:'blaupause',how:'10 Klassisch-Rätsel gelöst',test:()=>History.all().filter(x=>x.t==='c').length>=10||(scores.classic||[]).length>=10},
  {id:'terrazzo',how:'Welt 4 geschafft',test:()=>worldDone(4)},
  {id:'lagune',how:'14 Tage Serie',test:()=>msHas(14)},
  {id:'vinyl',how:'Welt 5 geschafft',test:()=>worldDone(5)},
  {id:'intarsie',how:'Klassisch 9×9 gelöst',test:classic9},
  {id:'polarlicht',how:'Welt 6 geschafft',test:()=>worldDone(6)},
  {id:'tresor',how:'30 Tage Serie',test:()=>msHas(30)},
  {id:'bernstein',how:'Welt 7 geschafft',test:()=>worldDone(7)},
  {id:'zeitung',how:'25 Tagesspiele',test:()=>dailyCount()>=25},
  {id:'sternwarte',how:'Welt 8 geschafft',test:()=>worldDone(8)},
  {id:'platin',how:'50 Tage Serie',test:()=>msHas(50)},
  {id:'porzellan',how:'Welt 9 geschafft',test:()=>worldDone(9)},
  {id:'zifferblatt',how:'Welt 10 geschafft',test:()=>worldDone(10)},
  {id:'supernova',how:'100 Tage Serie',test:()=>msHas(100)},
  {id:'lebkuchen',how:'im Dezember spielen',test:()=>Holiday.december()},
  {id:'sekt',how:'an Silvester spielen',test:()=>Holiday.silvester()},
  {id:'ostereier',how:'an Ostern spielen',test:()=>Holiday.easter()},
  {t:'zacki',id:'none',how:'immer',test:()=>true},
  {t:'zacki',id:'brille',how:'Welt 2 geschafft',test:()=>worldDone(2)},
  {t:'zacki',id:'kopfhoerer',how:'14 Tage Serie',test:()=>msHas(14)},
  {t:'zacki',id:'schutzbrille',how:'Welt 4 geschafft',test:()=>worldDone(4)},
  {t:'zacki',id:'lupe',how:'Welt 6 geschafft',test:()=>worldDone(6)},
  {t:'zacki',id:'schal',how:'Welt 8 geschafft',test:()=>worldDone(8)},
  {t:'zacki',id:'krone',how:'Welt 10 geschafft',test:()=>worldDone(10)},
  {t:'zacki',id:'monokel',how:'Abzeichen „Punktlandung“',test:()=>Badges.has('punkt')},
  {t:'zacki',id:'weihnacht',how:'im Dezember spielen',test:()=>Holiday.december()},
  {t:'zacki',id:'partyhut',how:'an Silvester spielen',test:()=>Holiday.silvester()},
  {t:'zacki',id:'hasen',how:'an Ostern spielen',test:()=>Holiday.easter()},
  {t:'zacki',id:'zylinder',how:'Login-Bonus Woche 1 · Tag 7',test:()=>Login.has('zacki:zylinder')},
  {t:'zacki',id:'muetze',how:'Login-Bonus Woche 2 · Tag 7',test:()=>Login.has('zacki:muetze')},
  {t:'zacki',id:'fliege',how:'Login-Bonus Woche 3 · Tag 7',test:()=>Login.has('zacki:fliege')},
  {t:'zacki',id:'sternreif',how:'Login-Bonus Woche 4 · Tag 7',test:()=>Login.has('zacki:sternreif')}];
REWARDS.forEach(r=>{r.t=r.t||'theme'});
const rKey=r=>r.t==='zacki'?'z:'+r.id:r.id;

const Unlocks=(()=>{
  const K='drehwerk_unlocks';
  const load=()=>{try{const a=JSON.parse(localStorage.getItem(K)||'[]');return Array.isArray(a)?a.filter(x=>typeof x==='string'):[]}catch(e){return[]}};
  let have=new Set(load());
  const save=()=>{try{localStorage.setItem(K,JSON.stringify([...have]))}catch(e){}};
  // Umstieg von v2.3: alte Designs (KIPPWERK-Farben) → neue DREHWERK-Designs desselben Meilensteins
  if(OLD_THEMES[settings.theme]){settings.theme=OLD_THEMES[settings.theme];have.add(settings.theme);save();try{localStorage.setItem('drehwerk_settings',JSON.stringify(settings))}catch(e){}}
  if(!THEMES[settings.theme])settings.theme='std';
  return{
    has(id){return id==='std'||have.has(id)},
    hasZ(id){return !id||id==='none'||have.has('z:'+id)},
    // prüft alle Bedingungen; neue Freischaltungen melden (Toast), außer silent
    check(silent){const neu=[];for(const r of REWARDS){const k=rKey(r);if(r.id==='std'||r.id==='none'||have.has(k))continue;let ok=false;try{ok=r.test()}catch(e){}
        if(ok){have.add(k);neu.push(r)}}
      if(neu.length){save();if(!silent)neu.slice(0,3).forEach((r,i)=>setTimeout(()=>{toast(r.t==='zacki'?'⚙️ '+I18N.tr('Neues Outfit für Zacki')+': '+I18N.tr(ZACKI_NAMES[r.id]):'🎨 '+I18N.tr('Neues Design')+': '+I18N.tr(THEME_NAMES[r.id]));sfx.level()},i*1800))}
      try{Badges.check(silent)}catch(e){}try{collBadge()}catch(e){}
      return neu},
    all:()=>[...have],merge(list){let ch=false;for(const x of list||[])if(typeof x==='string'&&(THEMES[x]||ZACKI_SVG[x.slice(2)]!==undefined&&x.startsWith('z:'))&&!have.has(x)){have.add(x);ch=true}if(ch)save()},
    count:()=>REWARDS.filter(r=>r.t==='theme'&&(r.id==='std'||have.has(r.id))).length,
    countZ:()=>REWARDS.filter(r=>r.t==='zacki'&&(r.id==='none'||have.has('z:'+r.id))).length};
})();

// ---------- Sammlung: Designs · Zacki · Abzeichen (wie KIPPWERK) ----------
// „Neu“-Markierung: alles Freigeschaltete, das in der Sammlung noch nicht angesehen wurde
const CollSeen=(()=>{const K='drehwerk_coll_seen';
  const cur=()=>[...REWARDS.filter(r=>r.id!=='std'&&r.id!=='none'&&(r.t==='zacki'?Unlocks.hasZ(r.id):Unlocks.has(r.id))).map(r=>r.t+':'+r.id),...BADGES.filter(b=>Badges.has(b.id)).map(b=>'badge:'+b.id)];
  let seen=null;try{seen=JSON.parse(localStorage.getItem(K)||'null')}catch(e){}
  if(!Array.isArray(seen)){seen=cur();try{localStorage.setItem(K,JSON.stringify(seen))}catch(e){}}   // erster Start: nichts als neu zählen
  const PRE={themes:'theme:',zacki:'zacki:',badges:'badge:'};
  return{fresh:()=>cur().filter(k=>!seen.includes(k)),freshIn:t=>cur().filter(k=>k.startsWith(PRE[t])&&!seen.includes(k)).length,isNew:k=>!seen.includes(k),
    markTab(t){let ch=false;for(const k of cur())if(k.startsWith(PRE[t])&&!seen.includes(k)){seen.push(k);ch=true}if(ch)try{localStorage.setItem(K,JSON.stringify(seen))}catch(e){}}}})();
function collBadge(){try{Kreuz.draw()}catch(e){}}   // Zahl erscheint am Sammlungs-Stein im Menü
let collReturn=null,collTab='themes';
const prevCache={};
function renderCollection(){
  const cur=settings.theme||'std',ck=Unlocks.hasZ(settings.outfit)?settings.outfit||'none':'none',key=settings.numbers?'n':'x',nw=k=>CollSeen.isNew(k)?'<i class="new">● '+I18N.tr('neu')+'</i>':'';
  const th=REWARDS.filter(r=>r.t==='theme'),zk=REWARDS.filter(r=>r.t==='zacki');
  $('ctThemes').textContent=Unlocks.count()+' / '+th.length;$('ctZacki').textContent=Unlocks.countZ()+' / '+zk.length;
  $('ctBadges').textContent=BADGES.filter(b=>Badges.has(b.id)).length+' / '+BADGES.length;
  $('collTabs').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.t===collTab));
  $('collThemes').style.display=collTab==='themes'?'':'none';$('collZacki').style.display=collTab==='zacki'?'':'none';$('collBadges').style.display=collTab==='badges'?'':'none';
  $('collHint').style.display=collTab==='badges'?'none':'';
  if(collTab==='themes')$('collThemes').innerHTML=th.map(r=>{const un=Unlocks.has(r.id),k=r.id+key;prevCache[k]=prevCache[k]||themePreview(r.id);
    return `<button class="ms cs${un?'':' lock'}${cur===r.id?' on':''}" data-th="${r.id}" ${un?'':'disabled'}><img src="${prevCache[k]}" alt="">${I18N.tr(THEME_NAMES[r.id])}<small>${un?(cur===r.id?'✓ '+I18N.tr('aktiv'):I18N.tr('frei')):'🔒 '+I18N.tr(r.how)}</small>${un?nw('theme:'+r.id):''}</button>`}).join('');
  if(collTab==='zacki')$('collZacki').innerHTML=zk.map(r=>{const un=Unlocks.hasZ(r.id);
    return `<button class="tcard${un?'':' lock'}${ck===r.id?' on':''}" data-zk="${r.id}" ${un?'':'disabled'}><span class="kv">${zackiSvg(r.id)}</span>${un?'':'🔒 '}${I18N.tr(ZACKI_NAMES[r.id])}<small>${un?(ck===r.id?I18N.tr('aktiv'):I18N.tr('frei')):I18N.tr(r.how)}</small>${un?nw('zacki:'+r.id):''}</button>`}).join('');
  if(collTab==='badges'){const done=BADGES.filter(b=>Badges.has(b.id)),pts=done.reduce((a,b)=>a+b.pts,0),f=v=>(+v).toLocaleString(LOC());
    let h=`<p class="bsum">${done.length} / ${BADGES.length} · ${pts} ${I18N.tr('Punkte')}</p>`;
    h+=[...BADGES].sort((a,b)=>(Badges.has(b.id)?1:0)-(Badges.has(a.id)?1:0)).map(b=>{const has=Badges.has(b.id);let v=0;try{v=+b.val()||0}catch(e){}
      const d=Badges.date(b.id),dl=d?new Date(+d.slice(0,4),+d.slice(5,7)-1,+d.slice(8,10)).toLocaleDateString(LOC(),{day:'2-digit',month:'2-digit'}):'';
      const prog=!has&&b.goal>1?`<div class="pb"><i style="width:${Math.min(100,Math.round(v/b.goal*100))}%"></i></div><small>${f(Math.min(v,b.goal))} / ${f(b.goal)}${b.unit?' '+b.unit:''}</small>`:'';
      return `<div class="bdg${has?'':' lock'}"><span class="be">${b.e}</span><div><b>${I18N.tr(b.n)}</b><small>${I18N.tr(b.d)}</small>${prog}${has?nw('badge:'+b.id):''}</div>${has?`<span class="bt">✓ ${dl}</span>`:''}</div>`}).join('');
    const aw=Awards.all(),keys=Object.keys(Awards.BADGE).filter(k=>aw[k]);
    if(keys.length)h+=`<div class="bsec">${I18N.tr('Platzierungen')}</div>`+keys.map(k=>`<div class="bdg"><span class="be">${Awards.BADGE[k][0]}</span><div><b>${I18N.tr(Awards.BADGE[k][1])}</b></div><span class="bt">× ${aw[k]}</span></div>`).join('');
    $('collBadges').innerHTML=h}
  CollSeen.markTab(collTab);collBadge();
  $('collTabs').querySelectorAll('button[data-t]').forEach(b=>{let d=b.querySelector('.tdot');const n=b.dataset.t===collTab?0:CollSeen.freshIn(b.dataset.t);
    if(!d){d=document.createElement('span');d.className='tdot';b.appendChild(d)}d.textContent=n>9?'9+':String(n);d.style.display=n?'':'none'});
  $('collCount').textContent=''}
function openCollection(tab){Unlocks.check(true);try{Badges.check(true)}catch(e){}if(tab)collTab=tab;
  else if(!CollSeen.freshIn(collTab)){const t=['themes','zacki','badges'].find(x=>CollSeen.freshIn(x));if(t)collTab=t}   // direkt zum Reiter mit Neuem
  collReturn=!$('settingsOv').classList.contains('hidden')?'settings':!$('streakOv').classList.contains('hidden')?'streak':!$('profOv').classList.contains('hidden')?'profile':'start';
  ['settingsOv','streakOv','startOv','profOv'].forEach(i=>$(i).classList.add('hidden'));renderCollection();$('collOv').classList.remove('hidden');$('collOv').scrollTop=0}
function closeCollection(){$('collOv').classList.add('hidden');collBadge();
  if(collReturn==='settings'){renderSettings();$('settingsOv').classList.remove('hidden')}else if(collReturn==='streak')openStreak();else if(collReturn==='profile')openProfile();else showMenu()}
$('collTabs').onclick=e=>{const b=e.target.closest('button[data-t]');if(!b)return;collTab=b.dataset.t;renderCollection();$('collOv').scrollTop=0};
$('collThemes').onclick=e=>{const b=e.target.closest('button[data-th]');if(!b||b.disabled)return;setTheme(b.dataset.th);renderCollection();sfx.turn(2)};
$('collZacki').onclick=e=>{const b=e.target.closest('button[data-zk]');if(!b||b.disabled)return;settings.outfit=b.dataset.zk;saveSettings();applyZacki();renderCollection();try{Fly.mirror(b.dataset.zk)}catch(x){}};
$('collClose').onclick=closeCollection;
