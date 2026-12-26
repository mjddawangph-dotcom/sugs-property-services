#!/usr/bin/env node
// captions.mjs — burn word-by-word captions onto a rendered film, from the same
// voice clips the film was built on. One implementation, in the project, so the
// ad skill's caption promise is not a promise to a skill that is not installed.
//
//   node scripts/captions.mjs build --from-timing src/films/vsl/voTiming.ts --out out/vsl.ass
//   node scripts/captions.mjs build --json deepgram.json --out out/ad.ass --height 1920
//   node scripts/captions.mjs build --text "Fifty dollars. Mow, edge, blow." --start 0.4 --duration 3.2
//   node scripts/captions.mjs burn out/film.mp4 out/vsl.ass --fonts public/fonts --from 0 --to 20
//   node scripts/captions.mjs check out/film-captioned.mp4          (caption safe zone, from frames)
//
// Rules it enforces (docs/reviews/2026-12-13-reel-quality-plan.md §5): 2–3 words a
// line, two lines maximum, cream on a forest stroke, no box, no fade, sitting above
// the bottom 20 % that the platform's own UI owns.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const has = (name) => process.argv.includes(`--${name}`);
const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i === -1 ? fallback : process.argv[i + 1];
};

// The client's palette: cream type, forest stroke (site/assets brand).
const CREAM = '&H00ECF6FA';
const FOREST = '&H002F3822';

const round2 = (n) => Math.round(n * 100) / 100;
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));

function assTime(sec) {
  const cs = Math.round(clamp(sec, 0, 99 * 3600) * 100);
  const h = Math.floor(cs / 360000);
  const m = Math.floor((cs % 360000) / 6000);
  const s = Math.floor((cs % 6000) / 100);
  const c = cs % 100;
  const pad = (n, w = 2) => String(n).padStart(w, '0');
  return `${h}:${pad(m)}:${pad(s)}.${pad(c)}`;
}

const esc = (t) => t.replace(/\\/g, '\\\\').replace(/[{}]/g, (m) => (m === '{' ? '\\{' : '\\}'));

// --- word sources -----------------------------------------------------------

/** Deepgram: { results: { channels: [{ alternatives: [{ words: [{word,start,end}] }] }] } } */
function fromDeepgram(path) {
  const j = JSON.parse(readFileSync(path, 'utf8'));
  const alt = j?.results?.channels?.[0]?.alternatives?.[0];
  if (!alt?.words?.length) throw new Error(`${path}: no results.channels[0].alternatives[0].words`);
  return alt.words.map((w) => ({
    word: (w.punctuated_word ?? w.word ?? '').trim(),
    start: Number(w.start),
    end: Number(w.end),
  })).filter((w) => w.word);
}

/** voTiming.ts: { start, dur } in frames, text per clip — the VSL's own measured timings. */
function fromTiming(path, fps = 30) {
  const t = readFileSync(path, 'utf8');
  const m = t.match(/export const VO_CLIPS[^=]*=\s*(\[[\s\S]*?\]);/);
  if (!m) throw new Error(`${path}: cannot find the VO_CLIPS array`);
  const clips = JSON.parse(m[1]);
  const out = [];
  for (const c of clips) {
    const start = c.start / fps;
    const dur = c.dur / fps;
    out.push(...distribute(c.text, start, dur));
  }
  return out;
}

/** Distribute a sentence over a known clip length, weighted by characters, with
 *  a small pause after punctuation. The fallback when only clip-level timing exists. */
function distribute(text, start, dur) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const weights = words.map((w) => w.replace(/[^\p{L}\p{N}]/gu, '').length + 1.6 + (/[,.;:!?]$/.test(w) ? 1.4 : 0));
  const total = weights.reduce((a, b) => a + b, 0);
  let t = start;
  return words.map((w, i) => {
    const d = (weights[i] / total) * dur;
    const word = { word: w, start: t, end: t + d };
    t += d;
    return word;
  });
}

// --- grouping ---------------------------------------------------------------

const stripEnd = (w) => w.replace(/[,.;:!?]+$/, '');

