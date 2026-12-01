import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Backdrop, Badge, Fade, Reveal, TopBar} from '../components/ui';
import {clamp01, easeInOutCubic, progress} from '../motion';
import {COLORS, COPY, FONT, PHOTOS} from '../theme';

/**
 * LOGO STING — 4.0s, straight after the hook.
 *
 * The emblem draws itself on inside the cream badge: both rings sweep in, then
 * the house, leaves, grasses and ground sweep follow. The wordmark sets under
 * it, and the badge shrinks into the top-left corner, where it stays for the
 * rest of the reel.
 */
export const LogoIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  // Cross-fades so the cuts either side of this scene are invisible.
  const photoOut = 1 - progress(frame, 2, 14);
  const nextIn = progress(frame, durationInFrames - 16, 16);

  const discIn = progress(frame, 3, 16);
  const draw = progress(frame, 10, 54);

  // Badge centre travels from the middle of the frame to the corner badge slot
  // in layout.ts (left 72, top 104, 92px).
  const fly = interpolate(frame, [86, 106], [0, 1], {
    easing: easeInOutCubic,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cx = 540 + (72 + 46 - 540) * fly;
  const cy = 780 + (104 + 46 - 780) * fly;
  const d = 420 + (92 - 420) * fly;

  const textOut = 1 - progress(frame, 82, 12);

  return (
    <AbsoluteFill style={{backgroundColor: '#0a130f'}}>
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 41%, #223a2d 0%, #16261d 38%, #0c1510 68%, #070d0a 100%)',
        }}
      />

      {/* Soft gold halo behind the emblem */}
      <div
        style={{
          position: 'absolute',
          left: 540 - 420,
          top: 780 - 420,
          width: 840,
          height: 840,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(230,192,123,0.16) 0%, rgba(230,192,123,0.05) 42%, rgba(230,192,123,0) 68%)',
          opacity: clamp01(progress(frame, 8, 24)) * (1 - fly),
        }}
      />

      {/* Hand-off from the hook: its last frame fades away behind the logo */}
      <Img
        src={staticFile(`photos/${PHOTOS.hook}.webp`)}
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: '50% 46%',
          transform: 'scale(1.04)',
          filter: 'brightness(0.62)',
          opacity: photoOut,
        }}
      />

      {/* Wordmark lockup */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 1046,
          textAlign: 'center',
          opacity: textOut,
          transform: `translateY(${(1 - textOut) * -14}px)`,
        }}
      >
        <Reveal
          delay={26}
          dur={18}
          style={{
            fontFamily: FONT,
            fontSize: 102,
            fontWeight: 900,
            lineHeight: 1,
            letterSpacing: '-0.03em',
            color: COLORS.cream,
            textShadow: '0 10px 40px rgba(0,0,0,0.45)',
          }}
        >
          SUG&rsquo;S
        </Reveal>
        <Reveal
          delay={36}
          dur={18}
          style={{
            marginTop: 10,
            fontFamily: FONT,
            fontSize: 26,
            fontWeight: 700,
            letterSpacing: '0.34em',
            color: COLORS.gold,
          }}
        >
          PROPERTY SERVICES
        </Reveal>

        <div style={{display: 'flex', justifyContent: 'center', marginTop: 28}}>
          <div
            style={{
              width: 196 * clamp01(progress(frame, 48, 16)),
              height: 2,
              background: `linear-gradient(90deg, rgba(230,192,123,0), ${COLORS.gold}, rgba(230,192,123,0))`,
            }}
          />
        </div>

        <Fade delay={56} dur={16} y={10}>
          <div
            style={{
              marginTop: 26,
              fontFamily: FONT,
              fontSize: 19,
              fontWeight: 600,
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: COLORS.creamFaint,
            }}
          >
            {COPY.areaShort}
          </div>
        </Fade>
      </div>

      {/* Hand-off into the next scene */}
      <AbsoluteFill style={{opacity: nextIn}}>
        <Backdrop photo={PHOTOS.solution} dim={0.62} />
      </AbsoluteFill>

      {/* The hook's corner badge hands off to the big emblem … */}
      <div style={{opacity: 1 - progress(frame, 0, 12)}}>
        <TopBar delay={-30} />
      </div>

      {/* The mark itself — draws on, then becomes the corner badge */}
      <div
        style={{
          position: 'absolute',
          left: cx - d / 2,
          top: cy - d / 2,
          width: d,
          height: d,
        }}
      >
        <Badge
          size={d}
          draw={draw}
          idPrefix="intro"
          style={{
            opacity: discIn,
            transform: `scale(${0.94 + 0.06 * discIn})`,
            boxShadow: '0 26px 70px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(8, 16, 12, 0.2)',
          }}
        />
      </div>

      {/* … and the landing badge takes over, wordmark and all, so the cut into
          the next scene is seamless. */}
      <div style={{opacity: progress(frame, 106, 14)}}>
        <TopBar delay={-30} />
      </div>
    </AbsoluteFill>
  );
};
