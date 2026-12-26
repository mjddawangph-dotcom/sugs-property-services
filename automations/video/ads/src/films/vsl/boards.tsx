// The VSL's cream boards: the price board, the man who answers, the reviews, the quote form and the lockup.
// They live side by side on one cream sheet that rises over the yard and leaves again for the closing shot;
// the sheet carries its panels horizontally, so every change of board is one carried move, never a cut.
import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';
import { at, Cues, ease, fonts, mix, Photo, settle, Typing, useTyped, Words } from '../../kit';
import { GRADE, NAME, NAME_2, PHONE, W, label, voice } from '../../shared/world';
import { float } from './float';

// The site's own surfaces, read from site/style.css so the rebuild matches the page the voiceover points at.
const UI = {
  font: fonts.inter,
  paper: '#F4F3E7',
  card: '#FFFDF6',
  ink: '#0E150E',
  muted: '#5A5F52',
  line: '#DCDFC9',
  field: '#8A927F',
  forest: '#29483D',
  shadow: '0 18px 45px rgba(38, 59, 50, 0.10)',
};

const Left: React.FC<{ x?: number; y: number; w?: number; children: React.ReactNode }> = ({ x = 80, y, w = 1760, children }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, textAlign: 'left' }}>{children}</div>
);

const Rule: React.FC<{ at: number; x: number; y: number; w: number; color?: string; h?: number }> = ({ at: start, x, y, w, color = W.hairline, h = 2 }) => {
  const f = useCurrentFrame();
  const p = at(f, start, 16, ease.out);
  return <div style={{ position: 'absolute', left: x, top: y, width: w * p, height: h, backgroundColor: color }} />;
};

// ---------------------------------------------------------------- prices

const PriceRow: React.FC<{ y: number; at: number; name: string; from: string; amount: string; unit?: string }> = ({ y, at: start, name, from, amount, unit }) => {
  const f = useCurrentFrame();
  if (f < start) return null;
  const p = at(f, start, 12, ease.out);
  const s = settle(f, start + 2, 6);
  return (
    <>
      <div style={{ position: 'absolute', left: 80, top: y, width: 1760, display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
        <div style={{ transform: `translateX(${(1 - p) * -28}px)`, opacity: p }}>
          <Words text={name} by="line" arrive="cut" start={start} align="left" style={{ ...voice(64, 540), color: W.ink, textAlign: 'left' }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 18, transform: `scale(${1 + 0.06 * (1 - s)})`, transformOrigin: '100% 100%', opacity: p }}>
          <span style={{ ...label(40), color: W.muted }}>{from}</span>
          <Words text={amount} by="line" arrive="cut" start={start} style={{ ...voice(150, 580), letterSpacing: '-0.035em', lineHeight: 0.9 }} />
          {unit && <span style={{ ...label(38), color: W.muted }}>{unit}</span>}
        </div>
      </div>
      <Rule at={start + 4} x={80} y={y + 120} w={1160} />
    </>
  );
};

export const Prices: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame();
    return (
    <div style={{ position: 'absolute', inset: 0, transform: `translateY(${float(f, from, 30, 120)}px)` }}>
      <Left y={158}>
        <Words text="Three prices." by="line" arrive="cut" start={from} align="left" style={{ ...voice(96, 560), textAlign: 'left' }} />
      </Left>
      <PriceRow y={330} at={from + 8} name="Mowing" from="from" amount="$50" unit="/ cut" />
      <PriceRow y={506} at={from + 40} name="Cleanups" from="from" amount="$150" unit="/ visit" />
      <PriceRow y={682} at={from + 72} name="Irrigation" from="from" amount="$85" unit="/ visit" />
      <Left y={898}>
        <Words
          text="Weed treatment · Trimming · Fertilization · Seasonal cleanup · Sod and turf"
          by="line"
          arrive="cut"
          start={from + 100}
          align="left"
          style={{ ...label(36), textAlign: 'left' }}
        />
      </Left>
    </div>
  );
};

// ---------------------------------------------------------------- the man who answers

