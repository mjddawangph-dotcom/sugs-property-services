// The end card every ad lands on: the real emblem, the wordmark, the gold edge
// grown into a rule, and one contact line. No plate, no picture behind it.
import React from 'react';
import { Img, staticFile, useCurrentFrame } from 'remotion';
import { at, ease, settle, Words } from '../kit';
import { HOURS, NAME, NAME_2, W, label, voice } from './world';

export const EndCard: React.FC<{
  at: number;
  w: number;
  h: number;
  claim: string;
  sub?: string;
  footer?: string[];
}> = ({ at: start, w, h, claim, sub, footer }) => {
  const f = useCurrentFrame();
  const compact = h < 1500;
  const k = compact ? 0.66 : 1;
  const emblem = (compact ? 200 : 320) * (compact ? 1 : 1);
  const nameSize = (compact ? 78 : 104) * (compact ? 1 : 1);
  const claimSize = compact ? 72 : 80;
  const top = compact ? 276 : 470;
  const nameTop = top + emblem + 34;
  const ruleTop = nameTop + nameSize * 2.18 + 26;
  const claimTop = ruleTop + 40;
  const subTop = claimTop + claimSize * 1.24;
  const footTop = subTop + (sub ? (compact ? 44 : 56) : 0) + 26;

  const e = settle(f, start, 7);
  const rule = at(f, start + 8, 16, ease.out);
  const c = (f - start) * 0.45;

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: 0, top: top, width: w, display: 'flex', justifyContent: 'center' }}>
        <Img
          src={staticFile('brand/logo.svg')}
          style={{
            width: emblem,
            height: emblem,
            transform: `scale(${0.9 + 0.1 * e}) rotate(${-5 * (1 - e)}deg)`,
            opacity: 0.001 + 0.999 * e,
          }}
        />
      </div>

      <div style={{ position: 'absolute', left: 0, top: nameTop, width: w, transform: `translateY(${-c}px) scale(${1 + 0.0004 * (f - start)})` }}>
        <Words
          text={`${NAME}\n${NAME_2}`}
          by="line"
          arrive="cut"
          times={[start + 4, start + 7]}
          style={{ ...voice(nameSize, 560), letterSpacing: '-0.03em', lineHeight: 1.02, textAlign: 'center' }}
        />
      </div>

      <div style={{ position: 'absolute', left: 0, top: ruleTop, width: w, display: 'flex', justifyContent: 'center' }}>
        <div style={{ width: (compact ? 250 : 380) * rule, height: 2, backgroundColor: W.gold }} />
      </div>

      <div style={{ position: 'absolute', left: 0, top: claimTop, width: w }}>
        <Words
          text={claim}
          by="line"
          arrive="cut"
          times={[start + 12]}
          style={{ ...voice(claimSize, 540), textAlign: 'center' }}
        />
      </div>

      {sub && (
        <div style={{ position: 'absolute', left: 0, top: subTop, width: w, textAlign: 'center' }}>
          <Words text={sub} by="line" arrive="cut" times={[start + 16]} style={{ ...label(compact ? 44 : 48), color: W.ink, textAlign: 'center' }} />
        </div>
      )}

      {(footer ?? [HOURS]).map((line, i) => (
        <div key={i} style={{ position: 'absolute', left: 0, top: footTop + i * (compact ? 44 : 48), width: w, textAlign: 'center' }}>
          <Words text={line} by="line" arrive="cut" times={[start + 18 + i * 2]} style={{ ...label(compact ? 36 : 40), textAlign: 'center' }} />
        </div>
      ))}
    </div>
  );
};
