cd $(dirname $0); rm -f out/tmp/chk.done
node dbg_probe.mjs out/tmp/dbg.json 1 > out/tmp/probe.log 2>&1; python3 check_margins.py out/tmp/dbg.json out/tmp/m.txt > out/tmp/cm.log 2>&1; python3 rig_check.py out/tmp/dbg.json out/review/rig_check.txt > out/tmp/rc.log 2>&1; echo done > out/tmp/chk.done
