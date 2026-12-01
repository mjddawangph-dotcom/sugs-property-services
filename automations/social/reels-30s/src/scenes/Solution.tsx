import {AbsoluteFill} from 'remotion';
import {Backdrop, Fade, Kicker, Reveal, TopBar} from '../components/ui';
import {PhotoBand} from '../components/PhotoBand';
import {COLORS, COPY, FONT, PHOTOS} from '../theme';
import {L} from '../layout';

/** 2.2s — the turn: the answer to the hook, plus the owner-operated promise. */
export const Solution: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.forestDeep}}>
      <Backdrop photo={PHOTOS.solution} dim={0.62} />
      <TopBar delay={-30} />

      <div
        style={{
          position: 'absolute',
          left: L.margin,
          right: L.margin,
          bottom: L.height - L.headBottom,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
        }}
      >
        <Kicker text={COPY.solutionKicker} delay={1} />
        <div style={{marginTop: 26}}>
          <Reveal
            delay={7}
            dur={18}
            style={{
              fontFamily: FONT,
              fontSize: 214,
              fontWeight: 900,
              lineHeight: 0.86,
              letterSpacing: '-0.055em',
              color: COLORS.cream,
              textShadow: '0 10px 40px rgba(0,0,0,0.45)',
            }}
          >
            WE <span style={{color: COLORS.gold}}>DO.</span>
          </Reveal>
        </div>
      </div>

      <PhotoBand
        photo={PHOTOS.solution}
        label="Recent work · Victorville, CA"
        scaleFrom={1.04}
        scaleTo={1.14}
        xFrom={-6}
        xTo={6}
        delay={2}
      />

      <div style={{position: 'absolute', left: L.margin, right: L.margin, top: L.contentTop}}>
        <Fade delay={14} dur={20} y={22}>
          <div
            style={{
              fontFamily: FONT,
              fontSize: 41,
              fontWeight: 400,
              lineHeight: 1.38,
              color: COLORS.creamDim,
              letterSpacing: '-0.005em',
            }}
          >
            {COPY.solutionBody}
          </div>
        </Fade>
      </div>
    </AbsoluteFill>
  );
};
