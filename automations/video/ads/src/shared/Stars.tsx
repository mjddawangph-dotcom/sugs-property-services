import React from 'react';
import { useCurrentFrame } from 'remotion';
import { at, ease } from '../kit';

/** Five gold stars, stamped on one every `step` frames. */
export const Stars: React.FC<{ at: number; size?: number; step?: number; color?: string }> = ({ at: start, size = 40, step = 1.5, color = '#C89A56' }) => {
  const f = useCurrentFrame();
  const star = 'M12 2.4l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.3l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95z';
  return (
    <div style={{ display: 'flex', gap: size * 0.18, justifyContent: 'center', alignItems: 'center' }}>
      {[0, 1, 2, 3, 4].map((i) => {
        const p = at(f, start + i * step, 7, ease.out);
        return (
          <svg key={i} width={size} height={size} viewBox="0 0 24 24" style={{ transform: `scale(${0.6 + 0.4 * p})`, opacity: p > 0 ? 1 : 0 }}>
            <path d={star} fill={color} />
          </svg>
        );
      })}
    </div>
  );
};
