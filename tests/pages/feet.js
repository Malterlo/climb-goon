// expects 13
try{ mode='play'; words('',''); $('shelf').hidden=true; pollPad=()=>{}; fadeFn=null; fade=0; fadeDir=-1;
const wall1=(foot,steep,z=1)=>({steep,color:'#2f9a5b',others:[],shape:'straight',v:2,why:'a long reach to the jug',start:[0,0,1,2],top:3,beta:[],holds:[['j',640,400,0],[foot,600,590,0,z],['j',668,590,0],['j',680,276,0]]});
const T=(n,x=0)=>{ for(let i=0;i<n;i++){ sim.step(1/120,x,0); doll.step(1/120,sim); } }, grip=(t,dx,steep,z=1,a=0)=>footGrip(t,0,0,a,z,{x:dx,y:-100},steep);
ok('jugs beat small chips',grip('j',20,.2)>grip('f',20,.2,.75)); ok('big footholds beat small ones',grip('f',20,.2,1.4)>grip('f',20,.2,.75));
ok('a sloper needs the hips over it',grip('s',0,0)>.9&&grip('s',90,0)<grip('j',90,0)*.7,grip('s',90,0).toFixed(2)); ok('lean hurts slopers most',grip('s',0,.6)/grip('s',0,0)<grip('j',0,.6)/grip('j',0,0)-.2);
ok('a turned hold favours one side',grip('s',50,0,1,.5)>grip('s',-50,0,1,.5));
const V=[0,2,4,6].map(v=>{ let s=0; for(let i=0;i<200;i++) s+=footSize(v,i*7.3,i*3.1); return s/200; }); ok('footholds shrink with the grade',V.every((v,i)=>!i||v<V[i-1]-.1),V.map(v=>v.toFixed(2)));
load(wall1('s',.75)); T(600); ok('a foot slides off a steep sloper',sim.limbs[2].mode!=='on'&&sim.events.some(e=>e[1]==='Foot slipped!'),sim.events.map(e=>e[1]));
load(wall1('j',.75)); T(600); ok('but not off a jug',sim.limbs[2].mode==='on'&&sim.on().length===4,sim.events.map(e=>e[1]));
load(wall1('s',0)); T(600); ok('a sloper is fine on a vertical wall',sim.limbs[2].mode==='on');
load(wall1('f',0)); T(120); const p=footPose(3); ok('stands on the toe',p.back>8&&Math.hypot(p.an.x-p.e.x,p.an.y-p.e.y)>12,p.back.toFixed(1)); ok('on top of the hold',p.e.y<590-4,p.e.y.toFixed(1));
const turn=n=>{ T(120,n); return footPose(3).a; }, A=turn(-1),B1=turn(1); ok('the heel turns with the hips',Math.abs(A-B1)>.1,(A-B1).toFixed(2));
const old=wall1('f',0); old.holds.forEach(h=>h.length=4); load(old); T(60); draw(); setStyle('real'); draw(); ok('walls saved before sizes still load',sim.state==='climb'&&Number.isFinite(sim.b.x+footPose(2).an.x)); }catch(e){out.push('ERROR '+e.stack)}
document.body.innerHTML='<pre>'+out.join('\n')+'</pre>';