export const Person: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame();
  const push = at(f, from, 260, ease.glide);
  const live = float(f - 20, from, 30, 120);
  return (
    <div style={{ position: 'absolute', inset: 0, transform: `translateY(${live}px)` }}>
      <div style={{ position: 'absolute', left: 1190, top: 170, width: 560, height: 700, borderRadius: 18, overflow: 'hidden', boxShadow: UI.shadow }}>
        <Photo src="photos/owner-portrait.webp" w={560} h={700} zoom={0.06} start={from - 20} dur={300} grade={GRADE} position={`50% ${mix(push, 30, 36).toFixed(1)}%`} />
      </div>
      <div style={{ position: 'absolute', left: 1190, top: 170, width: 560, height: 4, background: W.gold, opacity: at(f, from + 6, 14, ease.out) }} />
      <Left y={300} w={940}>
        <Words text="You talk to Gustavo," by="line" arrive="rise" start={from + 8} align="left" style={{ ...voice(92, 540), textAlign: 'left' }} />
      </Left>
      <Left y={410} w={940}>
        <Words text="not a call center." by="line" arrive="rise" start={from + 26} align="left" style={{ ...voice(92, 540), textAlign: 'left' }} />
      </Left>
      <Rule at={from + 46} x={80} y={570} w={320} color={W.gold} />
      <Left y={610} w={940}>
        <Words text="The work and the price, agreed before we start." by="line" arrive="cut" start={from + 54} align="left" style={{ ...label(46), color: W.ink, lineHeight: 1.25, textAlign: 'left' }} />
      </Left>
    </div>
  );
};

// ---------------------------------------------------------------- social proof

const ReviewCard: React.FC<{ x: number; y: number; at: number; name: string; quote: string }> = ({ x, y, at: start, name, quote }) => {
  const f = useCurrentFrame();
  if (f < start) return null;
  const p = settle(f, start, 6);
  const q = at(f, start, 14, ease.out);
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y + (1 - p) * 26 + float(f, start, 22, 88),
        width: 560,
        height: 330,
        background: UI.card,
        borderRadius: 16,
        boxShadow: UI.shadow,
        fontFamily: UI.font,
        padding: '30px 34px',
        boxSizing: 'border-box',
        opacity: q,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontFamily: UI.font, fontSize: 26, letterSpacing: '0.12em', color: W.gold }}>★★★★★</span>
        <span style={{ fontFamily: UI.font, fontSize: 21, color: UI.field, letterSpacing: '0.02em' }}>Google review</span>
      </div>
      <p style={{ margin: '16px 0 0', fontFamily: UI.font, fontSize: 30, lineHeight: 1.34, color: UI.ink, fontWeight: 460 }}>{quote}</p>
      <div style={{ position: 'absolute', left: 34, bottom: 26, fontFamily: UI.font, fontSize: 24, color: UI.muted }}>{name}</div>
    </div>
  );
};

export const Proof: React.FC<{ from: number }> = ({ from }) => {
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 400 }}>
        <Photo src="photos/backyard-gravel-tree.webp" w={1920} h={400} zoom={0.1} panX={-14} start={from - 30} dur={340} grade={GRADE} position="50% 74%" />
        <div style={{ position: 'absolute', left: 0, bottom: 0, width: 1920, height: 4, background: W.gold }} />
      </div>
      <div style={{ position: 'absolute', left: 80, top: 446, display: 'flex', alignItems: 'center', gap: 22 }}>
        <span style={{ fontFamily: UI.font, fontSize: 34, letterSpacing: '0.12em', color: W.gold }}>★★★★★</span>
        <Words text="Rated 5 by High Desert homeowners" by="line" arrive="cut" start={from + 12} align="left" style={{ ...voice(52, 520), textAlign: 'left' }} />
      </div>
      <ReviewCard x={80} y={586} at={from + 26} name="Emylou D." quote="Always keeps our yard looking nice and neat… would highly recommend his service!" />
      <ReviewCard x={680} y={586} at={from + 60} name="Maita D." quote="Pays attention to every little detail… easy to communicate with and very reliable!" />
      <ReviewCard x={1280} y={586} at={from + 94} name="Katherine M." quote="I was having issues with foxtails and stickers… he was able to help out and maintain it!" />
    </div>
  );
};

