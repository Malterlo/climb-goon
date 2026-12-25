// Makes new walls for about 25 seconds (45 for V6, which are slow to find) and checks each one. Run: node tests/walls.js 0   (or 2, 4, 6)
const fs=require('fs'),path=require('path'),html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const cut=html.slice(html.indexOf('/* ============ SPARE'),html.indexOf('/* ============ RAGDOLL'));
const check=`
const g=+process.argv[2]||0,end=Date.now()+(g>4?45000:25000),bad={},routes=w=>new Set(w.others.map(h=>h[4])).size; let n=0,late=0,most=0,slabs=0,turn=0;
const no=(what,seed)=>{ (bad[what]=bad[what]||[]).push(seed); };
LEVELS.forEach((l,i)=>{ if(!climbable(l)) no('ready-made wall cannot be climbed',i); if(new Set(neighbours(l,.4).map(h=>h[4])).size<2) no('ready-made wall has too few other routes',i); });
while(Date.now()<end){
  const w=makeWall(Math.max(.2,g-.65)+Math.random()*(g+.65-Math.max(.2,g-.65)),undefined,{slab:turn++%2>0}); if(!w.tries){ late++; continue; } n++; if(w.steep<0) slabs++;
  if(!climbable(w)||!climbable(w,false,1.2)) no('cannot be climbed',w.seed);
  if((w.steep<0)!==(turn%2===0)) no('not the kind of wall asked for',w.seed);
  if(Math.abs(w.v-g)>1.2) no('wrong grade',w.seed);
  const moved=Math.abs(gradeWall(w).v-w.v); most=Math.max(most,moved); if(moved>.15) no('spare footholds moved the grade',w.seed);     // a foot can snap to one in passing, so a little is normal
  if(routes(w)<2) no('too few other routes',w.seed);
}
const failed=Object.keys(bad).length||!n;
console.log((failed?'FAIL':'PASS')+' walls V'+g+': '+n+' new walls ('+slabs+' slabs), '+late+' times a ready-made one was used, grade moved by '+most.toFixed(3)+' at most'+(failed?' '+JSON.stringify(bad):''));
process.exit(failed?1:0);`;
new Function('require','process',cut+check)(require,process);
