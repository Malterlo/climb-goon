// expects 14
try{ mode='play'; words('',''); $('shelf').hidden=true; pollPad=()=>{}; fadeFn=null; fade=0; fadeDir=-1; const copy=l=>JSON.parse(JSON.stringify(l)), find=o=>LEVELS.filter(l=>l.open===o), go=n=>{ for(let i=0;i<n;i++) tick(1/120); }, all=LEVELS.filter(l=>l.open);
ok('a ready-made wall for every start and grade',Object.keys(OPENINGS).every(o=>[0,2,4,6].every(v=>v<OPENINGS[o]||find(o).some(l=>Math.round(l.v/2)===v/2))));
ok('split: a hold for each hand, left on the left',find('split').every(l=>l.start[0]!==l.start[1]&&l.holds[l.start[0]][1]<l.holds[l.start[1]][1])); ok('side: both hands on a sidepull',find('side').every(l=>l.start[0]===l.start[1]&&'rl'.includes(l.holds[l.start[0]][0])));
ok('side: the feet are on the side you lean to',find('side').every(l=>{ const h=l.holds[l.start[0]],m=(l.holds[l.start[2]][1]+l.holds[l.start[3]][1])/2-h[1]; return h[0]==='r'?m>15:m<-15; }));
ok('hard: a poor hold for both hands',find('hard').every(l=>{ const h=l.holds[l.start[0]]; return l.start[0]===l.start[1]&&(h[0]!=='j'||goodness(h[4],h[5])<1); }));
ok('graded as stored',all.every(l=>Math.abs(gradeWall(copy(l)).v-l.v)<.1),all.map(l=>gradeWall(copy(l)).v.toFixed(2)+'/'+l.v)); ok('nobody slides off the start',all.every(settles)); ok('the solver can climb every one',all.every(l=>fromStart(chart(copy(l)))>0));
const hard=copy(find('hard').at(-1)); load(hard); go(120*20); ok('looking up does not tire the arms',sim.limbs[0].st===1&&sim.limbs[1].st===1&&sim.state==='climb',sim.limbs[0].st);
{ load({...hard,steep:.7}); sim.moved=true; for(let i=0;i<360;i++) sim.step(1/120,0,0); ok('after a move they do',sim.limbs[0].st<1,sim.limbs[0].st.toFixed(2)); }
{ const tapes=[],keep=tape; tape=(c,h,n)=>{ tapes.push(n); return keep(c,h,n); }; load(copy(find('split')[0])); const a=tapes.join(''); tapes.length=0; load(copy(LEVELS[0])); ok('one strip under each split hold',a.includes('331')&&tapes.join('').includes('21'),a+' '+tapes.join('')); tape=keep; }
{ const m=mirror(find('split')[0]); ok('mirrored, left is still on the left',m.holds[m.start[0]][1]<m.holds[m.start[1]][1]); }
let won=0; for(const l of [find('split')[0],find('side')[0],find('hard')[0]]){ grade=0; load(copy(l)); watch(); let n=0; while(sim.state==='climb'&&n++<120*70) go(1); if(sim.state==='win') won++; } ok('Show me how climbs each kind',won===3,won);
let bad=0; for(const st of ['real','doll']){ setStyle(st); for(const l of all){ load(copy(l)); go(5); draw(); if(!Number.isFinite(sim.b.x)||cv.getContext('2d').globalAlpha!==1) bad++; } } ok('draws in both styles',!bad); }catch(e){out.push('ERROR '+e.stack)}
document.body.innerHTML='<pre>'+out.join('\n')+'</pre>';
