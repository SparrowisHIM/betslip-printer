# Media Inspection

Use this before matching the app to a reference image or video.

## Images

Send or save the image in the workspace. Codex can inspect image files directly and compare details such as layout, spacing, color, text, and visible states.

## Videos

Run:

```powershell
npm.cmd run inspect:media -- path\to\reference-video.mp4
```

The script writes an `inspections/<file-name>-<timestamp>/` folder containing:

- `metadata.json` from FFprobe
- `frames/frame-0001.png`, `frame-0002.png`, etc.
- `contact-sheet.jpg`

Codex can then inspect the extracted frames directly and use them as implementation references.

## FFmpeg Requirement

The script needs working `ffmpeg` and `ffprobe` binaries. It checks these locations:

- `FFMPEG_PATH` and `FFPROBE_PATH` environment variables
- `node_modules/@ffmpeg-installer` and `node_modules/@ffprobe-installer`
- `tools/ffmpeg/ffmpeg.exe` and `tools/ffmpeg/ffprobe.exe`
- system `PATH`

If Windows refuses one binary, put another portable FFmpeg build in `tools/ffmpeg/`.
