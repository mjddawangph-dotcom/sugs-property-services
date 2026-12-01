import {AbsoluteFill, Series} from 'remotion';
import './fonts';
import {Grain} from './components/ui';
import {Hook} from './scenes/Hook';
import {LogoIntro} from './scenes/LogoIntro';
import {Solution} from './scenes/Solution';
import {Services} from './scenes/Services';
import {Details} from './scenes/Details';
import {Trust} from './scenes/Trust';
import {Cta} from './scenes/Cta';
import {COLORS} from './theme';

/**
 * Sug's Property Services — 30s Facebook / Instagram Reels ad.
 *
 *  0.0– 3.5s  hook     "Still mowing your yard in 100°+ heat?"
 *  3.5– 7.5s  logo     emblem draws itself on, then lands in the corner
 *  7.5–11.5s  turn     "We do." + owner-operated promise
 * 11.5–17.0s  offer    mowing $50 / cleanup $150 / irrigation $85
 * 17.0–21.0s  proof    details that show from the curb
 * 21.0–25.0s  trust    on time, upfront pricing, hours + service area
 * 25.0–30.0s  ask      quote + phone + site
 */
const DURATIONS = {
  hook: 105,
  logo: 120,
  solution: 120,
  services: 165,
  details: 120,
  trust: 120,
  cta: 150,
};

export const REEL_DURATION = Object.values(DURATIONS).reduce((sum, value) => sum + value, 0);

export const Reel: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.forestDeep}}>
      <Series>
        <Series.Sequence durationInFrames={DURATIONS.hook} name="1 · Hook">
          <Hook />
        </Series.Sequence>
        <Series.Sequence durationInFrames={DURATIONS.logo} name="2 · Logo">
          <LogoIntro />
        </Series.Sequence>
        <Series.Sequence durationInFrames={DURATIONS.solution} name="3 · We do">
          <Solution />
        </Series.Sequence>
        <Series.Sequence durationInFrames={DURATIONS.services} name="4 · Prices">
          <Services />
        </Series.Sequence>
        <Series.Sequence durationInFrames={DURATIONS.details} name="5 · Details">
          <Details />
        </Series.Sequence>
        <Series.Sequence durationInFrames={DURATIONS.trust} name="6 · Trust">
          <Trust />
        </Series.Sequence>
        <Series.Sequence durationInFrames={DURATIONS.cta} name="7 · CTA">
          <Cta />
        </Series.Sequence>
      </Series>

      <Grain opacity={0.1} />
    </AbsoluteFill>
  );
};
