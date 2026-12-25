#!/usr/bin/env node
/* Compares what real climbers said with the game's own grades.
     node tools/compare-grades.js answers.txt [more.txt ...]
   In the Google Form, open Responses, then the spreadsheet, and download it as CSV. Texts people sent you themselves can go in a file too, one after the other.
   Someone who sent more than once counts once, with their last answers. Nothing is changed: it only prints what it finds. */
const fs=require('fs'),path=require('path'),files=process.argv.slice(2); if(!files.length){ console.log('Usage: node tools/compare-grades.js answers.txt [more.txt ...]'); process.exit(1); }
const page=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8'),{PANEL,panelWall}=new Function(page.slice(page.indexOf("'use strict'"),page.indexOf('/* ============ RAGDOLL'))+';return {PANEL,panelWall};')();
const people=[]; for(const line of files.map(f=>fs.readFileSync(f,'utf8')).join('\n').split(/\r?\n/)){
  const head=line.match(/Chalk Up grades, set (\w+), climbs (.+?)(?:, id (\w+))?\s*$/); if(head){ people.push({set:head[1],me:head[2],id:head[3],a:{}}); continue; }
  const m=line.match(/^\W*(\d+): (\?|V(\d+)\+?), (not )?topped, (\d+) tr/); if(m&&people.length) people[people.length-1].a[m[1]]={g:m[2]==='?'?null:+m[3],top:!m[4],tries:+m[5]}; }
const old=people.filter(p=>p.set!==PANEL.set),now=people.filter((p,i)=>p.set===PANEL.set&&!(p.id&&people.some((q,j)=>j>i&&q.id===p.id))); if(old.length) console.log(`Left out ${old.length} for another set of walls.`);
if(!now.length){ console.log('No answers found.'); process.exit(1); }
const mean=v=>v.reduce((a,b)=>a+b,0)/v.length,mid=v=>{ const s=[...v].sort((a,b)=>a-b),n=s.length; return n%2?s[n>>1]:(s[n/2-1]+s[n/2])/2; },sign=x=>(x>0?'+':'')+x.toFixed(1),rows=[];
console.log(`${now.length} ${now.length===1?'person':'people'}: ${now.map(p=>p.me).join('; ')}\n`); console.log('wall  game  people  apart  spread  answers  topped  lean  hardest part');
PANEL.walls.forEach((_,n)=>{ const l=panelWall(n),A=now.map(p=>p.a[n+1]).filter(Boolean),G=A.map(a=>a.g).filter(g=>g!==null); if(!G.length) return; const m=mid(G),d=m-l.v; rows.push({l,d});
  console.log([String(n+1).padStart(4),l.v.toFixed(1).padStart(6),m.toFixed(1).padStart(8),sign(d).padStart(7),`${Math.min(...G)}-${Math.max(...G)}`.padStart(8),String(G.length).padStart(9),`${A.filter(a=>a.top).length}/${A.length}`.padStart(8),String(Math.round(l.steep*50)).padStart(6)].join('')+'  '+l.why); });
const part=(name,f)=>{ const v=rows.filter(f).map(r=>r.d); if(v.length) console.log(`  ${name.padEnd(28)} ${sign(mean(v))}  (${v.length} walls)`); };
console.log('\nHow far people are from the game on average. Plus: harder than the game says. Minus: easier.');
part('all',()=>true); part('slabs',r=>r.l.steep<0); part('up to 10 degrees over',r=>r.l.steep>=0&&r.l.steep<=.2); part('steeper',r=>r.l.steep>.2);
part('easy (under V1.5)',r=>r.l.v<1.5); part('middle',r=>r.l.v>=1.5&&r.l.v<=4.5); part('hard (over V4.5)',r=>r.l.v>4.5); part('tiring',r=>r.l.left<.4); part('not tiring',r=>r.l.left>=.75);
console.log(`\nWithin one grade: ${rows.filter(r=>Math.abs(r.d)<=1).length} of ${rows.length} walls.`+(now.length<5?' Fewer than five people: too few to tune on.':''));
