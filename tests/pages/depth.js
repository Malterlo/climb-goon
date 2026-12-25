// expects 12
try{ finders.length=0; mode='play'; words('',''); $('shelf').hidden=true; pollPad=()=>{}; fadeFn=null; fade=0; fadeDir=-1; const base=LEVELS.find(l=>l.steep>=0&&!l.jump&&!l.open),at=steep=>load({...JSON.parse(JSON.stringify(base)),steep});
const down=steep=>{ at(steep); return rise(640,400,20).y-400; }; const [slab,flat,over]=[-.36,0,.9].map(down);
ok('what sticks out hangs lower on an overhang, and stands higher on a slab',slab<-4&&Math.abs(flat)<2&&over>12,[slab,flat,over].map(v=>v.toFixed(1)));
at(.9); { const q=standsAt(500,300,0),p=project(500,300); ok('nothing moves if it does not stick out',Math.hypot(q.x-p.x,q.y-p.y)<.001); }
let seen=null; const real=drawDoll; const look=st=>{ at(st); drawDoll=(sh,f)=>{ if(!sh){ const m=g.getTransform(); seen=doll.P.map(p=>({x:(m.a*p.x+m.e-ox)/scale,y:(m.d*p.y+m.f-oy)/scale})); } real(sh,f); }; draw(); drawDoll=real; return seen; };
for(const st of [-.36,0,.9]){ const P=look(st),d=[0,1].map(i=>{ const l=sim.limbs[i],q=project(l.x,l.y); return Math.hypot(P[4+i*2].x-q.x,P[4+i*2].y-q.y); }); ok('his hands are on the holds at '+st*50+' degrees',Math.max(...d)<1,d.map(v=>v.toFixed(2))); }
{ const P=look(.9),h=project(doll.P[0].x,doll.P[0].y),t=hipSpot(); ok('his hips hang out from a steep wall',P[0].y>h.y+3,(P[0].y-h.y).toFixed(1)); const q=unproject(t.x,t.y); ok('and that is where they can be grabbed',aim(q)==='hips',aim(q)); }
{ at(.9); const P=doll.P; standOut(1,()=>0); ok('drawing him does not move him',doll.P===P); sim.state='fall'; after=0; let a=null,b=null; standOut(1,()=>a=doll.P[1].y); standOut(0,()=>b=doll.P[1].y); ok('a fall brings him back to his own size and place',Math.abs(b-doll.P[1].y)<.001&&a!==b); }
{ setStyle('real'); const h={t:'j',x:300,y:300,a:0,z:1,k:0},lum=(o,x,y)=>{ const d=o.getContext('2d').getImageData((x+o.mw)*o.R|0,(y+o.mh)*o.R|0,1,1).data; return d[3]<200?null:(d[0]+d[1]+d[2])/3; },o=rock(h,'#e0b020',0,-20,20,.7,.7,false);
ok('a hold runs up to the wood on an overhang, with no hole in it',lum(o,0,-28)!==null&&lum(o,0,0)!==null&&lum(o,0,6)!==null&&lum(o,0,40)===null,[lum(o,0,-28),lum(o,0,0),lum(o,0,6)]); const f=rock({...h,t:'s'},'#e0b020',0,0,19,0,1,false); ok('it is round: bright above, dark below',lum(f,0,-14)>lum(f,0,20)+25,[lum(f,0,-14),lum(f,0,20)]);
stage={k:1,lean:0}; let n=0; const was=endLight; const box=document.createElement('canvas').getContext('2d'); g=box; g.save(); try{ endLight({x:0,y:0,z:0},0,6,0,()=>{ n++; g.beginPath(); g.rect(-5,-5,10,10); }); }finally{ stage=null; g=g0; } ok('hands and shoes take the lamp',n===1); }
}catch(e){out.push('ERROR '+e.stack)}
document.body.innerHTML='<pre>'+out.join('\n')+'</pre>';
