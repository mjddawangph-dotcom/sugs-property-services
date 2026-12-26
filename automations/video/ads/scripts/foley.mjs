#!/usr/bin/env node
// foley.mjs — turn one phone recording session into the film's foley pack: trim,
// normalise, measure the onset, and write src/foley.ts the film imports.
//
//   node scripts/foley.mjs plan                          the 8 sounds a reel needs
//   node scripts/foley.mjs ingest ~/Downloads/foley --film reel
//   node scripts/foley.mjs levels                        check what is installed
//
// Recording rules (docs/reviews/2026-12-13-reel-quality-plan.md §4): phone 20-30 cm
// from the source, one sound per file, 3-10 s, no talking, no wind guard needed if you
// stand with your back to the wind. Name the file after the id below.

import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { basename, extname, join, resolve } from 'node:path';

const IDS = {
  'mower-start': 'key turn and engine catching (2 s)',
  'mower-run': 'steady mowing pass, 5-8 s',
  'edger': 'blade on concrete, 4-6 s',
  'blower': 'blower on a walkway, 4-6 s',
  'secateurs': 'three snips, 3 s',
  'gate': 'gate latch open and close, 2 s',
  'footsteps-grass': 'four steps on grass, 3 s',
  'birds': 'yard ambience, no traffic, 8-10 s',
};

const has = (name) => process.argv.includes(`--${name}`);
const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i === -1 ? fallback : process.argv[i + 1];
};

const run = (cmd, args, opts = {}) => execFileSync(cmd, args, { encoding: 'utf8', ...opts });

const duration = (file) =>
  Number(run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]).trim());

/** First sound after the leading silence, in ms — the frame the transient lands on. */
function leadMs(file) {
  const r = spawnSync('ffmpeg', [
    '-hide_banner', '-nostats', '-i', file,
    '-af', 'silencedetect=n=-45dB:d=0.03', '-f', 'null', '-',
  ], { encoding: 'utf8' });
  const m = String(r.stderr).match(/silence_end:\s*([\d.]+)/);
  return m ? Math.round(Number(m[1]) * 1000) : 0;
}

const lufs = (file) => {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', file, '-af', 'ebur128=peak=true', '-f', 'null', '-'], {
    encoding: 'utf8',
  });
  const hits = [...String(r.stderr).matchAll(/I:\s*(-?[\d.]+) LUFS/g)];
  return hits.length ? hits[hits.length - 1][1] : '?';
};

function cmdPlan() {
  console.log('foley pack — record these, one file each, named exactly:');
  for (const [id, what] of Object.entries(IDS)) console.log(`  ${id.padEnd(15)} ${what}`);
  console.log('\nthen: node scripts/foley.mjs ingest <folder>');
}

function cmdIngest() {
  const src = resolve(process.argv[3] ?? '');
  const to = arg('to', 'public/sfx');
  const outTs = arg('out', 'src/foley.ts');
  if (!src || !existsSync(src)) throw new Error('usage: foley.mjs ingest <folder> [--to public/sfx] [--out src/foley.ts]');
  mkdirSync(to, { recursive: true });
  const files = readdirSync(src).filter((f) => /\.(wav|mp3|m4a|aac|flac)$/i.test(f));
  if (!files.length) throw new Error(`no audio in ${src}`);
  const entries = [];
  for (const f of files) {
    const id = basename(f, extname(f)).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if (!IDS[id]) {
      console.log(`skip ${f}: not one of the pack ids (${Object.keys(IDS).join(', ')})`);
      continue;
    }
    const from = join(src, f);
    const lead = leadMs(from);
    const target = join(to, `foley-${id}.wav`);
    // Trim the leading silence, keep the transient, normalise the body to -20 LUFS.
    run('ffmpeg', [
      '-hide_banner', '-loglevel', 'error', '-y', '-i', from,
      '-af', 'silenceremove=start_periods=1:start_silence=0.05:start_threshold=-45dB,loudnorm=I=-20:TP=-3:LRA=7',
      '-ar', '48000', '-ac', '1', target,
    ], { stdio: ['ignore', 'pipe', 'pipe'] });
    const dur = duration(target);
    entries.push({ id, src: `sfx/foley-${id}.wav`, leadMs: lead, durS: Math.round(dur * 100) / 100 });
    console.log(`${id.padEnd(15)} ${dur.toFixed(2)} s  lead ${lead} ms  ${target}`);
  }
  if (!entries.length) throw new Error('nothing ingested');
  const ts = [
    '// Written by scripts/foley.mjs — the yard sounds recorded for this film.',
    '// leadMs is the silence at the head of the recording: the transient sits on the cue frame.',
    'export const foley = {',
    ...entries.map((e) => `  '${e.id}': { src: '${e.src}', leadMs: ${e.leadMs}, durS: ${e.durS} },`),
    '} as const;',
    '',
    'export type FoleyId = keyof typeof foley;',
    '',
  ].join('\n');
  writeFileSync(outTs, ts);
  console.log(`wrote ${outTs} (${entries.length} sounds)`);
}

function cmdLevels() {
  const dir = arg('dir', 'public/sfx');
  for (const [id, what] of Object.entries(IDS)) {
    const f = join(dir, `foley-${id}.wav`);
    if (!existsSync(f)) {
      console.log(`  ${id.padEnd(15)} MISSING   ${what}`);
      continue;
    }
    const size = Math.round(statSync(f).size / 1024);
    console.log(`  ${id.padEnd(15)} ${lufs(f)} LUFS  ${size} KB  ${what}`);
  }
}

const cmd = process.argv[2];
try {
  if (cmd === 'plan') cmdPlan();
  else if (cmd === 'ingest') cmdIngest();
  else if (cmd === 'levels') cmdLevels();
  else {
    console.log('foley.mjs plan | ingest <folder> [--to public/sfx] [--out src/foley.ts] | levels');
    process.exit(cmd ? 1 : 0);
  }
} catch (e) {
  console.error(`foley: ${e.message}`);
  process.exit(1);
}
