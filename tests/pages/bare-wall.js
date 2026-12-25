// expects 15
try{ mode='play'; words('',''); $('shelf').hidden=true; pollPad=()=>{}; fadeFn=null; fade=0; fadeDir=-1; localStorage.removeItem('hints'); setHints(true);
const wall1=steep=>({steep,color:'#2f9a5b',others:[],shape:'straight',v:2,why:'a long reach to the jug',start:[0,0,1,2],top:3,beta:[],holds:[['j',640,400,0],['f',600,590,0],['f',680,590,0],['j',680,200,0]]});
const T=(n,x=0)=>{ for(let i=0;i<n;i++){ sim.step(1/120,x,0); doll.step(1/120,sim); } };
const put=(i,dx,dy)=>{ sim.startDrag(i,{x:sim.limbs[i].x,y:sim.limbs[i].y}); for(let n=0;n<40;n++){ const r=root(sim.b,i); sim.moveDrag({x:r.x+dx,y:r.y+dy}); T(1); } }, drop=()=>{ sim.endDrag(); T(1); }, setup=s=>{ load(wall1(s)); T(60); };
const lasts=(i,max,x=0)=>{ let n=0; const m=sim.limbs[i].mode; while(n<max&&sim.limbs[i].mode===m&&sim.state==='climb'){ T(1,x); n++; } return n/120; };
setup(0); put(2,0,85); const said=[]; const f0=g0.fillText; g0.fillText=function(t,...a){ said.push(t); return f0.call(this,t,...a); }; draw(); ok('label says Smear',said.includes('Smear'),said.slice(-4)); drop();
ok('foot below smears',sim.limbs[2].mode==='smear',sim.limbs[2].mode); T(30); const w=sim.limbs[2].load,o=sim.limbs[3].load; ok('carries a little weight',w>.02&&w<.25&&Math.abs(sim.limbs.reduce((n,l)=>n+l.load,0)-1)<.01,w.toFixed(2)+' '+o.toFixed(2)); draw(); setStyle('real'); draw(); setStyle('doll');
const flat=lasts(2,2400); ok('slides in a few seconds',flat>2&&flat<9,flat.toFixed(1)); ok('sliding is not a fall',sim.state==='climb'&&!tally.blunder);
setup(.25); put(2,0,85); drop(); const lean=sim.limbs[2].mode==='smear'?lasts(2,2400):0; ok('shorter on a leaning wall',lean<flat*.8,lean.toFixed(1));
setup(.55); put(2,0,85); drop(); ok('no smear on a steep wall',sim.limbs[2].mode==='flag',sim.limbs[2].mode);
setup(0); put(2,-100,30); drop(); ok('foot out to the side flags',sim.limbs[2].mode==='flag',sim.limbs[2].mode);
setup(0); put(2,0,85); drop(); sim.release(sim.limbs[3]); sim.release(sim.limbs[1]); T(2); ok('one hand and a smear is two points',sim.state==='climb',sim.reason);
setup(0); put(1,85,10); drop(); ok('hand to the side palms',sim.limbs[1].mode==='palm',sim.limbs[1].mode); T(5); ok('a palm widens the balance',sim.base[1]>694+5,sim.base[1].toFixed(0)); ok('and takes no weight',sim.limbs[1].load===0); draw(); const p=lasts(1,2400); ok('a palm gives out too',p>3&&p<12,p.toFixed(1));
setup(0); put(1,10,95); drop(); ok('a low hand still hangs and rests',sim.limbs[1].mode==='free',sim.limbs[1].mode);
setup(0); put(2,0,85); drop(); sim.startDrag(2,{x:sim.limbs[2].x,y:sim.limbs[2].y}); for(let i=0;i<60;i++){ sim.moveDrag({x:600,y:590}); T(1); } sim.endDrag(); T(20); ok('from a smear back to a hold',sim.limbs[2].hold===1,sim.limbs[2].mode); }catch(e){out.push('ERROR '+e.stack)}
document.body.innerHTML='<pre>'+out.join('\n')+'</pre>';
