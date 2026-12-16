// DREHWERK – Test für Freunde & Duelle mit einer Firebase-Attrappe (kein Internet nötig)
// Zwei Spieler (A und B) in zwei Browser-Profilen: A fügt B per Code hinzu, B sieht die Anfrage und fügt zurück,
// A fordert B zum Duell (Klassisch 4×4), B bekommt dasselbe Rätsel, spielt, Ergebnis kommt bei A an.
import {chromium} from 'playwright';
import {fileURLToPath,pathToFileURL} from 'node:url';
import path from 'node:path';
const ROOT=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const URL=pathToFileURL(path.join(ROOT,'www/index.html')).href;
const ok=(v,msg)=>{if(!v)throw new Error(msg)};

// ---- Firestore-REST-Attrappe (gemeinsam für beide Spieler) ----
const DB=new Map();let uidN=0;
function parent(p){return p.split('/').slice(0,-1).join('/')}
async function mock(route){const req=route.request(),u=new globalThis.URL(req.url()),m=req.method();
  const json=(o,s=200)=>route.fulfill({status:s,contentType:'application/json',body:JSON.stringify(o)});
  if(u.host==='identitytoolkit.googleapis.com'){
    if(u.pathname.endsWith(':signUp')){const uid='u'+(++uidN);return json({idToken:'t_'+uid,refreshToken:'r_'+uid,localId:uid,expiresIn:'3600'})}
    return json({})}
  if(u.host==='securetoken.googleapis.com'){const rt=new URLSearchParams(req.postData()||'').get('refresh_token')||'';const uid=rt.slice(2);
    return json({id_token:'t_'+uid,refresh_token:rt,user_id:uid,expires_in:'3600'})}
  const i=u.pathname.indexOf('/documents');let p=decodeURIComponent(u.pathname.slice(i+10));
  if(m==='GET'){if(DB.has(p))return json({name:'x/documents'+p,fields:DB.get(p)});
    const docs=[...DB.entries()].filter(([k])=>parent(k)===p).map(([k,f])=>({name:'x/documents'+k,fields:f}));
    if(docs.length||/\/(friends|inbox)$/.test(p))return json({documents:docs});return json({error:{status:'NOT_FOUND'}},404)}
  if(m==='PATCH'){DB.set(p,JSON.parse(req.postData()).fields);return json({name:'x/documents'+p})}
  if(m==='POST'){const id=u.searchParams.get('documentId')||Math.random().toString(36).slice(2);const k=p+'/'+id;
    if(DB.has(k))return json({error:{status:'ALREADY_EXISTS'}},409);DB.set(k,JSON.parse(req.postData()).fields);return json({name:'x/documents'+k})}
  if(m==='DELETE'){DB.delete(p);return json({})}
  return json({},400)}

const browser=await chromium.launch();
async function player(name){const ctx=await browser.newContext({viewport:{width:400,height:860},locale:'de-DE'});
  await ctx.route(/googleapis\.com/,mock);const p=await ctx.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(n=>{localStorage.setItem('drehwerk_helpseen','1');localStorage.setItem('drehwerk_tutdone','1');localStorage.setItem('drehwerk_seenver','99.0.0');localStorage.setItem('drehwerk_name',n)},name);
  await p.goto(URL);await p.waitForTimeout(500);
  await p.evaluate(()=>{__dw.FB_CFG.key='test';__dw.FB_CFG.pid='test';document.querySelectorAll('.overlay').forEach(o=>o.classList.add('hidden'))});
  p.errs=errs;return p}
const solve=p=>p.evaluate(()=>{const s=__dw.state;for(let j=s.scr.length-1;j>=0;j--){const m=s.scr[j];__dw.doMove({t:m.t,i:m.i,k:(s.N-m.k)%s.N})}});
let fail=0;const step=async(name,fn)=>{try{await fn();console.log('✓',name)}catch(e){fail++;console.log('✗',name,'\n   ',e.message.split('\n')[0])}};

