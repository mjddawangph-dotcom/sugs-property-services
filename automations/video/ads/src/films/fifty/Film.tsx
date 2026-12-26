// Ad 1 — Fifty. 12 s, 1080×1920.
// The price is the whole hook; the plates are real work; the gold edge ties them.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { at, Cues, ease, Music, RiseLine, Words } from '../../kit';
import { sfx } from '../../sfx';
import { EndCard } from '../../shared/EndCard';
import { Footer, PlateWindow, Rise, Say, stripPhase } from '../../shared/Plate';
import { AREAS, HOURS, PHONE, W, voice } from '../../shared/world';

const T = {
  price: 0,
  mowed: 84,
  edged: 126,
  tidied: 168,
  days: 210,
  end: 288,
  out: 360,
} as const;

export const JOINS = [
  { at: 70, len: 16 },
  { at: 112, len: 16 },
  { at: 154, len: 16 },
  { at: 196, len: 16 },
  { at: 278, len: 12 },
];
export const LOCKUP = T.end - 6;
export const duration = T.out;

const PHOTOS = [
  { src: 'photos/front-lawn-palms.webp', start: -20, panX: -12 },
  { src: 'photos/lawn-palm-maintenance.webp', start: T.mowed, panX: 14 },
  { src: 'photos/front-yard-cactus.webp', start: T.edged, panX: -10 },
  { src: 'photos/side-walkway-planters.webp', start: T.tidied, panX: 12 },
  { src: 'photos/backyard-gravel-tree.webp', start: T.days, panX: -8 },
];

const PLATE_Y = 700;
const PLATE_H = 540;

const Price: React.FC = () => {
  const f = useCurrentFrame();
  const land = at(f, T.price - 12, 16, ease.out);
  return (
    <>
      <div style={{ position: 'absolute', left: 0, top: 240, width: '100%', textAlign: 'center' }}>
        <Words text="Mowing from" start={-20} arrive="cut" style={{ ...voice(72, 500), textAlign: 'center' }} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 316,
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${1 + 0.03 * (1 - land)})`,
        }}
      >
        <Words text="$50" start={T.price - 12} arrive="rise" dur={18} style={{ ...voice(300, 620), lineHeight: 0.94 }} />
      </div>
      <div style={{ position: 'absolute', left: 0, top: 606, width: '100%', textAlign: 'center' }}>
        <Words text="a cut" start={-6} arrive="cut" style={{ ...voice(48, 480), letterSpacing: '0em' }} />
      </div>
    </>
  );
};

export const Film: React.FC = () => {
  const f = useCurrentFrame();
  const phase = stripPhase(f, [70, 112, 154, 196], { introFrom: -40, introDur: 20 });
  const lift = at(f, T.end - 16, 16, ease.in);

  return (
    <AbsoluteFill style={{ backgroundColor: W.ground }}>
      <PlateWindow photos={PHOTOS} w={1080} h={PLATE_H} y={PLATE_Y} phase={phase} lift={lift} />

      {f < T.end - 10 && <Footer text={AREAS} y={1330} />}

      {f < T.mowed && <Price />}
      {f >= T.mowed && f < T.edged && <Say lines={['Mowed.']} times={[T.mowed]} size={170} y={430} leaveAt={T.edged} weight={540} />}
      {f >= T.edged && f < T.tidied && <Say lines={['Edged.']} times={[T.edged]} size={170} y={430} leaveAt={T.tidied} weight={540} />}
      {f >= T.tidied && f < T.days && <Say lines={['Tidied.']} times={[T.tidied]} size={170} y={430} leaveAt={T.days} weight={540} />}
      {f >= T.days && f < T.end - 10 && (
        <Rise at={T.days}>
          <RiseLine text="Open 7 days." at={T.days} size={140} color={W.ink} weight={520} y={430 + 87} />
        </Rise>
      )}

      <Music src="music/bed.mp3" startFrom={12.84} volume={0.5} fadeIn={4} fadeOut={40} endAt={T.out} />
      <Cues
        cues={[
          { at: 70, ...sfx['mixkit-1530'], volume: 0.22, maxS: 0.6 },
          { at: 154, ...sfx['mixkit-2384'], volume: 0.16 },
          { at: 278, ...sfx['mixkit-1530'], volume: 0.26, maxS: 0.7, rate: 0.96 },
        ]}
      />

      {f >= T.end - 6 && (
        <EndCard at={T.end - 6} w={1080} h={1920} claim={`Call ${PHONE}`} footer={[HOURS, AREAS]} />
      )}
    </AbsoluteFill>
  );
};
