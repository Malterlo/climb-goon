// expects 17
cv.setPointerCapture=()=>{}; localStorage.removeItem('hints'); const at=p=>{ const q=project(p.x,p.y),d=cv.width/innerWidth; return {clientX:(q.x*scale+ox)/d,clientY:(q.y*scale+oy)/d}; };
const ev=(t,id,p,type='mouse')=>cv.dispatchEvent(new PointerEvent('pointer'+t,{pointerId:id,pointerType:type,...at(p)})), go=n=>{for(let i=0;i<n;i++) tick(1/120)};
const setup=L=>{ mode='play'; bot=null; $('shelf').hidden=true; words('',''); fadeFn=null; fade=0; fadeDir=-1; load(L); go(60); };
try{
setup(LEVELS[0]); let b0={...sim.b},h={...doll.P[0]};
ok('hips picked',aim(h)==='hips'); ok('hands still picked',aim(sim.limbs[0])===0||aim(sim.limbs[0])===1); ok('feet still picked',[2,3].includes(aim(sim.limbs[2])));
ev('down',1,h); ev('move',1,{x:h.x-45,y:h.y-10}); go(120); ok('mouse drag moves hips',sim.b.x<b0.x-25,(sim.b.x-b0.x).toFixed(1)); ok('no limb lifted',sim.on().length===4); draw();
ev('up',1,h); go(10); const x1=sim.b.x; go(240); ok('lean holds after letting go',Math.abs(sim.b.x-x1)<12&&sim.on().length===4,(sim.b.x-x1).toFixed(1)); ok('cursor back',!cv.classList.contains('drag'));
keys.d=true; go(30); keys.d=false; ok('keys take over',hip===null&&sim.b.x>x1+5);
setup(LEVELS[0]); h={...doll.P[0]}; ev('down',1,h); ev('move',1,{x:h.x+900,y:h.y}); go(60); ev('up',1,h); go(600); ok('far drag then let go never swings off',sim.state==='climb'&&sim.on().length===4,sim.out.toFixed(0));
setup(LEVELS[0]); const e={x:640,y:120}; ev('down',1,e); ok('mouse on empty wall does nothing',!hip&&pid===null); ev('up',1,e);
b0={...sim.b}; ev('down',5,e,'touch'); ev('move',5,{x:e.x+40,y:e.y},'touch'); go(90); ok('touch on empty wall moves hips',sim.b.x>b0.x+15,(sim.b.x-b0.x).toFixed(1));
ev('down',6,sim.limbs[0],'touch'); ok('second finger takes a hand',pid===6&&[0,1].includes(sim.drag)); const L0=sim.drag; ev('move',6,{x:sim.limbs[L0].x-40,y:sim.limbs[L0].y+30},'touch'); go(20); ok('both at once',sim.limbs[L0].mode==='drag'&&hip&&hip.id===5); ev('up',5,e,'touch'); ok('hips released, hand still held',pid===6&&hip.id===null); ev('up',6,e,'touch'); go(5); ok('all released',pid===null);
setup(LEVELS[0]); ev('down',1,doll.P[0]); sim.fall('x'); go(2); ok('a fall lets go',hip===null);
setup(LEVELS[0]); usedKeys=false; keyHint=1; for(const t of [true,false]){ touch=t; draw(); } ok('hints draw',true);
}catch(e){out.push('ERROR '+e.stack)}
document.body.innerHTML='<pre>'+out.join('\n')+'</pre>';
