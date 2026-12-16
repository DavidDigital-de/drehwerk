// ---------- Designs: eigene DREHWERK-Sammlung (Farben, Hintergrund und Stein-Oberfläche) ----------
// Jedes Design bestimmt Seitenfarben, die 9 Steinfarben und eine Oberfläche („skin“), die der Canvas-Zeichner
// für Spielfeld, Menü-Steine und Sammlungs-Vorschau benutzt. Farben greifen nicht im Farbschwäche-/Einfarb-Schema.
const STAR_IMG='radial-gradient(1px 1px at 10% 20%,#fff9 50%,transparent 51%),radial-gradient(1px 1px at 70% 35%,#fff8 50%,transparent 51%),radial-gradient(1.5px 1.5px at 40% 80%,#fffa 50%,transparent 51%),radial-gradient(1px 1px at 85% 75%,#fff7 50%,transparent 51%),radial-gradient(1px 1px at 25% 55%,#fff6 50%,transparent 51%),radial-gradient(1.5px 1.5px at 60% 10%,#fff9 50%,transparent 51%),radial-gradient(1px 1px at 92% 12%,#fff8 50%,transparent 51%),radial-gradient(1px 1px at 5% 90%,#fff7 50%,transparent 51%)';
const THEMES={
  std:{name:'Standard',skin:'gloss',cols:['#ff5d73','#ffc145','#3ddc97','#4cc9f0','#b57bff','#ff8a3d','#f772d0','#a3e05a','#6c8cff']},
  messing:{name:'Messing',skin:'metal',rim:['#f3d98b','#9a7428'],bg:'#120d05',bg2:'#3a2a0e',panel:'#22190a',line:'#4d3a16',cell:'#1c1408',
    cols:['#c8553d','#e8b04a','#6a9c5b','#4f8fa8','#8a6bb0','#d9823b','#c96f93','#a8b84a','#5873b8']},
  kreide:{name:'Kreidetafel',skin:'chalk',bg:'#0f1f17',bg2:'#1f3a2b',panel:'#16291f',line:'#2e4d3b',cell:'#142a1e',
    cols:['#ff9aa2','#ffe08a','#b5f2b0','#9fd8ff','#d2b4ff','#ffbf80','#ffb3e6','#e2f59a','#a9b8ff']},
  mosaik:{name:'Mosaik',skin:'tile',rad:.1,bg:'#0b1730',bg2:'#1d3a6b',panel:'#12234a',line:'#2a4a82',cell:'#0e1d3c',
    cols:['#d9483b','#f2b134','#2e9e6e','#2a7fd4','#6a4fc4','#e5782f','#d44f9a','#8bbf3a','#1f4fa8']},
  kupfer:{name:'Kupfer',skin:'metal',rim:['#f4b08a','#8a3f22'],bg:'#120806',bg2:'#3b1a10',panel:'#221009',line:'#4e2617',cell:'#1d0d07',
    cols:['#d65a3a','#e8a84a','#5e9e7a','#4a9db0','#9a6ab8','#d27a34','#cc6f8e','#9fb45a','#5a7ac0']},
  jade:{name:'Jade',skin:'stone',rad:.3,bg:'#06120d',bg2:'#133a2a',panel:'#0b2219',line:'#1f4a37',cell:'#0c1f17',
    cols:['#e0604f','#e9c46a','#4fbf8a','#5bb8c9','#a78bd6','#e8915a','#e07fb0','#b5d86a','#6f90d8']},
  blaupause:{name:'Blaupause',skin:'outline',rad:.08,bg:'#0a2a5e',bg2:'#14408a',panel:'#0f3370',line:'#4f78c0',cell:'#0c3270',
    bgimg:'repeating-linear-gradient(0deg,#ffffff0d 0 1px,transparent 1px 24px),repeating-linear-gradient(90deg,#ffffff0d 0 1px,transparent 1px 24px)',
    cols:['#ff8a8a','#ffe27a','#7dffb2','#7fe7ff','#d3a8ff','#ffb870','#ff9ee0','#d4ff7a','#a8c0ff']},
  lagune:{name:'Lagune',skin:'glass',rad:.3,bg:'#03161a',bg2:'#0a4a55',panel:'#072a30',line:'#145a63',cell:'#06262b',
    cols:['#ff6f7d','#ffd36e','#3ee6b0','#38c7f0','#a98bff','#ff9e5e','#ff86cf','#b6f06a','#6f8dff']},
  terrazzo:{name:'Terrazzo',skin:'stone',chips:true,rad:.16,bg:'#1a1715',bg2:'#3a332e',panel:'#26211e',line:'#4a423c',cell:'#221e1b',
    cols:['#e2574c','#f0b649','#4fae7c','#45a2c9','#9a7ad1','#ea8a4a','#e477a8','#a9c759','#5d7fd1']},
  vinyl:{name:'Schallplatte',skin:'grooves',rad:.5,bg:'#0a0a0c',bg2:'#26222e',panel:'#151318',line:'#2e2a36',cell:'#141217',
    cols:['#ff5d73','#ffc145','#3ddc97','#4cc9f0','#b57bff','#ff9a3d','#f772d0','#a3e05a','#6c8cff']},
  tresor:{name:'Tresor',skin:'metal',rim:['#e6ebf0','#5a6470'],rad:.14,bg:'#0c0e10',bg2:'#2a2f35',panel:'#181b1f',line:'#3a4048',cell:'#15181b',
    cols:['#e04848','#e8b440','#3fb57a','#3fa6d6','#9b74d8','#e5803a','#d8609f','#9cc14a','#5674d6']},
  polarlicht:{name:'Polarlicht',skin:'glow',bg:'#030a14',bg2:'#0b2a3a',panel:'#071824',line:'#143448',cell:'#081522',
    bgimg:'radial-gradient(600px 220px at 30% 8%,#3dffb026,transparent 70%),radial-gradient(500px 200px at 75% 14%,#b77dff22,transparent 70%)',
    cols:['#ff5f8f','#ffe066','#3dffb0','#3de0ff','#b77dff','#ffa35c','#ff7ae0','#c4ff5c','#6e8bff']},
  intarsie:{name:'Holzintarsie',skin:'grain',rad:.12,bg:'#140c06',bg2:'#3a2412',panel:'#24170c',line:'#4f3420',cell:'#1e1309',
    cols:['#b8503a','#d9a441','#6f9150','#4f8a9c','#86689e','#c97a3a','#b86a83','#a3a84a','#58709e']},
  bernstein:{name:'Bernstein',skin:'glass',rad:.34,bg:'#120a02',bg2:'#3d2406',panel:'#221404',line:'#4a3010',cell:'#1c1103',
    cols:['#ff6a3d','#ffc43d','#9fd65a','#5ac6d6','#c58bff','#ff9a2e','#ff7fa8','#d6e05a','#7d95ff']},
  platin:{name:'Platin',skin:'metal',rim:['#ffffff','#9aa3b5'],bg:'#0d0f14',bg2:'#2f3442',panel:'#1a1d25',line:'#3c4252',cell:'#161920',
    cols:['#ff6b7a','#ffd166','#5fe3a1','#62c9f5','#b79cff','#ffa266','#ff8fd0','#c3ef72','#7f9cff']},
  sternwarte:{name:'Sternwarte',skin:'facet',rad:.14,bg:'#03040f',bg2:'#141a45',panel:'#0b0f2b',line:'#232a5c',cell:'#0a0d26',bgimg:STAR_IMG,
    cols:['#ff6f91','#ffd56b','#5ef0b5','#6fd3ff','#c19bff','#ffaa6b','#ff8ce0','#c9f26e','#8199ff']},
  porzellan:{name:'Porzellan',skin:'glaze',rad:.26,bg:'#0e1422',bg2:'#22304e',panel:'#141d31',line:'#2c3b5c',cell:'#18223a',
    cols:['#d23b3b','#d99a1e','#1f9a5e','#1d7fc4','#6b45c2','#d8661e','#c43a8a','#6fa31f','#2a4bb8']},
  zifferblatt:{name:'Zifferblatt',skin:'watch',rim:['#ffe9a8','#a07a22'],rad:.5,bg:'#0a0805',bg2:'#2e2410',panel:'#1a140a',line:'#4a3a18',cell:'#151008',
    cols:['#d9534f','#f0ad4e','#5cb85c','#5bc0de','#9b7ed1','#e8833a','#d66ba0','#a6c34a','#5b7fd6']},
  supernova:{name:'Supernova',skin:'glow',bg:'#07020d',bg2:'#3a0a3e',panel:'#1a0820',line:'#3d1544',cell:'#14061a',bgimg:STAR_IMG,
    cols:['#ff3d6e','#ffd23d','#3dffa8','#3dd8ff','#c35cff','#ff8a3d','#ff5cd6','#b8ff3d','#5c7cff']},
  zeitung:{name:'Zeitung',skin:'halftone',rad:.06,bg:'#18171a',bg2:'#3a383c',panel:'#232226',line:'#45434a',cell:'#201f22',
    cols:['#d94a4a','#e3b23c','#4a9a5e','#3f8fbf','#7d62b8','#de7a36','#c95c93','#94ad42','#4a64b8']},
  lebkuchen:{name:'Lebkuchen',skin:'icing',rad:.3,bg:'#1a0d06',bg2:'#4a240f',panel:'#2b160a',line:'#5a3218',cell:'#24120a',
    bgimg:'radial-gradient(2px 2px at 15% 25%,#fff8 50%,transparent 51%),radial-gradient(2px 2px at 65% 15%,#fff7 50%,transparent 51%),radial-gradient(1.5px 1.5px at 85% 60%,#fff8 50%,transparent 51%),radial-gradient(2px 2px at 35% 70%,#fff6 50%,transparent 51%)',
    cols:['#e0453a','#f2c14e','#3f9e5a','#4aa8c9','#9a6bc7','#e07a2e','#e66aa0','#a8c24a','#5a78c9']},
  sekt:{name:'Sekt',skin:'bubbles',bg:'#0d0a03',bg2:'#33280b',panel:'#1d1707',line:'#4a3c12',cell:'#181305',
    cols:['#ff5d73','#ffc145','#3ddc97','#4cc9f0','#b57bff','#ff9a3d','#f772d0','#a3e05a','#6c8cff']},
  ostereier:{name:'Ostereier',skin:'egg',rad:.42,bg:'#121a14',bg2:'#2a3f2e',panel:'#1a261c',line:'#355040',cell:'#17221a',
    cols:['#ff8fa3','#ffd166','#8fe3a8','#8fd3f5','#c7a6ff','#ffb48a','#ff9fd8','#cdea8a','#9fb0ff']}};
