// expects 10
try{ finders.length=0; pollPad=()=>{}; mode='play'; words('',''); $('shelf').hidden=true; fadeFn=null; fade=0; fadeDir=-1; const b=document.querySelector('[data-do=full]'),R=document.documentElement; let on=null,asked=0;
const lift=t=>cv.dispatchEvent(new PointerEvent('pointerup',{pointerId:9,pointerType:t,bubbles:true}));
R.requestFullscreen=()=>{ asked++; on=R; return Promise.resolve(); }; document.exitFullscreen=()=>{ on=null; return Promise.resolve(); }; Object.defineProperty(document,'fullscreenElement',{get:()=>on,configurable:true});
setFull(true); lift('touch'); ok('a computer is left alone',!asked&&b.hidden); const mm=matchMedia; matchMedia=q=>q.includes('coarse')?{matches:true}:mm(q);
setFull(true); ok('a phone has the switch in its menu',!b.hidden); lift('mouse'); ok('a mouse does not set it off',!asked); lift('touch'); ok('the first tap goes full screen',asked===1&&on===R); lift('touch'); ok('once is enough',asked===1);
b.onclick(); lift('touch'); ok('the menu turns it off, and it stays off',on===null&&asked===1&&b.textContent==='Full screen: off'); b.onclick(); ok('and on again',on===R&&asked===2);
installed=true; on=null; setFull(true); lift('touch'); ok('the installed app never asks, so no message',asked===2&&b.hidden); installed=false; matchMedia=mm; small=()=>true; layDown=()=>{ viewW=844; viewH=390; document.body.style.width='844px'; document.body.style.height='390px'; document.body.style.transform='translate(0,0)'; }; touch=true; for(const [k,v] of [['--sl',47],['--sr',47],['--sb',21]]) R.style.setProperty(k,v+'px'); resize();
let hid=0; const d=cv.width/viewW; for(const l of LEVELS.slice(0,40)){ wall=l; setLean(l); fit(l); if(close.z>1) for(const h of l.holds) if(h[0]!=='w'){ const q=project(h[1],h[2]),x=(q.x*scale+ox)/d*close.z+close.x; if(x<47||x>797) hid++; } } ok('no hold under the camera cutout',!hid,hid);
load(LEVELS[0]); draw(); const box=q=>$(q).getBoundingClientRect(); ok('nor any button',box('tag').left>=47&&['tap','leap','zoom'].every(q=>box(q).right<=797)&&box('leap').bottom<=369,[box('tag').left,box('leap').right]);
}catch(e){out.push('ERROR '+e.stack)}
document.body.innerHTML='<pre>'+out.join('\n')+'</pre>';
