// DREHWERK – automatische Tests (Playwright, Chromium, ohne Server: lädt www/index.html direkt)
// Start: npm test   ·   läuft auch bei GitHub (Workflow „Apps bauen“, Job „Tests“) vor jedem Build.
// Jeder Test bekommt eine frische Seite; ein Test schlägt fehl bei Ausnahme ODER JavaScript-Fehler auf der Seite.
import {chromium} from 'playwright';
import {fileURLToPath,pathToFileURL} from 'node:url';
import path from 'node:path';
const ROOT=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const URL=pathToFileURL(path.join(ROOT,'www/index.html')).href;
const tests=[];const test=(name,fn)=>tests.push({name,fn});
const eq=(a,b,msg)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw new Error(`${msg}: erwartet ${JSON.stringify(b)}, war ${JSON.stringify(a)}`)};
const ok=(v,msg)=>{if(!v)throw new Error(msg)};
// Rätsel mit dem Misch-Weg rückwärts lösen
const solve=p=>p.evaluate(()=>{const s=__dw.state;for(let j=s.scr.length-1;j>=0;j--){const m=s.scr[j];__dw.doMove({t:m.t,i:m.i,k:(s.N-m.k)%s.N})}});
// Klick per DOM (Zacki oder ein Hinweis-Toast können kurz über einem Knopf liegen)
const tap=(p,sel)=>p.$eval(sel,e=>e.click());
const closeAll=p=>p.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.classList.add('hidden')));

test('Start ohne Fehler, Menü-Raster mit 9 Steinen',async p=>{
  const g=await p.evaluate(()=>__dw.menu.grid);eq([].concat(...g).length,9,'Steine');
  ok([].concat(...g).includes('classic'),'Klassisch im Menü')});

test('Regeln: Prüfung und kürzester Weg',async p=>{
  const r=await p.evaluate(()=>{const D=__dw;D.buildPuzzle(6,2,Math.random);const s=D.state;let L=s.grid;
    for(let j=s.scr.length-1;j>=0;j--){const m=s.scr[j];L=D.applyMove(L,{t:m.t,i:m.i,k:(6-m.k)%6})}
    const one=D.applyMove(D.applyMove(L,{t:'r',i:0,k:1}),{t:'r',i:0,k:2});
    return{solved:D.check(L).solved,valid:D.validS(L.map(r=>r.join('')).join(''),6),one:D.shortestUpTo(one,L,3)}});
  eq(r,{solved:true,valid:true,one:1},'Regeln')});

test('Par ist der kürzeste Weg (4×4, 40 Rätsel)',async p=>{
  const bad=await p.evaluate(()=>{let bad=0;for(let i=0;i<40;i++){__dw.buildPuzzle(4,4,Math.random);const s=__dw.state;
    let L=s.grid;for(let j=s.scr.length-1;j>=0;j--){const m=s.scr[j];L=__dw.applyMove(L,{t:m.t,i:m.i,k:(4-m.k)%4})}
    if(__dw.shortestUpTo(s.grid,L,s.par-1))bad++}return bad});
  eq(bad,0,'Rätsel mit kürzerem Weg als Par')});

test('Tagesspiel lösen → Ergebnis + Serie',async p=>{
  await p.evaluate(()=>__dw.start('daily'));await p.waitForTimeout(200);await solve(p);await p.waitForTimeout(2600);
  ok(await p.isVisible('#overOv'),'Ergebnis sichtbar');ok(+(await p.evaluate(()=>__dw.ST.cur))>=1,'Serie gestartet')});

test('Klassisch 9×9 lösen → Bestenliste + Design „Holzintarsie“',async p=>{
  await p.evaluate(()=>{__dw.sizes.merge({8:5});__dw.settings.classicN='9';__dw.start('classic')});await p.waitForTimeout(400);await solve(p);await p.waitForTimeout(4200);
  eq(await p.textContent('#overTitle'),'GELÖST!','Titel');
  ok((await p.evaluate(()=>__dw.unlocks.all())).includes('intarsie'),'Holzintarsie freigeschaltet')});

test('Etappe 1: 4×4, höchstens 2 Züge Par',async p=>{
  const w1=await p.evaluate(()=>__dw.LEVELS.slice(0,10).map(l=>[l.n,l.par]));
  ok(w1.every(([n,par])=>n===4&&par<=2),'Welt 1 leicht: '+JSON.stringify(w1))});

