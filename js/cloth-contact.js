/* Surface contacts for the local cloth solver. Swept broad phase, vertex/face
   and edge/edge proximity, and continuous crossing tests. No dependencies. */
(function (root) {
  'use strict';
  const dot = (a,b) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const sub = (a,b) => [a[0]-b[0],a[1]-b[1],a[2]-b[2]];
  const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const length = a => Math.sqrt(dot(a,a));
  const point = (p,i) => [p[i*3],p[i*3+1],p[i*3+2]];
  const clamp = x => Math.max(0,Math.min(1,x));
  function normal(a,b,c) {
    const n=cross(sub(b,a),sub(c,a)), d=length(n);
    return d>1e-10 ? n.map(x=>x/d) : null;
  }
  function barycentric(p,a,b,c) {
    const v0=sub(b,a),v1=sub(c,a),v2=sub(p,a);
    const aa=dot(v0,v0),ab=dot(v0,v1),bb=dot(v1,v1),ap=dot(v0,v2),bp=dot(v1,v2);
    const denominator=aa*bb-ab*ab;
    if(denominator<1e-14)return null;
    const v=(bb*ap-ab*bp)/denominator,w=(aa*bp-ab*ap)/denominator;
    return [1-v-w,v,w];
  }
  function closestTriangle(p,a,b,c) {
    // Closest point including the triangle's edges and vertices.
    const ab=sub(b,a),ac=sub(c,a),ap=sub(p,a),d1=dot(ab,ap),d2=dot(ac,ap);
    if(d1<=0&&d2<=0)return [1,0,0];
    const bp=sub(p,b),d3=dot(ab,bp),d4=dot(ac,bp);
    if(d3>=0&&d4<=d3)return [0,1,0];
    const vc=d1*d4-d3*d2;
    if(vc<=0&&d1>=0&&d3<=0){const v=d1/(d1-d3);return [1-v,v,0];}
    const cp=sub(p,c),d5=dot(ab,cp),d6=dot(ac,cp);
    if(d6>=0&&d5<=d6)return [0,0,1];
    const vb=d5*d2-d1*d6;
    if(vb<=0&&d2>=0&&d6<=0){const w=d2/(d2-d6);return [1-w,0,w];}
    const va=d3*d6-d5*d4;
    if(va<=0&&(d4-d3)>=0&&(d5-d6)>=0){const w=(d4-d3)/((d4-d3)+(d5-d6));return [0,1-w,w];}
    const total=va+vb+vc;
    if(Math.abs(total)<1e-18)return [1,0,0];
    const v=vb/total,w=vc/total;return [1-v-w,v,w];
  }
  const weighted = (a,b,c,w) => [a[0]*w[0]+b[0]*w[1]+c[0]*w[2],a[1]*w[0]+b[1]*w[1]+c[1]*w[2],a[2]*w[0]+b[2]*w[1]+c[2]*w[2]];
  function closestEdges(a,b,c,d) {
    const u=sub(b,a),v=sub(d,c),w=sub(a,c),aa=dot(u,u),bb=dot(u,v),cc=dot(v,v),dd=dot(u,w),ee=dot(v,w);
    if(aa<1e-14||cc<1e-14)return [0,0];
    const den=aa*cc-bb*bb;
    let s=den>1e-14?clamp((bb*ee-cc*dd)/den):0;
    let t=(bb*s+ee)/cc;
    if(t<0){t=0;s=clamp(-dd/aa);}else if(t>1){t=1;s=clamp((bb-dd)/aa);}
    return [s,t];
  }
  const mix = (a,b,t) => a.map((v,i)=>v+(b[i]-v)*t);
  const volume = p => dot(sub(p[0],p[1]),cross(sub(p[2],p[1]),sub(p[3],p[1])));
  function crossing(old,current) {
    // Moving faces/edges give a cubic signed volume. Sample brackets, then
    // bisect the first valid crossing instead of testing only the endpoint.
    let lo=0,va=volume(old);
    for(let sample=1;sample<=4;sample++) {
      const hi=sample/4,at=current.map((p,i)=>mix(old[i],p,hi)),vb=volume(at);
      if(Math.abs(vb)<1e-12&&Math.abs(va)>1e-12)return at;
      if(va*vb<0) {
        let l=lo,r=hi,v=va;
        for(let j=0;j<12;j++) {
          const t=(l+r)/2,vm=volume(current.map((p,i)=>mix(old[i],p,t)));
          if(v*vm<=0)r=t;else{l=t;v=vm;}
        }
        return current.map((p,i)=>mix(old[i],p,(l+r)/2));
      }
      lo=hi;va=vb;
    }
    return null;
  }
  class ClothContact {
    constructor(triangles, columns, distance=.035, {maxCorrection=Infinity}={}) {
      this.triangles=triangles;this.columns=columns;this.distance=distance;this.contacts=[];
      this.maxCorrection=maxCorrection;
      const unique=new Map();
      for(let i=0;i<triangles.length;i+=3)for(const [a,b] of [[triangles[i],triangles[i+1]],[triangles[i+1],triangles[i+2]],[triangles[i+2],triangles[i]]]) {
        const lo=Math.min(a,b),hi=Math.max(a,b);unique.set(`${lo},${hi}`,[lo,hi]);
      }
      this.edges=[...unique.values()];
    }
    adjacent(a,b) {
      if(!this.columns)return a===b;
      return Math.abs(a%this.columns-b%this.columns)<=1&&Math.abs(Math.floor(a/this.columns)-Math.floor(b/this.columns))<=1;
    }
    bounds(ids,p,old,margin) {
      const box=[Infinity,Infinity,Infinity,-Infinity,-Infinity,-Infinity];
      for(const i of ids)for(let axis=0;axis<3;axis++) {
        box[axis]=Math.min(box[axis],p[i*3+axis],old[i*3+axis]);
        box[axis+3]=Math.max(box[axis+3],p[i*3+axis],old[i*3+axis]);
      }
      for(let a=0;a<3;a++){box[a]-=margin;box[a+3]+=margin;}
      return box;
    }
    cells(box,fn) {
      const cell=.24;
      for(let x=Math.floor(box[0]/cell);x<=Math.floor(box[3]/cell);x++)
        for(let y=Math.floor(box[1]/cell);y<=Math.floor(box[4]/cell);y++)
          for(let z=Math.floor(box[2]/cell);z<=Math.floor(box[5]/cell);z++)fn((x+64)*16384+(y+64)*128+z+64);
    }
    build(p,old) {
      const h=this.distance,grid=new Map(),tri=this.triangles;
      const overlaps=(a,b)=>a[0]<=b[3]&&a[3]>=b[0]&&a[1]<=b[4]&&a[4]>=b[1]&&a[2]<=b[5]&&a[5]>=b[2];
      const triangleBounds=[];
      this.contacts.length=0;
      for(let t=0;t<tri.length;t+=3) {
        const box=this.bounds([tri[t],tri[t+1],tri[t+2]],p,old,h);triangleBounds[t/3]=box;
        this.cells(box,key=>{
          if(!grid.has(key))grid.set(key,[]);grid.get(key).push(t);
        });
      }
      const visited=new Int32Array(tri.length/3).fill(-1);
      for(let i=0;i<p.length/3;i++) {
        const vertex=point(p,i),oldVertex=point(old,i);
        const box=this.bounds([i],p,old,0);
        this.cells(box,key=>{
          for(const t of grid.get(key)||[]) {
            if(visited[t/3]===i)continue;visited[t/3]=i;
            if(!overlaps(box,triangleBounds[t/3]))continue;
            const ids=[tri[t],tri[t+1],tri[t+2]];
            if(ids.some(j=>this.adjacent(i,j)))continue;
            const current=[vertex,...ids.map(j=>point(p,j))];
            const n=normal(current[1],current[2],current[3]);if(!n)continue;
            const w=closestTriangle(...current),q=weighted(current[1],current[2],current[3],w);
            const delta=sub(vertex,q),d=length(delta);
            const oldPoints=[oldVertex,...ids.map(j=>point(old,j))];
            const n0=normal(oldPoints[1],oldPoints[2],oldPoints[3]);
            const sign0=n0?Math.sign(dot(sub(oldVertex,oldPoints[1]),n0)):0;
            const sign1=Math.sign(dot(sub(vertex,current[1]),n));
            let weights=w,direction=d>1e-8?delta.map(x=>x/d):n;
            if(sign0&&sign0!==sign1) {
              const hit=crossing(oldPoints,current);
              if(hit) {
                const b=barycentric(...hit);
                if(b&&b.every(x=>x>=-1e-4)) {
                  weights=b;direction=n.map(x=>x*sign0);
                  this.contacts.push({ids:[i,...ids],weights:[1,...weights.map(x=>-x)],normal:direction,swept:true,lambda:0});
                  continue;
                }
              }
            }
            if(d<h) {
              if(sign0&&sign0!==sign1&&w.every(x=>x>.001))direction=n.map(x=>x*sign0);
              this.contacts.push({ids:[i,...ids],weights:[1,...weights.map(x=>-x)],normal:direction,lambda:0});
            }
          }
        });
      }
      grid.clear();
      const edges=this.edges,edgeBounds=[];
      for(let e=0;e<edges.length;e++) {
        const ids=edges[e],box=this.bounds(ids,p,old,h/2),seen=new Set();
        edgeBounds[e]=box;
        this.cells(box,key=>{
          for(const other of grid.get(key)||[]) {
            if(seen.has(other))continue;seen.add(other);
            if(!overlaps(box,edgeBounds[other]))continue;
            const second=edges[other];
            if(ids.some(a=>second.some(b=>this.adjacent(a,b))))continue;
            const all=[...ids,...second],cur=all.map(j=>point(p,j)),past=all.map(j=>point(old,j));
            let [s,t]=closestEdges(...cur),a=mix(cur[0],cur[1],s),b=mix(cur[2],cur[3],t);
            let delta=sub(a,b),d=length(delta),direction=d>1e-9?delta.map(x=>x/d):normal(cur[0],cur[1],cur[2]);
            if(d<=1e-9) {
              const before=sub(mix(past[0],past[1],s),mix(past[2],past[3],t)),size=length(before);
              if(size>1e-9)direction=before.map(x=>x/size);
            }
            const v0=volume(past),v1=volume(cur);
            if(v0*v1<0) {
              const hit=crossing(past,cur);
              if(hit) {
                const st=closestEdges(...hit),ha=mix(hit[0],hit[1],st[0]),hb=mix(hit[2],hit[3],st[1]);
                if(length(sub(ha,hb))<.0002) {
                  s=st[0];t=st[1];
                  direction=cross(sub(cur[1],cur[0]),sub(cur[3],cur[2]));
                  const size=length(direction);
                  if(size>1e-9) {
                    direction=direction.map(x=>x/size);
                    const oldDelta=sub(mix(past[0],past[1],s),mix(past[2],past[3],t));
                    if(dot(direction,oldDelta)<0)direction=direction.map(x=>-x);
                    d=0;
                  }
                }
              }
            }
            // Endpoint contacts are already covered by vertex/face constraints.
            if(d<h&&direction&&s>.015&&s<.985&&t>.015&&t<.985)this.contacts.push({ids:all,weights:[1-s,s,-(1-t),-t],normal:direction,swept:v0*v1<0,lambda:0});
          }
        });
        this.cells(box,key=>{if(!grid.has(key))grid.set(key,[]);grid.get(key).push(e);});
      }
      return this.contacts.length;
    }
    solve(p,mass,relaxation=.9) {
      let deepest=0;
      for(const c of this.contacts) {
        let separation=0,denominator=0,maxWeight=0;
        const delta=[0,0,0];
        for(let j=0;j<4;j++) {
          const k=c.ids[j]*3,w=c.weights[j];
          for(let axis=0;axis<3;axis++)delta[axis]+=w*p[k+axis];
          separation+=w*(p[k]*c.normal[0]+p[k+1]*c.normal[1]+p[k+2]*c.normal[2]);
          denominator+=mass[c.ids[j]]*w*w;
          maxWeight=Math.max(maxWeight,mass[c.ids[j]]*Math.abs(w));
        }
        const distance=length(delta);
        // A contact is local to the features that generated it. Reusing its
        // tangent plane as an infinite wall is a source of explosive impulses.
        if(!c.swept&&distance>this.distance*3){c.lambda=0;continue;}
        if(!c.swept&&distance>1e-9&&dot(delta,c.normal)>0) {
          c.normal=delta.map(x=>x/distance);separation=distance;
        }
        const penetration=this.distance-separation;
        if(penetration<=0||denominator<1e-10)continue;
        deepest=Math.max(deepest,penetration);
        const correction=Math.min(penetration*relaxation/denominator,this.maxCorrection/Math.max(maxWeight,1e-12));
        c.lambda+=correction;
        for(let j=0;j<4;j++)for(let axis=0;axis<3;axis++)p[c.ids[j]*3+axis]+=correction*mass[c.ids[j]]*c.weights[j]*c.normal[axis];
      }
      return deepest;
    }
  }
  if(typeof module!=='undefined'&&module.exports)module.exports=ClothContact;
  else root.ClothContact=ClothContact;
})(typeof globalThis!=='undefined'?globalThis:this);
