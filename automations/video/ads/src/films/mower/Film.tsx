// Ad 7 — The mower. 15 s, 1080×1920.
// Hook: the machine that quit. The turn is the crew showing up; the price closes it.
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
  again: 114,
  show: 206,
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
  { src: 'photos/lawn-palm-maintenance.webp', start: T.again, panX: -12 },
  { src: 'photos/palm-bed-fence.webp', start: T.show, panX: 10 },
  { src: 'photos/side-walkway-planters.webp', start: T.price, panX: -8 },
];

const PLATE_Y = 820;
const PLATE_H = 520;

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
  const phase = stripPhase(f, [T.show, T.price], { introFrom: T.again, introDur: 18 });
  const lift = at(f, T.off, 16, ease.in);

  return (
    <AbsoluteFill style={{ backgroundColor: W.ground }}>
      <PlateWindow photos={PHOTOS} w={1080} h={PLATE_H} y={PLATE_Y} phase={phase} lift={lift} pushZoom={0.24} pushDur={240} />

      {f < T.off && <Footer text={AREAS} y={1400} />}

      {f < T.lift + 20 && (
        <Hook src="hooks/hook-broken-mower.webp" liftAt={T.lift} panX={-6} position="50% 60%">
          <HookLine lines={['The mower', 'quit.']} y={1080} />
        </Hook>
      )}

      {f >= T.again && f < T.show && <Say lines={['Again.']} times={[T.again]} size={190} y={340} leaveAt={T.show} />}

      {f >= T.show && f < T.price && (
        <Say lines={['We show up.']} times={[T.show]} size={140} y={360} leaveAt={T.price} />
      )}

      {f >= T.price && f < T.off && <Price />}

      <Music src="music/bed.mp3" startFrom={16.6} volume={0.5} fadeIn={4} fadeOut={40} endAt={T.out} />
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
