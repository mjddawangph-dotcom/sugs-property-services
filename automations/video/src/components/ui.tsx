import type {CSSProperties, ReactNode} from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Logo} from './Logo';
import {clamp01, progress} from '../motion';
import {COLORS, COPY, FONT} from '../theme';
import {L} from '../layout';

/** Text that rises into place from behind a mask. */
export const Reveal: React.FC<{
  children: ReactNode;
  delay?: number;
  dur?: number;
  rise?: number;
  style?: CSSProperties;
}> = ({children, delay = 0, dur = 16, rise = 112, style}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, dur);
  return (
    <span
      style={{
        display: 'block',
        overflow: 'hidden',
        paddingBottom: '0.06em',
        marginBottom: '-0.06em',
      }}
    >
      <span
        style={{
          display: 'block',
          transform: `translateY(${(1 - p) * rise}%)`,
          ...style,
        }}
      >
        {children}
      </span>
    </span>
  );
};

/** Soft fade + small vertical drift. */
export const Fade: React.FC<{
  children: ReactNode;
  delay?: number;
  dur?: number;
  y?: number;
  style?: CSSProperties;
}> = ({children, delay = 0, dur = 18, y = 26, style}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, dur);
  return (
    <div
      style={{
        opacity: p,
        transform: `translateY(${(1 - p) * y}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Gold rule that draws itself from the left. */
export const Accent: React.FC<{
  delay?: number;
  width?: number;
  thickness?: number;
  style?: CSSProperties;
}> = ({delay = 0, width = 132, thickness = 3, style}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, 18);
  return (
    <div
      style={{
        width: Math.max(0.01, width * p),
        height: thickness,
        borderRadius: thickness,
        background: `linear-gradient(90deg, ${COLORS.goldDeep}, ${COLORS.gold})`,
        ...style,
      }}
    />
  );
};

export const Kicker: React.FC<{text: string; delay?: number; style?: CSSProperties}> = ({
  text,
  delay = 0,
  style,
}) => {
  return (
    <div style={style}>
      <Accent delay={delay} width={96} style={{marginBottom: 20}} />
      <Fade delay={delay + 4} dur={16} y={14}>
        <div
          style={{
            fontFamily: FONT,
            fontSize: 24,
            fontWeight: 600,
            letterSpacing: '0.26em',
            color: COLORS.gold,
            textTransform: 'uppercase',
          }}
        >
          {text}
        </div>
      </Fade>
    </div>
  );
};

/** Cream disc carrying the brand emblem — reads clearly on any photo. */
export const Badge: React.FC<{
  size?: number;
  idPrefix?: string;
  draw?: number;
  style?: CSSProperties;
}> = ({size = 92, idPrefix = 'badge', draw = 1, style}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: '50%',
      background: COLORS.cream,
      border: `${Math.max(2, size * 0.026)}px solid rgba(232, 195, 126, 0.95)`,
      boxSizing: 'border-box',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 14px 38px rgba(0, 0, 0, 0.42), 0 0 0 1px rgba(8, 16, 12, 0.22)',
      flexShrink: 0,
      ...style,
    }}
  >
    <Logo size={size * 0.82} idPrefix={idPrefix} draw={draw} />
  </div>
);

export const TopBar: React.FC<{delay?: number}> = ({delay = 0}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, 16);
  return (
    <div
      style={{
        position: 'absolute',
        left: L.margin,
        top: L.topBarY,
        display: 'flex',
        alignItems: 'center',
        gap: 24,
        opacity: p,
        transform: `translateY(${(1 - p) * -12}px)`,
      }}
    >
      <Badge size={92} />
      <div
        style={{
          fontFamily: FONT,
          fontSize: 25,
          fontWeight: 800,
          letterSpacing: '0.17em',
          color: COLORS.cream,
          textShadow: '0 2px 16px rgba(0,0,0,0.55), 0 1px 2px rgba(0,0,0,0.4)',
        }}
      >
        {COPY.brand}
      </div>
    </div>
  );
};

/** Film grain — static asset, offset per frame so it shimmers on playback. */
export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.13}) => {
  const frame = useCurrentFrame();
  const x = (frame * 37) % 540;
  const y = (frame * 73) % 540;
  return (
    <AbsoluteFill
      style={{
        backgroundImage: `url(${staticFile('brand/grain.png')})`,
        backgroundPosition: `${x}px ${y}px`,
        backgroundRepeat: 'repeat',
        opacity,
        mixBlendMode: 'overlay',
        pointerEvents: 'none',
      }}
    />
  );
};

/** Blurred photo field behind the sharp photo band. */
export const Backdrop: React.FC<{
  photo: string;
  scale?: number;
  dim?: number;
  drift?: number;
}> = ({photo, scale = 1.08, dim = 0.58, drift = 12}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const t = clamp01(frame / Math.max(1, durationInFrames));
  return (
    <>
      <Img
        src={staticFile(`photos/blur/${photo}.jpg`)}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale}) translateY(${(t - 0.5) * drift}px)`,
          filter: 'saturate(0.8) brightness(0.72)',
        }}
      />
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, rgba(9,16,12,${Math.min(
            0.98,
            dim + 0.26,
          )}) 0%, rgba(9,16,12,${dim}) 40%, rgba(9,16,12,${dim}) 62%, rgba(9,16,12,${Math.min(
            0.98,
            dim + 0.3,
          )}) 100%)`,
        }}
      />
    </>
  );
};
