import subprocess,sys
mp4,out=sys.argv[1],sys.argv[2]; F='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
for k in range(6):
    vf=f"fps=10,scale=216:384,drawtext=fontfile={F}:text='%{{pts\\:flt\\:{k*4}}}':x=4:y=4:fontsize=22:fontcolor=yellow:box=1:boxcolor=black@0.6,tile=10x4"
    r=subprocess.run(['ffmpeg','-v','error','-y','-ss',str(k*4),'-t','4','-i',mp4,'-vf',vf,'-frames:v','1',f'{out}/sheet_{k}.png'],capture_output=True,text=True)
    print(k,r.returncode,r.stderr[-200:])
