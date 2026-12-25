// expects 11
try{ finders.length=0; mode='play'; words('',''); $('shelf').hidden=true; pollPad=()=>{}; fadeFn=null; fade=0; fadeDir=-1; const copy=o=>JSON.parse(JSON.stringify(o));
const back=()=>{ let worst=0; for(let y=20;y<740;y+=30) for(const x of [60,640,1200]){ const p=project(x,y),q=unproject(p.x,p.y); worst=Math.max(worst,Math.hypot(q.x-x,q.y-y)); } return worst; };
FOLDS.forEach((l,n)=>{ load(copy(l)); const y=l.fold.y,a=project(200,y-.01),b=project(200,y+.01); ok(n+': the pointer lands where it looks, and the parts meet',back()<.01&&Math.hypot(a.x-b.x,a.y-b.y)<.1,back().toFixed(4));
  ok(n+': it can be climbed',climbable(copy(l))); sim.b.y=y+150; sim.step(1/120,0,0); const low=sim.lv.steep; sim.b.y=y-60; sim.step(1/120,0,0); ok(n+': the lean follows the climber, and the wall itself is left alone',Math.abs(low-l.steep)<.01&&Math.abs(sim.lv.steep-l.fold.steep)<.01&&wall.steep===l.steep,[low,sim.lv.steep]); });
const steep=copy(LEVELS.find(l=>l.steep>.8)); load(steep); const q=headOf(wall),r=$('head').getBoundingClientRect(),edge=project(640,-oy/scale).y; ok('a headwall fills the gap above an overhang',!$('head').hidden&&r.top<=0&&Math.abs(r.bottom-(edge*scale+oy)/(cv.width/innerWidth))<3,[r.top,r.bottom,edge].map(v=>v.toFixed(1)));
load(copy(LEVELS.find(l=>l.steep<0))); ok('a slab has neither',$('head').hidden&&$('upper').hidden);
}catch(e){out.push('ERROR '+e.stack)}
document.body.innerHTML='<pre>'+out.join('\n')+'</pre>';
