// expects 9
try{ finders.length=0; pollPad=()=>{}; const felt0=[]; Object.defineProperty(navigator,'vibrate',{value:q=>{ felt0.push(q); return true; },configurable:true}); const mm=matchMedia; matchMedia=q=>q.includes('coarse')?{matches:true}:mm(q);
mode='play'; words('',''); $('shelf').hidden=true; fadeFn=null; fade=0; fadeDir=-1; cv.setPointerCapture=()=>{}; touch=true; pad.using=false; setShake(true); const b=document.querySelector('[data-do=shake]'); ok('a phone that can has the setting',!b.hidden);
const go=n=>{ for(let i=0;i<n;i++) tick(1/120); },fresh=()=>{ load(JSON.parse(JSON.stringify(LEVELS[0]))); go(30); felt0.length=0; }; fresh(); go(60); ok('nothing while he just hangs there',!felt0.length,felt0);
const grab=()=>{ sim.events.push(['grab',sim.holds[0],sim.limbs[0],0,null]); go(1); }; grab(); ok('a grip is a short tap',felt0.length===1&&felt0[0]<40,felt0);
felt0.length=0; { const l=sim.limbs[0]; pid=5; sim.startDrag(0,l); const h=sim.holds.map((q,k)=>({q,k})).find(({q,k})=>q.t!=='v'&&k!==l.hold&&!sim.limbs.some(m=>m.hold===k)&&sim.takes(l,k)&&Math.hypot(q.x-root(sim.b,0).x,q.y-root(sim.b,0).y)<sim.len(0)); if(h){ sim.moveDrag({x:l.x+20,y:l.y-20}); go(1); felt0.length=0; sim.moveDrag({x:h.q.x,y:h.q.y}); go(5); } ok('coming over a hold ticks once',!h||felt0.length===1,felt0); pid=null; }
fresh(); sim.limbs.slice(0,2).forEach(l=>l.st=.1); go(4); ok('tired arms tremble',felt0.length===1,felt0); fresh(); rumble(240,.5,1); ok('the mat is a thud',felt0[0]>=150,felt0);
felt0.length=0; b.onclick(); ok('turning it off is silent',!shake&&!felt0.length); grab(); ok('and it stays quiet',!felt0.length); setShake(true); touch=false; grab(); ok('nothing with a mouse',!felt0.length); 
}catch(e){out.push('ERROR '+e.stack)}
document.body.innerHTML='<pre>'+out.join('\n')+'</pre>';
