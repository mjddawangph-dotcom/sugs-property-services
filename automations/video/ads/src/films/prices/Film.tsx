// Ad 4 — Three prices. 15 s, 1080×1920.
// The information ad: the published starting prices, the whole service list, the
// rating and the number, on one board that scrolls as it fills.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { at, Cues, ease, Music, Photo, settle, Words } from '../../kit';
import { EndCard } from '../../shared/EndCard';
import { Stars } from '../../shared/Stars';
import { AREAS, GRADE, HOURS, PHONE, W, label, voice } from '../../shared/world';
import { sfx } from '../../sfx';

const T = {
  hook: 0,
  p1: 24,
  p2: 66,
  p3: 108,
  scroll: 156,
  more: 170,
  rating: 216,
  end: 288,
  out: 360,
} as const;

export const JOINS = [
  { at: 156, len: 18 },
  { at: 280, len: 8 },
];
export const LOCKUP = T.end - 6;
export const duration = T.out;

const SCROLL = 260;

const Rule: React.FC<{ at: number; y: number; w?: number; color?: string; left?: number }> = ({ at: start, y, w = 908, color = W.hairline, left = 86 }) => {
  const f = useCurrentFrame();
  const p = at(f, start, 14, ease.out);
  return <div style={{ position: 'absolute', left, top: y, width: w * p, height: 1.5, backgroundColor: color }} />;
};

const Row: React.FC<{ top: number; at: number; name: string; from: string; amount: string; unit?: string; photo: string }> = ({ top, at: start, name, from, amount, unit, photo }) => {
  const f = useCurrentFrame();
  const p = settle(f, start, 5);
  const q = at(f, start, 7, ease.out);
  if (f < start) return null;
  return (
    <>
      <div style={{ position: 'absolute', left: 86, top: top + 8, width: 190, height: 150, opacity: q }}>
        <Photo src={photo} w={190} h={150} zoom={0.12} start={start - 30} dur={420} grade={GRADE} />
      </div>
      <div style={{ position: 'absolute', left: 86, top, width: 908, display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
        <div style={{ transform: `translateX(${(1 - q) * -26}px)`, opacity: q, marginLeft: 226 }}>
          <Words text={name} by="line" arrive="cut" start={start} style={{ ...voice(50, 500), color: W.ink }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, transform: `scale(${1 + 0.09 * (1 - p)})`, transformOrigin: '100% 100%' }}>
          <span style={{ ...label(44), color: W.muted }}>{from}</span>
          <Words text={amount} by="line" arrive="cut" start={start} style={{ ...voice(140, 580), letterSpacing: '-0.035em', lineHeight: 0.9 }} />
          {unit && <span style={{ ...label(40), color: W.muted }}>{unit}</span>}
        </div>
      </div>
      <Rule at={start + 4} y={top + 182} />
    </>
  );
};

export const Film: React.FC = () => {
  const f = useCurrentFrame();
  const scroll = at(f, T.scroll, 18, ease.inOut) * SCROLL;
  const creep = 0.35 * f;
  const more = settle(f, T.more, 6);
  const rate = settle(f, T.rating, 6);

  return (
    <AbsoluteFill style={{ backgroundColor: W.ground }}>
      {/* the page: fills, then scrolls up as one sheet */}
      <div style={{ position: 'absolute', inset: 0, transform: `translateY(${-scroll - creep}px)` }}>
        {f < T.scroll && (
          <>
            <div style={{ position: 'absolute', left: 86, top: 240, width: 908 }}>
              <Words text={'Three prices.\nNothing hidden.'} by="line" arrive="cut" times={[0, 0]} style={{ ...voice(112, 560), lineHeight: 1.08 }} />
            </div>
            <div style={{ position: 'absolute', left: 86, top: 500 }}>
              <div style={{ width: 320 * at(f, -10, 16, ease.out), height: 3, backgroundColor: W.gold }} />
            </div>
          </>
        )}

        <Row top={540} at={T.p1} name="Mowing" from="from" amount="$50" photo="photos/lawn-palm-maintenance.webp" />
        <Row top={760} at={T.p2} name="Cleanups" from="from" amount="$150" photo="photos/backyard-gravel-tree.webp" />
        <Row top={980} at={T.p3} name="Sprinklers" from="from" amount="$85" photo="photos/side-walkway-planters.webp" />

        <div style={{ position: 'absolute', left: 86, top: 1210, width: 908, transform: `translateY(${(1 - more) * 18}px)`, opacity: 0.001 + more }}>
          <Words text="And five more." by="line" arrive="cut" start={T.more} style={{ ...voice(72, 520) }} />
        </div>
        <div style={{ position: 'absolute', left: 86, top: 1320, width: 908 }}>
          <Words
            text={'Weed treatment · Trimming · Fertilization\nSeasonal cleanup · Sod and turf'}
            by="line"
            arrive="cut"
            times={[T.more + 8, T.more + 14]}
            style={{ ...label(42), color: W.ink, lineHeight: 1.35 }}
          />
        </div>

        <div style={{ position: 'absolute', left: 86, top: 1440, width: 908, display: 'flex', alignItems: 'center', gap: 24, opacity: 0.001 + rate }}>
          <Stars at={T.rating + 2} size={36} />
          <Words text="5.0 on Google" by="line" arrive="cut" start={T.rating + 6} style={{ ...label(48), color: W.ink }} />
        </div>
      </div>

      {/* the local line stays put while the page moves */}
      <div style={{ position: 'absolute', left: 0, top: 1420, width: '100%', textAlign: 'center' }}>
        <span style={label(40)}>{HOURS}</span>
      </div>
      <div style={{ position: 'absolute', left: 0, top: 1470, width: '100%', textAlign: 'center' }}>
        <span style={label(40)}>{AREAS}</span>
      </div>

      <Music src="music/bed.mp3" startFrom={14.33} volume={0.5} fadeIn={4} fadeOut={44} endAt={T.out} />
      <Cues
        cues={[
          { at: T.scroll, ...sfx['mixkit-1530'], volume: 0.26, maxS: 0.7 },
          { at: T.more + 8, ...sfx['mixkit-2384'], volume: 0.16 },
        ]}
      />

      {f >= T.end - 6 && <AbsoluteFill style={{ backgroundColor: W.ground }} />}
      {f >= T.end - 6 && <EndCard at={T.end - 6} w={1080} h={1920} claim={`Call ${PHONE}`} footer={[HOURS, AREAS]} />}
    </AbsoluteFill>
  );
};