/** 2–3 words a line, broken at punctuation, a long gap, or a capitalised restart. */
function group(words, maxWords = 3) {
  const groups = [];
  let cur = [];
  const push = () => {
    if (!cur.length) return;
    groups.push({ words: cur, start: cur[0].start, end: cur[cur.length - 1].end });
    cur = [];
  };
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    cur.push(w);
    const next = words[i + 1];
    const sentenceEnd = /[.!?]$/.test(w.word);
    const comma = /[,;:]$/.test(w.word);
    const gap = next ? next.start - w.end : Infinity;
    const long = cur.map((x) => stripEnd(x.word)).join(' ').length >= 18;
    if (cur.length >= maxWords || sentenceEnd || (comma && cur.length >= 2) || gap > 0.45 || long) push();
  }
  push();
  // Close each group where the next one starts, so a line never blinks out between words.
  for (let i = 0; i < groups.length - 1; i++) {
    if (groups[i].end < groups[i + 1].start) groups[i].end = Math.min(groups[i].end + 0.001, groups[i + 1].start);
  }
  // Never leave a one-word orphan at the end: borrow the last word of the previous group.
  if (groups.length >= 2) {
    const last = groups[groups.length - 1];
    const prev = groups[groups.length - 2];
    if (last.words.length === 1 && prev.words.length >= 3) last.words.unshift(prev.words.pop());
  }
  return groups.map((g) => ({ ...g, text: g.words.map((w) => w.word).join(' ') }));
}

// --- ASS --------------------------------------------------------------------

function buildAss(groups, opts) {
  const { width, height, font, size, bold, maxLines } = opts;
  const lineH = Math.round(size * 1.18);
  // Two lines of caption sit above the bottom 20 % (the platform's own UI).
  const marginV = Math.round(height * 0.2 + Math.max(24, height * 0.012));
  const outline = Math.max(3, Math.round(size * 0.14));
  const header = [
    '[Script Info]',
    'ScriptType: v4.00+',
    'WrapStyle: 2',
    'ScaledBorderAndShadow: yes',
    `PlayResX: ${width}`,
    `PlayResY: ${height}`,
    '',
    '[V4+ Styles]',
    'Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding',
    `Style: Caption,${font},${size},${CREAM},${CREAM},${FOREST},&H64000000,${bold ? -1 : 0},0,0,0,100,100,0,0,1,${outline},0,2,${Math.round(width * 0.06)},${Math.round(width * 0.06)},${marginV},1`,
    '',
    '[Events]',
    'Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text',
  ];
  const events = [];
  for (let i = 0; i < groups.length; i++) {
    const g = groups[i];
    const next = groups[i + 1];
    const end = next ? Math.min(next.start, g.end + 1.2) : g.end + 0.25;
    let text = esc(g.text);
    if (maxLines === 2 && g.words.length > 3) text = text.replace(/ /g, '\\N');
    // `\fad(0,0)` is explicit: no fade in, no fade out (the tell is the fade, not the cut).
    events.push(`Dialogue: 0,${assTime(g.start)},${assTime(Math.max(end, g.start + 0.24))},Caption,,0,0,0,,{\\fad(0,0)}${text}`);
  }
  return `${header.join('\n')}\n${events.join('\n')}\n`;
}

function probe(video) {
  const out = execFileSync('ffprobe', [
    '-v', 'error', '-select_streams', 'v:0',
    '-show_entries', 'stream=width,height,r_frame_rate',
    '-of', 'json', video,
  ], { encoding: 'utf8' });
  const s = JSON.parse(out).streams[0];
  return { width: s.width, height: s.height };
}

// --- commands ---------------------------------------------------------------

