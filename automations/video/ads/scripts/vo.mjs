#!/usr/bin/env node
// vo.mjs — the voiceover for a film: Deepgram Aura-2 speaks each beat, then the same key transcribes the result so the
// script can prove what was actually said (a TTS read of "$50" or a phone number is the one thing worth checking).
//
//   node scripts/vo.mjs --film vsl            speak every beat, measure it, write src/films/<film>/voTiming.ts
//   node scripts/vo.mjs --film vsl --force    re-speak even when the file is already there
//   node scripts/vo.mjs --film vsl --verify   transcribe the clips already in public/vo (checks digits, prices, names)
//
// The beat list lives at the bottom of this file: text, the pause after it in frames, and the picture lead.
// Nothing here is timed by hand — the film imports the measured starts from voTiming.ts.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { homedir } from 'node:os';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const FPS = 30;
const MODEL = process.env.VO_MODEL || 'aura-2-orpheus-en';
const ENCODING = 'linear16';
const EXT = '.wav';

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i === -1 ? fallback : process.argv[i + 1];
};
const has = (name) => process.argv.includes(`--${name}`);

const film = arg('film', 'vsl');
const force = has('force');
const verifyOnly = has('verify');

// The key: the environment, else the DSH credential store (~/.dsh/.credentials.yaml -> refs.DEEPGRAM_API_KEY).
const key = () => {
  if (process.env.DEEPGRAM_API_KEY) return process.env.DEEPGRAM_API_KEY;
  const path = join(homedir(), '.dsh', '.credentials.yaml');
  if (!existsSync(path)) throw new Error('no DEEPGRAM_API_KEY and no DSH credential store');
  const line = readFileSync(path, 'utf8')
    .split('\n')
    .map((l) => l.trim())
    .find((l) => l.startsWith('DEEPGRAM_API_KEY:'));
  if (!line) throw new Error('DEEPGRAM_API_KEY is not in the credential store');
  return line.split(':').slice(1).join(':').trim().replace(/^["']|["']$/g, '');
};

const duration = (file) =>
  Number(
    execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], {
      encoding: 'utf8',
    }).trim(),
  );

const retry = async (what, fn, tries = 3) => {
  let last;
  for (let i = 0; i < tries; i++) {
    try {
      return await fn();
    } catch (e) {
      last = e;
      await new Promise((r) => setTimeout(r, 800 * (i + 1)));
      process.stdout.write(`${what} retry ${i + 1}  `);
    }
  }
  throw last;
};

