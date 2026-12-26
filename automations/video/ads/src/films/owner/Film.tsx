// Ad 3 — The owner. 12 s, 1080×1920.
// A face, a customer's line about talking to him, and the site's own promises.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { at, Cues, ease, Music, RiseLine, Words } from '../../kit';
import { sfx } from '../../sfx';
import { EndCard } from '../../shared/EndCard';
import { Footer, PlateWindow, Rise, Say, stripPhase } from '../../shared/Plate';
import { Stars } from '../../shared/Stars';
import { AREAS, HOURS, PHONE, W, label } from '../../shared/world';

const T = {
  hook: 0,
  quote: 72,
  trust: 180,
  end: 288,
  out: 360,
} as const;

export const JOINS = [
  { at: 166, len: 16 },
  { at: 278, len: 12 },
];
export const LOCKUP = T.end - 6;
export const duration = T.out;

const PHOTOS = [
  { src: 'photos/owner-portrait.webp', start: -10, position: '50% 0%', zoom: 0.1, panX: 0 },
  { src: 'photos/front-lawn-palms.webp', start: T.trust, panX: -10, zoom: 0.3 },
];

const PLATE_Y = 700;
const PLATE_H = 540;

export const Film: React.FC = () => {
  const f = useCurrentFrame();
  const phase = stripPhase(f, [166], { introFrom: -40, introDur: 20 });
  const lift = at(f, T.end - 16, 16, ease.in);

  return (
    <AbsoluteFill style={{ backgroundColor: W.ground }}>
      <PlateWindow photos={PHOTOS} w={1080} h={PLATE_H} y={PLATE_Y} phase={phase} lift={lift} />

      {f < T.end - 10 && <Footer text={AREAS} y={1330} />}

      {f < T.quote && <Say lines={['You talk', 'to the owner.']} times={[0, 5]} size={104} y={280} leaveAt={T.quote} weight={540} />}

      {f >= T.quote && f < T.trust && (
        <>
          <Rise at={T.quote}>
            <RiseLine text="Great at communicating." at={T.quote} size={124} maxWidth={920} color={W.ink} weight={540} y={395} />
          </Rise>
          <div style={{ position: 'absolute', left: 0, top: 552, width: '100%' }}>
            <Stars at={T.quote + 26} size={34} />
          </div>
          <div style={{ position: 'absolute', left: 0, top: 598, width: '100%', textAlign: 'center' }}>
            <Words text="Katherine M. · Google review" by="line" arrive="cut" start={T.quote + 30} style={{ ...label(40), textAlign: 'center' }} />
          </div>
        </>
      )}

      {f >= T.trust && <Say lines={['On time.', 'Price agreed first.']} times={[T.trust, T.trust + 5]} size={92} y={330} leaveAt={T.end - 10} />}

      <Music src="music/bed.mp3" startFrom={12.84} volume={0.5} fadeIn={4} fadeOut={40} endAt={T.out} />
      <Cues
        cues={[
          { at: 166, ...sfx['mixkit-1530'], volume: 0.24, maxS: 0.6 },
          { at: 278, ...sfx['mixkit-1530'], volume: 0.26, maxS: 0.7, rate: 0.96 },
        ]}
      />

      {f >= T.end - 6 && <EndCard at={T.end - 6} w={1080} h={1920} claim={`Call ${PHONE}`} footer={[HOURS, AREAS]} />}
    </AbsoluteFill>
  );
};
