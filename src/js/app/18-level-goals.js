// ---------- Etappen-Ziele & Sterne ----------
// Jede Etappe: in höchstens LV.moves Zügen lösen. ★★★ in Par (ohne Tipp), ★★ bis Par + ½ Par + 1, sonst ★.
const twoStar=p=>p+Math.ceil(p/2)+1;
function goalText(withProgress){
  const p=LV.par,lines=[
    ['★★★',I18N.t(p===1?'in Par lösen: mit 1 Zug, ohne Tipp':'in Par lösen: höchstens {n} Züge, ohne Tipp',{n:p}),withProgress&&used<=p&&!hints],
    ['★★',I18N.t('höchstens {n} Züge',{n:twoStar(p)}),withProgress&&used<=twoStar(p)],
    ['★',I18N.t('lösen, bevor die {n} Züge alle sind',{n:LV.moves}),withProgress&&solved]];
  return lines.map(([s,t,ok])=>`<div class="${ok?'ok':''}"><span class="gs">${s}</span> <span>${ok?'✓ ':''}${t}</span></div>`).join('')}
const starsHtml=n=>[1,2,3].map(i=>i<=n?'★':'<span class="off">★</span>').join('');
