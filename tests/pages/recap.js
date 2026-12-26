// expects 12
try{ finders.length=0; pollPad=()=>{}; small=()=>true; let W0=844,H0=390; layDown=()=>{ viewW=W0; viewH=H0; document.body.style.cssText=`width:${W0}px;height:${H0}px;transform:translate(0,0)`; }; touch=true; const c=$('card'),box=q=>$(q).getBoundingClientRect();
const wide=()=>[...c.querySelectorAll('small,h2,p,dl>div,li')].every(e=>e.scrollWidth<=e.clientWidth+1&&e.getBoundingClientRect().right<=box('card').right-8);
for(const [w,h] of [[844,390],[667,375],[568,320]]){ W0=w; H0=h; resize(); mode='play'; words('',''); $('shelf').hidden=true; fadeFn=null; fade=0; fadeDir=-1; attempts=1; load(JSON.parse(JSON.stringify(LEVELS[1]))); wall.why='a long reach to the small sloping edge'; wall.steep=.8; wall.needs=Object.keys(MOVE_NAMES).slice(0,2); Object.keys(RATING).forEach(k=>tally[k]=12); mode='won'; startParty(); sendCard(); c.style.animation='none';
  const r=box('card'); ok(w+': the whole recap is on the screen',r.top>=0&&r.bottom<=h&&r.left>=0&&r.right<=w&&c.scrollHeight<=c.clientHeight+1,[r.top,r.bottom,c.scrollHeight,c.clientHeight]); ok(w+': nothing is cut off sideways',wide()); ok(w+': it says a tap goes on',/Tap to go on/.test(c.textContent));
  party=null; totals={walls:8,flashes:3,attempts:21,time:754,skips:2}; ending(); const a=box('words'),b=box('card'); ok(w+': the closing words stay clear of the card',a.right<=b.left&&a.top>=0&&a.bottom<=h&&b.bottom<=h,[a.right,b.left,a.bottom]); }
}catch(e){out.push('ERROR '+e.stack)}
document.body.innerHTML='<pre>'+out.join('\n')+'</pre>';
