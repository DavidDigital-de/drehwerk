function saveSettings(){try{localStorage.setItem('drehwerk_settings',JSON.stringify(settings));localStorage.setItem('drehwerk_settings_at',String(Date.now()))}catch(e){}}
function applySettings(){
  for(const th of Object.keys(THEME_NAMES))document.body.classList.toggle('th-'+th,th!=='std'&&settings.theme===th);
  if(settings.palette==='mono')settings.numbers=true;
  sound=settings.sound;const b=document.body.classList;
  b.toggle('pal-cb',settings.palette==='cb');b.toggle('pal-mono',settings.palette==='mono');b.toggle('nonum',!settings.numbers);
  readColors();try{draw()}catch(e){}
}
