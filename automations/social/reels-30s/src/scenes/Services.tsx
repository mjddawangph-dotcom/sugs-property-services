import {AbsoluteFill} from 'remotion';
import {Backdrop, Fade, Kicker, Reveal, TopBar} from '../components/ui';
import {PhotoBand} from '../components/PhotoBand';
import {COLORS, COPY, FONT, PHOTOS} from '../theme';
import {L} from '../layout';

/** 3.0s — the offer. Three starting prices, exactly as published on the site. */
const BAND_TOP = 620;
const BAND_H = 600;
const CONTENT_TOP = 1270;

export const Services: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.forestDeep}}>
      <Backdrop photo={PHOTOS.services} dim={0.66} />
      <TopBar delay={-30} />

      <div
        style={{
          position: 'absolute',
          left: L.margin,
          right: L.margin,
          bottom: L.height - L.headBottom,
        }}
      >
        <Kicker text={COPY.servicesKicker} delay={0} />
        <div style={{marginTop: 24}}>
          {COPY.servicesLines.map((line, index) => (
            <Reveal
              key={line}
              delay={5 + index * 6}
              dur={17}
              style={{
                fontFamily: FONT,
                fontSize: 86,
                fontWeight: 900,
                lineHeight: 0.96,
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
        photo={PHOTOS.services}
        top={BAND_TOP}
        height={BAND_H}
        objectPosition="34% 50%"
        label="Routine visits · from $50"
        scaleFrom={1.12}
        scaleTo={1.02}
        xFrom={8}
        xTo={-8}
        delay={2}
      />

      <div
        style={{
          position: 'absolute',
          left: L.margin,
          right: L.margin,
          top: CONTENT_TOP,
        }}
      >
        {COPY.prices.map((price, index) => (
          <Fade
            key={price.label}
            delay={16 + index * 6}
            dur={16}
            y={24}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              padding: '20px 0',
              borderBottom: `1px solid ${COLORS.hairline}`,
            }}
          >
            <span
              style={{
                fontFamily: FONT,
                fontSize: 36,
                fontWeight: 700,
                letterSpacing: '0.03em',
                textTransform: 'uppercase',
                color: COLORS.cream,
              }}
            >
              {price.label}
            </span>
            <span style={{display: 'flex', alignItems: 'baseline', gap: 8}}>
              <span
                style={{
                  fontFamily: FONT,
                  fontSize: 22,
                  fontWeight: 500,
                  color: COLORS.creamFaint,
                  textTransform: 'uppercase',
                  letterSpacing: '0.14em',
                }}
              >
                from
              </span>
              <span
                style={{
                  fontFamily: FONT,
                  fontSize: 46,
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  color: COLORS.gold,
                }}
              >
                {price.value}
              </span>
              {price.unit ? (
                <span
                  style={{
                    fontFamily: FONT,
                    fontSize: 24,
                    fontWeight: 500,
                    color: COLORS.creamFaint,
                  }}
                >
                  {price.unit}
                </span>
              ) : null}
            </span>
          </Fade>
        ))}

      </div>

      <div
        style={{
          position: 'absolute',
          left: L.margin,
          right: L.margin,
          bottom: 336,
        }}
      >
        <Fade delay={38} dur={16} y={14}>
          <div
            style={{
              borderTop: `1px solid ${COLORS.hairline}`,
              paddingTop: 22,
              fontFamily: FONT,
              fontSize: 25,
              fontWeight: 400,
              lineHeight: 1.4,
              color: COLORS.creamFaint,
            }}
          >
            {COPY.pricesNote}
          </div>
        </Fade>
      </div>
    </AbsoluteFill>
  );
};
