// The hook: a full-bleed vertical picture, already pushing in at frame 0, with one
// line of type on its lower third. It leaves by lifting off as one sheet — the gold
// edge leads, the cream world is behind it — so the join is carried, never a cut.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { at, ease, Photo, Words } from '../kit';
import { GRADE, W, voice } from './world';

export const Hook: React.FC<{
  src: string;
  liftAt: number;
  liftDur?: number;
  panX?: number;
  zoom?: number;
  position?: string;
  children?: React.ReactNode;
}> = ({ src, liftAt, liftDur = 18, panX = -24, zoom = 0.2, position = '50% 45%', children }) => {
  const f = useCurrentFrame();
  const lift = at(f, liftAt, liftDur, ease.in);
  return (
    <div style={{ position: 'absolute', inset: 0, transform: `translateY(${-lift * 1920}px)` }}>
      <Photo src={src} w={1080} h={1920} zoom={zoom} panX={panX} start={-60} dur={220} grade={GRADE} position={position} />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to top, rgba(10,18,14,0.82) 0%, rgba(10,18,14,0.52) 26%, rgba(10,18,14,0.12) 52%, rgba(10,18,14,0.10) 78%, rgba(10,18,14,0.42) 100%)',
        }}
      />
      <div style={{ position: 'absolute', left: 0, bottom: 0, width: '100%', height: 4, background: W.gold }} />
      {children}
    </div>
  );
};

/** The hook line: two short lines, already set at frame 0, creeping so the hold never freezes. */
export const HookLine: React.FC<{ lines: string[]; y?: number; size?: number }> = ({ lines, y = 1090, size = 116 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: 'absolute', left: 0, top: y, width: '100%', transform: `translateY(${-0.4 * f}px)` }}>
      <Words
        text={lines.join('\n')}
        by="line"
        arrive="cut"
        start={-10}
        style={{
          ...voice(size, 560),
          color: '#FAF6EC',
          textAlign: 'center',
          textShadow: '0 2px 26px rgba(0,0,0,0.42)',
        }}
      />
    </div>
  );
};
