const test=require('node:test');const assert=require('node:assert/strict');const vm=require('node:vm');const fs=require('node:fs');
function simulate(catchIt){
  let t=0,seq=0,jobs=new Map(),records,score;
  const schedule=(cb,ms)=>{jobs.set(++seq,{cb,at:t+ms});return seq};
  const ctx={Math,performance:{now:()=>t},setTimeout:schedule,clearTimeout:id=>jobs.delete(id),requestAnimationFrame:cb=>schedule(()=>cb(t),16),cancelAnimationFrame:id=>jobs.delete(id)};
  vm.createContext(ctx);vm.runInContext(fs.readFileSync(__dirname+'/../src/catch.js','utf8')+'\nthis.engine=CatchGame',ctx);
  let game=ctx.engine.create({countdown(){},ready(){},drop(i){if(catchIt)schedule(()=>game.press(i),40);},move(){},wrongTap(){},resolved(){},gameOver(){},result(s,r){score=s;records=r;}},false);
  game.start();let runs=0;
  while(jobs.size&&runs++<5000){let [id,job]=[...jobs].sort((a,b)=>a[1].at-b[1].at)[0];jobs.delete(id);t=job.at;job.cb();}
  assert.ok(runs<5000);return {score,records};
}
test('existing gameplay 5 catches returns 500 points',()=>{let {score,records}=simulate(true);assert.equal(score,500);assert.equal(records.length,5);});
test('existing gameplay 5 misses returns zero and all records',()=>{let {score,records}=simulate(false);assert.equal(score,0);assert.equal(records.length,5);assert.ok(records.every(r=>r.ms===null));});
