// expects 12
try{ mode='play'; words('',''); $('shelf').hidden=true; pollPad=()=>{}; fadeFn=null; fade=0; fadeDir=-1;
const S=LEVELS.filter(l=>l.steep<0); ok('a ready-made slab for every grade',CLUB.grades.every((_,q)=>S.some(l=>Math.round(l.v/2)===q)),S.map(l=>l.v)); ok('graded as stored',S.every(l=>Math.abs(gradeWall(l).v-l.v)<.1),S.map(l=>gradeWall(l).v.toFixed(2)));
load(S[1]); const top=project(640,150); ok('the top tilts away',top.s<1&&top.y>150,top.s.toFixed(2)); { const p=project(400,300),q=unproject(p.x,p.y); ok('pointing still lands on the hold',Math.hypot(q.x-400,q.y-300)<.01); }
grade=1; draw(); ok('corner icon knows a slab',signs.slab&&signs.deg<0&&!!signs.hold,signs.deg+' '+signs.hold); ok('card says slab',crux(S[1]).includes('slab'),crux(S[1]));
const wall1=(steep,z=1)=>({steep,color:'#2f9a5b',others:[],shape:'straight',v:2,why:'keeping your balance',start:[0,0,1,2],top:3,beta:[],holds:[['c',640,400,0],['f',600,590,0,z],['f',680,590,0,z],['j',680,200,0]]});
const arms=s=>{ load(wall1(s)); sim.release(sim.limbs[1]); for(let i=0;i<600;i++) sim.step(1/120,0,0); return sim.limbs[0].st; }, a=arms(-.3),b=arms(.4); ok('arms hardly tire',a>.95&&a>b,a.toFixed(2)+' '+b.toFixed(2));
const load2=s=>{ load(wall1(s)); for(let i=0;i<120;i++) sim.step(1/120,0,0); return sim.limbs[2].load+sim.limbs[3].load; }; ok('the feet carry more',load2(-.3)>load2(0)+.02,load2(-.3).toFixed(2)+' '+load2(0).toFixed(2));
const G=(s,z,dx)=>footGrip('f',0,0,0,z,{x:dx,y:-80},s); ok('small footholds matter more',G(-.4,.5,0)/G(-.4,1.4,0)<G(0,.5,0)/G(0,1.4,0)-.1); ok('hips off to the side matter more',G(-.4,.6,80)/G(-.4,.6,0)<G(0,.6,80)/G(0,.6,0)-.05); 
load(wall1(-.3)); const g1=sim.smear({i:2,x:root(sim.b,2).x,y:root(sim.b,2).y+80}); load(wall1(0)); ok('smears stick better',g1>sim.smear({i:2,x:root(sim.b,2).x,y:root(sim.b,2).y+80}));
let bad=0; for(const l of S) for(const t of ['real','doll']){ load(l); setStyle(t); sim.fall('x'); for(let i=0;i<30;i++) doll.step(1/120,sim); draw(); if(!Number.isFinite(doll.P[0].y)) bad++; } ok('draws and falls in both styles',!bad); }catch(e){out.push('ERROR '+e.stack)}
document.body.innerHTML='<pre>'+out.join('\n')+'</pre>';
