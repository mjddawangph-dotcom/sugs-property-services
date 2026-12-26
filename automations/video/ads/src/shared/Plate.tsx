// The campaign's signature: a plate of real work held in a window, with the clean
// gold edge that rides its top like the edge of a cut lawn. The strip carries from
// plate to plate as one move; the type is stamped on the cream around it.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { at, ease, Photo, Words } from '../kit';
import { GRADE, W, label, voice } from './world';

export type PlatePhoto = {
  src: string;
  /** The frame its own slow push starts on. */
  start: number;
  panX?: number;
  position?: string;
  zoom?: number;
};

/** The strip's position in plates: -1 is empty above the first plate. */
export const stripPhase = (f: number, marks: number[], { introFrom = -2, introDur = 16, dur = 16 } = {}) => {
  let p = -1 + at(f, introFrom, introDur, ease.out);
  for (const m of marks) p += at(f, m, dur, ease.inOut);
  return p;
};

export const PlateWindow: React.FC<{
  photos: PlatePhoto[];
  w: number;
  h: number;
  y: number;
  phase: number;
  /** 0..1: the whole window leaves upward, carrying its edge (the plate lifts off). */
  lift?: number;
  /** The slow push every plate makes while it holds: total scale and length in frames. */
  pushZoom?: number;
  pushDur?: number;
}> = ({ photos, w, h, y, phase, lift = 0, pushZoom = 0.15, pushDur = 360 }) => {
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: y,
        width: w,
        height: h,
        overflow: 'hidden',
        transform: `translateY(${-lift * (y + h + 40)}px)`,
        backgroundColor: W.ground,
      }}
    >
      <div style={{ position: 'absolute', left: 0, top: 0, width: w, transform: `translateY(${-phase * h}px)` }}>
        {photos.map((ph, i) => (
          <div key={i} style={{ position: 'absolute', left: 0, top: i * h, width: w, height: h }}>
            <Photo
              src={ph.src}
              w={w}
              h={h - 3}
              zoom={ph.zoom ?? pushZoom}
              panX={ph.panX ?? 0}
              start={ph.start - Math.round(pushDur / 3)}
              dur={pushDur}
              position={ph.position ?? '50% 50%'}
              grade={GRADE}
              style={{ position: 'absolute', top: 3, left: 0 }}
            />
            {/* the edge: the one gold line in the film */}
            <div style={{ position: 'absolute', left: 0, top: 0, width: w, height: 3, background: W.gold }} />
            <div style={{ position: 'absolute', left: 0, bottom: 0, width: w, height: 1, background: W.hairline }} />
          </div>
        ))}
      </div>
    </div>
  );
};

/** A statement on the cream, stamped line by line, with a slow creep while it holds. */
export const Say: React.FC<{
  lines: string[];
  times: number[];
  size: number;
  y: number;
  weight?: number;
  leaveAt?: number;
  /** Frame the creep starts from (default: the first line). */
  creepFrom?: number;
  color?: string;
}> = ({ lines, times, size, y, weight = 520, leaveAt, creepFrom, color }) => {
  const f = useCurrentFrame();
  const c = (f - (creepFrom ?? times[0])) * 0.5;
  return (
    <div style={{ position: 'absolute', left: 0, top: y, width: '100%', transform: `translateY(${-c}px)` }}>
      <Words
        text={lines.join('\n')}
        by="line"
        arrive="cut"
        times={times}
        leaveAt={leaveAt}
        leave="cut"
        style={{ ...voice(size, weight), color: color ?? W.ink, textAlign: 'center' }}
      />
    </div>
  );
};

/** A slow continuous drift for a masked rise, so a read hold never freezes. */
export const Rise: React.FC<{ at: number; children: React.ReactNode }> = ({ at: start, children }) => {
  const f = useCurrentFrame();
  return <div style={{ position: 'absolute', inset: 0, transform: `translateY(${-0.5 * (f - start)}px)` }}>{children}</div>;
};

/** The area line that runs under every plate. */
export const Footer: React.FC<{ text: string; y: number; size?: number }> = ({ text, y, size = 40 }) => (
  <div style={{ position: 'absolute', left: 0, top: y, width: '100%', textAlign: 'center' }}>
    <span style={label(size)}>{text}</span>
  </div>
);

/** The film's floor: one flat cream, nothing under it. */
export const Ground: React.FC = () => <AbsoluteFill style={{ backgroundColor: W.ground }} />;
