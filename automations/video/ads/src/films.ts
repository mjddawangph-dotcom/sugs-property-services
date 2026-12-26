// The campaign's three ads, each its own composition (and reachable by the Sheet).
import type React from 'react';
import { Film as Fifty, duration as fiftyDuration } from './films/fifty/Film';
import { Film as Foxtails, duration as foxtailsDuration } from './films/foxtails/Film';
import { Film as Owner, duration as ownerDuration } from './films/owner/Film';
import { Film as Prices, duration as pricesDuration } from './films/prices/Film';
import { Film as Back, duration as backDuration } from './films/back/Film';
import { Film as Overgrown, duration as overgrownDuration } from './films/overgrown/Film';
import { Film as Mower, duration as mowerDuration } from './films/mower/Film';
import { Film as Vsl, duration as vslDuration } from './films/vsl/Film';
import { ReelType, reelTypeDuration } from './films/library/ReelType';
import { ReelTurns, reelTurnsDuration } from './films/library/ReelTurns';
import { ReelFx, reelFxDuration } from './films/library/ReelFx';
import { ReelCamera, reelCameraDuration } from './films/library/ReelCamera';
import { ReelUi, reelUiDuration } from './films/library/ReelUi';
import { ReelHosts, reelHostsDuration } from './films/library/ReelHosts';
import { ReelObjects, reelObjectsDuration } from './films/library/ReelObjects';
import { ReelGrounds, reelGroundsDuration } from './films/library/ReelGrounds';
import { ReelDesigns, reelDesignsDuration } from './films/library/ReelDesigns';

export const FILMS: Record<string, { component: React.FC; duration: number; fps: number; width?: number; height?: number }> = {
  fifty: { component: Fifty, duration: fiftyDuration, fps: 30, width: 1080, height: 1920 },
  foxtails: { component: Foxtails, duration: foxtailsDuration, fps: 30, width: 1080, height: 1920 },
  owner: { component: Owner, duration: ownerDuration, fps: 30, width: 1080, height: 1920 },
  prices: { component: Prices, duration: pricesDuration, fps: 30, width: 1080, height: 1920 },
  back: { component: Back, duration: backDuration, fps: 30, width: 1080, height: 1920 },
  overgrown: { component: Overgrown, duration: overgrownDuration, fps: 30, width: 1080, height: 1920 },
  mower: { component: Mower, duration: mowerDuration, fps: 30, width: 1080, height: 1920 },
  vsl: { component: Vsl, duration: vslDuration, fps: 30, width: 1920, height: 1080 },
  'library-type': { component: ReelType, duration: reelTypeDuration, fps: 30 },
  'library-turns': { component: ReelTurns, duration: reelTurnsDuration, fps: 30 },
  'library-fx': { component: ReelFx, duration: reelFxDuration, fps: 30 },
  'library-camera': { component: ReelCamera, duration: reelCameraDuration, fps: 30 },
  'library-ui': { component: ReelUi, duration: reelUiDuration, fps: 30 },
  'library-hosts': { component: ReelHosts, duration: reelHostsDuration, fps: 30 },
  'library-objects': { component: ReelObjects, duration: reelObjectsDuration, fps: 30 },
  'library-grounds': { component: ReelGrounds, duration: reelGroundsDuration, fps: 30 },
  'library-designs': { component: ReelDesigns, duration: reelDesignsDuration, fps: 30 },
};
