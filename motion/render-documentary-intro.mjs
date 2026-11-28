import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, readdir, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const project = path.resolve(here, '..');
const html = path.join(here, 'documentary-intro.html');
const review = path.join(here, 'documentary-intro-review');
const audioPath = path.join(project, 'public', 'documentary-intro-audio.mp3');
const output = path.join(project, 'public', 'documentary-intro.mp4');
const fps = 60;
const subframes = 3;
const duration = 15;
const total = fps * subframes * duration;
const storyboardOnly = process.argv.includes('--storyboard');
const temp = await mkdtemp(path.join(os.tmpdir(), 'draco-doc-intro-'));
const frames = path.join(temp, 'frames');
await mkdir(frames, { recursive: true });
await mkdir(review, { recursive: true });

const browser = await chromium.launch({
  headless: true,
  args: ['--allow-file-access-from-files', '--autoplay-policy=no-user-gesture-required'],
});
try {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  page.on('console', (message) => { if (message.type() === 'error') console.error('Browser:', message.text()); });
  page.on('pageerror', (error) => console.error('Page error:', error.message));
  await page.goto(new URL(`file:///${html.replaceAll('\\', '/')}`).href);
  await page.evaluate(() => window.ready);
  await page.evaluate(() => document.fonts.ready);

  // One still for each of the 30 half-second beats, before the full render.
  for (let beat = 0; beat < 30; beat++) {
    await page.evaluate((t) => window.seek(t), beat * 0.5);
    await page.screenshot({ path: path.join(review, `beat-${String(beat).padStart(2, '0')}.png`), type: 'png' });
  }
  execFileSync('ffmpeg', [
    '-y', '-loglevel', 'error', '-framerate', '1', '-start_number', '0',
    '-i', path.join(review, 'beat-%02d.png'), '-vf', 'scale=320:180,tile=6x5',
    '-frames:v', '1', path.join(here, 'documentary-intro-storyboard.jpg'),
  ], { stdio: 'inherit' });

  if (!storyboardOnly) {
  for (let frame = 0; frame < total; frame++) {
    const t = frame / (fps * subframes);
    await page.evaluate((at) => window.seek(at), t);
    await page.screenshot({
      path: path.join(frames, `frame-${String(frame).padStart(5, '0')}.jpg`),
      type: 'jpeg', quality: 94,
    });
    if ((frame + 1) % 180 === 0) console.log(`Rendered ${frame + 1}/${total} subframes (${Math.round((frame + 1) / total * 100)}%)`);
  }

  execFileSync('ffmpeg', [
    '-y', '-hide_banner', '-loglevel', 'warning',
    '-framerate', String(fps * subframes), '-start_number', '0',
    '-i', path.join(frames, 'frame-%05d.jpg'), '-i', audioPath,
    '-vf', "tmix=frames=3:weights='1 1 1',fps=60:round=near,format=yuv420p",
    '-filter_complex', '[1:a]atrim=end=15,asetpts=PTS-STARTPTS,volume=5.5dB,afade=t=in:st=0:d=0.12,afade=t=out:st=14.2:d=0.8,alimiter=limit=0.89[audio]',
    '-map', '0:v:0', '-map', '[audio]',
    '-frames:v', String(fps * duration), '-c:v', 'libx264', '-preset', 'slow', '-crf', '16',
    '-r', String(fps), '-c:a', 'aac', '-b:a', '192k',
    '-movflags', '+faststart', output,
  ], { stdio: 'inherit' });
  console.log(`Wrote ${output}`);
  } else {
    console.log(`Wrote beat review frames to ${review}`);
  }
} finally {
  await browser.close();
  const names = await readdir(temp).catch(() => []);
  if (names.length) await rm(temp, { recursive: true, force: true });
}
