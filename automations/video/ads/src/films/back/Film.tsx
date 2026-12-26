// Ad 5 — The back. 15 s, 1080×1920.
// Hook: real heat, real pain. The turn is the crew taking the mower; the price closes it.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { at, Cues, ease, Music, Words } from '../../kit';
import { sfx } from '../../sfx';
import { EndCard } from '../../shared/EndCard';
import { Hook, HookLine } from '../../shared/Hook';
import { Footer, PlateWindow, Say, stripPhase } from '../../shared/Plate';
import { AREAS, HOURS, PHONE, W, voice } from '../../shared/world';

const T = {
  lift: 96,
  back: 114,
  mow: 206,
  price: 292,
  off: 356,
  end: 372,
  out: 450,
} as const;

export const JOINS = [
  { at: 82, len: 16 },
  { at: 192, len: 16 },
  { at: 282, len: 16 },
  { at: 348, len: 14 },
];
export const LOCKUP = T.end;
export const duration = T.out;

const PHOTOS = [
  { src: 'photos/front-lawn-palms.webp', start: T.back, panX: -10 },
  { src: 'photos/side-walkway-planters.webp', start: T.mow, panX: 12 },
  { src: 'photos/backyard-gravel-tree.webp', start: T.price, panX: -8 },
];

const PLATE_Y = 780;
const PLATE_H = 600;

const Price: React.FC = () => {
  const f = useCurrentFrame();
  const land = at(f, T.price, 16, ease.out);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 340,
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${1 + 0.03 * (1 - land)})`,
        }}
      >
        <Words text="From $50." start={T.price} arrive="rise" dur={18} style={{ ...voice(180, 600), lineHeight: 1 }} />
      </div>
      <div style={{ position: 'absolute', left: 0, top: 560, width: '100%', textAlign: 'center' }}>
        <Words text="a cut" start={T.price + 6} arrive="cut" style={{ ...voice(48, 480) }} />
      </div>
    </>
  );
};

export const Film: React.FC = () => {
  const f = useCurrentFrame();
  const phase = stripPhase(f, [T.mow, T.price], { introFrom: T.back, introDur: 18 });
  const lift = at(f, T.off, 16, ease.in);

  return (
    <AbsoluteFill style={{ backgroundColor: W.ground }}>
      <PlateWindow photos={PHOTOS} w={1080} h={PLATE_H} y={PLATE_Y} phase={phase} lift={lift} pushZoom={0.24} pushDur={240} />

      {f < T.off && <Footer text={AREAS} y={1430} />}

      {f < T.lift + 20 && (
        <Hook src="hooks/hook-back-pain-heat.webp" liftAt={T.lift} panX={-6}>
          <HookLine lines={['Mowing in', 'this heat.']} y={1080} />
        </Hook>
      )}

      {f >= T.back && f < T.mow && (
        <Say lines={['Your back', "can't keep up."]} times={[T.back, T.back + 16]} size={128} y={300} leaveAt={T.mow} />
      )}

      {f >= T.mow && f < T.price && (
        <Say lines={['We mow it.']} times={[T.mow]} size={150} y={360} leaveAt={T.price} />
      )}

      {f >= T.price && f < T.off && <Price />}

      <Music src="music/bed.mp3" startFrom={14.2} volume={0.5} fadeIn={4} fadeOut={40} endAt={T.out} />
      <Cues
        cues={[
          { at: 82, ...sfx['mixkit-1530'], volume: 0.22, maxS: 0.6 },
          { at: 186, ...sfx['mixkit-2384'], volume: 0.16 },
          { at: 276, ...sfx['mixkit-1530'], volume: 0.26, maxS: 0.7, rate: 0.96 },
        ]}
      />

      {f >= T.end && (
        <EndCard at={T.end} w={1080} h={1920} claim={`Call ${PHONE}`} footer={[HOURS, AREAS]} />
      )}
    </AbsoluteFill>
  );
};
