const assert=require('node:assert/strict');
const Contact=require('../js/cloth-contact.js');
function vertexFace(start,end){
 const solver=new Contact([0,1,2],0,.035);
 const old=new Float32Array([-1,0,-1,1,0,-1,0,0,1,.1,start,.1]);
 const p=old.slice();p[10]=end;
 const count=solver.build(p,old);assert.ok(count>0,'surface crossing/contact found');
 for(let j=0;j<12;j++)solver.solve(p,new Float32Array([0,0,0,1]));
 assert.ok(p[10]>=.03499,`vertex stays above face: ${start} -> ${end}, result ${p[10]}`);
 assert.deepEqual(Array.from(p.slice(0,9)),Array.from(old.slice(0,9)),'pinned triangle stays fixed');
}
vertexFace(.2,-.2); // crosses entirely between frames
vertexFace(.02,.008); // within the thickness shell
vertexFace(.02,0); // lands exactly on the face
const solver=new Contact([],0,.035);solver.edges=[[0,1],[2,3]];
const old=new Float32Array([-1,0,0,1,0,0,0,.2,-1,0,.2,1]);
const p=old.slice();p[7]=p[10]=-.2;
assert.ok(solver.build(p,old)>0,'crossing edges found without any colliding vertices');
for(let j=0;j<12;j++)solver.solve(p,new Float32Array([0,0,1,1]));
assert.ok(p[7]>.03499&&p[10]>.03499,'crossed edges return to their original side');
const near=new Contact([0,1,2],0,.035),flat=new Float32Array([-1,0,-1,1,0,-1,0,0,1,2,0,2]);
assert.equal(near.build(flat,flat),0,'distant coplanar points are not false contacts');
const landed=old.slice();landed[7]=landed[10]=0;
solver.build(landed,old);
for(let j=0;j<12;j++)solver.solve(landed,new Float32Array([0,0,1,1]));
assert.ok(landed[7]>.03499&&landed[10]>.03499,'edges exactly touching keep the approach side');
const movingFace=new Contact([0,1,2],0,.035);
const oldFace=new Float32Array([-1,0,-1,1,0,-1,0,0,1,.1,.1,.1]);
const newFace=oldFace.slice();newFace[1]=newFace[4]=newFace[7]=.2;
movingFace.build(newFace,oldFace);
for(let j=0;j<12;j++)movingFace.solve(newFace,new Float32Array([0,0,0,1]));
assert.ok(newFace[10]>.23499,'a moving face cannot tunnel through a stationary vertex');
console.log('Passed: face tunneling, near-face contact, coplanar contact, edge tunneling, fixed masses, false-positive rejection.');