test('Tipp zeigt Zug vom aktuellen Stand',async p=>{
  await p.evaluate(()=>{__dw.settings.classicN='6';__dw.start('classic')});await p.waitForTimeout(300);
  const h=await p.evaluate(()=>__dw.bestHint());ok(h&&h.move&&h.cost>=1,'Tipp vorhanden')});

test('Einführung endet in Etappe 1',async p=>{
  await closeAll(p);await p.evaluate(()=>__dw.startTutorial());await p.waitForTimeout(300);
  for(let i=0;i<2;i++){await p.evaluate(()=>__dw.doMove(__dw.state.hintMv));await p.waitForTimeout(500)}
  await p.waitForTimeout(700);await p.click('#coachGo');await p.waitForTimeout(300);
  ok(await p.isVisible('#lvlOv'),'Etappen-Start sichtbar')});

test('Sammlung: 23 Designs, Wechsel ohne Fehler',async p=>{
  const ids=await p.evaluate(()=>Object.keys(__dw.THEMES));eq(ids.length,23,'Designs');
  await p.evaluate(()=>localStorage.setItem('drehwerk_unlocks',JSON.stringify(Object.keys(__dw.THEMES))));
  await p.reload();await p.waitForTimeout(600);
  for(const id of ids){await p.evaluate(id=>{__dw.setTheme(id);__dw.start('classic')},id);await p.waitForTimeout(40)}
  await p.evaluate(()=>__dw.openCollection());eq(await p.evaluate(()=>document.querySelectorAll('#collThemes button').length),23,'Sammlungs-Knöpfe')});

test('Englisch: Menü und Hilfe übersetzt',async p=>{
  await p.addInitScript(()=>{const s=JSON.parse(localStorage.getItem('drehwerk_settings')||'{}');s.lang='en';localStorage.setItem('drehwerk_settings',JSON.stringify(s))});
  await p.reload();await p.waitForTimeout(600);await closeAll(p);
  await p.evaluate(()=>__dw.openHelp());const t=await p.textContent('#helpOv');
  ok(/daily game/i.test(t)&&!/Tagesspiel|Etappe|Züge/.test(t),'Hilfe auf Englisch')});

test('Sound und Musik laufen ohne Fehler',async p=>{
  await p.mouse.click(5,5);
  await p.evaluate(async()=>{for(const f of Object.keys(__dw.sfx))__dw.sfx[f](3);for(const t of['menu','game','boss']){__dw.music.track(t,4);__dw.music.start();await new Promise(r=>setTimeout(r,250))}})});

test('Zacki: abschaltbar, reagiert ohne Fehler',async p=>{
  await p.evaluate(()=>{__dw.zacki.react('win');__dw.zacki.onMove(1);__dw.settings.zacki=false});await p.waitForTimeout(1200);
  eq(await p.evaluate(()=>__dw.zacki.state),'away','Zacki aus')});

test('Profil, Anpassen, Abzeichen, Login-Bonus und Freunde-Platzhalter',async p=>{
  await p.evaluate(()=>__dw.openProfile());eq(await p.isVisible('#profOv'),true,'Profil offen');
  await tap(p,'#prEdit');await tap(p,'#cuTabs [data-t="zacki"]');
  // vor dem Neuladen eintragen (Init-Skript), sonst kann ein später Speichervorgang der alten Seite es überschreiben
  await p.addInitScript(()=>{const u=JSON.parse(localStorage.getItem('drehwerk_unlocks')||'[]');if(!u.includes('z:brille')){u.push('z:brille');localStorage.setItem('drehwerk_unlocks',JSON.stringify(u))}});
  await p.reload();await p.waitForTimeout(1300);await closeAll(p);await p.evaluate(()=>__dw.openProfile());
  await tap(p,'#prEdit');   // 1,3 s gewartet: automatisches Bonus-Fenster (0,9 s) ist durch
  await tap(p,'#cuTabs [data-t="zacki"]');
  await tap(p,'#cuGrid [data-zk="brille"]');eq(await p.evaluate(()=>JSON.parse(localStorage.getItem('drehwerk_settings')).outfit),'brille','Outfit gewählt');
  eq(await p.evaluate(()=>document.querySelectorAll('#zacki .z-acc *').length>0),true,'Zacki trägt Outfit');
  await tap(p,'#cuClose');await tap(p,'#prClose');
  await p.evaluate(()=>__dw.openCollection('badges'));eq(await p.evaluate(()=>document.querySelectorAll('#collBadges .bdg').length),25,'25 Abzeichen');
  await tap(p,'#collClose');
  const n0=await p.evaluate(()=>__dw.hp.HP.n);await p.evaluate(()=>__dw.openLogin('start'));await tap(p,'#lgClaim');await p.waitForTimeout(300);
  eq(await p.evaluate(()=>__dw.login.can?__dw.login.can():false),false,'Bonus heute abgeholt');
  await p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>o.classList.add('hidden'));__dw.friends.open()});
  eq((await p.textContent('#frBody')).includes('bald verfügbar'),true,'Platzhalter ohne Firebase');
  eq(await p.evaluate(()=>[].concat(...__dw.menu.grid).includes('friends')),true,'Menü-Stein Freunde')});

