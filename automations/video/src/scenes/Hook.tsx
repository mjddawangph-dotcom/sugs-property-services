import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Accent, Fade, Kicker, Reveal, TopBar} from '../components/ui';
import {COLORS, COPY, FONT, PHOTOS} from '../theme';
import {L} from '../layout';

/**
 * HOOK — 3.0s (frames 0–89).
 * Full-bleed crop, fast settle out of a punch-in, and one question the viewer
 * answers in their own head. The photo band used later would be too calm here.
 */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  const zoom = interpolate(frame, [0, durationInFrames], [1.19, 1.04], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const drift = interpolate(frame, [0, durationInFrames], [0, -18], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.forestDeep}}>
      <Img
        src={staticFile(`photos/${PHOTOS.hook}.webp`)}
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: '50% 46%',
          transform: `scale(${zoom}) translateY(${drift}px)`,
          filter: 'saturate(1.02) contrast(1.03) brightness(0.94)',
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(8,10,9,0.9) 0%, rgba(8,10,9,0.4) 26%, rgba(8,10,9,0.3) 52%, rgba(8,10,9,0.84) 82%, rgba(8,10,9,0.95) 100%)',
        }}
      />

      <div style={{position: 'absolute', left: L.margin, right: L.margin, top: 356}}>
        <Kicker text={COPY.hookKicker} delay={-12} />
        <div style={{marginTop: 30}}>
          {COPY.hookLines.map((line, index) => (
            <Reveal
              key={line}
              delay={8 + index * 7}
              dur={18}
              style={{
                fontFamily: FONT,
                fontSize: 104,
                fontWeight: 900,
                lineHeight: 0.94,
                letterSpacing: '-0.035em',
                color: index === COPY.hookLines.length - 1 ? COLORS.gold : COLORS.cream,
                textShadow: '0 8px 34px rgba(0,0,0,0.5)',
              }}
            >
              {line}
            </Reveal>
          ))}
        </div>
        <Accent delay={32} width={152} style={{marginTop: 40}} />
      </div>

      <div style={{position: 'absolute', left: L.margin, bottom: 372}}>
        <Fade delay={38} dur={20} y={18}>
          <div
            style={{
              fontFamily: FONT,
              fontSize: 27,
              fontWeight: 600,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: COLORS.creamFaint,
            }}
          >
            {COPY.hookFoot}
          </div>
        </Fade>
      </div>

      <TopBar delay={8} />
    </AbsoluteFill>
  );
};
