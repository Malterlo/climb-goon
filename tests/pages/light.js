// expects 12
try{ mode='play'; words('',''); $('shelf').hidden=true; pollPad=()=>{}; fadeFn=null; fade=0; fadeDir=-1; const base=LEVELS.find(l=>l.steep>=0&&!l.open);
const look=steep=>{ load({...JSON.parse(JSON.stringify(base)),steep}); const k=wallCv.getContext('2d'),mean=(x,y,w,h)=>{ const d=inWall(()=>k.getImageData(x*scale+ox|0,y*scale+oy|0,w*scale|0,h*scale|0)).data; let s=0; for(let i=0;i<d.length;i+=4) s+=d[i]*.3+d[i+1]*.59+d[i+2]*.11; return s/d.length*4; }; return {all:mean(100,80,1080,600),top:mean(100,80,1080,150),low:mean(100,500,1080,150),fall}; };
for(const st of ['real','doll']){ setStyle(st); const [slab,flat,over,steep]=[-.36,0,.4,.9].map(look),L=[slab,flat,over,steep].map(q=>q.all|0); ok(st+': brighter on a slab, darker the more it leans',slab.all>flat.all+8&&flat.all>over.all+8&&over.all>steep.all+8,L); ok(st+': but never too dark to see',steep.all>60&&steep.top>45,[steep.all|0,steep.top|0]); ok(st+': an overhang is darkest at the top',steep.low>steep.top+10,[steep.top|0,steep.low|0]); }
ok('hold shadows get longer with the lean',look(.9).fall>look(0).fall&&look(0).fall===1&&look(-.36).fall<1);
{ const bar=(x,y,dx,dy,dz=0,lean=0)=>{ stage={k:1,lean}; const f=shine({x,y,z:0},{x:x+dx,y:y+dy,z:dz}); stage=null; return f; }, avg=f=>[-.8,-.4,0,.4,.8].reduce((s,t)=>s+f(t),0)/5;
const flat=bar(640,400,60,0); ok('a level limb is brighter on top',flat(-.8)>flat(.8)+.3,[flat(-.8),flat(.8)].map(v=>v.toFixed(2)));
ok('turning a limb changes its light',Math.abs(bar(640,400,0,60)(.8)-flat(.8))>.1); ok('so does pointing it out of the wall',Math.abs(avg(bar(640,400,0,40,45))-avg(bar(640,400,0,40,-45)))>.1);
ok('nearer the lamp is brighter',avg(bar(300,150,0,60))>avg(bar(1100,650,0,60))+.1); ok('an overhang shades him, but not to black',avg(bar(640,300,0,60,0,.7))<avg(bar(640,300,0,60))-.08&&avg(bar(640,300,0,60,0,.7))>.4); }
}catch(e){out.push('ERROR '+e.stack)}
document.body.innerHTML='<pre>'+out.join('\n')+'</pre>';
