// Ad 6 — Overgrown. 15 s, 1080×1920.
// Hook: the yard nobody has touched. The turn is the reclaim; the verbs prove it.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { at, Cues, ease, Music } from '../../kit';
import { sfx } from '../../sfx';
import { EndCard } from '../../shared/EndCard';
import { Hook, HookLine } from '../../shared/Hook';
import { Footer, PlateWindow, Say, stripPhase } from '../../shared/Plate';
import { AREAS, HOURS, W } from '../../shared/world';

const T = {
  lift: 100,
  knee: 118,
  take: 206,
  done: 292,
  off: 356,
  end: 372,
  out: 450,
} as const;

export const JOINS = [
  { at: 86, len: 16 },
  { at: 192, len: 16 },
  { at: 282, len: 16 },
  { at: 348, len: 14 },
];
export const LOCKUP = T.end;
export const duration = T.out;

const PHOTOS = [
  { src: 'photos/front-yard-cactus.webp', start: T.knee, panX: -10 },
  { src: 'photos/backyard-gravel-tree.webp', start: T.take, panX: 12 },
  { src: 'photos/front-lawn-palms.webp', start: T.done, panX: -8 },
];

const PLATE_Y = 820;
const PLATE_H = 520;

export const Film: React.FC = () => {
  const f = useCurrentFrame();
  const phase = stripPhase(f, [T.take, T.done], { introFrom: T.knee, introDur: 18 });
  const lift = at(f, T.off, 16, ease.in);

  return (
    <AbsoluteFill style={{ backgroundColor: W.ground }}>
      <PlateWindow photos={PHOTOS} w={1080} h={PLATE_H} y={PLATE_Y} phase={phase} lift={lift} pushZoom={0.24} pushDur={240} />

      {f < T.off && <Footer text="Lawn and yard care · High Desert" y={1400} />}

      {f < T.lift + 20 && (
        <Hook src="hooks/hook-overgrown-yard.webp" liftAt={T.lift} panX={8} position="50% 55%">
          <HookLine lines={["It's been", 'a while.']} y={1080} />
        </Hook>
      )}

      {f >= T.knee && f < T.take && (
        <Say lines={['Knee-high', 'weeds.']} times={[T.knee, T.knee + 14]} size={140} y={300} leaveAt={T.take} />
      )}

      {f >= T.take && f < T.done && (
        <Say lines={['We take it', 'back.']} times={[T.take, T.take + 12]} size={132} y={320} leaveAt={T.done} />
      )}

      {f >= T.done && f < T.off && (
        <Say
          lines={['Mowed.', 'Edged.', 'Blown.']}
          times={[T.done, T.done + 24, T.done + 48]}
          size={130}
          y={300}
          leaveAt={T.off}
        />
      )}

      <Music src="music/bed.mp3" startFrom={10.44} volume={0.5} fadeIn={4} fadeOut={40} endAt={T.out} />
      <Cues
        cues={[
          { at: 86, ...sfx['mixkit-1530'], volume: 0.22, maxS: 0.6 },
          { at: 186, ...sfx['mixkit-2384'], volume: 0.16 },
          { at: 276, ...sfx['mixkit-1530'], volume: 0.26, maxS: 0.7, rate: 0.96 },
        ]}
      />

      {f >= T.end && (
        <EndCard
          at={T.end}
          w={1080}
          h={1920}
          claim="Get a quote"
          sub="sugspropertyservices.com"
          footer={[HOURS, AREAS]}
        />
      )}
    </AbsoluteFill>
  );
};
