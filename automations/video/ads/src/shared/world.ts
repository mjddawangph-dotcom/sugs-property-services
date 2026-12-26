// The campaign's world, read from the brand: the site's cream, its forest green and
// the gold ring of its emblem. One light, one flat ground, one hairline.
import type React from 'react';
import { fonts } from '../kit';

export const W = {
  ground: '#FAF6EC',
  ink: '#22382F',
  forest: '#29483D',
  gold: '#C89A56',
  goldLight: '#E3BF83',
  muted: 'rgba(34, 56, 47, 0.58)',
  hairline: 'rgba(34, 56, 47, 0.16)',
} as const;

// One grade for every photograph, so ten shoots read as one: warm, sharp, no look.
export const GRADE = { dark: '#1B2A22', light: '#F3E7CE', look: 'saturate(1.04) contrast(1.03)' };

/** The statement voice: one sans, sentence case, sized by word count. */
export const voice = (size: number, weight = 520): React.CSSProperties => ({
  fontFamily: fonts.inter,
  fontSize: size,
  fontWeight: weight,
  letterSpacing: size >= 150 ? '-0.03em' : '-0.022em',
  lineHeight: 1.06,
  color: W.ink,
});

/** A label the viewer needs (attribution, hours, area): 40 px on a 1080 frame. */
export const label = (size = 40): React.CSSProperties => ({
  fontFamily: fonts.inter,
  fontSize: size,
  fontWeight: 480,
  letterSpacing: '0em',
  lineHeight: 1.3,
  color: W.muted,
});

export const NAME = "Sug's";
export const NAME_2 = 'Property Services';
export const AREAS = 'Victorville · Hesperia · Apple Valley';
export const HOURS = 'Open 7 days · 7 AM–7 PM';
export const PHONE = '(909) 582-6445';
