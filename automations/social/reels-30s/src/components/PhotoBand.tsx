import {Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {clamp01, progress} from '../motion';
import {COLORS, FONT} from '../theme';
import {L} from '../layout';

/**
 * The sharp photo band. The source photos are 1600x893, so a full-width
 * 1080px band is a downscale — crisp — while a full-bleed 9:16 crop would be
 * a 2.1x upscale. The band keeps the work sharp and leaves real estate for
 * type, which is what makes the reel readable on a phone.
 */
export const PhotoBand: React.FC<{
  photo: string;
  top?: number;
  height?: number;
  scaleFrom?: number;
  scaleTo?: number;
  xFrom?: number;
  xTo?: number;
  objectPosition?: string;
  label?: string;
  delay?: number;
}> = ({
  photo,
  top = L.bandY,
  height = L.bandH,
  scaleFrom = 1.02,
  scaleTo = 1.12,
  xFrom = 0,
  xTo = 0,
  objectPosition = '50% 50%',
  label,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const t = clamp01(frame / Math.max(1, durationInFrames));
  const enter = progress(frame, delay, 9);
  const scale = scaleFrom + (scaleTo - scaleFrom) * t;
  const x = xFrom + (xTo - xFrom) * t;

  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 0,
          top,
          width: L.width,
          height,
          overflow: 'hidden',
          opacity: 0.5 + 0.5 * enter,
          transform: `translateY(${(1 - enter) * 24}px)`,
          backgroundColor: COLORS.forestDeep,
        }}
      >
        <Img
          src={staticFile(`photos/${photo}.webp`)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition,
            transform: `scale(${scale}) translateX(${x}px)`,
          }}
        />
        {/* Feather the band into the blurred field so the edge reads as design. */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(9,16,12,0.6) 0%, rgba(9,16,12,0) 26%, rgba(9,16,12,0.15) 70%, rgba(9,16,12,0.78) 100%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            boxShadow: 'inset 0 1px 0 rgba(250,246,236,0.14), inset 0 -1px 0 rgba(250,246,236,0.14)',
          }}
        />
      </div>

      {label ? (
        <div
          style={{
            position: 'absolute',
            left: L.margin,
            top: top + height - 52,
            opacity: enter,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            fontFamily: FONT,
            fontSize: 19,
            fontWeight: 600,
            letterSpacing: '0.22em',
            color: 'rgba(246, 226, 188, 0.95)',
            textTransform: 'uppercase',
            textShadow: '0 2px 12px rgba(0,0,0,0.6)',
          }}
        >
          <span
            style={{
              display: 'block',
              width: 26 * enter,
              height: 1.5,
              background: COLORS.goldLine,
            }}
          />
          {label}
        </div>
      ) : null}
    </>
  );
};
