// ---------- Freunde & Duelle (aus KIPPWERK 2.4 übernommen, DREHWERK v3.0) ----------
// Freundescode DREH-XXXXXX, Freundesliste mit Serie, Freundes-Rangliste (Tagesspiel heute, Klassisch 4×4/6×6/9×9, Etappen-Sterne),
// Duelle ⚔️ (beide lösen dasselbe Klassisch-Rätsel – fester Seed –, höhere Punktzahl gewinnt), Überholt-Hinweise im Menü.
// Firebase per REST (anonyme Anmeldung + Firestore, Region Frankfurt) – ohne zusätzliche Bibliothek.
// Datenschutz: Firebase wird erst genutzt, wenn die Freunde-Seite einmal geöffnet wurde.
// Öffentliches Profil: Name, Freundescode, Serie, Tagesspiel heute, Endlos-Rekorde, Etappen-Sterne.
// Eigenes Firebase-Projekt für DREHWERK (Firestore europe-west3, anonyme Anmeldung). Leer = Freunde „bald verfügbar“.
// Eintragen: Firebase-Konsole → Projekteinstellungen → Web-API-Schlüssel und Projekt-ID. Regeln: firestore.rules
const FB={key:'',pid:''};
const BOARDS=CLASSIC_SIZES.map(String),bLabel=b=>b+'×'+b,boardOpen=b=>SizeLock.open(+b,'sudoku');   // Duell nur in freigeschalteten Größen anbieten
const Friends=(()=>{
  const K='drehwerk_friends',FSB='https://firestore.googleapis.com/v1/projects/'+FB.pid+'/databases/(default)/documents';
  const AB='23456789ABCDEFGHJKLMNPQRSTUVWXYZ',CH_DAYS=3,MAXF=100;
  let S={};try{const o=JSON.parse(localStorage.getItem(K)||'{}');if(o&&typeof o==='object')S=o}catch(e){}
  S.fb=S.fb||{};S.frc=S.frc||[];S.sent=S.sent||[];S.wins=S.wins||0;S.seen=S.seen||{};S.notes=S.notes||[];S.nd=S.nd||{};
  const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
  const R={busy:false,last:0,lastPub:0,ok:false,err:'',friends:null,prof:{},inbox:[],tab:'list',rank:'daily',rmArm:null,active:null};
  const tr=s=>I18N.tr(s),esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const me=()=>S.fb.uid,on=()=>!!S.fb.uid,ready=()=>!!(FB.key&&FB.pid);

  // ---- Firebase REST ----
  async function ft(u,o,ms){const c=new AbortController(),t=setTimeout(()=>c.abort(),ms||10000);try{return await fetch(u,Object.assign({},o,{signal:c.signal}))}finally{clearTimeout(t)}}
  async function token(){const A=S.fb;if(A.idt&&A.exp>Date.now()+60000)return A.idt;let r,j;
    if(A.rt){r=await ft('https://securetoken.googleapis.com/v1/token?key='+FB.key,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(A.rt)});j=await r.json().catch(()=>({}));
      if(r.ok){A.idt=j.id_token;A.rt=j.refresh_token;A.uid=j.user_id;A.exp=Date.now()+(+j.expires_in)*1000;save();return A.idt}
      if(!/TOKEN_EXPIRED|USER_NOT_FOUND|INVALID_REFRESH_TOKEN|USER_DISABLED/.test((j.error&&j.error.message)||''))throw new Error('auth');delete A.rt}
    r=await ft('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key='+FB.key,{method:'POST',headers:{'Content-Type':'application/json'},body:'{"returnSecureToken":true}'});j=await r.json().catch(()=>({}));
    if(!r.ok)throw new Error((j.error&&j.error.message)||'signup');
    A.idt=j.idToken;A.rt=j.refreshToken;A.uid=j.localId;A.exp=Date.now()+(+j.expiresIn)*1000;A.code=null;save();return A.idt}
  const V=v=>v==null?{nullValue:null}:typeof v==='boolean'?{booleanValue:v}:typeof v==='number'?(Number.isInteger(v)?{integerValue:String(v)}:{doubleValue:v}):typeof v==='string'?{stringValue:v}:Array.isArray(v)?{arrayValue:{values:v.map(V)}}:{mapValue:{fields:F(v)}};
  function F(o){const f={};for(const k in o)if(o[k]!==undefined)f[k]=V(o[k]);return f}
  const U=v=>!v?null:'stringValue'in v?v.stringValue:'integerValue'in v?+v.integerValue:'doubleValue'in v?v.doubleValue:'booleanValue'in v?v.booleanValue:'arrayValue'in v?(v.arrayValue.values||[]).map(U):'mapValue'in v?O(v.mapValue.fields||{}):null;
  function O(f){const o={};for(const k in f)o[k]=U(f[k]);return o}
  const doc=d=>Object.assign(O(d.fields||{}),{_id:d.name.split('/').pop()});
  async function req(m,p,body){const t=await token();const r=await ft(FSB+p,{method:m,headers:{'Authorization':'Bearer '+t,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});
    if(r.status===404&&(m==='GET'||m==='DELETE'))return null;const j=await r.json().catch(()=>({}));
    if(!r.ok){const e=new Error((j.error&&j.error.status)||('http '+r.status));e.code=r.status;throw e}return j}
  const get=async p=>{const j=await req('GET',p);return j&&j.fields?doc(j):null};
  const set=(p,o)=>req('PATCH',p,{fields:F(o)});
  const add=(col,id,o)=>req('POST',col+(id?'?documentId='+encodeURIComponent(id):''),{fields:F(o)});
  const del=p=>req('DELETE',p);
  const list=async col=>{const j=await req('GET',col+'?pageSize=200');return(j&&j.documents||[]).map(doc)};

  // ---- eigenes Profil ----
  const myName=()=>{try{return String(profName()||'').slice(0,16)}catch(e){return playerName||''}};
  const myDay=()=>{const d=loadDaily();return d&&!d.prac?+d.score||0:0};
  const myBest=b=>{try{return bestFor(+b,'classic')||0}catch(e){return 0}};
  const lvDone=()=>Object.values(LP).filter(v=>v>0).length;
  function profile(){const e={};for(const b of BOARDS){const v=myBest(b);if(v>0)e[b]=v}
    return{n:myName(),code:S.fb.code||'',sk:ST&&ST.last&&ST.last>=addDays(todayKey(),-1)?ST.cur||0:0,sl:(ST&&ST.last)||'',dd:todayKey(),day:myDay(),e,stars:totalStars(),lv:lvDone(),ts:Date.now(),v:APP_VER}}
  async function ensureCode(){if(S.fb.code)return S.fb.code;
    for(let k=0;k<6;k++){let c='';for(let i=0;i<6;i++)c+=AB[(Math.random()*AB.length)|0];
      try{await add('/codes',c,{uid:me()});S.fb.code=c;save();return c}catch(e){if(e.code!==409&&e.code!==403)throw e}}throw new Error('code')}
  async function publish(){if(!on()||!S.fb.code)return;await set('/users/'+me(),profile());R.lastPub=Date.now()}
  let pubT=null;function pubSoon(){if(!on()||!S.fb.code)return;clearTimeout(pubT);pubT=setTimeout(()=>publish().catch(()=>{}),3000)}

  // ---- Abgleich ----
  async function sync(force){if(R.busy||!ready())return;if(!force&&!on())return;if(!force&&Date.now()-R.last<90000)return;
    R.busy=true;R.last=Date.now();
    try{await token();await ensureCode();if(force||Date.now()-R.lastPub>60000)await publish();
      R.friends=(await list('/users/'+me()+'/friends')).map(f=>({uid:f._id,n:f.n||''}));S.frc=R.friends.slice(0,MAXF);
      const gone=[];await Promise.all(R.friends.map(async f=>{try{const p=await get('/users/'+f.uid);if(p)R.prof[f.uid]=p;else gone.push(f.uid)}catch(e){}}));
      for(const g of gone){del('/users/'+me()+'/friends/'+g).catch(()=>{});delete R.prof[g]}   // Freund hat seine Daten gelöscht
      R.friends=R.friends.filter(f=>!gone.includes(f.uid));
      R.inbox=(await list('/users/'+me()+'/inbox')).sort((a,b)=>(b.ts||0)-(a.ts||0));
      await handleInbox();watch();R.ok=true;R.err='';save()}
    catch(e){R.err=String(e&&e.message||e)}
    finally{R.busy=false;badge();if(isOpen())render()}}
  const isFriend=uid=>(R.friends||S.frc).some(f=>f.uid===uid);
  async function send(uid,type,data,id){return add('/users/'+uid+'/inbox',id,Object.assign({type,from:me(),n:myName(),ts:Date.now()},data||{}))}
  async function handleInbox(){const keep=[];
    for(const it of R.inbox){
      if(it.type==='add'&&isFriend(it.from)){del('/users/'+me()+'/inbox/'+it._id).catch(()=>{});continue}
      if(it.type==='chres'){const s=S.sent.find(x=>x.id===it.cid);
        if(s&&s.st==='open'&&it.exp){s.st='exp'}else if(s&&s.st==='open'){s.st=it.won?'lost':'won';s.val=it.val||0;if(!it.won){S.wins++;note({k:'chwin',n:it.n,val:it.val,t:s.t,duel:s.k==='v'});try{Badges.check()}catch(e){}}else note({k:'chlost',n:it.n,val:it.val,t:s.t,duel:s.k==='v',b:s.b,to:s.to})}
        del('/users/'+me()+'/inbox/'+it._id).catch(()=>{});continue}
      if(it.type==='ch'&&it.exp&&it.exp<Date.now()){   // abgelaufen → als verloren melden
        send(it.from,'chres',{cid:it.cid,won:false,val:0,exp:1}).catch(()=>{});del('/users/'+me()+'/inbox/'+it._id).catch(()=>{});continue}
      if(it.type==='ch'&&it.k==='v'&&!S.nd[it.cid]){S.nd[it.cid]=1;note({k:'duin',n:it.n,b:it.b,t:it.t,cid:it.cid})}
      keep.push(it)}
    R.inbox=keep;for(const k in S.nd)if(!keep.some(i=>i.cid===k))delete S.nd[k];
    for(const s of S.sent)if(s.st==='open'&&s.exp&&s.exp+864e5<Date.now())s.st='exp';   // keine Antwort → abgelaufen (zählt nicht)
    save()}
  // Überholt-Hinweise: Tagesspiel heute und Endlos-Rekorde der Felder, die du gespielt hast
  function watch(){const t=todayKey(),d=myDay();const seen=S.seen[t]=S.seen[t]||{};
    for(const k in S.seen)if(k!==t&&k!=='e')delete S.seen[k];const se=S.seen.e=S.seen.e||{};
    for(const f of R.friends||[]){const p=R.prof[f.uid];if(!p)continue;const nm=p.n||f.n||'?';
      if(d>0&&p.dd===t&&+p.day>d&&!(seen[f.uid]>d))note({k:'day',n:nm,a:+p.day,b:d});
      if(p.dd===t)seen[f.uid]=Math.max(seen[f.uid]||0,+p.day||0);
      for(const b of BOARDS){const mine=myBest(b),his=+(p.e&&p.e[b])||0,key=f.uid+'|'+b;
        if(mine>0&&his>mine&&!((se[key]||0)>mine)&&se[key]!==undefined)note({k:'e',n:nm,b,a:his,c:mine});
        se[key]=his}}}
  function note(x){x.id=Date.now()+Math.random();S.notes.unshift(x);S.notes=S.notes.slice(0,5);save();showNote()}

  // ---- Hinweis im Menü ----
  function showNote(){const el=$('frNote');if(!el)return;const x=S.notes[0];if(!x||$('startOv').classList.contains('hidden')){el.hidden=true;return}
    let ic='🏁',t='',s='',btn='';
    if(x.k==='day'){t=`<b>${esc(x.n)}</b> ${tr('hat dich überholt')}`;s=`${tr('Tagesspiel')} · ${fmt(x.a)} ${tr('statt deiner')} ${fmt(x.b)}`}
    else if(x.k==='e'){t=`<b>${esc(x.n)}</b> ${tr('hat dich überholt')}`;s=`${tr('Klassisch')} ${bLabel(x.b)} · ${fmt(x.a)} ${tr('statt deiner')} ${fmt(x.c)}`;btn=`<button class="btn sm" data-fa="rev" data-b="${x.b}">${tr('Revanche')}</button>`}
    else if(x.k==='chwin'){ic='🏆';t=x.duel?tr('Duell gewonnen'):tr('Herausforderung gewonnen');s=`${tr('gegen')} ${esc(x.n)}`+(x.duel&&x.t!=null?` · ${fmt(x.t)} : ${fmt(x.val||0)}`:'')}
    else if(x.k==='chlost'&&x.duel){ic='💀';t=`<b>${esc(x.n)}</b> ${tr('hat dein Duell gewonnen')}`;s=`${tr('Klassisch')} ${bLabel(x.b)} · ${fmt(x.val||0)} : ${fmt(x.t||0)}`;btn=`<button class="btn sm" data-fa="drev">${tr('Revanche')}</button>`}
    else if(x.k==='dlost'){ic='💀';t=`${tr('Duell aufgegeben')} – ${tr('gegen')} <b>${esc(x.n)}</b>`;s=`${tr('Klassisch')} ${bLabel(x.b)}`;btn=`<button class="btn sm" data-fa="drev">${tr('Revanche')}</button>`}
    else if(x.k==='chlost'){ic='⚔️';t=`<b>${esc(x.n)}</b> ${tr('hat deine Herausforderung geschafft')}`;s=x.val?fmt(x.val):''}
    else if(x.k==='duin'){ic='⚔️';t=`<b>${esc(x.n)}</b> ${tr('fordert dich zum Duell')}`;s=`${tr('Klassisch')} ${bLabel(x.b)} · ${tr('schlage')} ${fmt(x.t)}`;btn=`<button class="btn sm" data-fa="dacc">${tr('Annehmen')}</button>`}
    el.innerHTML=`<span class="fn-ic">${ic}</span><span class="fn-t"><span>${t}</span><small>${s}</small></span>${btn}<button class="btn sm alt" data-fa="ok">OK</button>`;
    el.className='frnote'+(x.k==='chwin'?' good':'');el.hidden=false}
  document.addEventListener('click',e=>{const b=e.target.closest('#frNote [data-fa]');if(!b)return;const x=S.notes.shift();save();
    if(b.dataset.fa==='rev'&&x){settings.classicN=String(x.b);saveSettings();showNote();start('classic');return}
    if(b.dataset.fa==='drev'&&x){showNote();revanche({to:x.to,n:x.n,b:x.b});return}
    if(b.dataset.fa==='dacc'&&x){const it=R.inbox.find(i=>i.cid===x.cid&&i.type==='ch');showNote();if(it)accept(it);else toast(tr('Dieses Duell ist nicht mehr offen'));return}
    showNote()});

  // ---- Freunde hinzufügen / entfernen ----
  const norm=c=>{c=String(c||'').toUpperCase().replace(/[^0-9A-Z]/g,'');if(c.startsWith('DREH'))c=c.slice(4);return c};
  const fmtCode=c=>c?'DREH-'+c:'DREH-······';
  async function addUid(uid){if(uid===me()){toast(tr('Das ist dein eigener Code'));return false}
    if(isFriend(uid)){toast(tr('Ihr seid schon befreundet'));return false}
    if((R.friends||S.frc).length>=MAXF){toast(tr('Höchstens 100 Freunde'));return false}
    let p=null;try{p=await get('/users/'+uid)}catch(e){}
    await set('/users/'+me()+'/friends/'+uid,{n:(p&&p.n)||'',ts:Date.now()});
    try{await send(uid,'add',{},'a_'+me())}catch(e){if(e.code!==409&&e.code!==403)throw e}
    (R.friends||(R.friends=[])).push({uid,n:(p&&p.n)||''});if(p)R.prof[uid]=p;S.frc=R.friends.slice(0,MAXF);save();
    try{sfx.level()}catch(e){}toast('👥 '+((p&&p.n)||tr('Freund'))+' '+tr('ist jetzt dein Freund!'));return true}
  async function addCode(raw){const c=norm(raw);if(c.length!==6){toast(tr('Ein Freundescode hat 6 Zeichen'));return}
    if(c===S.fb.code){toast(tr('Das ist dein eigener Code'));return}
    try{const d=await get('/codes/'+c);if(!d||!d.uid){toast(tr('Diesen Code gibt es nicht'));return}
      if(await addUid(d.uid)){$('frCodeIn').value='';render()}}catch(e){toast(tr('Keine Verbindung'))}}
  async function remove(uid){try{await del('/users/'+me()+'/friends/'+uid)}catch(e){toast(tr('Keine Verbindung'));return}
    R.friends=(R.friends||S.frc).filter(f=>f.uid!==uid);S.frc=R.friends.slice();save();render()}
  // ---- QR-Code (v2.4): zeigt einen Link mit dem Code; mit der normalen Kamera gescannt führt er in den Play Store ----
  const qrUrl=c=>'https://daviddigital-de.github.io/drehwerk/f/?c='+c;
  function qrSvg(){if(!S.fb.code||typeof qrcode!=='function')return '';
    try{const q=qrcode(0,'M');q.addData(qrUrl(S.fb.code));q.make();return '<div class="fr-qr">'+q.createSvgTag({cellSize:4,margin:2,scalable:true})+'</div>'}catch(e){return ''}}
  async function scanQR(){const C=window.Capacitor,nat=C&&C.isNativePlatform&&C.isNativePlatform();
    let P=null;try{P=nat&&((C.Plugins&&C.Plugins.BarcodeScanner)||(C.registerPlugin&&C.registerPlugin('BarcodeScanner')))}catch(e){}
    if(!P){toast(tr('QR-Scannen gibt es nur in der App'));return}
    try{
      if(C.getPlatform()==='android'){const a=await P.isGoogleBarcodeScannerModuleAvailable();
        if(!a||!a.available){toast(tr('Scanner wird eingerichtet – gleich nochmal tippen'));P.installGoogleBarcodeScannerModule().catch(()=>{});return}}
      else{toast(tr('Auf dem iPhone bitte den Code eingeben'));return}   // Scanner-Plugin unterstützt iOS (SPM) noch nicht
      const r=await P.scan({formats:['QR_CODE']});const b=r&&r.barcodes&&r.barcodes[0];const v=b&&(b.rawValue||b.displayValue);if(!v)return;
      const m=String(v).match(/[?&]c=([0-9A-Za-z]{6})/)||String(v).match(/DREH-?([0-9A-Za-z]{6})/i);
      if(!m){toast(tr('Das ist kein DREHWERK-Freundescode'));return}
      await addCode(m[1])}
    catch(e){const t=String(e&&e.message||e);if(!/cancel/i.test(t))toast(tr('Scannen nicht möglich'))}}
  function share(){const c=fmtCode(S.fb.code),txt=tr('Spiel mit mir DREHWERK! Mein Freundescode:')+' '+c+'\n'+qrUrl(S.fb.code);
    try{const C=window.Capacitor,P=C&&C.isNativePlatform&&C.isNativePlatform()&&((C.Plugins&&C.Plugins.Share)||(C.registerPlugin&&C.registerPlugin('Share')));if(P){P.share({title:'DREHWERK',text:txt,dialogTitle:tr('Teilen')}).catch(()=>{});return}}catch(e){}
    if(navigator.share){navigator.share({text:txt}).catch(()=>{});return}
    try{navigator.clipboard.writeText(txt);toast(tr('Kopiert'))}catch(e){}}

  // ---- Duelle (v2.4) ----
  // Ablauf: Feldgröße wählen → Klassisch-Rätsel mit festem Seed (dasselbe Rätsel für beide)
  // → Punkte gehen als Duell an den Freund (Posteingang „ch“, k:'v') → er löst dasselbe Rätsel → Ergebnis „chres“ zurück.
  // Wer verliert, bekommt „Revanche“ (neues Duell, gleiche Feldgröße, neues Rätsel).
  function chLabel(c){return c.k==='v'?'⚔️ '+tr('Duell')+' · '+tr('Klassisch')+' '+bLabel(c.b)+(c.t!=null?' · '+tr('schlage')+' '+fmt(c.t):'')
    :c.k==='e'?tr('Endlos')+' '+bLabel(c.b)+' · '+tr('schlage')+' '+fmt(c.t)
    :c.k==='d'?tr('Tagesspiel')+' '+tr('heute')+' · '+tr('schlage')+' '+fmt(c.t)
    :tr('Etappe')+' '+stg(c.no)+' · '+'★'.repeat(c.t)+' '+tr('schaffen')}
  const nameOf=uid=>{const p=R.prof[uid],f=(R.friends||S.frc).find(x=>x.uid===uid)||{};return (p&&p.n)||f.n||'?'};
  const newSeed=()=>(Math.random()*4294967296)>>>0;
  // Duell starten: Feldgröße wählen (nur freigeschaltete)
  // Feldgröße wählen: kleines Auswahlfeld direkt in der Freundeszeile
  function challenge(uid){R.pick=R.pick===uid?null:uid;render()}
  function startDuel(d){d.started=false;d.done=false;R.duel=d;S.duel=d;if(d.cid)S.notes=S.notes.filter(n=>n.cid!==d.cid);save();
    try{closeFr()}catch(e){}$('friendsOv').classList.add('hidden');
    toast('⚔️ '+tr('Duell')+' '+bLabel(d.b)+' – '+(d.role==='send'?tr('ein Rätsel, so viele Punkte wie möglich'):tr('schlage')+' '+fmt(d.t)));
    settings.classicN=String(d.b);start('classic')}
  // von newGame(): Einstellungen für die Duell-Runde (oder null)
  function duelCfg(){const d=R.duel;if(!d)return null;
    if(d.started&&!d.done){abandon();return null}                // neue Runde mitten im Duell → aufgegeben
    if(d.done){R.duel=null;S.duel=null;save();return null}
    d.started=true;S.duel=d;save();return{b:d.b,seed:d.seed}}
  function abandon(){const d=R.duel;R.duel=null;S.duel=null;save();if(!d)return;
    if(d.role==='reply'){finishReply(d,0,true)}}
  const inDuel=()=>!!(R.duel&&R.duel.started&&!R.duel.done);
  // Rundenende (aus finishGame) → Text für den Ergebnisbildschirm
  function duelEnd(sc){const d=R.duel;if(!d||!d.started||d.done)return null;d.done=true;S.duel=null;save();
    if(d.role==='send'){const cid=me()?me().slice(0,6)+Date.now().toString(36):'x'+Date.now().toString(36),exp=Date.now()+CH_DAYS*864e5;
      const c={k:'v',b:d.b,seed:d.seed,t:sc,cid,exp};
      send(d.to,'ch',c,'c_'+cid).then(()=>{S.sent.unshift(Object.assign({id:cid,to:d.to,n:d.n,st:'open',ts:Date.now()},c));S.sent=S.sent.slice(0,30);save()})
        .catch(()=>toast(tr('Senden fehlgeschlagen')));
      return{ic:'⚔️',t:tr('Duell gesendet an')+' '+d.n,s:I18N.t('{n} muss {s} schlagen',{n:d.n,s:fmt(sc)})}}
    return finishReply(d,sc,false)}
  function finishReply(d,sc,quit){const won=sc>d.t;
    send(d.from,'chres',{cid:d.cid,won,val:sc,k:'v',b:d.b}).catch(()=>{});try{Cloud.later()}catch(e){}
    if(d.iid)del('/users/'+me()+'/inbox/'+d.iid).catch(()=>{});R.inbox=R.inbox.filter(x=>x._id!==d.iid);badge();
    if(won){S.wins++;save();setTimeout(()=>{try{Badges.check()}catch(e){}},1500)}
    const r=won?{ic:'🏆',t:tr('Duell gewonnen')+' – '+tr('gegen')+' '+d.n,s:fmt(sc)+' : '+fmt(d.t)}
      :{ic:'💀',t:(quit?tr('Duell aufgegeben'):tr('Duell verloren'))+' – '+tr('gegen')+' '+d.n,s:fmt(sc)+' : '+fmt(d.t),rev:{to:d.from,n:d.n,b:d.b}};
    if(quit)note({k:'dlost',n:d.n,val:d.t,b:d.b,to:d.from});return r}
  function revanche(r){if(!r)return;startDuel({role:'send',to:r.to,n:r.n,b:r.b,seed:newSeed()})}
  function accept(it){
    if(it.k==='v'){startDuel({role:'reply',from:it.from,n:it.n||nameOf(it.from),b:it.b,seed:+it.seed>>>0,t:+it.t||0,cid:it.cid,iid:it._id});return}
    toast(tr('Diese Herausforderung wird nicht unterstützt'))}
  async function decline(it){try{await send(it.from,'chres',{cid:it.cid,won:false,val:0,k:it.k,b:it.b})}catch(e){}
    try{await del('/users/'+me()+'/inbox/'+it._id)}catch(e){}R.inbox=R.inbox.filter(x=>x!==it);badge();render()}
  function onResult(){pubSoon()}   // Profil nach jeder gewerteten Runde aktualisieren

  // ---- Oberfläche ----
  const isOpen=()=>!$('friendsOv').classList.contains('hidden');
  let ret=null;
  function openFr(tab){ret=!$('startOv').classList.contains('hidden')?'start':!$('scoresOv').classList.contains('hidden')?'scores':'start';
    ['startOv','scoresOv'].forEach(i=>$(i).classList.add('hidden'));if(tab)R.tab=tab;render();$('friendsOv').classList.remove('hidden');$('friendsOv').scrollTop=0;sync(true)}
  function closeFr(){$('friendsOv').classList.add('hidden');R.rmArm=null;if(ret==='scores')$('scoresOv').classList.remove('hidden');else showMenu()}
  function badge(){const n=R.inbox.filter(i=>i.type==='ch'||i.type==='add').length,d=$('frDot');if(d)d.style.display=n?'':'none';try{Kreuz.draw()}catch(e){}}
  const pStreak=p=>p&&p.sl&&p.sl>=addDays(todayKey(),-1)?+p.sk||0:0;
  const played=p=>p&&p.dd===todayKey()&&+p.day>0;
  const ava=(s)=>{const C=['var(--c0)','var(--c1)','var(--c2)','var(--c3)','var(--c4)'];let h=0;for(const ch of String(s||''))h=(h*31+ch.charCodeAt(0))|0;return C[Math.abs(h)%5]};
  function render(){const b=$('frBody');if(!b)return;
    if(!ready()){$('frTabs').style.display='none';b.innerHTML=`<div class="stk-card fr-code"><small>👥 ${tr('Freunde')}</small><b>${tr('bald verfügbar')}</b>
      <p class="hint">${tr('Mit dem nächsten Update kannst du hier Freunde per Code oder QR hinzufügen, eure Serien vergleichen und dich in Duellen messen – beide lösen dasselbe Rätsel.')}</p></div>`;return}
    $('frTabs').style.display='';
    document.querySelectorAll('#frTabs button').forEach(x=>x.classList.toggle('on',x.dataset.t===R.tab));
    const n=R.inbox.filter(i=>i.type==='ch').length;$('frChN').textContent=n?' ('+n+')':'';
    let h='';
    if(!R.ok&&R.err&&!(R.friends||S.frc).length)h+=`<p class="hint">${tr('Keine Verbindung – Freunde werden geladen, sobald du online bist.')}</p>`;
    else if(R.busy&&!R.friends&&!S.frc.length)h+=`<p class="hint">${tr('Lädt …')}</p>`;
    if(R.tab==='list')h+=renderList();else if(R.tab==='rank')h+=renderRank();else h+=renderCh();
    b.innerHTML=h}
  function renderList(){const L=R.friends||S.frc;let h='';
    h+=`<div class="stk-card fr-code"><small>${tr('Dein Freundescode')}</small><b>${fmtCode(S.fb.code)}</b>${qrSvg()}
      <div class="fr-btns"><button class="btn sm" data-fa="share">↗ ${tr('Teilen')}</button><button class="btn sm" data-fa="scan">📷 ${tr('QR scannen')}</button></div></div>`;
    h+=`<div class="fr-add"><input id="frCodeIn" maxlength="12" autocomplete="off" placeholder="${tr('Code eines Freundes, z. B. DREH-7K3D9Q')}"><button class="btn sm" data-fa="addc">+</button></div>`;
    const req=R.inbox.filter(i=>i.type==='add');
    if(req.length)h+=req.map(it=>`<div class="fr-row fr-in"><span class="fr-ava" style="background:${ava(it.from)}"></span><span class="fr-n"><b>${esc(it.n||'?')}</b><small>${tr('hat dich als Freund hinzugefügt')}</small></span><button class="btn sm" data-fa="addb" data-u="${it.from}">${tr('Auch hinzufügen')}</button></div>`).join('');
    h+=`<div class="fr-h">${tr('Deine Freunde')} (${L.length})</div>`;
    if(!L.length)return h+`<p class="hint">${tr('Noch keine Freunde. Teile deinen Code oder gib den Code eines Freundes ein.')}</p>`;
    return h+L.map(f=>{const p=R.prof[f.uid],nm=(p&&p.n)||f.n||'?',sk=pStreak(p);
      const sub=p?`🔥 ${sk} · ${played(p)?tr('heute gespielt'):p.dd===addDays(todayKey(),-1)?tr('gestern zuletzt'):tr('heute noch nicht')}`:tr('lädt …');
      return `<div class="fr-row"><span class="fr-ava" style="background:${ava(f.uid)}"></span><span class="fr-n"><b>${esc(nm)}</b><small>${sub}</small></span>
        <button class="fr-ib" data-fa="ch" data-u="${f.uid}" aria-label="${tr('Herausfordern')}">⚔️</button><button class="fr-ib rm${R.rmArm===f.uid?' arm':''}" data-fa="rm" data-u="${f.uid}" aria-label="${tr('Entfernen')}">${R.rmArm===f.uid?tr('Entfernen?'):'✕'}</button></div>`+
      (R.pick===f.uid?`<div class="fr-pick"><small>⚔️ ${tr('Duell')} – ${tr('Feldgröße wählen')}</small>${BOARDS.filter(boardOpen).map(k=>`<button class="btn sm" data-fa="duel" data-u="${f.uid}" data-b="${k}">${bLabel(k)}</button>`).join('')}</div>`:'')}).join('')}
  function renderRank(){const L=R.friends||S.frc,t=todayKey();
    const rb=R.rank.startsWith('e')?R.rank.slice(1):null;
    const used=BOARDS.filter(b=>myBest(b)>0||L.some(f=>R.prof[f.uid]&&R.prof[f.uid].e&&R.prof[f.uid].e[b]));
    let h=`<div class="subtabs fr-rt"><button data-rk="daily" class="${R.rank==='daily'?'on':''}">📅 ${tr('Heute')}</button>`+
      used.map(b=>`<button data-rk="e${b}" class="${R.rank==='e'+b?'on':''}">🧩 ${bLabel(b)}</button>`).join('')+
      `<button data-rk="lv" class="${R.rank==='lv'?'on':''}">🗺 ${tr('Etappen')}</button></div>`;
    const val=(p,isMe)=>R.rank==='daily'?(isMe?myDay():(p&&p.dd===t?+p.day||0:0)):R.rank==='lv'?(isMe?totalStars():+(p&&p.stars)||0):(isMe?myBest(rb):+(p&&p.e&&p.e[rb])||0);
    const rows=[{me:1,n:tr('Du'),v:val(null,1),u:me()||'me'}].concat(L.map(f=>{const p=R.prof[f.uid];return{n:(p&&p.n)||f.n||'?',v:val(p,0),u:f.uid}}));
    rows.sort((a,b)=>b.v-a.v);let r=0,lastV=null;
    h+=`<div class="stk-card fr-rank"><small>${R.rank==='daily'?tr('Tagesspiel · Heute'):R.rank==='lv'?tr('Etappen · Sterne'):tr('Klassisch')+' '+bLabel(rb)+' · '+tr('Rekord')}</small>`+
      rows.map((x,i)=>{if(x.v!==lastV){r=i+1;lastV=x.v}const md=x.v>0?(r===1?'🥇':r===2?'🥈':r===3?'🥉':r+'.'):'–';
        return `<div class="fr-row${x.me?' me':''}"><span class="fr-rk">${md}</span><span class="fr-ava" style="background:${x.me?'var(--c3)':ava(x.u)}"></span><span class="fr-n"><b>${esc(x.n)}</b></span><b class="fr-v">${x.v>0?fmt(x.v)+(R.rank==='lv'?' ★':''):`<small>${tr('noch nicht')}</small>`}</b></div>`}).join('')+`</div>`;
    if(!L.length)h+=`<p class="hint">${tr('Füge Freunde hinzu, um dich mit ihnen zu messen.')}</p>`;
    return h}
  function renderCh(){const inc=R.inbox.filter(i=>i.type==='ch');let h='';
    h+=`<div class="fr-h">${tr('An dich')}</div>`;
    h+=inc.length?inc.map(it=>{const left=Math.max(0,Math.ceil((it.exp-Date.now())/864e5));
      return `<div class="stk-card fr-ch"><div class="fr-row"><span class="fr-ava" style="background:${ava(it.from)}"></span><span class="fr-n"><b>${esc(it.n||'?')}</b> ${tr('fordert dich heraus')}<small>${chLabel(it)} · ${tr('noch '+left+' '+(left===1?'Tag':'Tage'))}</small></span></div>
        <div class="fr-btns"><button class="btn sm" data-fa="acc" data-i="${it._id}">⚔️ ${tr('Annehmen')}</button><button class="btn sm alt" data-fa="dec" data-i="${it._id}">${tr('Ablehnen')}</button></div></div>`}).join('')
      :`<p class="hint">${tr('Keine offenen Duelle.')}</p>`;
    h+=`<div class="fr-h">${tr('Von dir gesendet')}</div>`;
    h+=S.sent.length?`<div class="stk-card">`+S.sent.slice(0,10).map(s=>{const st=s.st==='won'?`<span class="fr-ok">${tr('gewonnen')}</span>`:s.st==='lost'?`<span class="fr-bad">${tr('verloren')}</span>`:s.st==='exp'?`<small>${tr('abgelaufen')}</small>`:`<small>${tr('offen')}</small>`;
      return `<div class="fr-row"><span class="fr-ava" style="background:${ava(s.to)}"></span><span class="fr-n"><b>${esc(s.n)}</b><small>${chLabel(s)}</small></span>${st}</div>`}).join('')+`</div>`
      :`<p class="hint">${tr('Fordere Freunde über ⚔️ in der Freundesliste zum Duell.')}</p>`;
    h+=`<p class="hint">${tr('Duelle gelten 3 Tage. Beide lösen dasselbe Klassisch-Rätsel – wer mehr Punkte holt, gewinnt. Siege zählen für das Abzeichen „Herausforderer“.')}</p>`;
    return h}
  // Klicks
  document.addEventListener('click',e=>{const t=e.target.closest('#friendsOv [data-fa],#friendsOv [data-rk],#frTabs [data-t]');if(!t)return;
    if(t.dataset.t){R.tab=t.dataset.t;render();return}
    if(t.dataset.rk){R.rank=t.dataset.rk;render();return}
    const a=t.dataset.fa,u=t.dataset.u,it=t.dataset.i&&R.inbox.find(x=>x._id===t.dataset.i);
    if(a==='share')share();
    else if(a==='scan')scanQR();
    else if(a==='addc')addCode($('frCodeIn').value);
    else if(a==='addb')addUid(u).then(()=>{const x=R.inbox.find(i=>i.type==='add'&&i.from===u);if(x){del('/users/'+me()+'/inbox/'+x._id).catch(()=>{});R.inbox=R.inbox.filter(i=>i!==x)}badge();render()}).catch(()=>toast(tr('Keine Verbindung')));
    else if(a==='ch')challenge(u);
    else if(a==='duel'){R.pick=null;startDuel({role:'send',to:u,n:nameOf(u),b:t.dataset.b,seed:newSeed()})}
    else if(a==='rm'){if(R.rmArm===u){R.rmArm=null;remove(u)}else{R.rmArm=u;render();setTimeout(()=>{if(R.rmArm===u){R.rmArm=null;render()}},3000)}}
    else if(a==='acc'&&it)accept(it);
    else if(a==='dec'&&it)decline(it)});
  document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target&&e.target.id==='frCodeIn')addCode(e.target.value)});

  // ---- Daten löschen (Einstellungen) ----
  async function wipe(){if(!on()){toast(tr('Keine Freunde-Daten vorhanden'));return}
    try{const u=me();
      for(const f of await list('/users/'+u+'/friends').catch(()=>[]))await del('/users/'+u+'/friends/'+f._id).catch(()=>{});
      for(const i of await list('/users/'+u+'/inbox').catch(()=>[]))await del('/users/'+u+'/inbox/'+i._id).catch(()=>{});
      if(S.fb.code)await del('/codes/'+S.fb.code).catch(()=>{});
      await del('/users/'+u).catch(()=>{});
      const t=await token();await ft('https://identitytoolkit.googleapis.com/v1/accounts:delete?key='+FB.key,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({idToken:t})});
      S={fb:{},frc:[],sent:[],wins:0,seen:{},notes:[],nd:{}};save();R.friends=null;R.prof={};R.inbox=[];R.ok=false;badge();toast(tr('Freunde-Daten gelöscht'))}
    catch(e){toast(tr('Keine Verbindung'))}}

  $('menuFriends').onclick=()=>openFr();
  const pending=()=>R.inbox.filter(i=>i.type==='ch'||i.type==='add').length;
  function summary(){if(!ready())return tr('bald verfügbar');const n=(R.friends||S.frc).length,p=pending();
    return n?(n+' '+tr(n===1?'Freund':'Freunde'))+(p?' · '+p+' '+tr('neu'):''):tr('Code teilen und loslegen')}
  $('closeFriends').onclick=closeFr;
  if(S.duel){const d=S.duel;S.duel=null;save();if(d.started&&!d.done&&d.role==='reply'&&on())setTimeout(()=>{R.duel=d;abandon()},3000)}   // App während Duell-Runde beendet
  if(on())setTimeout(()=>sync(),2500);
  return{open:openFr,close:closeFr,isOpen,sync,showNote,onResult,pubSoon,wipe,duelCfg,duelEnd,inDuel,revanche,pending,summary,ready,count:()=>(R.friends||S.frc).length,wins:()=>S.wins||0,get active(){return R.active},clearActive(){R.active=null}};
})();
