import {continueRender, delayRender, staticFile} from 'remotion';

// Inter is self-hosted in the repo (site/assets/fonts). Variable weight axis
// 100–900, so the heavy display weights below are real, not synthetic.
const waitForFont = delayRender('Loading Inter');

const inter = new FontFace(
  'Inter',
  `url(${staticFile('brand/inter-latin.woff2')}) format('woff2')`,
  {weight: '100 900', style: 'normal'},
);

inter
  .load()
  .then(() => {
    document.fonts.add(inter);
  })
  .catch((error) => {
    // Rendering continues with the system fallback rather than hanging.
    console.error('Inter failed to load', error);
  })
  .finally(() => {
    continueRender(waitForFont);
  });

export const ensureFont = () => inter;
