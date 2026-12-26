// expects 9
try{ finders.length=0; pollPad=()=>{}; mode='play'; words('',''); $('shelf').hidden=true; fadeFn=null; fade=0; fadeDir=-1; cv.setPointerCapture=()=>{}; touch=false; turnZoom(0); load(JSON.parse(JSON.stringify(LEVELS[0]))); draw();
const go=(n=120)=>{ for(let i=0;i<n;i++) lookAround(1/60); },wheel=(d,o={})=>{ const e=new WheelEvent('wheel',{deltaY:d,cancelable:true,...o}); cv.dispatchEvent(e); go(); return e; },at=(x,y)=>{ const q=project(x,y),d=cv.width/viewW; return {clientX:(q.x*scale+ox)/d*close.z+close.x,clientY:(q.y*scale+oy)/d*close.z+close.y}; };
const ev=(t,q)=>cv.dispatchEvent(new PointerEvent('pointer'+t,{pointerId:1,pointerType:'mouse',button:0,...q}));
const e=wheel(-120); ok('scrolling up zooms in',close.z>1.05&&e.defaultPrevented,close.z); wheel(-2000); ok('to a limit',Math.abs(close.z-CLOSEST)<.01,close.z);
{ const h=sim.holds[1],q=at(h.x,h.y); ev('move',q); ok('the mouse still points at what it is over',Math.hypot(mouse.x-h.x,mouse.y-h.y)<.5); sim.b.y-=120; go(); const p=pt(q); ok('also when the picture moves under it',Math.hypot(mouse.x-p.x,mouse.y-p.y)<.5&&Math.hypot(mouse.x-h.x,mouse.y-h.y)>10); sim.b.y+=120; go(); }
{ const l=sim.limbs[0]; ev('move',at(l.x,l.y)); ev('down',at(l.x,l.y)); ok('a hand can be taken while zoomed in',sim.drag===0,sim.drag); ev('up',at(l.x,l.y)); }
wheel(3000); ok('scrolling down brings back the whole wall',close.z===1&&zoom===0,close.z); wheel(-3,{deltaMode:1}); ok('a wheel that counts in lines works too',zoom>.1,zoom); turnZoom(0); wheel(-10,{ctrlKey:true}); ok('and a pinch on a trackpad',zoom>.05,zoom);
turnZoom(0); paused=true; wheel(-120); ok('not behind a menu',zoom===0); paused=false;
}catch(e){out.push('ERROR '+e.stack)}
document.body.innerHTML='<pre>'+out.join('\n')+'</pre>';