const A=await player('Anna'),B=await player('Ben');
let codeB='';
await step('Freunde-Seite öffnen → Freundescode wird angelegt',async()=>{
  for(const p of[A,B]){await p.evaluate(()=>__dw.friends.open());await p.waitForTimeout(900)}
  codeB=(await B.textContent('.fr-code b')).trim();ok(/^DREH-[0-9A-Z]{6}$/.test(codeB),'Code: '+codeB);
  ok(await A.isVisible('.fr-qr svg'),'QR-Code sichtbar')});
await step('A fügt B per Code hinzu',async()=>{
  await A.fill('#frCodeIn',codeB);await A.click('[data-fa="addc"]');await A.waitForTimeout(700);
  ok((await A.textContent('#frBody')).includes('Ben'),'Ben in A-Liste')});
await step('B sieht die Anfrage und fügt zurück',async()=>{
  await B.evaluate(()=>__dw.friends.sync(true));await B.waitForTimeout(800);
  ok((await B.textContent('#frBody')).includes('hat dich als Freund hinzugefügt'),'Anfrage sichtbar');
  await B.click('[data-fa="addb"]');await B.waitForTimeout(700);
  ok((await B.textContent('#frBody')).includes('Anna'),'Anna in B-Liste')});
let seedA=0,gridA='';
await step('A fordert B zum Duell (Klassisch 4×4) und spielt',async()=>{
  await A.click('[data-fa="ch"]');await A.click('[data-fa="duel"][data-b="4"]');await A.waitForTimeout(600);
  const s=await A.evaluate(()=>__dw.state);ok(s.mode==='classic'&&s.N===4,'Duell-Runde 4×4: '+s.mode+' '+s.N);gridA=JSON.stringify(s.grid);
  ok((await A.textContent('#modeTag')).includes('Duell'),'Modus-Anzeige Duell');
  await solve(A);await A.waitForTimeout(3200);
  ok((await A.textContent('#duelRes')).includes('Duell gesendet'),'Ergebnis: Duell gesendet')});
await step('B bekommt das Duell, gleiches Rätsel, gewinnt (keine Tipps, gleiches Tempo → mind. gleich)',async()=>{
  await B.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>o.classList.add('hidden'));__dw.friends.open('ch')});await B.evaluate(()=>__dw.friends.sync(true));await B.waitForTimeout(900);
  ok((await B.textContent('#frBody')).includes('fordert dich heraus'),'Duell im Posteingang');
  await B.click('[data-fa="acc"]');await B.waitForTimeout(600);
  const s=await B.evaluate(()=>__dw.state);ok(JSON.stringify(s.grid)===gridA,'gleiches Rätsel wie A');
  await solve(B);await B.waitForTimeout(3200);
  const t=await B.textContent('#duelRes');ok(/Duell (gewonnen|verloren)/.test(t),'Ergebnis bei B: '+t)});
await step('A erfährt das Ergebnis',async()=>{
  await A.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>o.classList.add('hidden'));__dw.friends.open('ch')});await A.evaluate(()=>__dw.friends.sync(true));await A.waitForTimeout(900);
  const t=await A.textContent('#frBody');ok(/gewonnen|verloren/.test(t),'Status beim Absender')});
await step('Freundes-Rangliste zeigt beide',async()=>{
  await A.click('#frTabs [data-t="rank"]');await A.waitForTimeout(300);const t=await A.textContent('#frBody');ok(t.includes('Ben')&&t.includes('Du'),'Rangliste')});
await step('Freunde-Daten löschen',async()=>{
  await B.evaluate(()=>__dw.friends.wipe());await B.waitForTimeout(800);
  ok(![...DB.keys()].some(k=>k.startsWith('/users/u2')),'Daten von B gelöscht')});
await step('keine Seitenfehler',async()=>{ok(!A.errs.length&&!B.errs.length,[...A.errs,...B.errs].join(' | '))});
await browser.close();
console.log(fail?`\n${fail} Freunde-Tests fehlgeschlagen`:'\nAlle Freunde-Tests bestanden');process.exit(fail?1:0);
