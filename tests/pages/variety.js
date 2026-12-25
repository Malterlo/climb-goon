// expects 16
try{ mode='play'; words('',''); $('shelf').hidden=true; pollPad=()=>{}; fadeFn=null; fade=0; fadeDir=-1; const F=(a,b)=>LEVELS.filter(l=>l.v>=a&&l.v<b&&l.steep>=0);
ok('an easy overhang is ready-made',F(0,1).some(l=>l.steep*50>=15)); ok('a hard wall that hardly leans is too',F(5,8).some(l=>l.steep*50<=8)&&F(3,5).some(l=>l.steep*50<=8)); ok('graded as stored',LEVELS.filter(l=>l.holds.some(h=>h[5])).every(l=>Math.abs(gradeWall(l).v-l.v)<.1));
ok('lean overlaps between grades',tiltFor(0,.9)>tiltFor(6,.1)+.1&&tiltFor(6,.5)>tiltFor(0,.5),[tiltFor(0,.9),tiltFor(6,.1)].map(t=>(t*50).toFixed(0)));
const wall1=(t,z,k,steep=.3)=>({steep,color:'#2f9a5b',others:[],shape:'straight',v:2,why:'a long reach to the jug',start:[0,0,1,2],top:3,beta:[],holds:[[t,640,400,0,z,k],['f',600,590,0,1],['f',680,590,0,1],['j',680,200,0]]});
const arm=(...a)=>{ load(wall1(...a)); sim.release(sim.limbs[1]); for(let i=0;i<360;i++) sim.step(1/120,0,0); return sim.limbs[0].mode==='on'?sim.limbs[0].st:0; };
ok('a big hold tires you less than a small one',arm('c',1.3,0)>arm('c',.75,0)+.02,arm('c',1.3,0).toFixed(2)+' '+arm('c',.75,0).toFixed(2)); ok('a sloping hold tires you more than a deep one',arm('c',1,-1)>arm('c',1,1)+.02);
ok('a friendly sloper beats a small sloping jug',arm('s',1.22,-1)>arm('j',.75,1),arm('s',1.22,-1).toFixed(2)+' '+arm('j',.75,1).toFixed(2)); ok('the grade knows it too',hardHold(['s',0,0,0,1.22,-1])<hardHold(['j',0,0,0,.75,1]));
const G=(z,k)=>footGrip('j',0,0,0,z,{x:20,y:-100},.2,k); ok('feet care about size and slope',G(1.3,0)>G(.75,0)&&G(1,-1)>G(1,1));
ok('names say what stands out',nameOf({t:'s',z:1.2,k:-.8})==='Friendly sloper'&&nameOf({t:'c',z:.8,k:0})==='Small crimp'&&nameOf({t:'j',z:1,k:.8})==='Sloping jug'&&nameOf({t:'j',z:1,k:0})==='Jug');
ok('bigger holds are drawn bigger',sizeOf({t:'c',z:1.3})[0]>sizeOf({t:'c',z:.8})[0]*1.5); { const m=mirror(LEVELS.find(l=>l.holds[1][5])); ok('mirrored walls keep size and slope',m.holds[1].length===6&&m.holds[1][5]!==undefined); }
{ const l=JSON.parse(JSON.stringify(LEVELS[0])); l.holds=l.holds.map(h=>h.slice(0,4)); load(l); ok('walls saved before sizes are ordinary',sim.holds[0].z===1&&sim.holds[0].k===0); }
let bad=0,cap=''; const pick=LEVELS.filter(l=>l.holds.some(h=>h[5])); for(const st of ['real','doll']){ setStyle(st); for(const l of pick){ load(l); draw(); signs.hold||bad++; } } ok('draws in both styles, with a corner icon',!bad);
load({...pick[2]}); watch(); let n=0; while(sim.state==='climb'&&n++<120*70){ tick(1/120); cap+=caption.text+'|'; } ok('Show me how climbs one',sim.state==='win'); ok('and names its holds',/big|small|sloping|friendly|poor/.test(cap),[...new Set(cap.split('|'))][3]);
}catch(e){out.push('ERROR '+e.stack)}
document.body.innerHTML='<pre>'+out.join('\n')+'</pre>';
