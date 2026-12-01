import {AbsoluteFill} from 'remotion';
import {Backdrop, Fade, Kicker, Reveal, TopBar} from '../components/ui';
import {PhotoBand} from '../components/PhotoBand';
import {COLORS, COPY, FONT, PHOTOS} from '../theme';
import {L} from '../layout';

/** 2.6s — the quality proof beat. */
export const Details: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.forestDeep}}>
      <Backdrop photo={PHOTOS.details} dim={0.66} />
      <TopBar delay={-30} />

      <div
        style={{
          position: 'absolute',
          left: L.margin,
          right: L.margin,
          bottom: L.height - L.headBottom,
        }}
      >
        <Kicker text={COPY.detailsKicker} delay={0} />
        <div style={{marginTop: 24}}>
          {COPY.detailsLines.map((line, index) => (
            <Reveal
              key={line}
              delay={5 + index * 6}
              dur={17}
              style={{
                fontFamily: FONT,
                fontSize: 80,
                fontWeight: 900,
                lineHeight: 0.98,
                letterSpacing: '-0.04em',
                color: index === 0 ? COLORS.cream : COLORS.gold,
                textShadow: '0 8px 30px rgba(0,0,0,0.4)',
              }}
            >
              {line}
            </Reveal>
          ))}
        </div>
      </div>

      <PhotoBand
        photo={PHOTOS.details}
        label="Landscape upkeep · High Desert"
        objectPosition="58% 52%"
        scaleFrom={1.4}
        scaleTo={1.31}
        xFrom={-4}
        xTo={2}
        delay={2}
      />

      <div style={{position: 'absolute', left: L.margin, right: L.margin, top: L.contentTop}}>
        <Fade delay={16} dur={20} y={22}>
          <div
            style={{
              fontFamily: FONT,
              fontSize: 40,
              fontWeight: 400,
              lineHeight: 1.38,
              color: COLORS.creamDim,
            }}
          >
            {COPY.detailsBody}
          </div>
        </Fade>
      </div>
    </AbsoluteFill>
  );
};
