// Sug's Property Services — the VSL. 1920×1080, 30 fps, ~82 s, voiced.
//
// The yard is the subject and it never leaves: the hook opens on it overgrown and whips to it clean, the problem
// act shows it getting worse, the solution act brings it back mowed and gravel-clean, and the closing number
// returns to the clean front yard the film opened on. The voiceover is the spine: every picture change sits where
// the voice says the thing it shows (frames come from voTiming.ts, measured from the Deepgram clips — never guessed).
import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { at, Cues, ease, Music, Photo, Words } from '../../kit';
import { sfx } from '../../sfx';
import { GRADE, W, label, voice } from '../../shared/world';
import { VO_CLIPS, VO_TOTAL } from './voTiming';
import { float } from './float';
import { Lockup, NumberBand, Person, Prices, Proof, Quote, Sheet } from './boards';

const C = (id: string) => VO_CLIPS.find((c) => c.id === id)!;
const P = (id: string) => C(id).picture;

const T = {
  whip: 58,
  b02: P('b02'),
  b03: P('b03'),
  b04: P('b04'),
  b05: P('b05'),
  b06: P('b06'),
  b07: P('b07'),
  b08: P('b08'),
  b09: P('b09'),
  b11: P('b11'),
  b12: P('b12'),
  b13: P('b13'),
  b14: P('b14'),
  sheet: P('b07') - 26,
  prices: P('b07') - 26 + 2,
  person: P('b08'),
  people: P('b09'),
  quoteCarry: P('b11') + 30,
  quote: P('b11') + 40,
  phone: P('b13') + 2,
  lock: P('b14') + 22,
  total: VO_TOTAL,
};

export const duration = T.total;
export const LOCKUP = T.lock;

export const JOINS = [
  { at: 58, len: 9 },
  { at: T.b03, len: 16 },
  { at: T.b04, len: 16 },
  { at: T.b05, len: 16 },
  { at: T.b06, len: 16 },
  { at: 1012, len: 16 },
  { at: 1104, len: 16 },
  { at: T.sheet, len: 22 },
  { at: T.person, len: 18 },
  { at: T.people, len: 18 },
  { at: T.quoteCarry, len: 18 },
  { at: T.phone, len: 22 },
  { at: T.lock, len: 20 },
];

// ---------------------------------------------------------------- the yard, carried

type Dir = 'up' | 'down' | 'left' | 'right';
const VEC: Record<Dir, [number, number]> = { up: [0, 1], down: [0, -1], left: [1, 0], right: [-1, 0] };

type Shot = {
  src: string;
  at: number;
  dir: Dir;
  dur: number;
  life: number;
  zoom?: number;
  panX?: number;
  panY?: number;
  position?: string;
};

const SHOTS: Shot[] = [
  { src: 'vsl/vsl-overgrown-yard.webp', at: 0, dir: 'up', dur: 1, life: 150, zoom: 0.16, panX: -12, position: '50% 50%' },
  { src: 'photos/front-yard-cactus.webp', at: 58, dir: 'left', dur: 9, life: 300, zoom: 0.09, panX: 8, position: '50% 52%' },
  { src: 'vsl/vsl-foxtails.webp', at: T.b03, dir: 'up', dur: 16, life: 320, zoom: 0.13, panX: 10, position: '50% 55%' },
  { src: 'vsl/vsl-sprinkler.webp', at: T.b04, dir: 'up', dur: 16, life: 150, zoom: 0.11, panX: -12, position: '50% 50%' },
  { src: 'vsl/vsl-overgrown-yard.webp', at: T.b05, dir: 'right', dur: 16, life: 220, zoom: 0.1, panX: 12, position: '50% 38%' },
  { src: 'photos/lawn-palm-maintenance.webp', at: T.b06, dir: 'up', dur: 16, life: 150, zoom: 0.13, panX: -10, position: '50% 52%' },
  { src: 'photos/palm-gravel-landscaping.webp', at: 1012, dir: 'up', dur: 16, life: 150, zoom: 0.11, panX: 10, position: '50% 50%' },
  { src: 'photos/side-yard-cactus.webp', at: 1104, dir: 'up', dur: 16, life: 90, zoom: 0.1, panX: -8, position: '50% 50%' },
  { src: 'photos/front-yard-cactus.webp', at: 2086, dir: 'up', dur: 16, life: 400, zoom: 0.11, panX: 10, position: '50% 46%' },
];

