// Ad 2 — Foxtails. 15 s, 1080×1350.
// A customer's own words name the problem; a customer's own words close it.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { at, Cues, ease, Music, RiseLine, Words } from '../../kit';
import { sfx } from '../../sfx';
import { EndCard } from '../../shared/EndCard';
import { Footer, PlateWindow, Say, stripPhase } from '../../shared/Plate';
import { Stars } from '../../shared/Stars';
import { AREAS, HOURS, W, label, voice } from '../../shared/world';

const T = {
  hook: 0,
  handled: 78,
  quote: 132,
  keep: 258,
  end: 360,
  out: 450,
} as const;

export const JOINS = [
  { at: 64, len: 16 },
  { at: 118, len: 16 },
  { at: 244, len: 16 },
  { at: 350, len: 10 },
];
export const LOCKUP = T.end - 6;
export const duration = T.out;

const PHOTOS = [
  { src: 'photos/side-yard-cactus.webp', start: 0, panX: -10 },
  { src: 'photos/backyard-gravel-tree.webp', start: T.handled, panX: 12 },
  { src: 'photos/front-yard-cactus.webp', start: T.quote, panX: -8 },
  { src: 'photos/front-lawn-palms.webp', start: T.keep, panX: 10 },
];

const PLATE_Y = 240;
const PLATE_H = 460;

export const Film: React.FC = () => {
  const f = useCurrentFrame();
  const phase = stripPhase(f, [64, 118, 244], { introFrom: -40, introDur: 20 });
  const lift = at(f, T.end - 16, 16, ease.in);

  return (
    <AbsoluteFill style={{ backgroundColor: W.ground }}>
      <PlateWindow photos={PHOTOS} w={1080} h={PLATE_H} y={PLATE_Y} phase={phase} lift={lift} />

      {f < T.end - 10 && <Footer text="Lawn and yard care · High Desert" y={1180} />}

      {f < T.handled && <Say lines={['Foxtails', 'and stickers.']} times={[0, 3]} size={108} y={800} leaveAt={T.handled} />}
      {f >= T.handled && f < T.quote && (
        <RiseLine text="Handled." at={T.handled} size={150} color={W.ink} weight={540} y={900 + 119} />
      )}

      {f >= T.quote && f < T.keep && (
        <>
          <Say
            lines={['So helpful especially', 'since I have kids and dogs.']}
            times={[T.quote, T.quote + 5, T.quote + 10]}
            size={64}
            y={830}
            leaveAt={T.keep}
          />
          <div style={{ position: 'absolute', left: 0, top: 982, width: '100%' }}>
            <Stars at={T.quote + 26} size={40} />
          </div>
          <div style={{ position: 'absolute', left: 0, top: 1028, width: '100%', textAlign: 'center' }}>
            <Words text="Katherine M. · Google review" by="line" arrive="cut" start={T.quote + 30} style={{ ...label(40), textAlign: 'center' }} />
          </div>
        </>
      )}

      {f >= T.keep && <Say lines={['We keep it', 'that way.']} times={[T.keep, T.keep + 4]} size={88} y={850} leaveAt={T.end - 10} />}

      <Music src="music/bed.mp3" startFrom={10.44} volume={0.5} fadeIn={4} fadeOut={48} endAt={T.out} />
      <Cues
        cues={[
          { at: 64, ...sfx['mixkit-1530'], volume: 0.22, maxS: 0.6 },
          { at: 244, ...sfx['mixkit-2384'], volume: 0.16 },
          { at: 350, ...sfx['mixkit-1530'], volume: 0.26, maxS: 0.7, rate: 0.96 },
        ]}
      />

      {f >= T.end - 6 && (
        <EndCard
          at={T.end - 6}
          w={1080}
          h={1920}
          claim="Get a property quote"
          sub="sugspropertyservices.com"
          footer={[HOURS, AREAS]}
        />
      )}
    </AbsoluteFill>
  );
};
