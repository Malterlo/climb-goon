// expects 12
(async()=>{ try{ finders.length=0; pollPad=()=>{}; hints=true; let n=0; reloadPage=()=>{}; }catch(e){}
try{ const ev=(t,id,x,y)=>cv.dispatchEvent(new PointerEvent('pointer'+t,{pointerId:id,pointerType:'touch',clientX:x,clientY:y})); cv.setPointerCapture=()=>{}; sessionStorage.removeItem('took');
let got=0; window.fetch=()=>{ got++; return Promise.resolve({ok:true,arrayBuffer:async()=>0}); }; const pause0=()=>new Promise(r=>setTimeout(r,30));
mode='play'; words('',''); $('shelf').hidden=true; fadeFn=null; fade=0; fadeDir=-1; load(JSON.parse(JSON.stringify(LEVELS[0]))); latest='a'; await takeNew(); ok('a new version never interrupts a climb',!got&&latest==='a');
mode='title'; fadeFn=null; await takeNew(); ok('on the title screen it is fetched',got===1&&sessionStorage.getItem('took')==='a',got); latest='a'; await takeNew(); ok('but only once',got===1); sessionStorage.removeItem('took');
mode='play'; touch=true; lvl=0; felt.clear(); load(JSON.parse(JSON.stringify(LEVELS[0]))); draw(); const said=()=>{ const s=new Set(),p=pill; pill=(t,...a)=>{ s.add(t); return p(t,...a); }; keyHint=1; draw(); pill=p; return ['Hand','Hips','Foot'].filter(t=>s.has(t)).join(); };
ok('three labels at first',said()==='Hand,Hips,Foot',said()); const h=()=>onPage(hipSpot()),side0=230*base.k;
ev('down',3,h().x+side0,h().y); ev('move',3,h().x+side0+30,h().y); ev('up',3,h().x+side0+30,h().y); ok('the hips label goes, the others stay',said()==='Hand,Foot',said());
{ const x=h().x+side0,y=h().y-170*base.k; ev('down',4,x,y); ev('move',4,x+25,y-25); ev('up',4,x+25,y-25); } ok('then the hand',said()==='Foot',said());
lvl=1; for(let i=0;i<240;i++) tick(1/120); ok('the rest are still there on the next wall',keyHint>.9,keyHint); lvl=3; for(let i=0;i<360;i++) tick(1/120); ok('but not for ever',keyHint<.05,keyHint);
if(!$('cover')){ const c=document.createElement('div'); c.id='cover'; document.body.prepend(c); } $('cover').className=''; letters=false; sizedAt=0; const t=performance.now()-500; lift(t); ok('the cover waits for the letters',$('cover')&&!$('cover').className); letters=true; sizedAt=performance.now(); lift(t); ok('and for the screen to settle',!$('cover').className); sizedAt=-1e9; lift(t); ok('then it lifts, out of the way',$('cover').className==='up'&&getComputedStyle($('cover')).pointerEvents==='none');
{ let n=0; const real=resize; resize=()=>{ n++; real(); }; sizeAt=''; dispatchEvent(new Event('resize')); dispatchEvent(new Event('resize')); resize=real; ok('told twice about one turn, it paints once',n===1,n); } sessionStorage.removeItem('took');
}catch(e){out.push('ERROR '+e.stack)}
document.body.innerHTML='<pre>'+out.join('\n')+'</pre>'; })();
