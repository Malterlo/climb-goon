// expects 27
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
b0={...sim.b}; e.x=doll.P[0].x+250; e.y=doll.P[0].y; ev('down',5,e,'touch'); ev('move',5,{x:e.x+40,y:e.y},'touch'); go(90); ok('touch beside him moves hips',sim.b.x>b0.x+15,(sim.b.x-b0.x).toFixed(1));
ev('down',6,sim.limbs[0],'touch'); ok('second finger takes a hand',pid===6&&[0,1].includes(sim.drag)); const L0=sim.drag; ev('move',6,{x:sim.limbs[L0].x-40,y:sim.limbs[L0].y+30},'touch'); go(20); ok('both at once',sim.limbs[L0].mode==='drag'&&hip&&hip.id===5); ev('up',5,e,'touch'); ok('hips released, hand still held',pid===6&&hip.id===null); ev('up',6,e,'touch'); go(5); ok('all released',pid===null);
{ const h0=()=>doll.P[0]; for(const [i,x,y,n] of [[0,-230,-170,'above left: left hand'],[1,230,-170,'above right: right hand'],[2,-230,90,'below left: left foot'],[3,230,90,'below right: right foot']]){ setup(LEVELS[0]); const s={x:h0().x+x,y:h0().y+y}; ev('down',8,s,'touch'); ok(n,sim.drag===i&&pid===8,sim.drag); ev('up',8,s,'touch'); if(sim.on().length!==4) ok('a tap lifts nothing',false); }
setup(LEVELS[0]); const l=sim.limbs[1],from={x:l.x,y:l.y},s={x:h0().x+230,y:h0().y-170}; ev('down',8,s,'touch'); ev('move',8,{x:s.x+50,y:s.y-30},'touch'); ok('it moves as far as the thumb, from where it was',l.mode==='drag'&&Math.hypot(sim.cur.x-from.x-50,sim.cur.y-from.y+30)<4,[sim.cur.x-from.x,sim.cur.y-from.y]); const lean={x:s.x-400,y:s.y}; ev('down',9,lean,'touch'); ok('the other thumb leans from anywhere',hip&&hip.id===9&&pid===8); ev('up',8,s,'touch'); ev('down',8,s,'touch'); ok('and with the hips held, a thumb still takes a hand',pid===8&&sim.drag===1&&hip.id===9); ev('up',8,s,'touch'); ev('up',9,lean,'touch');
setup(LEVELS[0]); { const k=LEVELS[0].beta[0],m=sim.limbs[k[0]],H=sim.holds[k[1]],S=k[0]%2?230:-230,t={x:h0().x+S,y:h0().y+(k[0]<2?-170:90)},d={x:H.x-m.x,y:H.y-m.y}; ev('down',8,t,'touch'); const took=sim.drag===k[0]; for(let q=1;q<=16;q++){ ev('move',8,{x:t.x+d.x*q/16,y:t.y+d.y*q/16},'touch'); go(3); } go(14); const seen=sim.nearHold(m); ev('up',8,t,'touch'); go(20); ok('and reaches a hold that way',took&&(seen===k[1]||m.hold===k[1]),[k,seen,m.hold]); }
setup(LEVELS[0]); const f={x:sim.limbs[2].x,y:sim.limbs[2].y}; ev('down',8,f,'touch'); ok('right on a foot takes that foot',sim.drag===2&&!apart.x&&!apart.y); ev('up',8,f,'touch'); setup(LEVELS[0]); ev('down',8,h0(),'touch'); ok('on his body takes the hips',hip&&hip.id===8&&pid===null); ev('up',8,h0(),'touch'); touch=false; }
setup(LEVELS[0]); ev('down',1,doll.P[0]); sim.fall('x'); go(2); ok('a fall lets go',hip===null);
setup(LEVELS[0]); usedKeys=false; keyHint=1; for(const t of [true,false]){ touch=t; draw(); } ok('hints draw',true);
}catch(e){out.push('ERROR '+e.stack)}
document.body.innerHTML='<pre>'+out.join('\n')+'</pre>';