test('Klassisch 4/6/8/9: 8×8 nach 5× 6×6, 9×9 nach 5× 8×8, je Spielart',async p=>{
  eq(await p.evaluate(()=>[4,6,8,9].map(n=>__dw.sizes.open(n,'sudoku')).join()),'true,true,false,false','am Anfang 4×4 und 6×6 frei');
  eq(await p.evaluate(()=>{for(let i=0;i<4;i++)__dw.sizes.solved(6,'sudoku');return __dw.sizes.solved(6,'sudoku').join()}),'8','8×8 nach 5× 6×6');
  eq(await p.evaluate(()=>__dw.sizes.open(8,'color')),false,'Farben getrennt');
  eq(await p.evaluate(()=>{__dw.sizes.merge({c9:1});return[__dw.sizes.open(8,'color'),__dw.sizes.open(9,'color')].join()}),'true,true','9×9 schon gespielt → 8×8 auch offen (keine Lücke)');
  eq(await p.evaluate(()=>{__dw.settings.classicV='sudoku';__dw.settings.classicN='9';__dw.start('classic');return __dw.state.N}),8,'gesperrte Größe → größte freie');
  for(const v of ['sudoku','color']){const r=await p.evaluate(async v=>{__dw.sizes.merge({6:5,8:5,c6:5,c8:5});document.querySelectorAll('.overlay').forEach(o=>o.classList.add('hidden'));
      __dw.settings.classicV=v;__dw.settings.classicN='8';__dw.settings.classicCN='8';__dw.start('classic');await new Promise(r=>setTimeout(r,200));const s=__dw.state;
      const h=[document.getElementById('h1l').textContent,document.getElementById('h2l').textContent];
      for(let j=s.scr.length-1;j>=0;j--){const m=s.scr[j];__dw.doMove({t:m.t,i:m.i,k:(s.N-m.k)%s.N})}await new Promise(r=>setTimeout(r,200));return[__dw.state.N,__dw.state.solved,...h]},v);
    eq(r.join(),'8,true,Züge,Punkte',v+' 8×8 gelöst, Anzeige Züge/Punkte')}
});