// ---------------------------------------------------------------- the quote form (the site's own form, rebuilt)
const Field: React.FC<{ x: number; y: number; w: number; labelText: string; children: React.ReactNode; focusAt?: number }> = ({ x, y, w, labelText, children, focusAt = -10 }) => {
  const f = useCurrentFrame();
  const focus = focusAt >= 0 ? at(f, focusAt, 8, ease.out) * (1 - at(f, focusAt + 42, 10, ease.inOut)) : 0;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, fontFamily: UI.font }}>
      <div style={{ fontSize: 26, fontWeight: 500, color: UI.muted, marginBottom: 8 }}>{labelText}</div>
      <div
        style={{
          position: 'relative',
          height: 66,
          borderRadius: 12,
          border: `1.5px solid ${focus > 0.5 ? UI.forest : UI.line}`,
          background: UI.card,
          boxShadow: focus > 0.5 ? `0 0 0 4px rgba(41,72,61,${0.12 * focus})` : 'none',
          display: 'flex',
          alignItems: 'center',
          padding: '0 20px',
          fontSize: 30,
          color: UI.ink,
          boxSizing: 'border-box',
          overflow: 'hidden',
        }}
      >
        {children}
      </div>
    </div>
  );
};

export const Quote: React.FC<{ at: number }> = ({ at: from }) => {
  const f = useCurrentFrame();
  const card = settle(f, from, 8);
  const cardIn = at(f, from, 18, ease.out);
  const address = '1274 Saguaro Ridge Ct, Victorville, CA 92395';
  const typedBy = { doneAt: 0, keyFrames: [] as number[] };
  const picked = f >= from + 176;
  const sent = f >= from + 198;
  const press = at(f, from + 190, 8, ease.out);
  const dropOpen = f >= from + 154 && !picked;

  const OPTIONS = ['Not sure — describe it below', 'Lawn Care & Maintenance', 'Weed Treatment', 'Clean Ups', 'Irrigation Repair'];

  const pointer = [
    { f: from + 40, x: 1700, y: 1010 },
    { f: from + 62, x: 1420, y: 535 },
    { f: from + 150, x: 1420, y: 649 },
    { f: from + 168, x: 1500, y: 743 },
    { f: from + 186, x: 1190, y: 869 },
  ];

  return (
    <div style={{ position: 'absolute', inset: 0, fontFamily: UI.font }}>
      <Left y={150} w={760}>
        <Words text="Ready when you are." by="line" arrive="rise" start={from - 8} align="left" style={{ ...voice(76, 540), textAlign: 'left' }} />
      </Left>
      <Left y={286} w={720}>
        <Words text="Your address and what you need — nothing else." by="line" arrive="cut" start={from + 8} align="left" style={{ ...label(42), color: W.muted, lineHeight: 1.3, textAlign: 'left' }} />
      </Left>
      <Rule at={from + 22} x={80} y={420} w={280} color={W.gold} />
      <Left y={470} w={720}>
        <Words text="No obligation. A real person replies." by="line" arrive="cut" start={from + 30} align="left" style={{ ...label(34), textAlign: 'left' }} />
      </Left>

      <div
        style={{
          position: 'absolute',
          left: 1000,
          top: 110 + (1 - cardIn) * 260 + float(f, from, 30, 120),
          width: 840,
          height: 860,
          background: UI.card,
          borderRadius: 20,
          boxShadow: UI.shadow,
          border: `1px solid ${UI.line}`,
          opacity: 0.001 + cardIn,
          transform: `scale(${0.985 + 0.015 * card})`,
          transformOrigin: '50% 100%',
          fontFamily: UI.font,
        }}
      >
        <div style={{ position: 'absolute', left: 40, top: 30, width: 760, fontSize: 32, fontWeight: 580, color: UI.ink, letterSpacing: '-0.02em' }}>Tell us what your property needs.</div>
        <div style={{ position: 'absolute', left: 40, top: 78, fontSize: 23, color: UI.muted }}>Fields marked * are required.</div>

        <Field x={40} y={124} w={370} labelText="Name *">
          <Typing text="Sarah M." start={from + 29} cps={26} caret={false} style={{ color: UI.ink }} />
        </Field>
        <Field x={430} y={124} w={370} labelText="Phone *">
          <span>(760) 555-0143</span>
        </Field>

        <Field x={40} y={238} w={760} labelText="Email *">
          <span>sarah.m@example.com</span>
        </Field>

        <Field x={40} y={352} w={760} labelText="Property address *" focusAt={from + 78}>
          <Typing text={address} start={from + 90} cps={30} caretColor={UI.forest} style={{ color: UI.ink }} />
        </Field>

        <Field x={40} y={466} w={760} labelText="Service needed *" focusAt={from + 146}>
          <span style={{ color: picked ? UI.ink : UI.field }}>{picked ? 'Lawn Care & Maintenance' : 'Choose a service'}</span>
          <span style={{ position: 'absolute', right: 20, color: UI.field, fontSize: 18 }}>▾</span>
        </Field>

        <div style={{ position: 'absolute', left: 40, top: 580, width: 760 }}>
          <div style={{ fontSize: 26, fontWeight: 500, color: UI.muted, marginBottom: 8 }}>
            Anything else we should know? <span style={{ color: UI.field }}>(optional)</span>
          </div>
          <div
            style={{
              height: 104,
              borderRadius: 12,
              border: `1.5px solid ${UI.line}`,
              padding: '16px 20px',
              fontSize: 26,
              color: UI.field,
              boxSizing: 'border-box',
            }}
          >
            Yard size, current condition, access, or preferred timing…
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            left: 40,
            top: 726,
            width: 300,
            height: 66,
            borderRadius: 12,
            background: UI.forest,
            color: '#FFFDF6',
            fontSize: 26,
            fontWeight: 560,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${1 - 0.03 * press})`,
          }}
        >
          {sent ? 'Request sent' : 'Request my quote'}
        </div>
        <div style={{ position: 'absolute', left: 370, top: 742, fontSize: 22, color: UI.forest, opacity: sent ? 1 : 0.001 }}>
          Thanks! We&apos;ll follow up with you.
        </div>

        {dropOpen && (
          <div style={{ position: 'absolute', left: 40, top: 534, width: 760, background: UI.card, borderRadius: 12, border: `1.5px solid ${UI.forest}`, boxShadow: UI.shadow, overflow: 'hidden', opacity: 0.001 + at(f, from + 154, 10, ease.out) }}>
            {OPTIONS.map((o, i) => (
              <div
                key={o}
                style={{
                  height: 62,
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 20px',
                  fontSize: 26,
                  color: i === 1 ? UI.ink : UI.muted,
                  background: i === 1 ? '#EFEEE2' : 'transparent',
                }}
              >
                {o}
              </div>
            ))}
          </div>
        )}
      </div>
      {<PointerCursor keys={pointer} from={from} />}
    </div>
  );
};

/** A pointer that glides between the form's fields and presses at the right frames. */
const PointerCursor: React.FC<{ keys: { f: number; x: number; y: number }[]; from: number }> = ({ keys }) => {
  const f = useCurrentFrame();
  let x = keys[0].x;
  let y = keys[0].y;
  for (let i = 1; i < keys.length; i++) {
    const p = at(f, keys[i].f - 14, 14, ease.inOut);
    x = mix(p, x, keys[i].x);
    y = mix(p, y, keys[i].y);
  }
  let press = 0;
  for (const c of [keys[1].f, keys[2].f, keys[4].f]) press = Math.max(press, at(f, c - 2, 3, ease.out) - at(f, c + 2, 8, ease.out));
  return (
    <div style={{ position: 'absolute', left: x + Math.sin(f / 11) * 2.2, top: y + Math.cos(f / 13) * 1.6, transform: `scale(${0.94 + 0.06 * (1 - press)})`, transformOrigin: '5px 5px', filter: 'drop-shadow(0 8px 14px rgba(0,0,0,0.22))', zIndex: 40, opacity: at(f, keys[0].f - 8, 10, ease.out) }}>
      <svg width={40} height={48} viewBox="0 0 20 24">
        <path d="M2 1.5 L2 19.5 L6.6 15.4 L9.6 22.3 L12.9 20.9 L9.9 14.1 L16.3 14.1 Z" fill="#0E150E" stroke="#FFFDF6" strokeWidth={1.4} strokeLinejoin="round" />
      </svg>
    </div>
  );
};

// ---------------------------------------------------------------- the number, in a band under the yard

export const NumberBand: React.FC<{ at: number }> = ({ at: from }) => {
  const f = useCurrentFrame();
  const up = at(f, from, 18, ease.out);
  const p = at(f, from + 8, 16, ease.out);
  return (
    <>
      <div style={{ position: 'absolute', left: 0, top: 812 + (1 - up) * 268, width: 1920, height: 268, backgroundColor: W.ground }}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 3, background: W.gold, opacity: up }} />
        <div style={{ position: 'absolute', left: 84, top: 36, opacity: p }}>
          <Words text={PHONE} by="line" arrive="rise" start={from + 8} style={{ ...voice(150, 580), letterSpacing: '-0.02em' }} />
        </div>
        <div style={{ position: 'absolute', right: 84, top: 74, width: 640, textAlign: 'right', opacity: p }}>
          <Words text="Open 7 days · call or text" by="line" arrive="cut" start={from + 22} style={{ ...label(42), textAlign: 'right' }} />
        </div>
      </div>
    </>
  );
};

// ---------------------------------------------------------------- the lockup

export const Lockup: React.FC<{ at: number }> = ({ at: from }) => {
  const f = useCurrentFrame();
  const e = settle(f, from, 7);
  const rule = at(f, from + 10, 18, ease.out);
  return (
    <div style={{ position: 'absolute', inset: 0, transform: `translateY(${float(f, from, 26, 104)}px)` }}>
      <div style={{ position: 'absolute', left: 0, top: 200, width: 1920, display: 'flex', justifyContent: 'center' }}>
        <Img
          src={staticFile('brand/logo.svg')}
          style={{ width: 170, height: 170, transform: `scale(${0.9 + 0.1 * e}) rotate(${-5 * (1 - e)}deg)`, opacity: 0.001 + 0.999 * e }}
        />
      </div>
      <div style={{ position: 'absolute', left: 0, top: 400, width: 1920 }}>
        <Words text={`${NAME}\n${NAME_2}`} by="line" arrive="cut" times={[from + 4, from + 8]} style={{ ...voice(86, 560), lineHeight: 1.02, textAlign: 'center' }} />
      </div>
      <div style={{ position: 'absolute', left: 0, top: 646, width: 1920, display: 'flex', justifyContent: 'center' }}>
        <div style={{ width: 300 * rule, height: 2, backgroundColor: W.gold }} />
      </div>
      <div style={{ position: 'absolute', left: 0, top: 692, width: 1920, textAlign: 'center' }}>
        <Words text="sugspropertyservices.com" by="line" arrive="cut" start={from + 14} style={{ ...voice(56, 520), textAlign: 'center' }} />
      </div>
      <div style={{ position: 'absolute', left: 0, top: 772, width: 1920, textAlign: 'center' }}>
        <Words text={PHONE} by="line" arrive="cut" start={from + 18} style={{ ...voice(56, 520), color: W.forest, textAlign: 'center' }} />
      </div>
      <div style={{ position: 'absolute', left: 0, top: 872, width: 1920, textAlign: 'center' }}>
        <Words
          text="Open 7 days · 7 AM–7 PM · Victorville · Hesperia · Apple Valley"
          by="line"
          arrive="cut"
          start={from + 22}
          style={{ ...label(34), textAlign: 'center' }}
        />
      </div>
    </div>
  );
};

/** The cream sheet: rises over the yard, carries its panels sideways, lifts again for the closing shot. */
export const Sheet: React.FC<{
  riseAt: number;
  panelsAt: number[];
  liftAt: number;
  children: React.ReactNode[];
}> = ({ riseAt, panelsAt, liftAt, children }) => {
  const f = useCurrentFrame();
  const up = at(f, riseAt, 22, ease.inOut);
  const lift = at(f, liftAt, 22, ease.in);
  const y = (1 - up) * 1080 - lift * 1080;
  if (f < riseAt) return null;
  let x = 0;
  for (const p of panelsAt) x += at(f, p, 18, ease.inOut) * 1920;
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateY(${y}px)`, overflow: 'hidden' }}>
      <AbsoluteFill style={{ backgroundColor: W.ground }} />
      <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateX(${-x}px)` }}>
        {children.map((c, i) => (
          <div key={i} style={{ position: 'absolute', left: i * 1920, top: 0, width: 1920, height: 1080 }}>
            {c}
          </div>
        ))}
      </div>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 3, background: W.gold }} />
    </div>
  );
};

export { UI };