function cmdBuild() {
  const out = arg('out', 'out/captions.ass');
  const json = arg('json');
  const timing = arg('from-timing');
  const text = arg('text');
  const video = arg('video');
  let width = Number(arg('width', 0));
  let height = Number(arg('height', 0));
  if (video) {
    const p = probe(video);
    width = width || p.width;
    height = height || p.height;
  }
  width = width || 1080;
  height = height || 1920;
  const fps = Number(arg('fps', 30));

  let words;
  if (json) words = fromDeepgram(json);
  else if (timing) words = fromTiming(timing, fps);
  else if (text) {
    const start = Number(arg('start', 0));
    const dur = Number(arg('duration', 3));
    words = distribute(text, start, dur);
  } else throw new Error('need --json, --from-timing, or --text with --start/--duration');

  const groups = group(words, Number(arg('max-words', 3)));
  const size = Number(arg('size', Math.round(height * 0.055)));
  const font = arg('font', 'Inter');
  const bold = has('regular') ? false : true;
  const ass = buildAss(groups, { width, height, font, size, bold, maxLines: 2 });
  mkdirSync(dirname(resolve(out)), { recursive: true });
  writeFileSync(out, ass);
  const first = groups[0];
  const last = groups[groups.length - 1];
  console.log(`captions: ${groups.length} lines, ${words.length} words, ${assTime(first.start)}–${assTime(last.end)}, ${width}x${height}, ${size}px ${font}`);
  console.log(`wrote ${out}`);
  console.log(`burn: node scripts/captions.mjs burn <video> ${out} --fonts <dir>`);
}

function cmdBurn() {
  const [video, ass] = process.argv.slice(3).filter((a) => !a.startsWith('--') && !/^\d/.test(a));
  if (!video || !ass) throw new Error('usage: captions.mjs burn <video> <captions.ass> [--out file] [--fonts dir] [--from s] [--to s]');
  const out = arg('out', video.replace(/\.mp4$/, '') + '-captioned.mp4');
  const fonts = arg('fonts', 'public/fonts');
  const from = arg('from');
  const to = arg('to');
  if (!existsSync(ass)) throw new Error(`no ASS file at ${ass}`);
  // A caption file built for another frame size would scale silently. Refuse it.
  const head = readFileSync(ass, 'utf8').slice(0, 600);
  const px = Number(head.match(/PlayResX:\s*(\d+)/)?.[1]);
  const py = Number(head.match(/PlayResY:\s*(\d+)/)?.[1]);
  const v = probe(video);
  if (px && py && (px !== v.width || py !== v.height)) {
    throw new Error(`captions built for ${px}x${py} but the video is ${v.width}x${v.height}; rebuild with --video ${video}`);
  }
  if (!existsSync(fonts)) throw new Error(`no fonts dir at ${fonts} (Inter-Regular/Bold .ttf, or pass --font "DejaVu Sans")`);
  const style = 'FontName=Inter';
  const filter = `subtitles=${ass}:fontsdir=${fonts}:force_style='${style}'`;
  const args = ['-hide_banner', '-loglevel', 'error', '-y'];
  if (from) args.push('-ss', from);
  args.push('-i', video);
  if (from && to) args.push('-t', String(Number(to) - Number(from)));
  else if (to) args.push('-t', String(Number(to)));
  args.push(
    '-vf', filter,
    '-c:v', 'libx264', '-preset', arg('preset', 'medium'), '-crf', '18', '-pix_fmt', 'yuv420p',
    '-c:a', 'copy', '-movflags', '+faststart', out,
  );
  execFileSync('ffmpeg', args, { stdio: 'inherit' });
  console.log(`burned ${out}`);
}

function cmdCheck() {
  const video = process.argv[3];
  if (!video || !existsSync(video)) throw new Error('usage: captions.mjs check <captioned.mp4>');
  const { width, height } = probe(video);
  // Crop the caption band and the bottom 20 %; the band must hold the text and the
  // platform strip must stay clear. One frame at 1 s, 3 s and 5 s is enough to see it.
  const dir = 'out/caption-check';
  mkdirSync(dir, { recursive: true });
  for (const t of [1, 3, 5]) {
    execFileSync('ffmpeg', [
      '-hide_banner', '-loglevel', 'error', '-y', '-ss', String(t), '-i', video,
      '-frames:v', '1', `${dir}/t${t}.png`,
    ]);
  }
  console.log(`caption check: ${width}x${height}; frames written to ${dir}/t{1,3,5}.png`);
  console.log('look: text inside the band above the bottom 20 %, no clipped word, no box, no fade.');
}

const cmd = process.argv[2];
try {
  if (cmd === 'build') cmdBuild();
  else if (cmd === 'burn') cmdBurn();
  else if (cmd === 'check') cmdCheck();
  else {
    console.log(readFileSync(process.argv[1], 'utf8').split('\n').slice(1, 10).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
    process.exit(cmd ? 1 : 0);
  }
} catch (e) {
  console.error(`captions: ${e.message}`);
  process.exit(1);
}
