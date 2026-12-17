const assert=require('node:assert/strict');
const Model=require('../js/cloth-model.js');
function curvature(compliance) {
  const model=new Model({columns:13,rows:11,gravity:0,bendingCompliance:compliance});
  // An initially curved, unstretched sheet with no gravity or applied loads.
  for(let z=0;z<model.rows;z++)for(let x=0;x<model.columns;x++) {
    const k=(z*model.columns+x)*3,u=(x/(model.columns-1)-.5)*model.width;
    model.positions[k]=1.3*Math.sin(u/1.3);
    model.positions[k+1]=1+1.3*(1-Math.cos(u/1.3));
  }
  for(let i=0;i<30;i++)model.step();
  let bend=0;const row=Math.floor(model.rows/2);
  for(let x=1;x<model.columns-1;x++) {
    const k=(row*model.columns+x)*3;
    bend+=Math.hypot(...[0,1,2].map(a=>model.positions[k-3+a]-2*model.positions[k+a]+model.positions[k+3+a]));
  }
  assert.equal(model.invalidSteps,0);
  assert.ok(model.lastMetrics.maxStretch<1.002,'softer bending preserves the sheet lengths');
  return bend;
}
const original=curvature(3e-4),soft=curvature(6e-4);
assert.ok(soft>original*1.01,'the softer portrait exerts less force to flatten a fold');
console.log(JSON.stringify({originalCurvature:original,softCurvature:soft,passed:'supple bending with unchanged stretch resistance'}));
