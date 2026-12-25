// expects 26
try{ mode='play'; words('',''); $('shelf').hidden=true; const poll=pollPad; pollPad=()=>{}; fadeFn=null; fade=0; fadeDir=-1; hints=true; cv.setPointerCapture=()=>{};
const W1=(x=700,y=250,t='j',steep=.3)=>({steep,color:'#2f9a5b',others:[],shape:'straight',v:3,why:'a long reach to the jug',start:[0,0,1,2],top:4,beta:[],holds:[['j',640,430,0,1.1,-.3],['f',600,600,0,1.1],['f',680,600,0,1.1],[t,x,y,0,1.1,0],['j',640,90,0,1.1,0]]});
const run=n=>{ for(let i=0;i<n;i++) tick(1/120); }, on=(...a)=>{ load(W1(...a)); fadeFn=null; run(60); }, key=(t,k)=>dispatchEvent(new KeyboardEvent('key'+t,{key:k,cancelable:true}));
const heard=[]; const sfx0=sfx; sfx=(n,...a)=>{ heard.push(n); return sfx0(n,...a); };
const point=(x,y)=>{ mouse={x,y}; }, up3=()=>sim.limbs[0].hold===3||sim.limbs[1].hold===3, land=()=>{ let n=0; while(sim.air&&n++<400) tick(1/120); return up3(); };
on(); point(700,250); key('down',' '); ok('Space starts to charge',!!sim.coil&&sim.coil.k===3); const h0=sim.b.y; run(110); ok('the hips do not rise while charging',sim.b.y>=h0-4&&sim.coil.q===1,(sim.b.y-h0).toFixed(1));
{ const said=[],f=pill; pill=(t,...q)=>{ said.push(t); return f(t,...q); }; draw(); ok('says when to let go',said.includes('Let go!'),said); on(700,-150); point(700,-150); key('up',' '); key('down',' '); run(110); said.length=0; draw(); ok('says when it is too far',said.includes('Too far from here'),said); key('up',' '); pill=f; }
on(); point(700,250); key('down',' '); run(110); key('up',' '); ok('letting go jumps',!!sim.air&&!sim.coil); run(1); ok('a jump sound',heard.includes('jump')); let free=false,low=9; { let n=0,px=sim.b.y,big=0; while(sim.air&&n++<400){ tick(1/120); free=free||sim.touch().length===0; big=Math.max(big,Math.abs(sim.b.y-px)); px=sim.b.y; } ok('off the wall in flight',free); ok('no sudden leaps in the path',big<7,big.toFixed(1)); } ok('and catches',up3()&&sim.state==='climb',sim.reason); run(60); ok('hangs on after the catch',sim.state==='climb',sim.reason); ok('it costs strength',Math.min(sim.limbs[0].st,sim.limbs[1].st)<.98); ok('counts as a move',sim.moved);
on(700,215); point(700,215); key('down',' '); run(14); key('up',' '); const j=!!sim.air; land(); run(5); ok('too short a push falls short',j&&sim.state==='fall'&&!up3(),[j,sim.state,up3(),sim.reason]);
on(); point(700,250); key('down',' '); run(2); key('up',' '); ok('a quick tap does nothing',!sim.air&&sim.state==='climb'&&!sim.coil);
on(); point(700,250); key('down',' '); run(60); dropFoot(); const c=!sim.coil&&sim.legs().length===2; key('up',' '); ok('right-click calls it off, feet stay',c&&!sim.air);
on(); key('down',' '); run(40); dispatchEvent(new Event('blur')); ok('leaving the window calls it off',!sim.coil&&!sim.air); key('up',' ');
on(); key('down',' '); run(40); pause(true); aimJump(); ok('so does pausing',!sim.coil); pause(false); key('up',' ');
on(); { const l=sim.limbs[0]; sim.startDrag(0,{x:l.x,y:l.y}); key('down',' '); ok('not while moving a hand',!sim.coil); sim.endDrag(); key('up',' '); }
on(700,250); watching=true; key('down',' '); ok('not while watching',!sim.coil); watching=false; bot=null; key('up',' ');
// touch
on(); touch=true; draw(); const b=$('leap'),r=b.getBoundingClientRect(); b.setPointerCapture=()=>{}; const ev=(t,dx=0,dy=0)=>b.dispatchEvent(new PointerEvent('pointer'+t,{pointerId:7,pointerType:'touch',clientX:r.x+20+dx,clientY:r.y+20+dy})); ok('a Jump button on touch, big and on screen',!b.hidden&&r.width>=44&&r.height>=44&&r.right<=innerWidth&&r.bottom<=innerHeight,[r.width,r.height]);
ev('down'); ok('it picks a hold itself',sim.coil&&sim.coil.k===3); run(110); ev('up'); ok('touch jump lands',land(),sim.reason);
{ const w=W1(700,250); w.holds.splice(4,0,['j',480,300,0,1.1,0]); w.top=5; load(w); run(60); ev('down'); ev('move',-60,-40); run(5); ok('sliding the thumb aims',sim.coil.k===4,sim.coil.k); ev('move',20,-70); run(5); ok('and aims again',sim.coil.k===3,sim.coil.k); ev('cancel'); ok('a cancelled touch does not jump',!sim.air&&!sim.coil); } touch=false; draw();
// controller
{ const btn=Array.from({length:17},()=>({pressed:false,value:0})),P={index:0,connected:true,mapping:'standard',buttons:btn,axes:[0,0,0,0]}; Object.defineProperty(navigator,'getGamepads',{value:()=>[P],configurable:true}); const a=v=>{ btn[0].pressed=v; btn[0].value=+v; poll(); }; on(); a(false); a(true); P.axes[2]=.2; P.axes[3]=-.95; for(let i=0;i<110;i++){ poll(); tick(1/120); } const q=sim.coil?.k; a(false); const air=!!sim.air; P.axes[2]=P.axes[3]=0; ok('controller: hold A, aim, let go',q===3&&air&&land(),[q,air,sim.reason]); }
}catch(e){out.push('ERROR '+e.stack)}
document.body.innerHTML='<pre>'+out.join('\n')+'</pre>';
