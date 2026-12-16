// Store-Grafiken erzeugen: 8 Screenshots (1080×1920) je Sprache + Feature-Grafik (1024×500)
// Aufruf: node tools/store-shots.mjs   → docs/store/de/*.png, docs/store/en/*.png
import {chromium} from 'playwright';
import {fileURLToPath,pathToFileURL} from 'node:url';
import path from 'node:path';import fs from 'node:fs';
const ROOT=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const URL=pathToFileURL(path.join(ROOT,'www/index.html')).href;
const browser=await chromium.launch();
const solve=(p,keep=0)=>p.evaluate(k=>{const s=__dw.state;for(let j=s.scr.length-1;j>=k;j--){const m=s.scr[j];__dw.doMove({t:m.t,i:m.i,k:(s.N-m.k)%s.N})}},keep);
const hide=p=>p.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.classList.add('hidden')));
for(const lang of ['de','en']){
  const dir=path.join(ROOT,'docs/store',lang);fs.mkdirSync(dir,{recursive:true});
  const ctx=await browser.newContext({viewport:{width:360,height:640},deviceScaleFactor:3,locale:lang==='de'?'de-DE':'en-US'});
  const p=await ctx.newPage();
  await p.addInitScript(l=>{localStorage.setItem('drehwerk_helpseen','1');localStorage.setItem('drehwerk_tutdone','1');localStorage.setItem('drehwerk_seenver','99.0.0');
    if(!localStorage.getItem('drehwerk_settings'))localStorage.setItem('drehwerk_settings',JSON.stringify({lang:l}));
    localStorage.setItem('drehwerk_levels',JSON.stringify(Object.fromEntries(Array.from({length:23},(_,i)=>[i+1,i%4?3:2]))));
    localStorage.setItem('drehwerk_unlocks',JSON.stringify(['messing','kreide','mosaik','jade','terrazzo','vinyl','zifferblatt','porzellan','polarlicht']))},lang);
  const shot=async n=>{await p.waitForTimeout(350);await p.screenshot({path:path.join(dir,n+'.png')})};
  await p.goto(URL);await p.waitForTimeout(3200);await shot('1-menu');
  await p.evaluate(()=>{__dw.settings.classicN='6';__dw.start('classic')});await p.waitForTimeout(500);await solve(p,2);
  {const s=await p.evaluate(()=>__dw.state),m=s.scr[1],inv=(s.N-m.k)%s.N,r=await p.evaluate(()=>{const b=document.getElementById('cv').getBoundingClientRect();return{x:b.x,y:b.y,w:b.width}});
   const M=Math.max(12,r.w*.042),c=(r.w-2*M)/s.N;let x0,y0,x1,y1;
   if(m.t==='r'){y0=y1=r.y+M+(m.i+.5)*c;x0=r.x+M+.5*c;x1=x0+inv*c}else{x0=x1=r.x+M+(m.i+.5)*c;y0=r.y+M+.5*c;y1=y0+inv*c}
   await p.mouse.move(x0,y0);await p.mouse.down();for(let i=1;i<=12;i++)await p.mouse.move(x0+(x1-x0)*i/12,y0+(y1-y0)*i/12);await shot('2-preview');
   await p.mouse.up();await p.waitForTimeout(250);await solve(p,0);await p.waitForTimeout(150);await p.screenshot({path:path.join(dir,'3-combo.png')})}
  await hide(p);await p.evaluate(()=>__dw.start('daily'));await p.waitForTimeout(400);await solve(p,0);await p.waitForTimeout(2800);await shot('4-daily');
  await hide(p);await p.evaluate(()=>document.getElementById('levelBtn').click());await p.waitForTimeout(400);await shot('5-levels');
  await hide(p);await p.evaluate(()=>__dw.openCollection());await shot('6-designs');
  await hide(p);await p.evaluate(()=>{__dw.setTheme('zifferblatt');__dw.settings.classicN='9';__dw.start('classic')});await p.waitForTimeout(500);await solve(p,3);await shot('7-zifferblatt');
  await p.evaluate(()=>__dw.setTheme('std'));await hide(p);await p.evaluate(()=>document.getElementById('menuScores').click());await p.evaluate(()=>document.getElementById('tabMine').click());await shot('8-scores');
  await ctx.close();
  const f=await browser.newPage({viewport:{width:1024,height:500}});
  const icon=pathToFileURL(path.join(ROOT,'www/icon-512.png')).href;
  await f.setContent(`<html><body style="margin:0;width:1024px;height:500px;background:radial-gradient(700px 420px at 30% 40%,#2a2f5e,#0d0f1a);font-family:'Space Grotesk',system-ui,sans-serif;color:#fff;display:flex;align-items:center;gap:56px;padding:0 70px;box-sizing:border-box;overflow:hidden">
    <img src="${icon}" style="width:300px;height:300px;border-radius:64px;box-shadow:0 24px 60px #0009;transform:rotate(-6deg)">
    <div><div style="font-weight:800;font-size:92px;letter-spacing:10px;line-height:1">DREH<span style="color:#ffc145">WERK</span></div>
    <div style="font-size:34px;margin-top:18px;color:#c9cde6">${lang==='de'?'Sudoku trifft Zauberwürfel':"Sudoku meets Rubik's Cube"}</div>
    <div style="font-size:24px;margin-top:22px;color:#8f95c0">${lang==='de'?'Drehen · Ordnen · Lösen':'Twist · Sort · Solve'}</div></div></body></html>`);
  await f.waitForTimeout(400);await f.screenshot({path:path.join(dir,'feature-graphic.png')});await f.close();
  console.log('✓',lang)}
await browser.close();
