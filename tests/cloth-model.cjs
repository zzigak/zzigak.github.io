const assert=require('node:assert/strict');
const Model=require('../js/cloth-model.js');
function valid(model,label) {
  const s=model.lastMetrics;
  assert.ok(s.finite,label+': finite geometry');
  assert.equal(s.invalidSteps,0,label+': no numerical recovery/reset');
  assert.ok(s.maxStretch<=1.17,label+': no explosive stretch '+s.maxStretch);
  assert.ok(s.minHeight>=model.floor-1e-6,label+': floor contact');
  assert.ok(s.maxHeight<2,label+': bounded vertical motion '+s.maxHeight);
  return s;
}
// Free-fall and translations exercise the real solver independently of the UI.
const free=new Model({columns:7,rows:7});
for(let i=0;i<free.count;i++)free.positions[i*3+1]=1;
for(let i=0;i<6;i++)free.step();
assert.ok(Math.abs(free.positions[1]-(1-.5*9.81*.1*.1))<.004,'gravity uses physical time');
const translated=new Model({columns:7,rows:7,gravity:0});
for(let i=0;i<translated.count;i++){
 translated.positions[i*3]+=30;translated.positions[i*3+1]=2;translated.positions[i*3+2]-=20;
 translated.velocities[i*3]=1;
}
for(let i=0;i<10;i++)translated.step();
assert.ok(translated.lastMetrics.maxStretch<1.001,'rigid translation preserves rest lengths');
assert.ok(translated.positions[0]>28.5,'the photo viewport is not a physical wall');
assert.ok(Math.abs(translated.positions[1]-2)<1e-5,'zero gravity does not accelerate the cloth');
// Regression: the old implementation exceeded 2.36x rest length in cycle 9.
const model=new Model({bendingCompliance:6e-4});let frames=0,peakStretch=0,peakHeight=0;
for(const pose of ['flat','fold']) {
 model.setPose(pose);
 for(let cycle=0;cycle<12;cycle++) {
  const corner=[model.columns-1,model.count-1,0,model.count-model.columns][cycle%4];
  model.grabParticle(corner,[cycle%2?-1.48:1.48,.55,cycle%3?-1.48:1.48]);
  for(let frame=0;frame<32;frame++) {
   if(frame===10||frame===20)model.moveGrab([frame===10?-1.48:1.48,.65,frame===10?1.48:-1.48]);
   model.step();frames++;const s=valid(model,`${pose}/${cycle}/${frame}`);
   peakStretch=Math.max(peakStretch,s.maxStretch);peakHeight=Math.max(peakHeight,s.maxHeight);
  }
  model.releaseGrab();for(let i=0;i<12;i++){model.step();frames++;valid(model,'release');}
 }
}
const positionBuffer=model.positions;
// A finite but frozen simulation is not a fix: the grip must remain responsive.
const probe=model.count-1,k=probe*3,from=Array.from(model.positions.slice(k,k+3));
const target=[from[0]-.35,from[1]+.4,from[2]-.25],distance=()=>Math.hypot(...target.map((x,a)=>x-model.positions[k+a]));
const before=distance();model.grabParticle(probe,target);for(let i=0;i<30;i++)model.step();
assert.ok(distance()<before*.7,'the cloth still responds after repeated folding');model.releaseGrab();
for(const [w,h] of [[3,3],[3.6,2.76],[2.56,2.8]]) {
 model.resize(w,h);assert.equal(model.positions,positionBuffer,'image changes preserve the renderer buffer');
 model.step();valid(model,'image resize');
 assert.ok(model.velocities.every(Number.isFinite));
}
console.log(JSON.stringify({passed:['free fall','rigid translation','repeated corner folds','sudden drag reversal','release','both starting poses','image aspect changes'],frames,peakStretch,peakHeight,invalidSteps:model.invalidSteps,trustTruncations:model.trustTruncations}));