const THEME_NAMES=Object.fromEntries(Object.entries(THEMES).map(([k,t])=>[k,t.name]));
const THEME_SW=Object.fromEntries(Object.entries(THEMES).map(([k,t])=>[k,t.cols.slice(0,5)]));
const OLD_THEMES={neon:'kreide',pastell:'kupfer',ozean:'lagune',lava:'tresor',gold:'platin',kosmos:'supernova'};   // v2.3 → v2.4
// CSS der Designs aus den Daten erzeugen
(()=>{const css=Object.entries(THEMES).filter(([k])=>k!=='std').map(([k,t])=>
  `body.th-${k}{--bg:${t.bg};--bg2:${t.bg2};--panel:${t.panel};--line:${t.line};--cell:${t.cell}${t.bgimg?';--bgimg:'+t.bgimg:''}}`+
  `body.th-${k}:not(.pal-cb):not(.pal-mono){${t.cols.map((c,i)=>`--c${i}:${c}`).join(';')}}`).join('\n');
  const st=document.createElement('style');st.id='themeCss';st.textContent=css;document.head.appendChild(st)})();
const skinOf=()=>THEMES[settings.theme]||THEMES.std;

// ---------- Stein zeichnen (Spielfeld, Menü-Raster, Vorschau) ----------
const ROMAN=['I','II','III','IV','V','VI','VII','VIII','IX'];
function srand(seed){let x=(seed*9301+49297)%233280||1;return()=>(x=(x*9301+49297)%233280)/233280}
function rrPath(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function rgba(col,a){const m=/^rgb\((\d+),(\d+),(\d+)\)$/.exec(String(col).replace(/\s/g,''));if(m)return`rgba(${m[1]},${m[2]},${m[3]},${a})`;try{const[r,g,b]=hexRgb(col);if([r,g,b].some(isNaN))return col;return`rgba(${r},${g},${b},${a})`}catch(e){return col}}
// Tintenfarbe für Zahl/Symbol auf dem Stein
function stoneInk(col,T){T=T||skinOf();
  if(['outline','glaze'].includes(T.skin))return col;
  if(T.skin==='chalk')return shade(col,.25);
  if(T.skin==='halftone')return lum(col)<.5?'#fff':'#141218';
  return lum(col)<.45?'rgba(255,255,255,.92)':'rgba(16,12,40,.7)'}
function paintStone(c,ox,oy,w,col,v,T){
  T=T||skinOf();const sk=T.skin,rad=w*(T.rad??.22),rnd=srand((v+1)*7919+Math.round(w));
  const base=()=>{const gr=c.createLinearGradient(ox,oy,ox+w*.35,oy+w);gr.addColorStop(0,col);gr.addColorStop(1,shade(col,-.3));c.fillStyle=gr;rrPath(c,ox,oy,w,w,rad);c.fill()};
  const lip=()=>{c.save();rrPath(c,ox,oy,w,w,rad);c.clip();c.fillStyle='rgba(0,0,0,.2)';c.fillRect(ox,oy+w-Math.max(3,w*.09),w,w);c.fillStyle='rgba(255,255,255,.33)';c.fillRect(ox,oy,w,Math.max(1.5,w*.035));c.restore()};
  c.save();
  switch(sk){
    case 'metal':case 'watch':{const[a,b]=T.rim;const m=c.createLinearGradient(ox,oy,ox+w,oy+w);[0,.3,.5,.7,1].forEach((s,i)=>m.addColorStop(s,i%2?b:a));
      c.fillStyle=m;rrPath(c,ox,oy,w,w,rad);c.fill();const i=w*.11,iw=w-2*i;
      const e=c.createLinearGradient(ox,oy+i,ox,oy+i+iw);e.addColorStop(0,shade(col,.12));e.addColorStop(1,shade(col,-.28));
      c.fillStyle=e;rrPath(c,ox+i,oy+i,iw,iw,Math.max(1,rad-i*.8));c.fill();
      c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=Math.max(1,w*.02);c.stroke();
      if(sk==='watch'){c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=Math.max(1,w*.02);const cx=ox+w/2,cy=oy+w/2,R=iw/2;
        for(let k=0;k<12;k++){const an=k*Math.PI/6,l=k%3?.08:.15;c.beginPath();c.moveTo(cx+Math.cos(an)*R*(.92-l),cy+Math.sin(an)*R*(.92-l));c.lineTo(cx+Math.cos(an)*R*.92,cy+Math.sin(an)*R*.92);c.stroke()}}
      c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(ox+w*.36,oy+w*.24,w*.2,w*.07,-.5,0,7);c.fill();break}
    case 'chalk':{c.fillStyle=rgba(col,.16);rrPath(c,ox,oy,w,w,rad);c.fill();c.strokeStyle=rgba(col,.85);c.lineCap='round';
      for(let p=0;p<3;p++){c.lineWidth=Math.max(1,w*(.035-p*.008));const j=()=>(rnd()-.5)*w*.04;c.beginPath();
        c.moveTo(ox+w*.08+j(),oy+w*.1+j());c.lineTo(ox+w*.92+j(),oy+w*.08+j());c.lineTo(ox+w*.93+j(),oy+w*.92+j());c.lineTo(ox+w*.07+j(),oy+w*.93+j());c.closePath();c.stroke()}
      c.fillStyle=rgba(col,.12);for(let k=0;k<6;k++){c.fillRect(ox+w*(.15+rnd()*.7),oy+w*(.15+rnd()*.7),w*.12,w*.02)}break}
    case 'tile':{base();c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=Math.max(1,w*.035);const i=w*.12;rrPath(c,ox+i,oy+i,w-2*i,w-2*i,w*.05);c.stroke();
      c.save();rrPath(c,ox,oy,w,w,rad);c.clip();c.fillStyle='rgba(255,255,255,.5)';[[0,0],[1,0],[0,1],[1,1]].forEach(([a,b])=>{c.beginPath();c.arc(ox+a*w,oy+b*w,w*.17,0,7);c.fill()});
      c.fillStyle='rgba(255,255,255,.28)';c.fillRect(ox,oy,w,w*.05);c.restore();break}
    case 'stone':case 'icing':case 'egg':{base();c.save();rrPath(c,ox,oy,w,w,rad);c.clip();
      const n=T.chips?11:sk==='stone'?22:14;for(let k=0;k<n;k++){const r=w*(T.chips?.025+rnd()*.035:.008+rnd()*.022);
        c.fillStyle=T.chips?['rgba(255,255,255,.55)','rgba(20,20,20,.45)',rgba(shade(col,.5),.7),rgba(shade(col,-.45),.7)][k%4]:rnd()<.5?'rgba(255,255,255,.22)':'rgba(0,0,0,.2)';
        c.beginPath();if(T.chips)c.ellipse(ox+rnd()*w,oy+rnd()*w,r,r*(.5+rnd()*.5),rnd()*3,0,7);else c.arc(ox+rnd()*w,oy+rnd()*w,r,0,7);c.fill()}
      if(sk==='egg'){c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=Math.max(1,w*.04);c.beginPath();for(let k=0;k<=8;k++){const x=ox+k*w/8,y=oy+w*.62+(k%2?-1:1)*w*.05;k?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}
      c.fillStyle='rgba(255,255,255,.3)';c.fillRect(ox,oy,w,Math.max(1.5,w*.035));c.fillStyle='rgba(0,0,0,.18)';c.fillRect(ox,oy+w-Math.max(3,w*.08),w,w);c.restore();
      if(sk==='icing'){c.strokeStyle='#fffbf2';c.lineWidth=Math.max(1.2,w*.045);c.setLineDash([w*.06,w*.05]);c.lineCap='round';const i=w*.1;rrPath(c,ox+i,oy+i,w-2*i,w-2*i,rad*.7);c.stroke();c.setLineDash([])}
      break}
    case 'outline':{c.fillStyle=rgba(col,.14);rrPath(c,ox,oy,w,w,rad);c.fill();c.save();rrPath(c,ox,oy,w,w,rad);c.clip();c.strokeStyle=rgba(col,.22);c.lineWidth=1;
      for(let k=-w;k<w;k+=w/7){c.beginPath();c.moveTo(ox+k,oy+w);c.lineTo(ox+k+w,oy);c.stroke()}c.restore();
      c.strokeStyle=col;c.lineWidth=Math.max(1.2,w*.045);rrPath(c,ox+w*.03,oy+w*.03,w*.94,w*.94,rad);c.stroke();break}
    case 'glass':{const gr=c.createRadialGradient(ox+w*.35,oy+w*.3,w*.05,ox+w/2,oy+w/2,w*.75);gr.addColorStop(0,rgba(shade(col,.35),.95));gr.addColorStop(1,rgba(shade(col,-.25),.8));
      c.shadowColor=rgba(col,.55);c.shadowBlur=w*.18;c.fillStyle=gr;rrPath(c,ox,oy,w,w,rad);c.fill();c.shadowBlur=0;
      c.strokeStyle=rgba(shade(col,.5),.9);c.lineWidth=Math.max(1,w*.03);c.stroke();
      c.fillStyle='rgba(255,255,255,.45)';c.beginPath();c.ellipse(ox+w*.32,oy+w*.22,w*.2,w*.08,-.6,0,7);c.fill();break}
    case 'grooves':{c.fillStyle='#121114';c.beginPath();c.arc(ox+w/2,oy+w/2,w/2,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.08)';c.lineWidth=1;
      for(let r=w*.33;r<w*.49;r+=Math.max(1.6,w*.03)){c.beginPath();c.arc(ox+w/2,oy+w/2,r,0,7);c.stroke()}
      c.fillStyle='rgba(255,255,255,.12)';c.beginPath();c.moveTo(ox+w/2,oy+w/2);c.arc(ox+w/2,oy+w/2,w*.49,-2.2,-1.6);c.fill();
      const gr=c.createLinearGradient(ox,oy,ox,oy+w);gr.addColorStop(0,shade(col,.1));gr.addColorStop(1,shade(col,-.2));c.fillStyle=gr;c.beginPath();c.arc(ox+w/2,oy+w/2,w*.3,0,7);c.fill();
      c.fillStyle='#121114';c.beginPath();c.arc(ox+w/2,oy+w/2+w*.2,w*.025,0,7);c.fill();break}
    case 'glow':case 'bubbles':{c.shadowColor=col;c.shadowBlur=w*.3;const gr=c.createRadialGradient(ox+w/2,oy+w*.42,w*.05,ox+w/2,oy+w/2,w*.72);
      gr.addColorStop(0,shade(col,.45));gr.addColorStop(.6,col);gr.addColorStop(1,shade(col,-.2));c.fillStyle=gr;rrPath(c,ox,oy,w,w,rad);c.fill();c.shadowBlur=0;
      if(sk==='bubbles'){c.fillStyle='rgba(255,255,255,.5)';for(let k=0;k<6;k++){c.beginPath();c.arc(ox+w*(.12+rnd()*.76),oy+w*(.12+rnd()*.76),w*(.02+rnd()*.035),0,7);c.fill()}}
      else lip();break}
    case 'grain':{base();c.save();rrPath(c,ox,oy,w,w,rad);c.clip();c.strokeStyle='rgba(0,0,0,.16)';c.lineWidth=Math.max(1,w*.02);
      for(let k=0;k<9;k++){const y0=oy+w*(k/9)+rnd()*w*.05;c.beginPath();c.moveTo(ox,y0);c.bezierCurveTo(ox+w*.3,y0+w*.06*(rnd()-.5)*4,ox+w*.7,y0-w*.06*(rnd()-.5)*4,ox+w,y0+w*.02);c.stroke()}
      c.restore();c.strokeStyle='rgba(255,236,200,.55)';c.lineWidth=Math.max(1,w*.03);rrPath(c,ox+w*.04,oy+w*.04,w*.92,w*.92,rad);c.stroke();lip();break}
    case 'glaze':{const gr=c.createLinearGradient(ox,oy,ox,oy+w);gr.addColorStop(0,'#fbfdff');gr.addColorStop(1,'#d8e0ec');c.fillStyle=gr;rrPath(c,ox,oy,w,w,rad);c.fill();
      c.strokeStyle=col;c.lineWidth=Math.max(1.5,w*.07);rrPath(c,ox+w*.09,oy+w*.09,w*.82,w*.82,rad*.75);c.stroke();
      c.fillStyle='rgba(255,255,255,.7)';c.beginPath();c.ellipse(ox+w*.3,oy+w*.2,w*.16,w*.05,-.5,0,7);c.fill();break}
    case 'facet':{base();const cx=ox+w/2,cy=oy+w/2,i=w*.24;c.save();rrPath(c,ox,oy,w,w,rad);c.clip();
      [['rgba(255,255,255,.3)',[ox,oy],[ox+w,oy],[cx+i,cy-i],[cx-i,cy-i]],['rgba(0,0,0,.28)',[ox,oy+w],[ox+w,oy+w],[cx+i,cy+i],[cx-i,cy+i]],
       ['rgba(255,255,255,.12)',[ox,oy],[ox,oy+w],[cx-i,cy+i],[cx-i,cy-i]],['rgba(0,0,0,.14)',[ox+w,oy],[ox+w,oy+w],[cx+i,cy+i],[cx+i,cy-i]]].forEach(([f,...p])=>{c.fillStyle=f;c.beginPath();p.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()});
      c.restore();break}
    case 'halftone':{c.fillStyle=col;rrPath(c,ox,oy,w,w,rad);c.fill();c.save();rrPath(c,ox,oy,w,w,rad);c.clip();c.fillStyle='rgba(255,255,255,.28)';const st=w/8;
      for(let y=0;y<9;y++)for(let x=0;x<9;x++){const r=st*.42*((x+y)/16);c.beginPath();c.arc(ox+x*st+(y%2)*st/2,oy+y*st,r,0,7);c.fill()}
      c.restore();c.strokeStyle='#141218';c.lineWidth=Math.max(1,w*.03);rrPath(c,ox,oy,w,w,rad);c.stroke();break}
    default:base();lip()}
  c.restore();
}
// Zahl auf dem Stein (Zifferblatt: römisch, Kreide: Handschrift)
function stoneNum(c,ox,oy,w,col,v,T){T=T||skinOf();const sk=T.skin;c.fillStyle=stoneInk(col,T);c.textAlign='center';c.textBaseline='middle';
  if(sk==='watch'){const s=ROMAN[v];c.font=`700 ${Math.round(w*(s.length>2?.27:.34))}px Georgia,"Times New Roman",serif`;c.fillText(s,ox+w/2,oy+w/2+w*.02);return}
  if(sk==='grooves'){c.fillStyle=lum(col)<.5?'#fff':'#121114';c.font=`700 ${Math.round(w*.3)}px "Space Grotesk",system-ui,sans-serif`;c.fillText(v+1,ox+w/2,oy+w/2);return}
  c.font=sk==='chalk'?`600 ${Math.round(w*.5)}px "Chalkboard SE","Comic Sans MS","Segoe Print",cursive`:sk==='glaze'?`700 ${Math.round(w*.48)}px Georgia,serif`:`700 ${Math.round(w*.5)}px "Space Grotesk",system-ui,sans-serif`;
  c.fillText(v+1,ox+w/2,oy+w/2+w*.03)}
// kleine Vorschau (3 Steine) als Bild für die Sammlung
function themePreview(id){const T=THEMES[id],cv=document.createElement('canvas'),d=2,W=96,H=36;cv.width=W*d;cv.height=H*d;const c=cv.getContext('2d');c.scale(d,d);
  c.fillStyle=T.cell||'#1d2238';rrPath(c,0,0,W,H,7);c.fill();[0,2,3].forEach((v,i)=>{const x=4+i*31,w=28;paintStone(c,x,4,w,T.cols[v],v,T);if(settings.numbers!==false)stoneNum(c,x,4,w,T.cols[v],v,T)});
  return cv.toDataURL()}
