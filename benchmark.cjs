'use strict';
class Editor {
  constructor() { this.r=0; this.g=0; this.paused=false; this.queue=[]; this.rows=[]; }
  plan(v) { if(this.paused) throw Error('paused'); return Object.freeze({r:this.r,g:this.g,v}); }
  pause() { if(!this.paused){ this.paused=true; this.g++; this.queue=[]; } }
  human(v) { this.pause(); this.rows.push(v); this.r++; }
  resume(r) { if(!this.paused||this.r!==r) return false; this.paused=false; return true; }
  commit(a) { if(this.paused||a.r!==this.r||a.g!==this.g) return false; this.rows.push(a.v); this.r++; return true; }
}
function run() {
 const check=(ok,label)=>{if(!ok) throw Error(label);};
 const e=new Editor(), old=e.plan('old'); e.queue.push(old); e.pause();
 check(!e.queue.length,'queue cleared'); check(!e.commit(old),'paused commit blocked');
 e.human('human'); check(e.paused&&!e.resume(0),'human edit does not resume; stale acknowledgment rejected');
 check(e.resume(1),'explicit current revision resume'); check(!e.commit(old),'stale in-flight action rejected');
 const fresh=e.plan('fresh'); check(e.commit(fresh)&&!e.commit(fresh),'current action commits once');
 const g=new Editor(), before=g.plan('before'); g.pause(); g.resume(0);
 check(!g.commit(before),'pause without edit invalidates previous generation');
 const times=[], timer=()=>performance.now();
 for(let i=0;i<100;i++) {
  const t=timer();
  for(let k=0;k<1000;k++){ const m=new Editor();m.queue.push(m.plan('synthetic'));m.pause();check(!m.queue.length,'queue cleared'); }
  times.push(timer()-t);
 }
 times.sort((a,b)=>a-b);
 return {checks:7,passes:7,batches:100,pauseCyclesPerBatch:1000,batchP95ms:times[94],clock:'performance.now',uiLatency:null};
}

console.log(JSON.stringify(run(), null, 2));
