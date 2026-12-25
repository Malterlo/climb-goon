// expects 19
try{
 run(40); const g=grade; tap(15); ok('dpad grade',grade===g+1); tap(14); ok('dpad back',grade===g);
 ready[grade+'.0']=LEVELS[0]; tap(0); delete asked[grade+'.0']; run(60); ok('A starts',mode==='play',mode);
 load(LEVELS[0]); run(30);
 const x=sim.b.x; G.axes[0]=-1; run(20); G.axes[0]=0; ok('left stick hips',sim.b.x<x-5,(sim.b.x-x).toFixed(1)); load(LEVELS[0]); run(30);
 B(6,.3); run(5); ok('light trigger ignored',sim.drag===-1); B(6,1); run(5); ok('LT = left foot, still on',sim.drag===2&&sim.limbs[2].mode==='on'); B(6,.4); run(1); ok('hysteresis',padLimb===2); B(6,0); run(2); ok('released on hold',sim.limbs[2].hold===LEVELS[0].start[2]&&sim.drag===-1);
 for(const [b,i] of [[4,0],[5,1],[7,3]]){B(b,1);run(2);ok('button '+b,sim.drag===i);B(b,0);run(2);}
 B(9,1);run(1);B(9,0);ok('start pauses',paused);run(1);tap(13);ok('menu down',document.activeElement===menu[1]);tap(1);ok('B resumes',!paused); load(LEVELS[0]); run(30); G.axes[0]=1; run(150); { const f=taut; tap(1); ok('B lets the stretched foot go',f>=2&&sim.limbs[f].mode!=='on',f); } G.axes[0]=0; load(LEVELS[0]); run(20);
 // plays every spare level: sticks steered with aiming error
 for(const err of [0,.35,-.35]) for(let L=PART;L<PART+1;L++){
  load(LEVELS[L]); run(20); let n=0,t=0,bad=0; const bt=[4,5,6,7];
  for(const [i,k] of LEVELS[L].beta){ let done=false; for(let tr=0;tr<4&&!done&&sim.state==='climb';tr++){
    const goal=planHips(sim.lv,sim.limbs.map(m=>m.mode==='on'?m.hold:null),i,k)||sim.b;
    const steer=()=>{const b=sim.b;G.axes[0]=clamp((goal.x-b.x)*.03-b.vx*.004,-1,1);G.axes[1]=clamp((goal.y-b.y)*.03-b.vy*.004-.08,-1,1)};
    for(let q=0;q<50;q++){steer();run(1)}
    B(bt[i],1); for(let q=0;q<90;q++){steer(); const h=sim.holds[k],dx=h.x-sim.cur.x,dy=h.y-sim.cur.y,d=Math.hypot(dx,dy); if(padLimb===i&&d<25)break; const a=Math.atan2(dy,dx)+err; G.axes[2]=Math.cos(a);G.axes[3]=Math.sin(a);run(1);draw()}
    G.axes[2]=G.axes[3]=0; run(12); B(bt[i],0); run(2); done=sim.limbs[i].hold===k; if(!done)bad++; }
    if(done)n++; else break; }
  for(let q=0;q<80&&mode==='play';q++)run(1);
  ok('level '+L+' err '+err,n===LEVELS[L].beta.length,n+'/'+LEVELS[L].beta.length+' missed '+bad+' '+sim.state+' '+sim.reason); G.axes.fill(0); mode='play'; fadeFn=null; fade=0; fadeDir=-1;
 }
 load(LEVELS[0]); run(10); gone=true; pollPad(); ok('unplug pauses',paused); draw();
}catch(e){out.push('ERROR '+e.stack)}
document.body.innerHTML='<pre>'+out.join('\n')+'</pre>';