const speak = async (text) => {
  const url = `https://api.deepgram.com/v1/speak?model=${MODEL}&encoding=${ENCODING}&container=wav&sample_rate=48000`;
  const res = await retry('speak', () =>
    fetch(url, {
      method: 'POST',
      headers: { Authorization: `Token ${key()}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    }),
  );
  if (!res.ok) throw new Error(`speak ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return Buffer.from(await res.arrayBuffer());
};

const transcribe = async (file) => {
  const res = await retry('listen', () =>
    fetch('https://api.deepgram.com/v1/listen?model=nova-3&smart_format=true&punctuate=true', {
      method: 'POST',
      headers: { Authorization: `Token ${key()}`, 'Content-Type': 'audio/wav' },
      body: readFileSync(file),
    }),
  );
  if (!res.ok) throw new Error(`listen ${res.status}: ${(await res.text()).slice(0, 300)}`);
  const body = await res.json();
  return body.results?.channels?.[0]?.alternatives?.[0]?.transcript ?? '';
};

// Aura-2 pauses on an em dash in a way a narrator does not; a comma keeps the same beat in the read.
const readAloud = (text) =>
  text
    .replace(/\s*[—–]\s*/g, ', ')
    .replace(/Sug's/g, 'Suggs')
    .replace(/\s+/g, ' ')
    .trim();

/** Every TEXT clip for this film, in screen order. `gap` is the silence after it, in frames. */
const BEATS = {
  vsl: [
    { id: 'b01', lead: 30, gap: 6, text: 'If you own a home in Victorville, Hesperia, or Apple Valley,' },
    {
      id: 'b02',
      lead: 0,
      gap: 22,
      text: "finding a landscaper who actually shows up — and doesn't hit you with surprise fees — shouldn't feel like a second job.",
    },
    {
      id: 'b03',
      lead: 8,
      gap: 16,
      text: "Out here in the High Desert, a couple missed weeks turns your yard into a fire hazard, or a field of foxtails your kids and dogs can't even walk through.",
    },
    { id: 'b04', lead: 6, gap: 14, text: 'One broken sprinkler ruins your grass in the heat.' },
    { id: 'b05', lead: 6, gap: 24, text: 'And chasing down someone, just to get a call back? Nobody has time for that.' },
    {
      id: 'b06',
      lead: 10,
      gap: 18,
      text: "At Sug's Property Services, we keep it simple: show up on time, pay attention to every detail, and leave your property better than we found it.",
    },
    {
      id: 'b07',
      lead: 6,
      gap: 6,
      text: 'Whether you need routine mowing starting at fifty dollars a cut, a full cleanup, weed control, or irrigation repair —',
    },
    {
      id: 'b08',
      lead: 6,
      gap: 26,
      text: 'you talk directly to a real person, and we agree on the exact work and price before we ever unload a tool.',
    },
    { id: 'b09', lead: 10, gap: 6, text: "That's why local homeowners and property managers rate us five stars across the board —" },
    { id: 'b10', lead: 0, gap: 24, text: 'because we communicate, we show up, and we treat your property like our own.' },
    { id: 'b11', lead: 12, gap: 12, text: 'Ready to get your yard taken care of, without the hassle?' },
    {
      id: 'b12',
      lead: 6,
      gap: 6,
      text: 'Fill out the quick quote form right here on the page with your address and what you need,',
    },
    { id: 'b13', lead: 4, gap: 12, text: 'or call us directly at (909) 582-6445.' },
    { id: 'b14', lead: 8, gap: 0, text: "Let's get to work." },
  ],
};

const beats = BEATS[film];
if (!beats) throw new Error(`no beat list for film "${film}"`);

const outDir = join(ROOT, 'public', 'vo');
mkdirSync(outDir, { recursive: true });

if (verifyOnly) {
  for (const b of beats) {
    const file = join(outDir, `${b.id}${EXT}`);
    if (!existsSync(file)) {
      console.log(`${b.id}  MISSING`);
      continue;
    }
    console.log(`${b.id}  ${duration(file).toFixed(2)}s  "${await transcribe(file)}"`);
  }
  process.exit(0);
}

let cursor = 0;
const clips = [];
for (const b of beats) {
  const file = join(outDir, `${b.id}${EXT}`);
  const shown = readAloud(b.text);

  if (!existsSync(file) || force) {
    const buf = await speak(shown);
    writeFileSync(file, buf);
    process.stdout.write(`\n${b.id} spoke ${(buf.length / 1024).toFixed(0)} kB  `);
  } else {
    process.stdout.write(`\n${b.id} cached  `);
  }

  const start = cursor;
  const dur = Math.round(duration(file) * FPS);
  const end = start + dur;
  cursor = end + (b.gap ?? 12);
  clips.push({ id: b.id, file: `vo/${b.id}${EXT}`, start, dur, end, picture: Math.max(0, start - (b.lead ?? 6)), text: b.text });

  const said = await transcribe(file);
  console.log(`${(dur / FPS).toFixed(2)}s @ ${(start / FPS).toFixed(2)}s  "${said}"`);
}

// The end-card tail: the last line rings out over the lockup.
const total = cursor + 84;

const ts = `// GENERATED by scripts/vo.mjs — do not edit by hand. ${MODEL}, ${FPS} fps.
// start/dur/end are frames; \`picture\` is the frame the beat's picture should change (the voice leads it by \`lead\`).
export type VoClip = { id: string; file: string; start: number; dur: number; end: number; picture: number; text: string };

export const VO_CLIPS: VoClip[] = ${JSON.stringify(clips, null, 2)};

/** The film's last frame: the last line plus its end-card tail. */
export const VO_TOTAL = ${total};
`;
const tsPath = join(ROOT, 'src', 'films', film, 'voTiming.ts');
mkdirSync(dirname(tsPath), { recursive: true });
writeFileSync(tsPath, ts);

writeFileSync(join(outDir, 'vo.json'), JSON.stringify({ model: MODEL, fps: FPS, clips }, null, 2));

console.log(`\n${clips.length} clips · ${(cursor / FPS).toFixed(2)} s of voice · film ${(total / FPS).toFixed(2)} s (${total} f)`);
console.log(`wrote ${tsPath}`);
