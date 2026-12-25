// expects 19
try{ mode='play'; words('',''); $('shelf').hidden=true; pollPad=()=>{}; fadeFn=null; fade=0; fadeDir=-1; hints=true;
const V={t:'v',x:640,y:400,a:0,z:1,k:.3}, B={...V,k:-.4}, F=(h,x,y)=>volAt(h,640+x,400+y);
ok('a face for every part',F(V,0,0).face==='top'&&F(V,-30,25).face==='side'&&F(V,30,25).face==='side'&&F(B,0,55).face==='under',[F(V,0,0),F(V,-30,25),F(B,0,55)].map(q=>q.face));
ok('sides look outward',F(V,30,25).n[0]>.5&&F(V,-30,25).n[0]<-.5&&F(V,30,25).n[1]>0); { let bad=0; for(const h of [V,B,{...V,a:.4,z:1.15}]) for(let i=0;i<400;i++){ const q=volAt(h,540+Math.random()*200,340+Math.random()*200); if(!onVolume(['v',h.x,h.y,h.a,h.z,h.k],q.x,q.y,1)||![q.x,q.y,...q.n].every(Number.isFinite)) bad++; } ok('always lands on the volume',!bad,bad); }
ok('stays where it is put',Math.hypot(F(V,22,3).x-662,F(V,22,3).y-403)<.01);
const hand=(h,dx,dy)=>volHand(h,{x:h.x+dx,y:h.y+dy}), foot=(h,dx,dy,s=0)=>volFoot(h,{x:h.x+dx,y:h.y+dy},s);
ok('hang low on the top',hand(F(V,0,0),0,95)[0]>.95&&hand(F(V,0,0),80,40)[0]<.4&&!hand(F(V,0,0),0,95)[1]); ok('above it you press down',hand(F(V,0,0),10,-60)[1]&&hand(F(V,0,0),10,-60)[0]>.8);
ok('push a side from out on that side',hand(F(V,30,25),80,10)[1]&&!hand(F(V,30,25),-80,10)[1]&&hand(F(V,30,25),80,10)[0]>hand(F(V,30,25),-80,10)[0]+.3); ok('nothing to pull on underneath',hand(F(B,0,55),0,90)[0]<.3);
ok('feet: best near the peak, worst in a corner',foot(F(V,0,14),0,-100)>foot(F(V,0,-3),0,-100)&&foot(F(V,0,-3),0,-100)>foot(F(V,50,-3),0,-100)+.1); ok('a side needs the leg to push into it',foot(F(B,42,30),70,-55)>SLIDE&&foot(F(B,42,30),-30,-95)<SLIDE,foot(F(B,42,30),70,-55).toFixed(2)+' '+foot(F(B,42,30),-30,-95).toFixed(2)); ok('lean makes sides worse',foot(F(B,42,30),70,-55,.6)<foot(F(B,42,30),70,-55));
const wall1=(steep,vx=700,vy=520)=>({steep,color:'#2f9a5b',others:[],shape:'straight',v:2,why:'holding the volume',start:[0,0,1,2],top:4,beta:[],holds:[['j',640,400,0],['f',600,590,0,1],['f',680,640,0,1],['v',vx,vy,0,1.15,-.4],['j',680,150,0]]});
const put=(i,x,y,n=90)=>{ const l=sim.limbs[i]; sim.startDrag(i,{x:l.x,y:l.y}); for(let q=0;q<n;q++){ sim.moveDrag({x,y}); tick(1/120); } draw(); sim.endDrag(); for(let q=0;q<20;q++) tick(1/120); return l; };
load(wall1(0)); let l=put(3,690,530); const a={x:l.x,y:l.y}; ok('a foot lands there, not at the middle',l.mode==='on'&&l.hold===3&&Math.hypot(l.x-690,l.y-530)<6,l.mode+' '+(l.x|0)+','+(l.y|0)); l=put(3,725,524); ok('and can be moved along it',l.hold===3&&l.x>a.x+20,(l.x|0));
load(wall1(0,700,450)); l=put(1,712,455); ok('so does a hand',l.hold===3&&Math.hypot(l.x-712,l.y-455)<6,(l.x|0)+','+(l.y|0));
load(wall1(0,700,560)); l=put(1,690,570,10); { const s=volAt(sim.holds[3],700,565); s.id=3; const m=sim.limbs[1]; m.mode='on'; m.hold=3; m.h=s; sim.b.y=560; sim.step(1/120,0,0); ok('pressing down turns the palm flat',m.push===true); sim.release(m); ok('letting go forgets the spot',m.h===null&&!m.push); }
load(wall1(0)); { const m=sim.limbs[3]; ok('the label fits the spot',/peak|solid/.test(volTip(m,volAt(sim.holds[3],700,522)))&&/slide|push/.test(volTip(m,volAt(sim.holds[3],745,560)))&&/arm|under|palm/.test(volTip(sim.limbs[1],volAt(sim.holds[3],700,522)))); }
ok('weaker climber: slower to recover, quicker to tire',PUMP===.25&&REST.off<.1&&REST.jug<.25);
let bad=0; for(const st of ['real','doll']){ setStyle(st); load(wall1(.2)); const q=sim.limbs[3]; sim.startDrag(3,{x:q.x,y:q.y}); for(let i=0;i<60;i++){ sim.moveDrag({x:730,y:545}); tick(1/120); } draw(); if(g0.globalAlpha!==1) bad++; } ok('draws in both styles',!bad); }catch(e){out.push('ERROR '+e.stack)}
document.body.innerHTML='<pre>'+out.join('\n')+'</pre>';
