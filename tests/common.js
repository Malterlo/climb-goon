// Added before every page test: ok() records a result, G is a pretend controller, tap() and B() press its buttons.
const out=[],ok=(n,c,x='')=>out.push((c?'PASS ':'FAIL ')+n+' '+x);
window.onerror=(m,u,l)=>{out.push('ERROR '+m+' '+l)};
const G={index:0,connected:true,mapping:'standard',axes:[0,0,0,0],buttons:[...Array(17)].map(()=>({value:0,pressed:false}))};
let gone=false; navigator.getGamepads=()=>gone?[null]:[null,G];
const B=(n,v)=>{G.buttons[n]={value:v,pressed:v>0}}, run=n=>{for(let i=0;i<n;i++){pollPad(); if(!paused){tick(1/120);tick(1/120);}}}, tap=n=>{B(n,1);run(1);B(n,0);run(1)};
