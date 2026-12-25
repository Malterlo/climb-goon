// expects 9
try{ mode='play'; words('',''); $('shelf').hidden=true; pollPad=()=>{}; fadeFn=null; fade=0; fadeDir=-1;
const deg=l=>l.steep*50,S=LEVELS.filter(isSteep),hands=l=>l.holds.filter(h=>!footOnly(h[0])&&h[0]!=='v'),size=(a,b)=>{ const z=S.filter(l=>l.v>=a&&l.v<b).flatMap(hands).map(h=>h[4]??1); return z.reduce((p,q)=>p+q,0)/z.length; };
ok('ready-made steep walls at every grade',CLUB.grades.every((_,q)=>S.filter(l=>Math.round(l.v/2)===q).length>=4),CLUB.grades.map((_,q)=>S.filter(l=>Math.round(l.v/2)===q).length)); ok('35 to 45 degrees',S.every(l=>deg(l)>=34.7&&deg(l)<=45.3)); ok('graded as stored',S.every(l=>Math.abs(gradeWall(l).v-l.v)<.1),S.map(l=>(gradeWall(l).v-l.v).toFixed(2)).join());
ok('bigger holds on the easy ones',size(0,1)>1.15&&size(0,1)>size(5,9)+.1,size(0,1).toFixed(2)+' '+size(5,9).toFixed(2)); ok('the limits follow the grade',biggest('j',0,.8)>biggest('j',3,.8)&&biggest('j',3,.8)>biggest('j',6,.8)&&biggest('j',0,.3)===1.3&&smallest(6,.8)===.75);
const plan=(v,n=60)=>{ const keep=buildWall; let hit=0; buildWall=(d,s,w,slab,tilt)=>{ hit+=tilt>=STEEP[0]&&tilt<=STEEP[1]; throw 0; }; for(let i=0;i<n;i++) try{ makeWall(v,1000003+i*7654321%2147480000,{slab:false}); }catch(e){ if(e!==0) throw e; } buildWall=keep; return hit/n; };
const q=[.4,2,4,6].map(v=>plan(v,400)); ok('the same share at every grade',q.every(x=>Math.abs(x-STEEPS)<.08),q.map(x=>x.toFixed(2)));
const w=makeWall(.4,4242421,{slab:false,tilt:.85,open:''}); ok('a new easy one can be found',w.tries&&isSteep(w)&&w.v<1.2,deg(w).toFixed(0)+' V'+w.v.toFixed(1));
let bad=0; for(const st of ['real','doll']){ setStyle(st); for(const l of S){ load(l); draw(); const t=project(l.holds[l.top][1],l.holds[l.top][2]); if(!(t.x>0&&t.x<1280&&t.y>0&&t.y<720)||l.holds.some(h=>{ const p=project(h[1],h[2]); return !(p.x>-10&&p.x<1290); })) bad++; } } ok('every hold is on the screen',!bad,bad);
ok('the corner says how far it leans',(load(S[0]),draw(),signs.deg===Math.round(deg(S[0]))));
}catch(e){out.push('ERROR '+e.stack)}
document.body.innerHTML='<pre>'+out.join('\n')+'</pre>';
