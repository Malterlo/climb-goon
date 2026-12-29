// expects 4
cv.setPointerCapture=()=>{}; localStorage.removeItem('hints'); const at=p=>{ const q=project(p.x,p.y),d=cv.width/innerWidth; return {clientX:(q.x*scale+ox)/d,clientY:(q.y*scale+oy)/d}; };
const ev=(t,id,p,type='mouse')=>cv.dispatchEvent(new PointerEvent('pointer'+t,{pointerId:id,pointerType:type,...at(p)})), go=n=>{touch=true; for(let i=0;i<n;i++) tick(1/120)};
const setup=L=>{ mode='play'; bot=null; $('shelf').hidden=true; words('',''); fadeFn=null; fade=0; fadeDir=-1; load(L); go(60); };
const TWO=1;try{ for(let L=0;L<4;L++){ setup(LEVELS[L]); let n=0,miss=0; const T=TWO?'touch':'mouse';
 for(const [i,k] of LEVELS[L].beta){ let done=false; for(let tr=0;tr<4&&!done&&sim.state==='climb';tr++){
   const goal=planHips(sim.lv,sim.limbs.map(m=>m.mode==='on'?m.hold:null),i,k)||sim.b, h={...doll.P[0]},to={x:h.x+goal.x-sim.b.x,y:h.y+goal.y-sim.b.y};
   if(TWO){ const e=pt({clientX:viewW*(h.x<640?.96:.04),clientY:viewH*.5}); ev('down',1,e,T); ev('move',1,{x:e.x+goal.x-sim.b.x,y:e.y+goal.y-sim.b.y},T); go(70); } else if(aim(h)==='hips'){ ev('down',1,h); ev('move',1,to); go(70); ev('up',1,to); go(10); }
   const l=sim.limbs[i],s={x:l.x,y:l.y},H=sim.holds[k]; const want=sim.startDrag; if(aim(s)!==i&&aim(s)!==(i^1)) {out.push('note pick '+aim(s)+' for '+i)}
   const P=sim.limbs[i^1].mode==='on'&&sim.limbs[i^1].hold===l.hold?{x:s.x+side(i)*10,y:s.y}:s; ev('down',2,P,T); if(sim.drag!==i&&sim.drag>=0){ ev('up',2,P,T); pid=2; sim.startDrag(i,P); }
   for(let q=1;q<=16;q++){ ev('move',2,{x:P.x+(H.x-P.x)*q/16,y:P.y+(H.y-P.y)*q/16},T); go(3); } go(14); ev('up',2,H,T); go(TWO?20:60); if(TWO) ev('up',1,h,T); done=sim.limbs[i].mode==='on'&&sim.limbs[i].hold===k; if(!done) miss++; go(30); }
  if(done) n++; else break; }
 go(120); ok('wall '+L,n===LEVELS[L].beta.length,n+'/'+LEVELS[L].beta.length+' missed '+miss+' '+sim.state+' '+sim.reason); } }catch(e){out.push('ERROR '+e.stack)}
document.body.innerHTML='<pre>'+out.join('\n')+'</pre>';
