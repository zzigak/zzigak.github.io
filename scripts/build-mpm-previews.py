# Ground-truth simulation previews; requires ffmpeg on PATH.
import json,subprocess,pathlib
root=pathlib.Path(__file__).resolve().parents[1]
selected=[
 'videos/candidate_1752771365446_seed_25_01_24/gt.mp4',
 'videos/candidate_1752767197403_seed_13_23_19/gt.mp4'
]
def build(name,indices,size,layout,pad=None):
 args=['ffmpeg','-hide_banner','-loglevel','error','-y']
 for i in indices:args+=['-stream_loop','-1','-i',str(root/'mpmworlds'/selected[i])]
 filters=[]
 for i in range(len(indices)):
  filters.append(f'[{i}:v]trim=start=0:duration=3.8,setpts=PTS-STARTPTS,fps=20,scale={size}:{size}:flags=lanczos,setsar=1[v{i}]')
 stack=('[v0]null' if len(indices)==1 else ''.join(f'[v{i}]' for i in range(len(indices)))+f'xstack=inputs={len(indices)}:layout={layout}:fill=black')
 if len(indices)==4:stack+=',drawgrid=width=256:height=256:thickness=1:color=0x282828'
 if pad:stack+=','+pad+',drawbox=x=255:y=16:w=2:h=256:color=0x282828:t=fill'
 filters.append(stack+'[out]')
 target=root/'image/publications'/name
 args+=['-filter_complex',';'.join(filters),'-map','[out]','-t','3.8','-an','-c:v','libx264','-preset','slow','-crf','25','-pix_fmt','yuv420p','-movflags','+faststart',str(target)]
 subprocess.run(args,check=True)
 # Browser poster / reduced-motion fallback from the same composed video.
 subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-ss','0.6','-i',str(target),'-frames:v','1',str(target.with_suffix('.jpg'))],check=True)
build('mpmworlds-square.mp4',[0],256,'0_0')
build('mpmworlds-wide.mp4',[0,1],256,'0_0|256_0','pad=512:288:0:16:black')
p=root/'image/publications/sources.json'
data=json.loads(p.read_text());data['mpmworlds']={'sourcePage':'mpmworlds/index.html','clips':selected,'square':'Focused ground-truth scene with colored materials and rotating colliders, 3.8 seconds at 20 fps','wide':'Two ground-truth simulations side by side, 3.8 seconds at 20 fps; full square frames preserved in 16:9 canvas'};p.write_text(json.dumps(data,indent=2)+'\n')
print('Built square and wide simulation previews.')