const Yard: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      {SHOTS.map((s, i) => {
        const next = SHOTS[i + 1];
        const entry = i === 0 ? 1 : at(f, s.at, s.dur, ease.inOut);
        const exit = next ? at(f, next.at, next.dur, ease.inOut) : 0;
        const [vx, vy] = VEC[s.dir];
        const [nx, ny] = next ? VEC[next.dir] : [0, 0];
        const x = (1 - entry) * vx * 1920 - exit * nx * 1920;
        const y = (1 - entry) * vy * 1080 - exit * ny * 1080;
        // the live idle: the yard keeps drifting at a constant, slow speed for as long as it holds
        const drift = float(f, s.at, 44, 150);
        if (f < s.at - 40 || f > (next?.at ?? 1e9) + 60) return null;
        return (
          <div key={i} style={{ position: 'absolute', left: -60, top: -60, width: 2040, height: 1200, transform: `translate(${x + drift}px, ${y}px)` }}>
            <Photo
              src={s.src}
              w={2040}
              h={1200}
              zoom={s.zoom ?? 0.1}
              panX={s.panX ?? 0}
              panY={s.panY}
              start={s.at - 30}
              dur={s.life}
              grade={GRADE}
              position={s.position ?? '50% 50%'}
            />
            {/* the one gold line the campaign signs every join with: it rides the incoming edge */}
            {s.dir === 'up' && <div style={{ position: 'absolute', left: 0, top: 0, width: 2040, height: 3, background: W.gold }} />}
            {s.dir === 'left' && <div style={{ position: 'absolute', left: 0, top: 0, width: 3, height: 1200, background: W.gold }} />}
            {s.dir === 'right' && <div style={{ position: 'absolute', right: 0, top: 0, width: 3, height: 1200, background: W.gold }} />}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- a statement over the yard

const Say: React.FC<{
  lines: string[];
  times: number[];
  x?: number;
  y: number;
  w?: number;
  size?: number;
  color?: string;
  leaveAt?: number;
  arrive?: 'rise' | 'cut' | 'blur';
  weight?: number;
}> = ({ lines, times, x = 154, y, w = 1400, size = 88, color = '#FAF6EC', leaveAt, arrive = 'rise', weight = 540 }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w }}>
    <Words
      text={lines.join('\n')}
      by="line"
      arrive={arrive}
      times={times}
      leaveAt={leaveAt}
      leave="cut"
      style={{ ...voice(size, weight), color, textAlign: 'left', lineHeight: 1.04 }}
    />
  </div>
);

const LockupAt: React.FC = () => {
  const f = useCurrentFrame();
  const up = at(f, T.lock, 20, ease.inOut);
  return (
    <div style={{ position: 'absolute', left: 0, top: (1 - up) * 1080, width: 1920, height: 1080, backgroundColor: W.ground }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 3, background: W.gold }} />
      <Lockup at={T.lock + 14} />
    </div>
  );
};

export const Film: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: W.ground }}>
      <Yard />

      {/* the hook asks the question while the yard is still a mess */}
      <Say lines={['Tired of landscapers', "who don't show up?"]} times={[4, 34]} y={650} size={86} color="#1B2A22" leaveAt={T.whip} />
      <div style={{ position: 'absolute', left: 154, top: 900, opacity: 0.001 + at(f, 30, 16, ease.out) * (1 - at(f, T.whip - 6, 10, ease.inOut)) * 0.92 }}>
        <span style={{ ...label(34), color: '#F2E9D8' }}>Victorville · Hesperia · Apple Valley</span>
      </div>

      {/* the promise, on the clean yard */}
      <Say lines={['No surprise fees.', 'No second job.']} times={[T.b02 + 6, T.b02 + 66]} y={132} size={84} leaveAt={T.b03 - 4} arrive="cut" />

      {/* the problem */}
      <Say lines={['Two missed weeks.']} times={[T.b03 + 10]} y={690} size={88} leaveAt={T.b03 + 128} />
      <Say lines={['A field of foxtails.']} times={[T.b03 + 132]} y={690} size={88} leaveAt={T.b04 - 4} />
      <Say lines={['Nobody has time', 'for that.']} times={[T.b05 + 8, T.b05 + 46]} y={120} size={88} color="#1B2A22" leaveAt={T.b06 - 4} />

      {/* the solution */}
      <Say lines={['Show up on time.']} times={[T.b06 + 10]} y={120} size={88} leaveAt={1012} />
      <Say lines={['Every detail.']} times={[1030]} y={120} size={88} leaveAt={1104} />
      <Say lines={['Agreed in writing.']} times={[1122]} y={120} size={88} leaveAt={T.sheet} />

      {/* the boards */}
      <Sheet riseAt={T.sheet} panelsAt={[T.person, T.people, T.quoteCarry]} liftAt={T.phone}>
        <Prices from={T.prices} />
        <Person from={T.person + 14} />
        <Proof from={T.people + 14} />
        <Quote at={T.quote} />
      </Sheet>

      {/* the closing: the clean yard returns, the number arrives under it */}
      <NumberBand at={T.phone + 10} />
      <LockupAt />

      <Music src="music/bed.mp3" startFrom={1.5} volume={0.26} fadeIn={24} fadeOut={46} endAt={T.total} duck={[58, T.b03, T.b06, T.sheet, T.b13]} duckBy={0.3} />
      <Cues
        cues={[
          { at: 58, ...sfx['mixkit-1530'], volume: 0.3, maxS: 0.7 },
          { at: T.sheet, ...sfx['mixkit-1530'], volume: 0.22, maxS: 0.6 },
          { at: T.person, ...sfx['mixkit-2384'], volume: 0.14 },
          { at: T.people, ...sfx['mixkit-2384'], volume: 0.14 },
          { at: T.quoteCarry, ...sfx['mixkit-2384'], volume: 0.14 },
        ]}
      />

      {VO_CLIPS.map((c) => (
        <Voice key={c.id} file={c.file} start={c.start} end={c.end} />
      ))}
    </AbsoluteFill>
  );
};

/** The lockup's own cream board, rising over the closing shot. */
const Voice: React.FC<{ file: string; start: number; end: number }> = ({ file, start, end }) => (
  <Sequence from={start} durationInFrames={Math.max(1, end - start + 3)} layout="none" name={file}>
    <Audio src={staticFile(file)} volume={1} />
  </Sequence>
);

export default Film;
