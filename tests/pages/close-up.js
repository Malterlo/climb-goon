// expects 9
try{ finders.length=0; pollPad=()=>{}; mode='play'; words('',''); $('shelf').hidden=true; fadeFn=null; fade=0; fadeDir=-1; const copy=l=>JSON.parse(JSON.stringify(l));
load(copy(LEVELS[0])); ok('a computer shows the whole wall',close.z===1&&!$('stage').style.transform);
small=()=>true; layDown=()=>{ viewW=844; viewH=390; document.body.style.width='844px'; document.body.style.height='390px'; document.body.style.transform='translate(0,0)'; }; resize();
const d=()=>cv.width/viewW,on=(x,y)=>{ const q=project(x,y); return [((q.x*scale+ox)/d())*close.z+close.x,((q.y*scale+oy)/d())*close.z+close.y]; };
touch=true; draw(); const R=['tapskip','tapmenu','leap','zoom'].map(q=>$(q).getBoundingClientRect()); { const b=q=>$(q).getBoundingClientRect(),keep={...safe}; let bad=[]; for(const l of [0,38,59]){ document.documentElement.style.setProperty('--sl',l+'px'); safe.l=l; tagAt=''; draw(); const L=b('tag'),T=b('tap'); if(Math.abs(L.left-(viewW-T.right))>1||Math.abs(L.top+L.bottom-T.top-T.bottom)>2||L.left<Math.max(24,l)-1) bad.push([l,L.left,viewW-T.right,L.top,T.top]); } document.documentElement.style.removeProperty('--sl'); Object.assign(safe,keep); tagAt=''; draw(); ok('the level and the buttons keep the same gap to each side, at the same height',!bad.length,JSON.stringify(bad)); }
ok('the buttons are there to check against',R.every(r=>r.width>=40&&r.right<=844&&r.bottom<=390),R.map(r=>r.width));
let out1=0,hid=0,gap=0,big=0,worst=0; const all=LEVELS.slice(0,40); for(const l of all){ mode='play'; wall=l; setLean(l); fit(l); if(close.z>1.05) big++;
  for(const h of l.holds) if(h[0]!=='w'){ const [x,y]=on(h[1],h[2]); if(x<0||y<0||x>844||y>390) out1++; if(close.z>1&&(x<200&&y<50||R.some(r=>x>r.left&&x<r.right&&y>r.top&&y<r.bottom))) hid++; const p=pt({clientX:x,clientY:y}); worst=Math.max(worst,Math.hypot(p.x-h[1],p.y-h[2])); }
  if(close.x>.01||close.y>.01||close.x+844*close.z<843.9||close.y+390*close.z<389.9) gap++; }
ok('a phone fills its screen with the route',big>all.length*.8,big+' of '+all.length); ok('with every hold in view',!out1,out1); ok('and none under a corner button',!hid,hid); ok('no empty edge shows',!gap,gap); ok('a finger lands on the hold it touches',worst<.01,worst);
mode='title'; fit(wall); ok('the title shows the whole wall',close.z===1&&!$('stage').style.transform);
}catch(e){out.push('ERROR '+e.stack)}
document.body.innerHTML='<pre>'+out.join('\n')+'</pre>';
