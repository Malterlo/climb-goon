// expects 14
try{ finders.length=0; pollPad=()=>{}; mode='play'; words('',''); $('shelf').hidden=true; fadeFn=null; fade=0; fadeDir=-1; cv.setPointerCapture=()=>{};
small=()=>true; layDown=()=>{ viewW=844; viewH=390; document.body.style.width='844px'; document.body.style.height='390px'; document.body.style.transform='translate(0,0)'; }; resize(); touch=true;
load(JSON.parse(JSON.stringify(LEVELS[0]))); draw(); const w=$('zoom'),r=w.getBoundingClientRect(),j=$('leap').getBoundingClientRect(),m=$('tap').getBoundingClientRect(); w.setPointerCapture=()=>{};
ok('the wheel sits between the jump stick and Menu',!w.hidden&&r.bottom<=j.top&&r.top>=m.bottom&&r.height>r.width&&r.width>=44,[r.top,r.bottom,j.top,m.bottom]);
const ev=(t,dx=0,dy=0)=>w.dispatchEvent(new PointerEvent('pointer'+t,{pointerId:7,pointerType:'touch',clientX:r.x+20+dx,clientY:r.y+50+dy})),go=(n=90)=>{ for(let i=0;i<n;i++) lookAround(1/60); },roll=y=>{ ev('down'); ev('move',0,y); ev('up',0,y); spin=0; settle(); go(); };
const at=(x,y)=>{ const q=project(x,y),d=cv.width/viewW; return {clientX:(q.x*scale+ox)/d*close.z+close.x,clientY:(q.y*scale+oy)/d*close.z+close.y}; },covers=()=>close.x<.01&&close.y<.01&&close.x+844*close.z>843.9&&close.y+390*close.z>389.9,h0={...close};
roll(-400); ok('scrolling up zooms in, to a limit',Math.abs(close.z-CLOSEST)<.001&&close.z>h0.z,close.z); { const p=at(sim.b.x,sim.b.y); ok('on the climber',p.clientX>200&&p.clientX<644&&p.clientY>60&&p.clientY<390,[p.clientX,p.clientY]); }
{ const h=sim.holds[0],p=pt(at(h.x,h.y)); ok('a finger still lands on the hold it touches',Math.hypot(p.x-h.x,p.y-h.y)<.01); }
{ const y=close.y,b=sim.b.y; sim.b.y-=150; go(); ok('it follows him up',close.y>y+40&&covers(),[y,close.y]); const y2=close.y; hip={id:3,ox:0,oy:0,x:sim.b.x,y:sim.b.y}; sim.b.y+=100; go(); ok('but holds still under a finger',close.y===y2); hip=null; sim.b.y=b; go(); }
{ const l=sim.limbs[0],e=t=>cv.dispatchEvent(new PointerEvent('pointer'+t,{pointerId:4,pointerType:'touch',...q})),q=at(l.x,l.y); e('down'); const held=pid===4; ev('down'); ev('move',0,120); go(); const p=pt(q); ok('a hand stays under its finger while zooming',held&&Math.hypot(mouse.x-p.x,mouse.y-p.y)<.01,[held,mouse.x-p.x]); ev('up',0,120); e('up'); }
load(wall); roll(400); ok('scrolling down shows the whole wall',Math.abs(close.z-1)<.001&&zoom===-1,close.z); load(wall); ok('a new try keeps the zoom',Math.abs(close.z-1)<.001);
roll(-ROLL-4); ok('near the middle it clicks home',zoom===0&&close.z===h0.z&&close.x===h0.x&&close.y===h0.y,zoom); turnZoom(.1); spin=3; go(); ok('a flick keeps it turning, then it stops',zoom>.5&&zoom<1&&!spin&&covers(),zoom); turnZoom(.5); w.dispatchEvent(new WheelEvent('wheel',{deltaY:-120,cancelable:true})); ok('a scroll wheel turns it too',zoom>.6,zoom);
turnZoom(0); go(); viewH=300; document.body.style.height='300px'; { const a=w.getBoundingClientRect(); ok('it fits a very short screen',a.top>=m.bottom&&a.height>=80,[a.top,a.height]); } viewH=390; document.body.style.height='390px';
touch=false; draw(); go(); ok('no wheel with a mouse',w.hidden&&close.z===h0.z);
}catch(e){out.push('ERROR '+e.stack)}
document.body.innerHTML='<pre>'+out.join('\n')+'</pre>';
