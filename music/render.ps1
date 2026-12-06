# BGM を作る：楽譜を書く → MuseScore 4（Muse Sounds）で WAV と楽譜ファイル → ffmpeg で MP3
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
$ms = 'C:\Program Files\MuseScore 4\bin\MuseScore4.exe'
$ff = (Get-Command ffmpeg -ErrorAction SilentlyContinue).Source
if (-not $ff) { $ff = Get-ChildItem "$env:LOCALAPPDATA\Microsoft\WinGet\Packages" -Recurse -Filter ffmpeg.exe | Select-Object -First 1 -ExpandProperty FullName }
node compose.mjs
Start-Process -FilePath $ms -ArgumentList @('out\bgm.musicxml', '-o', 'out\bgm.wav', '--sound-profile', '"MuseSounds"') -NoNewWindow -Wait
Start-Process -FilePath $ms -ArgumentList @('out\bgm.musicxml', '-o', 'bgm.mscz', '--sound-profile', '"MuseSounds"') -NoNewWindow -Wait
# 仕上げ：70Hz 以下の重低音を整理（ドリブルの低い音とぶつからないように）、全体を下げて上限を付ける（割れないように）、
# 最後は映像のフェードに合わせて消す。曲の 0 秒が、映像の「ダンクの瞬間 − 10 小節」に当たる（src/audio/bgm.ts）
& $ff -y -loglevel error -i out\bgm.wav -t 31.0 -af "highpass=f=70,volume=0.5,alimiter=limit=0.89:attack=4:release=60:level=disabled,afade=t=out:st=29.9:d=1.1" -ac 2 -ar 44100 -c:a libmp3lame -b:a 160k bgm.mp3
Get-Item out\bgm.wav, bgm.mp3, bgm.mscz | Select-Object Name, Length
