import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Logo} from './components/Logo';
import {clamp01, progress} from './motion';
import {COLORS, FONT} from './theme';

/**
 * APP SPLASH — 4.0s, 1080x1920.
 *
 * A phone-app opening screen and nothing else: the emblem draws itself on,
 * the wordmark sets underneath, and "Coming soon" arrives last. No scenes, no
 * cuts, no audio. It exists so there is a visible product surface for the
 * Google OAuth verification demo, not as a shipping app.
 *
 * Everything is a pure function of the frame, so any frame renders on its own.
 */
export const APP_SPLASH_FRAMES = 120; // 4.0 s @ 30 fps

export const AppSplash: React.FC = () => {
  const frame = useCurrentFrame();

  // Rings sweep first, then house → leaves → grasses → ground.
  const draw = progress(frame, 4, 52);

  // A slow push-in keeps the frame from looking like a still.
  const drift = interpolate(frame, [0, APP_SPLASH_FRAMES], [1, 1.035], {
    extrapolateRight: 'clamp',
  });

  const halo = clamp01(progress(frame, 8, 28));
  const wordmark = progress(frame, 30, 22);
  const rule = progress(frame, 40, 20);
  const soon = progress(frame, 56, 24);
  const foot = progress(frame, 70, 22);

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.forestDeep, overflow: 'hidden'}}>
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 40%, #223a2d 0%, #16261d 36%, #0c1510 66%, #070d0a 100%)',
        }}
      />

      <AbsoluteFill style={{transform: `scale(${drift})`}}>
        {/* Soft gold halo behind the emblem */}
        <div
          style={{
            position: 'absolute',
            left: 540 - 460,
            top: 760 - 460,
            width: 920,
            height: 920,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(230,192,123,0.18) 0%, rgba(230,192,123,0.05) 44%, rgba(230,192,123,0) 70%)',
            opacity: halo,
          }}
        />

        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 760 - 230,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <Logo size={460} draw={draw} idPrefix="splash" />
        </div>
      </AbsoluteFill>

      {/* Wordmark + rule + "Coming soon" */}
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'flex-start'}}>
        <div style={{position: 'absolute', top: 1070, width: 1080, textAlign: 'center'}}>
          <div
            style={{
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: 46,
              letterSpacing: interpolate(wordmark, [0, 1], [14, 6]),
              color: COLORS.cream,
              opacity: wordmark,
              transform: `translateY(${interpolate(wordmark, [0, 1], [18, 0])}px)`,
              lineHeight: 1.15,
            }}
          >
            SUG&rsquo;S
          </div>
          <div
            style={{
              fontFamily: FONT,
              fontWeight: 500,
              fontSize: 25,
              letterSpacing: interpolate(wordmark, [0, 1], [10, 5]),
              color: COLORS.creamDim,
              opacity: wordmark,
              marginTop: 12,
            }}
          >
            PROPERTY SERVICES
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            top: 1230,
            width: 1080,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: 120 * rule,
              height: 2,
              background: COLORS.gold,
              opacity: 0.75 * rule,
            }}
          />
        </div>

        <div
          style={{
            position: 'absolute',
            top: 1300,
            width: 1080,
            textAlign: 'center',
            fontFamily: FONT,
            fontWeight: 600,
            fontSize: 34,
            letterSpacing: 7,
            color: COLORS.cream,
            opacity: soon,
            transform: `translateY(${interpolate(soon, [0, 1], [14, 0])}px)`,
          }}
        >
          COMING SOON
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: 110,
            width: 1080,
            textAlign: 'center',
            fontFamily: FONT,
            fontWeight: 400,
            fontSize: 22,
            letterSpacing: 4,
            color: COLORS.creamFaint,
            opacity: foot,
          }}
        >
          SUGSPROPERTYSERVICES.COM
        </div>
      </AbsoluteFill>

      {/* Vignette */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.32) 100%)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
