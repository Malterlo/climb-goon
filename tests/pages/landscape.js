// expects 10
try{ finders.length=0; pollPad=()=>{}; mode='play'; words('',''); $('shelf').hidden=true; fadeFn=null; fade=0; fadeDir=-1; const box=q=>q.getBoundingClientRect(), l=JSON.parse(JSON.stringify(LEVELS[0]));
resize(); load(l); ok('a computer screen is left as it is',!sideways&&viewW===innerWidth&&!document.body.style.transform);
const real=upright; upright=()=>true; resize(); ok('a phone held upright lies down',sideways&&viewW===innerHeight&&viewH===innerWidth&&cv.width/cv.height===viewW/viewH);
{ const r=box(cv); ok('and still fills the screen exactly',Math.abs(r.left)<1&&Math.abs(r.top)<1&&Math.abs(r.width-innerWidth)<1&&Math.abs(r.height-innerHeight)<1,[r.left,r.top,r.width,r.height]); }
const d=cv.width/viewW,at=h=>{ const q=project(h.x,h.y); return {x:(q.x*scale+ox)/d,y:(q.y*scale+oy)/d}; }; let worst=0; for(const h of sim.holds){ const q=at(h),p=pt({clientX:innerWidth-q.y,clientY:q.x}); worst=Math.max(worst,Math.hypot(p.x-h.x,p.y-h.y)); } ok('a finger lands on the hold it touches',worst<.01,worst);
{ const b=$('tap'); b.hidden=false; const r=box(b); ok('the Menu button is in the turned top right corner',r.right>innerWidth*.8&&r.bottom>innerHeight*.8,[r.right,r.bottom].map(Math.round)); }
pause(true); ok('menus are not blurred on their side',getComputedStyle($('pause')).backdropFilter==='none'); { const r=box($('pause').firstElementChild); ok('and fit on the screen',r.left>=-1&&r.top>=-1&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1,[r.left,r.top,r.right,r.bottom].map(Math.round)); } help(true); ok('Learn opens in place of the menu',$('pause').hidden&&!$('help').hidden); help(false); ok('and gives it back',!$('pause').hidden&&$('help').hidden&&paused); pause(false);
upright=real; resize(); ok('turning the phone puts it back',!sideways&&!document.body.style.transform&&viewW===innerWidth);
}catch(e){out.push('ERROR '+e.stack)}
document.body.innerHTML='<pre>'+out.join('\n')+'</pre>';
