import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Accent, Badge, Fade, Kicker, Reveal} from '../components/ui';
import {COLORS, COPY, FONT, PHOTOS} from '../theme';
import {L} from '../layout';

/** 2.2s — the ask. Logo, number, and where to request the quote. */
export const Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  const zoom = interpolate(frame, [0, durationInFrames], [1.14, 1.02], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.forestDeep}}>
      <Img
        src={staticFile(`photos/${PHOTOS.cta}.webp`)}
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: '50% 50%',
          transform: `scale(${zoom})`,
          filter: 'saturate(1.02) contrast(1.05) brightness(0.9)',
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(6,10,8,0.86) 0%, rgba(6,10,8,0.46) 24%, rgba(6,10,8,0.58) 56%, rgba(6,10,8,0.9) 84%, rgba(6,10,8,0.96) 100%)',
        }}
      />

      <div style={{position: 'absolute', left: L.margin, right: L.margin, top: 652}}>
        <Fade delay={2} dur={16} y={14}>
          <Badge size={168} idPrefix="cta" />
        </Fade>

        <div style={{marginTop: 44}}>
          <Kicker text={COPY.ctaKicker} delay={7} />
        </div>

        <div style={{marginTop: 26}}>
          {COPY.ctaLines.map((line, index) => (
            <Reveal
              key={line}
              delay={11 + index * 6}
              dur={17}
              style={{
                fontFamily: FONT,
                fontSize: 84,
                fontWeight: 900,
                lineHeight: 0.98,
                letterSpacing: '-0.04em',
                color: COLORS.cream,
                textShadow: '0 8px 30px rgba(0,0,0,0.45)',
              }}
            >
              {line}
            </Reveal>
          ))}
        </div>

        <Accent delay={26} width={160} style={{marginTop: 34}} />

        <Fade delay={19} dur={18} y={26} style={{marginTop: 28}}>
          <div
            style={{
              fontFamily: FONT,
              fontSize: 102,
              fontWeight: 800,
              letterSpacing: '-0.035em',
              color: COLORS.gold,
              lineHeight: 1.06,
            }}
          >
            {COPY.phone}
          </div>
        </Fade>

        <Fade delay={27} dur={18} y={18} style={{marginTop: 30}}>
          <div
            style={{
              fontFamily: FONT,
              fontSize: 38,
              fontWeight: 600,
              letterSpacing: '-0.01em',
              color: COLORS.cream,
            }}
          >
            {COPY.site}
          </div>
        </Fade>
      </div>

      <div
        style={{
          position: 'absolute',
          left: L.margin,
          right: L.margin,
          bottom: 372,
        }}
      >
        <Fade delay={34} dur={18} y={14}>
          <div
            style={{
              borderTop: `1px solid ${COLORS.hairline}`,
              paddingTop: 26,
              fontFamily: FONT,
              fontSize: 23,
              fontWeight: 600,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'rgba(230, 192, 123, 0.78)',
            }}
          >
            {COPY.ctaFoot}
          </div>
        </Fade>
      </div>
    </AbsoluteFill>
  );
};