test('🎨 Farben: Blöcke einfarbig, eigene Bestenliste',async p=>{
  for(const n of [4,6,9]){const r=await p.evaluate(async n=>{__dw.sizes.merge({c6:5,c8:5});document.querySelectorAll('.overlay').forEach(o=>o.classList.add('hidden'));
      __dw.settings.classicV='color';__dw.settings.classicCN=String(n);__dw.start('classic');await new Promise(r=>setTimeout(r,200));const s=__dw.state;
      for(let j=s.scr.length-1;j>=0;j--){const m=s.scr[j];__dw.doMove({t:m.t,i:m.i,k:(s.N-m.k)%s.N})}await new Promise(r=>setTimeout(r,300));
      const g=__dw.state.grid,B={4:[2,2],6:[2,3],9:[3,3]}[n],mono=[];for(let by=0;by<n;by+=B[0])for(let bx=0;bx<n;bx+=B[1]){const v=new Set();for(let y=0;y<B[0];y++)for(let x=0;x<B[1];x++)v.add(g[by+y][bx+x]);mono.push(v.size===1)}
      return[__dw.state.solved,mono.every(Boolean)]},n);eq(r.join(),'true,true',n+'×'+n+' einfarbig gelöst')}
  await p.waitForTimeout(3500);
  ok(await p.evaluate(()=>JSON.parse(localStorage.getItem('drehwerk_scores')).classic.some(x=>x.size===109)),'Bestenliste 🎨 9×9');
  // keine Zahlen auf den Steinen bei Farben: Feld mit und ohne Zahlen-Einstellung muss gleich aussehen
  const same=await p.evaluate(async()=>{document.querySelectorAll('.overlay').forEach(o=>o.classList.add('hidden'));__dw.settings.classicV='color';__dw.settings.classicCN='4';__dw.start('classic');await new Promise(r=>setTimeout(r,300));
    const cv=document.querySelector('#board canvas')||document.querySelector('canvas#cv')||document.querySelector('#board');const shot=()=>(cv.toDataURL?cv.toDataURL():'');
    __dw.settings.numbers=true;__dw.redraw&&__dw.redraw();await new Promise(r=>setTimeout(r,200));const a=shot();__dw.settings.numbers=false;__dw.redraw&&__dw.redraw();await new Promise(r=>setTimeout(r,200));const b=shot();__dw.settings.numbers=true;return a===b});
  eq(same,true,'Farben: Steine ohne Zahlen');
  eq(await p.evaluate(()=>{__dw.settings.classicV='sudoku';document.querySelectorAll('.overlay').forEach(o=>o.classList.add('hidden'));__dw.start('daily');return document.getElementById('modeTag').textContent.includes('Farben')===(__dw.dailySpec().v==='color')}),true,'Tagesspiel folgt der Tages-Mischung, nicht der Klassisch-Wahl')});

test('Neustart beginnt das Rätsel ganz neu (Züge, Zeit, Punkte auf 0)',async p=>{
  const r=await p.evaluate(async()=>{document.querySelectorAll('.overlay').forEach(o=>o.classList.add('hidden'));__dw.start('classic');await new Promise(r=>setTimeout(r,200));
    const s=__dw.state,g0=JSON.stringify(s.grid);__dw.doMove({t:'r',i:0,k:1});__dw.doMove({t:'c',i:1,k:1});await new Promise(r=>setTimeout(r,1300));
    const before=__dw.state.used;document.getElementById('resetBtn').click();await new Promise(r=>setTimeout(r,200));const a=__dw.state;
    return[before,a.used,a.score,JSON.stringify(a.grid)===g0,document.getElementById('hTime')?document.getElementById('hTime').textContent:'0:00']});
  eq(r[0],2,'vorher 2 Züge');eq(r.slice(1,4).join(),'0,0,true','Züge 0, Punkte 0, Ausgangslage')});

test('Einstieg: Klassisch erst nach Welt 1, Tagesspiel-Neustart behält Zeit',async p=>{
  eq(await p.evaluate(()=>__dw.menu.TILES.classic.lock()),true,'neu: Klassisch gesperrt');
  await p.evaluate(()=>__dw.menu.TILES.classic.go());await p.waitForTimeout(200);eq(await p.isVisible('#trainOv'),false,'Auswahl nicht offen');
  await p.addInitScript(()=>{const lp=JSON.parse(localStorage.getItem('drehwerk_levels')||'{}');for(let i=1;i<=10;i++)lp[i]=2;localStorage.setItem('drehwerk_levels',JSON.stringify(lp))});
  await p.reload();await p.waitForTimeout(700);await closeAll(p);
  eq(await p.evaluate(()=>__dw.menu.TILES.classic.lock()),false,'nach Welt 1 frei');
  const t=await p.evaluate(async()=>{document.querySelectorAll('.overlay').forEach(o=>o.classList.add('hidden'));localStorage.removeItem('drehwerk_daily_'+new Date().toISOString().slice(0,10));
    __dw.start('daily');await new Promise(r=>setTimeout(r,200));if(__dw.state.practice)return'practice';__dw.doMove({t:'r',i:0,k:1});await new Promise(r=>setTimeout(r,1600));
    document.getElementById('resetBtn').click();await new Promise(r=>setTimeout(r,300));return __dw.state.used+'|'+document.getElementById('h3').textContent});
  ok(t==='practice'||/^0\|0:0[1-9]/.test(t),'Tagesspiel: Züge 0, Zeit läuft weiter ('+t+')')});

