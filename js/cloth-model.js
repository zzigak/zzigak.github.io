/* Independent CPU cloth model. XPBD (Macklin et al., 2016), small substeps
   (Macklin et al., 2019), and Müller's opposite-vertex bending approximation.
   References and limits are documented in CLOTH-NOTES.md. */
(function(root){
  'use strict';
  const Contact=typeof module!=='undefined'&&module.exports?require('./cloth-contact.js'):root.ClothContact;
  class ClothModel {
    constructor({columns=25,rows=21,width=3,height=3,gravity=9.81,substeps=16,bendingCompliance=3e-4}={}) {
      this.columns=columns;this.rows=rows;this.count=columns*rows;
      this.positions=new Float32Array(this.count*3);
      this.previous=new Float32Array(this.count*3);
      this.velocities=new Float32Array(this.count*3);
      this.invMass=new Float32Array(this.count).fill(1);
      this.frameStart=new Float32Array(this.count*3);
      this.substeps=substeps;this.gravity=gravity;this.floor=.025;this.grab=null;
      this.bendingCompliance=bendingCompliance;
      this.constraints=[];this.trustTruncations=0;this.invalidSteps=0;
      const triangles=[];
      for(let z=0;z<rows-1;z++)for(let x=0;x<columns-1;x++) {
        const i=z*columns+x;triangles.push(i,i+columns,i+1,i+1,i+columns,i+columns+1);
      }
      this.triangles=new Uint16Array(triangles);
      this.contacts=new Contact(this.triangles,columns,.02,{maxCorrection:.006});
      this.resize(width,height);
    }
    resize(width,height) {
      this.width=width;this.height=height;
      this.spacing=Math.min(width/(this.columns-1),height/(this.rows-1));
      this.thickness=Math.min(.02,this.spacing*.16);
      this.floor=this.thickness;
      this.contacts.distance=this.thickness;
      this.contacts.maxCorrection=this.spacing*.035;
      this.constraints.length=0;
      const rest=(a,b)=>Math.hypot((a%this.columns-b%this.columns)*width/(this.columns-1),(Math.floor(a/this.columns)-Math.floor(b/this.columns))*height/(this.rows-1));
      for(let z=0;z<this.rows;z++)for(let x=0;x<this.columns;x++) {
        const a=z*this.columns+x;
        for(const [dx,dz] of [[1,0],[0,1],[1,1],[-1,1]]) {
          if(x+dx<0||x+dx>=this.columns||z+dz>=this.rows)continue;
          const b=(z+dz)*this.columns+x+dx;
          this.constraints.push({a,b,rest:rest(a,b),compliance:dx&&dz?5e-8:1e-9,lambda:0,bend:false});
        }
      }
      const adjacent=new Map();
      for(let t=0;t<this.triangles.length;t+=3) {
        const a=this.triangles[t],b=this.triangles[t+1],c=this.triangles[t+2];
        for(const [i,j,k] of [[a,b,c],[b,c,a],[c,a,b]]) {
          const key=Math.min(i,j)*this.count+Math.max(i,j);
          if(adjacent.has(key)) {
            const opposite=adjacent.get(key);
            this.constraints.push({a:opposite,b:k,rest:rest(opposite,k),compliance:this.bendingCompliance,lambda:0,bend:true});
          } else adjacent.set(key,k);
        }
      }
      this.stretch=this.constraints.filter(c=>!c.bend);
      this.setPose('flat');
    }
    setPose(pose='flat') {
      const p=this.positions,w=this.width,h=this.height;
      this.pose=pose;this.grab=null;this.invMass.fill(1);this.velocities.fill(0);
      this.needsSelfContact=pose!=='flat';
      for(let z=0;z<this.rows;z++)for(let x=0;x<this.columns;x++) {
        const i=(z*this.columns+x)*3,u=x/(this.columns-1),v=z/(this.rows-1),run=(u-.5)*w;
        p[i]=run;p[i+1]=this.floor+.003;p[i+2]=(v-.5)*h;
        if(pose==='fold') {
          const radius=this.spacing*.7;
          if(run>0&&run<Math.PI*radius){p[i]=radius*Math.sin(run/radius);p[i+1]=this.floor+.003+radius*(1-Math.cos(run/radius));}
          else if(run>=Math.PI*radius){p[i]=-(run-Math.PI*radius);p[i+1]=this.floor+.003+2*radius;}
        } else if(pose==='hang') {
          p[i+1]=1.35-v*1.25;p[i+2]=(v-.5)*h*.88;
        }
      }
      if(pose==='hang'){this.invMass[0]=0;this.invMass[this.columns-1]=0;}
      this.previous.set(p);this.contacts.contacts.length=0;
      this.lastMetrics=this.measure();
    }
    grabParticle(index,target) {
      if(!Number.isInteger(index)||index<0||index>=this.count||!this.invMass[index])return;
      const k=index*3;
      this.grab={index,target:Array.from(target),anchor:Array.from(this.positions.subarray(k,k+3)),lambda:[0,0,0]};
      this.needsSelfContact=true;
    }
    moveGrab(target) {
      if(this.grab&&target.every(Number.isFinite))this.grab.target=Array.from(target);
    }
    releaseGrab() {this.grab=null;}
    _distance(c,dt) {
      const p=this.positions,a=c.a*3,b=c.b*3,wa=this.invMass[c.a],wb=this.invMass[c.b],weight=wa+wb;
      if(!weight)return;
      const x=p[a]-p[b],y=p[a+1]-p[b+1],z=p[a+2]-p[b+2],d=Math.sqrt(x*x+y*y+z*z);
      if(d<1e-9)return;
      const alpha=c.compliance/(dt*dt);
      const dl=(-(d-c.rest)-alpha*c.lambda)/(weight+alpha);c.lambda+=dl;
      const s=dl/d;
      p[a]+=x*s*wa;p[a+1]+=y*s*wa;p[a+2]+=z*s*wa;
      p[b]-=x*s*wb;p[b+1]-=y*s*wb;p[b+2]-=z*s*wb;
    }
    _grab(dt) {
      const g=this.grab;if(!g)return;
      const k=g.index*3,w=this.invMass[g.index],alpha=2e-6/(dt*dt);
      for(let axis=0;axis<3;axis++) {
        const dl=(-(this.positions[k+axis]-g.anchor[axis])-alpha*g.lambda[axis])/(w+alpha);
        g.lambda[axis]+=dl;this.positions[k+axis]+=w*dl;
      }
    }
    _floor() {
      for(let i=0;i<this.count;i++)if(this.invMass[i]&&this.positions[i*3+1]<this.floor)this.positions[i*3+1]=this.floor;
    }
    _admissible() {
      const p=this.positions;
      for(let k=0;k<p.length;k++)if(!Number.isFinite(p[k]))return false;
      for(const c of this.stretch) {
        const a=c.a*3,b=c.b*3,d=Math.hypot(p[a]-p[b],p[a+1]-p[b+1],p[a+2]-p[b+2]);
        if(d>c.rest*1.25||d<c.rest*.1)return false;
      }
      return true;
    }
    _truncate() {
      // A trust region limits an entire coupled solve, not individual coordinates.
      // Backtracking retains the previous feasible shape; it never resets the cloth.
      const p=this.positions,old=this.previous;
      let largest=0;
      for(let i=0;i<this.count;i++)largest=Math.max(largest,Math.hypot(p[i*3]-old[i*3],p[i*3+1]-old[i*3+1],p[i*3+2]-old[i*3+2]));
      let fraction=Math.min(1,this.spacing*.18/Math.max(largest,1e-12));
      if(!Number.isFinite(largest)){p.set(old);this.velocities.fill(0);this.invalidSteps++;return;}
      if(fraction<1)for(let k=0;k<p.length;k++)p[k]=old[k]+(p[k]-old[k])*fraction;
      for(let pass=0;pass<12&&!this._admissible();pass++) {
        for(let k=0;k<p.length;k++)p[k]=(old[k]+p[k])*.5;
        fraction*=.5;
      }
      if(fraction<1)this.trustTruncations++;
    }
    step(frameDt=1/60) {
      const dt=frameDt/this.substeps,p=this.positions,v=this.velocities,old=this.previous;
      this.frameStart.set(p);
      for(let substep=0;substep<this.substeps;substep++) {
        old.set(p);
        for(let i=0;i<this.count;i++) {
          if(!this.invMass[i])continue;
          const k=i*3,damping=Math.exp(-1.4*dt);
          v[k]*=damping;v[k+1]=v[k+1]*damping-this.gravity*dt;v[k+2]*=damping;
          const speed=Math.hypot(v[k],v[k+1],v[k+2]),cap=Math.min(1,3/Math.max(speed,1e-9));
          for(let axis=0;axis<3;axis++)p[k+axis]+=v[k+axis]*cap*dt;
        }
        if(this.grab) {
          const g=this.grab,d=g.target.map((x,i)=>x-g.anchor[i]),size=Math.hypot(...d);
          const advance=Math.min(1,1.8*dt/Math.max(size,1e-9));
          for(let axis=0;axis<3;axis++)g.anchor[axis]+=d[axis]*advance;
          g.lambda.fill(0);
        }
        for(const c of this.constraints)c.lambda=0;
        for(const c of this.contacts.contacts)c.lambda=0;
        // Coupled elasticity/contact iterations: no unconstrained collision tail.
        for(let iteration=0;iteration<2;iteration++) {
          if((substep+iteration)%2)for(let j=this.constraints.length-1;j>=0;j--)this._distance(this.constraints[j],dt);
          else for(const c of this.constraints)this._distance(c,dt);
          this._grab(dt);this._floor();
          if(this.needsSelfContact) {
            if(iteration===0&&substep%2===0)this.contacts.build(p,old);
            this.contacts.solve(p,this.invMass,.8);
          }
          this._floor();
        }
        this._truncate();this._floor();
        for(let i=0;i<this.count;i++) {
          const k=i*3;
          if(!this.invMass[i]){v[k]=v[k+1]=v[k+2]=0;continue;}
          for(let axis=0;axis<3;axis++)v[k+axis]=(p[k+axis]-old[k+axis])/dt;
        }
        // Dissipate unresolved axial strain rates, preserving rigid motion and
        // transverse folding. This damps constraint impulses rather than pinning
        // the whole cloth or changing its rest shape.
        const damping=1-Math.exp(-60*dt);
        for(const c of this.stretch) {
          const a=c.a*3,b=c.b*3,wa=this.invMass[c.a],wb=this.invMass[c.b],weight=wa+wb;
          if(!weight)continue;
          const dx=p[a]-p[b],dy=p[a+1]-p[b+1],dz=p[a+2]-p[b+2],d2=dx*dx+dy*dy+dz*dz;
          if(d2<1e-14)continue;
          const impulse=-((v[a]-v[b])*dx+(v[a+1]-v[b+1])*dy+(v[a+2]-v[b+2])*dz)*damping/(weight*d2);
          v[a]+=wa*impulse*dx;v[a+1]+=wa*impulse*dy;v[a+2]+=wa*impulse*dz;
          v[b]-=wb*impulse*dx;v[b+1]-=wb*impulse*dy;v[b+2]-=wb*impulse*dz;
        }
        for(let i=0;i<this.count;i++) {
          const k=i*3;
          if(!this.invMass[i])continue;
          if(p[k+1]<=this.floor+1e-5) {
            // Coulomb friction uses the normal impulse from removing downward speed.
            const normalImpulse=Math.max(0,-v[k+1])+this.gravity*dt;
            const tangentSpeed=Math.hypot(v[k],v[k+2]);
            const friction=Math.max(0,1-.65*normalImpulse/Math.max(tangentSpeed,1e-9));
            v[k]*=friction;v[k+2]*=friction;v[k+1]=Math.max(0,v[k+1]);
          }
        }
      }
      this.lastMetrics=this.measure();
      let motion=0;for(let k=0;k<p.length;k++)motion+=(p[k]-this.frameStart[k])**2;
      this.lastMetrics.motion=motion/p.length;
      return this.lastMetrics;
    }
    measure() {
      const p=this.positions;let maxStretch=0,maxHeight=-Infinity,minHeight=Infinity,maxSpeed=0,finite=true;
      for(const c of this.stretch) {
        const a=c.a*3,b=c.b*3;maxStretch=Math.max(maxStretch,Math.hypot(p[a]-p[b],p[a+1]-p[b+1],p[a+2]-p[b+2])/c.rest);
      }
      for(let i=0;i<this.count;i++) {
        const k=i*3;finite=finite&&Number.isFinite(p[k])&&Number.isFinite(p[k+1])&&Number.isFinite(p[k+2]);
        minHeight=Math.min(minHeight,p[k+1]);maxHeight=Math.max(maxHeight,p[k+1]);
        maxSpeed=Math.max(maxSpeed,Math.hypot(this.velocities[k],this.velocities[k+1],this.velocities[k+2]));
      }
      return {finite,maxStretch,minHeight,maxHeight,maxSpeed,contacts:this.contacts.contacts.length,trustTruncations:this.trustTruncations,invalidSteps:this.invalidSteps};
    }
  }
  if(typeof module!=='undefined'&&module.exports)module.exports=ClothModel;else root.ClothModel=ClothModel;
})(typeof globalThis!=='undefined'?globalThis:this);
