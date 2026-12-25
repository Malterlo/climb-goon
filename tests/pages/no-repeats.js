// expects 8
try{
const S=Object.keys(SHAPES),R=a=>a[Math.random()*a.length|0], q=[]; finders.length=0; for(const k in asked) delete asked[k]; for(const k in ready) delete ready[k];
// stands in for the background threads: obeys the rules it was sent, answers only when told to
let on; const w={jobs:0,postMessage:m=>q.push(m)}; finders.push(w); const answer=()=>{ while(q.length){ const [key,,a]=q.shift(),lv={...R(LEVELS.filter(l=>!a.right||l.holds[l.start[0]][1]>720)),others:[],D:new Int8Array(1),T:[],shape:R(S.filter(x=>!a.not.includes(x))),color:R(COLORS.filter(c=>c!==a.color))}; w.jobs--; ready[key]=lv; lv.rule=asked[key]; delete asked[key]; prepare(key); if(key==='title'&&ready.title) keepNext(lv); } };
let prev=null,rep=0,col=0,two=[],near=0,n=0; const see=()=>{ n++; if(prev){ if(prev.shape===wall.shape)rep++; if(prev.color===wall.color)col++; } two.push(wall.shape); if(two.length>2&&two.at(-1)===two.at(-3)) near++; prev=wall; };
chart=l=>l; paintWall=()=>{}; toTitle(); see(); for(let k=0;k<120;k++){ answer(); grade=Math.random()*4|0; prepare(grade+'.0'); answer(); const m=1+(Math.random()*8|0); for(let j=0;j<m;j++){ begin(j); see(); answer(); } prepare('title'); answer(); toTitle(); see(); if(Math.random()<.4){ answer(); toTitle(); see(); } }
ok('no route shape twice running',rep===0,n+' walls'); ok('no colour twice running',col===0); ok('not the one before either',near===0,near);
answer(); const nx=JSON.parse(localStorage.getItem('next')); ok('next home wall kept for later',nx&&nx.shape!==wall.shape&&nx.holds[nx.start[0]][1]>720&&!nx.D);
finders.length=0; delete ready.title; let last=wall.shape,same=0; for(let k=0;k<12;k++){ toTitle(); if(wall.shape===last)same++; last=wall.shape; } ok('spares alternate without threads',!same);
{ let won=0; for(const l of LEVELS){ const s=new Sim(mirror(l)),b=new Bot(s); for(let t=0;t<60&&s.state==='climb';t+=1/120){ const [x,y]=b.input(1/120); s.step(1/120,x,y); } if(s.state==='win') won++; } ok('mirrored spares climb',won===LEVELS.length,won); for(let g=0;g<4;g++){ finders.push(w); for(const k in ready) delete ready[k]; for(let k=0;k<8;k++){ const q=takeWall(g+'.'+k); if(Math.round(q.v/2)!==g) ok('spare grade',false,g+' '+q.v); } finders.length=0; } ok('spares match the grade',true); } const keep=wall; mode='play'; grade=0; retry(); ok('retry keeps the wall',wall===keep);
}catch(e){out.push('ERROR '+e.stack)}
document.body.innerHTML='<pre>'+out.join('\n')+'</pre>';
