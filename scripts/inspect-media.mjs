import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { basename, dirname, extname, join, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const input = process.argv[2];

if (!input) {
  console.error("Usage: npm run inspect:media -- <path-to-image-or-video>");
  process.exit(1);
}

const inputPath = resolve(input);

if (!existsSync(inputPath)) {
  console.error(`Media file not found: ${inputPath}`);
  process.exit(1);
}

const ffmpeg = findBinary("ffmpeg");
const ffprobe = findBinary("ffprobe");

if (!ffmpeg || !ffprobe) {
  console.error(
    [
      "FFmpeg/FFprobe were not found.",
      "Put binaries in tools/ffmpeg/, install them on PATH, or install local npm binary packages.",
      "Expected names: ffmpeg.exe and ffprobe.exe on Windows.",
    ].join("\n"),
  );
  process.exit(1);
}

const safeName = basename(inputPath, extname(inputPath)).replace(/[^a-z0-9_-]+/gi, "-");
const stamp = new Date().toISOString().replace(/[:.]/g, "-");
const outputDir = resolve("inspections", `${safeName}-${stamp}`);
const framesDir = join(outputDir, "frames");

mkdirSync(framesDir, { recursive: true });

const metadataPath = join(outputDir, "metadata.json");
run(ffprobe, [
  "-v",
  "error",
  "-print_format",
  "json",
  "-show_format",
  "-show_streams",
  "-sexagesimal",
  inputPath,
], metadataPath);

run(ffmpeg, [
  "-hide_banner",
  "-y",
  "-i",
  inputPath,
  "-vf",
  "fps=2,scale=1280:-1:flags=lanczos",
  join(framesDir, "frame-%04d.png"),
]);

run(ffmpeg, [
  "-hide_banner",
  "-y",
  "-i",
  inputPath,
  "-vf",
  "fps=1,scale=360:-1:flags=lanczos,tile=5x4",
  "-frames:v",
  "1",
  join(outputDir, "contact-sheet.jpg"),
]);

console.log(`Inspection written to ${outputDir}`);
console.log(`Metadata: ${metadataPath}`);
console.log(`Frames: ${framesDir}`);
console.log(`Contact sheet: ${join(outputDir, "contact-sheet.jpg")}`);

function findBinary(name) {
  const exe = process.platform === "win32" ? `${name}.exe` : name;
  const candidates = [
    process.env[`${name.toUpperCase()}_PATH`],
    join("node_modules", `@${name}-installer`, name, name === "ffmpeg" ? "ffmpeg.exe" : "ffprobe.exe"),
    join("node_modules", `@${name}-installer`, "win32-x64", exe),
    join("tools", "ffmpeg", exe),
    `C:\\ProgramData\\chocolatey\\bin\\${exe}`,
    name,
  ].filter(Boolean);

  for (const candidate of candidates) {
    if (candidate === name) {
      if (canRun(candidate)) return candidate;
      continue;
    }

    const fullPath = resolve(candidate);
    if (existsSync(fullPath) && canRun(fullPath)) return fullPath;
  }

  return null;
}

function canRun(command) {
  const result = spawnSync(command, ["-version"], {
    encoding: "utf8",
    windowsHide: true,
  });

  return !result.error && result.status === 0;
}

function run(command, args, stdoutFile) {
  const result = spawnSync(command, args, {
    encoding: "utf8",
    maxBuffer: 1024 * 1024 * 20,
  });

  if (stdoutFile && result.stdout) {
    mkdirSync(dirname(stdoutFile), { recursive: true });
    awaitWrite(stdoutFile, result.stdout);
  }

  if (result.status !== 0) {
    console.error(result.stderr || result.error?.message || `Command failed: ${command}`);
    process.exit(result.status ?? 1);
  }
}

function awaitWrite(path, contents) {
  writeFileSync(path, contents);
}
