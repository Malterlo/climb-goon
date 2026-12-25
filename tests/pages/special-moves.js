// expects 14
try{ mode='play'; words('',''); $('shelf').hidden=true; pollPad=()=>{}; fadeFn=null; fade=0; fadeDir=-1; const copy=l=>JSON.parse(JSON.stringify(l)), find=q=>LEVELS.filter(l=>l.needs.includes(q)), go=n=>{ for(let i=0;i<n;i++) tick(1/120); };
ok('a ready-made wall for every move',Object.keys(MOVE_NAMES).every(q=>find(q).length),Object.keys(MOVE_NAMES).map(q=>q+find(q).length));
ok('the solver can climb every one',find('smear').concat(find('match'),find('tip')).every(l=>fromStart(chart(copy(l)))>0));
const without=(l,ban)=>fromStart(chart(copy(l),ban)); 
ok('no way round the match',find('match').every(l=>without(l,(u,s,i)=>MOVES.match(l.holds,u,s,i))<0)); ok('no way round the smear',find('smear').every(l=>without(l,(u,s)=>[...u,...s].some(k=>l.holds[k][0]==='w'))<0));
ok('no way round the tiptoes',find('tip').every(l=>fromStart(chart({...copy(l),tip:undefined,full:true}))<0)); ok('no way round the high step',find('high').every(l=>without(l,(u,s,i)=>MOVES.high(l.holds,u,s,i))<0));
const said=new Set(); let won=0,smeared=false,sharing=false,stretched=false; const T=[find('match')[0],find('smear')[0],find('tip')[0],find('swap')[0]];
for(const l of T){ grade=0; load(copy(l)); watch(); let n=0; while(sim.state==='climb'&&n++<120*70){ go(1); said.add(caption.text); smeared=smeared||sim.limbs.some(m=>m.mode==='smear'&&m.hold!==null); stretched=stretched||sim.strainUp()>.5; const a=sim.stance(); sharing=sharing||a[0]!==null&&(a[0]===a[2]||a[0]===a[3])||a[1]!==null&&(a[1]===a[2]||a[1]===a[3]); } if(sim.state==='win') won++; }
ok('Show me how climbs them',won===T.length,won); ok('the smear is a smear',smeared); ok('hand and foot share a hold',sharing); ok('the tiptoe reach stretches',stretched);
const all=[...said].join('|').toLowerCase(); ok('captions name the moves',['smear your','by your hand','on your toes','swap feet'].every(w=>all.includes(w)),['smear your','by your hand','on your toes','swap feet'].filter(w=>!all.includes(w))); ok('the card names the move',crux(find('tip')[0]).includes('tiptoe'),crux(find('tip')[0]));
const w=find('smear')[0]; load(copy(w)); const k=sim.holds.findIndex(h=>h.t==='w'); ok('hands cannot take a smear spot',!sim.takes(sim.limbs[0],k)&&sim.takes(sim.limbs[2],k)); for(const st of ['real','doll']){ setStyle(st); draw(); } ok('mirrored it still climbs',(()=>{ const s=new Sim(mirror(w)),b=new Bot(s); for(let t=0;t<60&&s.state==='climb';t+=1/120){ const [x,y]=b.input(1/120); s.step(1/120,x,y); } return s.state==='win'; })()); }catch(e){out.push('ERROR '+e.stack)}
document.body.innerHTML='<pre>'+out.join('\n')+'</pre>';
