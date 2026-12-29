// Makes new walls for about 25 seconds (45 for V6, which are slow to find) and checks each one. The V0 run also checks the ready-made ones. Run: node tests/walls.js 0   (or 2, 4, 6)
const fs=require('fs'),path=require('path'),html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const cut=html.slice(html.indexOf('/* ============ SPARE'),html.indexOf('/* ============ RAGDOLL'));
const check=`
const g=+process.argv[2]||0,bad={},routes=w=>new Set(w.others.map(h=>h[4])).size; let n=0,late=0,most=0,slabs=0,turn=0; const lean=[],opens={}; let vols=0;
const no=(what,seed)=>{ (bad[what]=bad[what]||[]).push(seed); };
if(g===0) LEVELS.forEach((l,i)=>{ if(!climbable(l)) no('ready-made wall cannot be climbed',i); if(new Set(neighbours(l,.4).map(h=>h[4])).size<2) no('ready-made wall has too few other routes',i); });
if(g===2) FOLDS.forEach((l,i)=>{ const c=()=>JSON.parse(JSON.stringify(l)); if(!climbable(c())||!climbable(c(),false,1.2)||!settles(c())) no('two-angle wall cannot be climbed',i); if(Math.abs(gradeWall(c()).v-l.v)>.02) no('two-angle wall has the wrong grade on it',i); if(!l.hide&&l.v>1.7&&climbable(c(),true)) no('two-angle wall is too easy to climb carelessly',i); });
const end=Date.now()+(g>4?45000:25000); while(Date.now()<end){      // the clock starts after the ready-made ones, which only the V0 run checks
  const w=makeWall(Math.max(.2,g-.65)+Math.random()*(g+.65-Math.max(.2,g-.65)),undefined,{slab:turn++%2>0}); if(!w.tries){ late++; continue; } n++; if(w.steep<0) slabs++; else lean.push(Math.round(w.steep*50));
  { const V=w.holds.findIndex(h=>h[0]==='v'); if(V>=0){ vols++; if(w.holds.some((h,k)=>k!==V&&onVolume(w.holds[V],h[1],h[2],10))||w.others.some(h=>onVolume(w.holds[V],h[1],h[2],15))) no('a hold on top of a volume',w.seed); } }
  if(w.open==='sit'&&!settles(w)) no('a sit start that does not stay sitting',w.seed);
  if(w.open==='sit'&&w.steep<.1) no('a sit start on a wall that does not lean',w.seed);
  opens[w.open||'plain']=(opens[w.open||'plain']||0)+1; if(!settles(w)) no('slides off the start',w.seed); if((w.start[0]!==w.start[1])!==(w.open==='split')) no('wrong kind of start',w.seed);
  if(w.holds.some(h=>h[4]&&(h[4]<.5||h[4]>1.5)||Math.abs(h[5]||0)>1)) no('a hold of impossible size or slope',w.seed); if(new Set(w.holds.filter(h=>h[0]!=='f'&&h[0]!=='w').map(h=>h[4]+' '+h[5])).size<2) no('every hold is the same size and slope',w.seed);
  if(!climbable(w)||!climbable(w,false,1.2)) no('cannot be climbed',w.seed);
  if((w.steep<0)!==(turn%2===0)) no('not the kind of wall asked for',w.seed);
  if(Math.abs(w.v-g)>1.2) no('wrong grade',w.seed);
  const moved=Math.abs(gradeWall(w).v-w.v); most=Math.max(most,moved); if(moved>.15) no('spare footholds moved the grade',w.seed);     // a foot can snap to one in passing, so a little is normal
  if(routes(w)<2) no('too few other routes',w.seed);
}
// walls with two angles, for a quarter as long
let folds=0,none=0,kicks=0; const stop=Date.now()+(g>4?12000:7000); while(Date.now()<stop){
  const v=Math.max(.2,g-.65)+Math.random()*(g+.65-Math.max(.2,g-.65)),w=makeWall(v,undefined,{fold:true,ms:20000,color:'#2478c4',not:['dip']}); if(!w.fold){ none++; continue; } folds++; if(w.fold.steep>w.steep) kicks++; const c=()=>JSON.parse(JSON.stringify({...w,D:0,T:0}));
  if(!climbable(c())||!climbable(c(),false,1.2)||!settles(c())) no('two-angle: cannot be climbed',w.seed); if(w.v>1.75&&climbable(c(),true)) no('two-angle: too easy to climb carelessly',w.seed); if(Math.abs(w.v-v)>.55) no('two-angle: wrong grade',w.seed); if(Math.abs(gradeWall(c()).v-w.v)>.15) no('two-angle: spare footholds moved the grade',w.seed);
  if(w.holds.some(h=>crossesFold(h,w.steep,w.fold))) no('two-angle: a hold on the fold',w.seed); if(w.start.slice(0,2).some(k=>w.holds[k][2]<w.fold.y)||w.holds[w.top][2]>w.fold.y) no('two-angle: does not cross the edge',w.seed); if(w.color==='#2478c4'||w.shape==='dip') no('two-angle: ignores what to avoid',w.seed); if(routes(w)<2||!w.D) no('two-angle: no other routes, or no hints',w.seed); }
if(!folds) no('two-angle: none made',0);
const failed=Object.keys(bad).length||!n;
console.log((failed?'FAIL':'PASS')+' walls V'+g+': '+n+' new walls ('+slabs+' slabs, the rest lean '+Math.min(...lean)+' to '+Math.max(...lean)+' degrees), starts '+Object.entries(opens).map(e=>e.join(' ')).join(' ')+', volumes '+vols+', '+late+' times a ready-made one was used, grade moved by '+most.toFixed(3)+' at most, and '+folds+' with two angles ('+kicks+' steep above, '+none+' not found)'+(failed?' '+JSON.stringify(bad):''));
process.exit(failed?1:0);`;
new Function('require','process',cut+check)(require,process);
