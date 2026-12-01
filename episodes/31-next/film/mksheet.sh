#!/bin/sh
cd "$(dirname "$0")/stills"
ffmpeg -y -i still_1_hook.png -i still_2_climax.png -i still_3_ending.png -filter_complex "[0]scale=540:-1,drawtext=text='1':x=14:y=10:fontsize=48:fontcolor=white:box=1:boxcolor=black@0.7[a];[1]scale=540:-1,drawtext=text='2':x=14:y=10:fontsize=48:fontcolor=white:box=1:boxcolor=black@0.7[b];[2]scale=540:-1,drawtext=text='3':x=14:y=10:fontsize=48:fontcolor=white:box=1:boxcolor=black@0.7[c];[a][b][c]hstack=3" stills_sheet.png > ../out/tmp/sheet.log 2>&1; echo exit=$?; tail -n 3 ../out/tmp/sheet.log
