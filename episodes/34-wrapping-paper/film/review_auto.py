import subprocess, numpy as np, sys
mp4=sys.argv[1] if len(sys.argv)>1 else '../release/Tap25-wrapping-paper.mp4'
w,h=108,192
p=subprocess.run(['ffmpeg','-v','error','-i',mp4,'-vf',f'fps=10,scale={w}:{h},format=gray','-f','rawvideo','-'],capture_output=True).stdout
a=np.frombuffer(p,np.uint8).reshape(-1,h,w).astype(float)
out=[]
cuts=[1.95,4.9,7.86,10.9,11.75,12.19,14.8,14.91,15.04,15.83,16.25,17.03,18.67,19.0,20.02]
d=np.abs(np.diff(a,axis=0)).mean((1,2))
med=np.median(d)
out.append(f'median diff {med:.2f}')
for i,v in enumerate(d):
    t=(i+1)/10
    near=any(abs(t-c)<0.16 for c in cuts)
    if v>max(6,3*med): out.append(f'spike {t:.1f}s diff {v:.1f} {"(near planned cut)" if near else "UNPLANNED"}')
# frozen: low diff run in region lower-middle
run=0
for i,v in enumerate(d):
    if v<0.25: run+=1
    else:
        if run>=10: out.append(f'frozen run {((i-run+1)/10):.1f}-{(i+1)/10:.1f}s')
        run=0
for i,f in enumerate(a):
    if f.std()<4 or f.mean()<12: out.append(f'uniform/dark frame {i/10:.1f}s mean {f.mean():.0f} std {f.std():.1f}')
open('out/review/auto.txt','w').write('\n'.join(out)); print('\n'.join(out))
