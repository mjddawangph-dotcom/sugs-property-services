import {AbsoluteFill} from 'remotion';
import {Backdrop, Fade, Kicker, Reveal, TopBar} from '../components/ui';
import {PhotoBand} from '../components/PhotoBand';
import {COLORS, COPY, FONT, PHOTOS} from '../theme';
import {L} from '../layout';

/** 2.0s — trust and service area, the two things a local buyer checks. */
export const Trust: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.forestDeep}}>
      <Backdrop photo={PHOTOS.trust} dim={0.66} />
      <TopBar delay={-30} />

      <div
        style={{
          position: 'absolute',
          left: L.margin,
          right: L.margin,
          bottom: L.height - L.headBottom,
        }}
      >
        <Kicker text={COPY.trustKicker} delay={0} />
        <div style={{marginTop: 24}}>
          {COPY.trustLines.map((line, index) => (
            <Reveal
              key={line}
              delay={4 + index * 6}
              dur={16}
              style={{
                fontFamily: FONT,
                fontSize: 88,
                fontWeight: 900,
                lineHeight: 0.98,
                letterSpacing: '-0.04em',
                color: index === 0 ? COLORS.gold : COLORS.cream,
                textShadow: '0 8px 30px rgba(0,0,0,0.4)',
              }}
            >
              {line}
            </Reveal>
          ))}
        </div>
      </div>

      <PhotoBand
        photo={PHOTOS.trust}
        label="Homeowners & property managers"
        scaleFrom={1.03}
        scaleTo={1.12}
        xFrom={6}
        xTo={-6}
        delay={2}
      />

      <div style={{position: 'absolute', left: L.margin, right: L.margin, top: L.contentTop}}>
        {COPY.trustChips.map((chip, index) => (
          <Fade key={chip} delay={12 + index * 7} dur={16} y={20}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 18,
                marginBottom: 24,
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  background: COLORS.gold,
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: FONT,
                  fontSize: 38,
                  fontWeight: 500,
                  color: COLORS.cream,
                  letterSpacing: '-0.01em',
                }}
              >
                {chip}
              </span>
            </div>
          </Fade>
        ))}
      </div>
    </AbsoluteFill>
  );
};
