// Hörprobe der Musik als WAV – ohne Echtzeit gerendert (OfflineAudioContext), daher auch auf langsamen Rechnern sauber.
// Aufruf: node tools/hoerprobe.mjs [ausgabe.wav]   Ablauf: Menü 3 Durchgänge (Pfeifen · Celesta · Pause) · Spiel Stufe 1, 3 Durchgänge
import {chromium} from 'playwright';import fs from 'node:fs';import path from 'node:path';import {fileURLToPath,pathToFileURL} from 'node:url';
const ROOT=path.dirname(path.dirname(fileURLToPath(import.meta.url))),OUT=process.argv[2]||'hoerprobe.wav';
const b=await chromium.launch();const p=await b.newPage();
await p.addInitScript(()=>{localStorage.setItem('drehwerk_helpseen','1');localStorage.setItem('drehwerk_seenver','99.0.0')});
await p.goto(pathToFileURL(path.join(ROOT,'www/index.html')).href);await p.waitForTimeout(600);
const b64=await p.evaluate(async()=>{const buf=await __dw.music.renderOffline([['menu',0,51.5],['game',1,85]]);
  const n=buf.length,ch=[buf.getChannelData(0),buf.getChannelData(1)],out=new DataView(new ArrayBuffer(44+n*4)),w=(o,s)=>[...s].forEach((c,i)=>out.setUint8(o+i,c.charCodeAt(0)));
  let pk=0;for(const c of ch)for(let i=0;i<n;i++)pk=Math.max(pk,Math.abs(c[i]));const k=pk>0?.89/pk:1;   // normalisieren
  w(0,'RIFF');out.setUint32(4,36+n*4,true);w(8,'WAVEfmt ');out.setUint32(16,16,true);out.setUint16(20,1,true);out.setUint16(22,2,true);out.setUint32(24,44100,true);out.setUint32(28,44100*4,true);out.setUint16(32,4,true);out.setUint16(34,16,true);w(36,'data');out.setUint32(40,n*4,true);
  for(let i=0;i<n;i++)for(let c=0;c<2;c++)out.setInt16(44+i*4+c*2,Math.max(-1,Math.min(1,ch[c][i]*k))*32767,true);
  const u=new Uint8Array(out.buffer);let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)});
fs.writeFileSync(OUT,Buffer.from(b64,'base64'));await b.close();console.log('✓',OUT);
