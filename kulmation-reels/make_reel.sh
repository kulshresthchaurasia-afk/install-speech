#!/bin/bash
# usage: make_reel.sh NAME STYLE   (stories/NAME.js -> out/NAME.mp4)
set -e
D=/home/user/install-speech/kulmation-reels; N=$1; ST=$2
cd $D/build
cat $D/common.js $D/stories/$N.js > $N.story.js
python3 /home/user/install-speech/code-cartoon/scripts/build.py $N.story.js $N.html --audio piper --voice /home/user/install-speech/piper-voices/hi_IN-pratham-medium.onnx --lang hi-IN --rate 1.0 --pad 0.45 2>&1 | tail -1
node /home/user/install-speech/code-cartoon/scripts/render_mp4.js $N.html $N.voice.mp4 --style $ST --fps 24 > $N.render.log 2>&1
ffmpeg -v error -y -i $N.voice.mp4 -i bed.wav -filter_complex "[1:a]volume=0.07,afade=t=in:d=1.5,lowpass=f=2500[b];[0:a][b]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 160k -movflags +faststart $D/out/$N.mp4
echo "done $N $(ffprobe -v error -show_entries format=duration -of csv=p=0 $D/out/$N.mp4)s"
