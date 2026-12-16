// ---------- Einstellungen ----------
const DEF_SETTINGS={lang:'auto',sound:true,music:true,sfxVol:80,musicVol:70,tilt:true,vibe:'strong',palette:'std',numbers:true,marks:true,nudge:true,zacki:true,outfit:'none',frame:'std',title:'neu',size:'4',trainN:'6',trainD:'1',classicN:'6',classicV:'sudoku',classicCN:'6',theme:'std',remind:true};
let settings={...DEF_SETTINGS};
try{settings={...DEF_SETTINGS,...JSON.parse(localStorage.getItem('drehwerk_settings')||'{}')};
  if(localStorage.getItem('drehwerk_sound')==='false'&&!localStorage.getItem('drehwerk_settings'))settings.sound=false}catch(e){}
// ältere Spielstände (DREHWERK bis v1.2): Schalter → Regler/Stufen, Tempo entfällt
if(settings.vibe===true)settings.vibe='strong';else if(settings.vibe===false)settings.vibe='off';
if(settings.sound===false&&settings.sfxVol===DEF_SETTINGS.sfxVol)settings.sfxVol=0;if(settings.music===false)settings.musicVol=0;
if(!['std','cb','mono'].includes(settings.palette))settings.palette='std';
if(!['4','6'].includes(String(settings.size)))settings.size=String(settings.size)==='9'?'6':'4';settings.size=String(settings.size);   // Blitz: 4×4 oder 6×6
if(!SIZES.map(String).includes(String(settings.trainN)))settings.trainN='6';if(!['0','1','2'].includes(String(settings.trainD)))settings.trainD='1';if(!CLASSIC_SIZES.map(String).includes(String(settings.classicN)))settings.classicN='6';if(!['sudoku','color'].includes(settings.classicV))settings.classicV='sudoku';if(!CLASSIC_SIZES.map(String).includes(String(settings.classicCN)))settings.classicCN='6';
if(settings.palette==='mono')settings.numbers=true;
for(const k of['outfit','frame','title'])if(typeof settings[k]!=='string')settings[k]=DEF_SETTINGS[k];   // Profil-Auswahl (v3.0)
settings.sound=settings.sfxVol>0;settings.music=settings.musicVol>0;delete settings.speed;delete settings.conflicts;
