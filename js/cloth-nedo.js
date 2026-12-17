/* Local NeDO/WebGPU physics adapter. Rendering and picking stay in cloth.js.
   Upstream license and provenance: vendor/nedo-web-sim-0.6.1/{LICENSE,UPSTREAM.json}. */
import {createWorld, ClothPresets} from './vendor/nedo-web-sim-0.6.1/dist/index.js';
import {createWebGLReadbackBridge} from './vendor/nedo-web-sim-0.6.1/dist/webgl/index.js';

export async function createPortraitPhysics({positions, triangles, columns, rows, width, height, floor, onFailure}) {
  // The renderer uses convenient layout units; NeDO materials use SI units.
  const unit=.25, scaled=p=>Float32Array.from(p,x=>x*unit);
  const rest=new Float32Array(positions.length);
  for(let z=0;z<rows;z++)for(let x=0;x<columns;x++) {
    const k=(z*columns+x)*3;
    rest[k]=(x/(columns-1)-.5)*width*unit;
    rest[k+1]=(floor+.003)*unit;
    rest[k+2]=(z/(rows-1)-.5)*height*unit;
  }
  let world,bridge,body,grab=null,grabIndex=-1,disposed=false;
  const scratch=new Float32Array(positions.length);
  function dispose(){if(disposed)return;disposed=true;bridge?.dispose();world?.dispose();}
  function fail(error){if(disposed)return;dispose();onFailure(error);}
  try {
    world=await createWorld({
      weights:new URL('./vendor/nedo-web-sim-0.6.1/assets/weights/nedo-2026-12-05.fp16.nedw',import.meta.url),
      backend:'webgpu',precision:'auto',fixedDt:1/300,maxSubsteps:6,solverIterations:5,
      kinematicInterpolation:true,preloadPipelines:['cloth','selfContact'],
      sleeping:{enabled:true,speedThreshold:.003,quietTime:.7},
      contact:{selfContact:true,dat:true,refreshMode:'dat-exact',queryRadius:.012,
        clothContactRadius:.002,bodyContactRadius:.002,vtPairCapacity:8192,eePairCapacity:16384}
    });
    body=world.addCloth({positions:rest,triangles,initialPositions:scaled(positions),
      material:{...ClothPresets.cotton,edgeKe:.0003,strainDamping:.0015},label:'portrait'});
    world.addCollider({type:'plane',normal:[0,1,0],offset:floor*unit-.002});
    world.on('deviceLost',fail);world.on('nanDetected',fail);
    bridge=createWebGLReadbackBridge({world,body,includeNormals:false,ringSize:3});
    // Compile/rebuild before publishing the backend, without advancing the photo.
    world.advance(0);
    return {
      reset(p){grab?.release();grab=null;grabIndex=-1;body.reset(scaled(p));
        // A pending pre-reset snapshot must never replace the newly laid-flat photo.
        bridge.dispose();bridge=createWebGLReadbackBridge({world,body,includeNormals:false,ringSize:3});},
      syncGrab(drag){
        if(!drag){grab?.release();grab=null;grabIndex=-1;return;}
        const target=drag.target.map(x=>x*unit);
        if(grabIndex!==drag.index){grab?.release();grab=body.grab(drag.index,target,
          {stiffness:180,maxForce:3,damping:.05,radius:Math.min(width/(columns-1),height/(rows-1))*unit*1.75});grabIndex=drag.index;}
        else grab.setTarget(target);
      },
      advance(dt){try{world.advance(dt);bridge.scheduleReadback();}catch(error){fail(error);}},
      consume(out){
        if(!bridge.consumeLatest(scratch))return false;
        if(!scratch.every(Number.isFinite)){fail(new Error('Non-finite NeDO snapshot'));return false;}
        for(let i=0;i<out.length;i++)out[i]=scratch[i]/unit;
        return true;
      },
      get sleeping(){return body.isSleeping;},
      get pending(){return bridge.getStats().inFlight;},
      stats:()=>({...world.getStats(),readback:bridge.getStats()}),
      diagnostics:()=>world.readDiagnostics(),
      loseDevice:()=>world.device.destroy(),
      dispose
    };
  }catch(error){dispose();throw error;}
}