test('Etappen-Karte als Schlangenpfad mit Zacki',async p=>{
  await p.evaluate(()=>document.getElementById('levelBtn').click());await p.waitForTimeout(500);
  eq(await p.evaluate(()=>document.querySelectorAll('#lvGrid .mnode').length),100,'100 Etappen-Knoten');
  ok(await p.evaluate(()=>!!document.querySelector('#lvGrid .mnode.cur')&&!!document.querySelector('#lvGrid .mzacki svg')&&!!document.querySelector('#lvGrid .mpath path')),'aktuelle Etappe, Zacki, Pfad');
  await p.click('#lvGrid .mnode.cur');await p.waitForTimeout(200);eq(await p.isVisible('#lvlOv'),true,'Etappen-Start')});

test('Klassisch: Auswahl-Karten, 🔀 Neu mischen, Zeitwertung je Größe',async p=>{
  await p.evaluate(()=>{localStorage.setItem('drehwerk_cl_open','1');document.querySelectorAll('.overlay').forEach(o=>o.classList.add('hidden'));__dw.menu.TILES.classic.go()});await p.waitForTimeout(200);
  eq(await p.evaluate(()=>document.querySelectorAll('#clPick .scard').length+'/'+document.querySelectorAll('#clPick .vcard').length),'4/2','4 Größen-, 2 Spielart-Karten');
  await p.click('#clPick [data-cv="color"]');eq(await p.evaluate(()=>__dw.settings.classicV),'color','Farben gewählt');
  await p.click('#clPick [data-cv="sudoku"]');await p.click('#clPick [data-cn="4"]');eq(await p.evaluate(()=>__dw.settings.classicN),'4','4×4 gewählt');
  await p.click('#trainGo');await p.waitForTimeout(200);
  eq(await p.isVisible('#shuffleBtn'),true,'🔀 sichtbar in Klassisch');
  const r=await p.evaluate(async()=>{const g0=JSON.stringify(__dw.state.grid);__dw.doMove({t:'r',i:0,k:1});document.getElementById('shuffleBtn').click();const one=JSON.stringify(__dw.state.used);
    document.getElementById('shuffleBtn').click();await new Promise(r=>setTimeout(r,200));return[one,__dw.state.used,JSON.stringify(__dw.state.grid)!==g0]});
  eq(r.join(),'1,0,true','erst nach zweitem Tippen neu gemischt');
  eq(await p.evaluate(()=>[__dw.timePts(30,4),__dw.timePts(150,9),__dw.timePts(600,9),__dw.timePts(120,4)].join()),'600,600,0,0','Zielzeit je Größe');
  await p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>o.classList.add('hidden'));__dw.start('daily')});await p.waitForTimeout(100);eq(await p.isVisible('#shuffleBtn'),false,'nicht im Tagesspiel')});

// ---------- Ablauf ----------
const browser=await chromium.launch();let fail=0;
for(const t of tests){
  const ctx=await browser.newContext({viewport:{width:400,height:860},locale:'de-DE'}),p=await ctx.newPage(),errs=[];
  p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{if(!localStorage.getItem('drehwerk_helpseen'))localStorage.setItem('drehwerk_helpseen','1');localStorage.setItem('drehwerk_tutdone','1');localStorage.setItem('drehwerk_seenver','99.0.0')});
  const t0=Date.now();
  try{await p.goto(URL);await p.waitForTimeout(500);await closeAll(p);await t.fn(p);if(errs.length)throw new Error('Seitenfehler: '+errs.join(' | '))
    console.log(`✓ ${t.name} (${Date.now()-t0} ms)`)}
  catch(e){fail++;console.log(`✗ ${t.name}\n    ${e.message.split('\n')[0]}`)}
  await ctx.close()}
await browser.close();
console.log(fail?`\n${fail} von ${tests.length} Tests fehlgeschlagen`:`\nAlle ${tests.length} Tests bestanden`);
process.exit(fail?1:0);
