// Brand system for the Sug's Property Services vertical reel.
// Colours are taken from site/style.css and site/assets/brand/logo.svg.

export const COLORS = {
  forest: '#29483d',
  forestDeep: '#0b1510',
  ink: '#263b32',
  cream: '#faf6ec',
  creamDim: 'rgba(250, 246, 236, 0.78)',
  creamFaint: 'rgba(250, 246, 236, 0.55)',
  gold: '#e6c07b',
  goldDeep: '#c9a05a',
  goldLine: 'rgba(230, 192, 123, 0.42)',
  hairline: 'rgba(250, 246, 236, 0.16)',
};

export const FONT = 'Inter, system-ui, -apple-system, sans-serif';

// Every string that appears on screen. Keep facts in sync with the website:
// phone, hours, areas and starting prices are the approved published values.
export const COPY = {
  brand: "SUG'S PROPERTY SERVICES",
  phone: '(909) 582-6445',
  site: 'sugspropertyservices.com',
  areaShort: 'VICTORVILLE · HESPERIA · APPLE VALLEY',
  areaLong: 'Victorville · Hesperia · Apple Valley',
  hours: 'Open 7 days · 7 AM–7 PM',

  hookKicker: 'VICTORVILLE · HESPERIA · APPLE VALLEY',
  hookLines: ['STILL MOWING', 'YOUR YARD', 'IN 100°+ HEAT?'],
  hookFoot: 'High Desert property care',

  solutionKicker: 'OWNER-OPERATED · HIGH DESERT',
  solutionLines: ['WE DO.'],
  solutionBody:
    'Lawn care, landscaping, and property upkeep — handled by the owner, not a call center.',

  servicesKicker: 'STRAIGHTFORWARD PRICING',
  servicesLines: ['ONE CREW.', 'THE WHOLE YARD.'],
  prices: [
    {label: 'Lawn mowing', value: '$50', unit: '/ cut'} as const,
    {label: 'Property cleanup', value: '$150', unit: ''} as const,
    {label: 'Irrigation repair', value: '$85', unit: ''} as const,
  ],
  pricesNote: 'Starting prices. Final quote depends on size and condition.',

  detailsKicker: 'CURB APPEAL',
  detailsLines: ['DETAILS THAT SHOW', 'FROM THE CURB.'],
  detailsBody: 'Edges, palms, gravel, and cleanups — finished to the last detail.',

  trustKicker: 'WHAT YOU GET',
  trustLines: ['ON TIME.', 'UPFRONT PRICING.'],
  trustChips: ['Open 7 days · 7 AM–7 PM', 'Victorville · Hesperia · Apple Valley'],

  ctaKicker: 'OWNER-OPERATED · HIGH DESERT',
  ctaLines: ['GET YOUR', 'PROPERTY QUOTE'],
  ctaFoot: 'Open 7 days · Victorville · Hesperia · Apple Valley',
};

export const PHOTOS = {
  hook: 'front-yard-cactus',
  solution: 'lawn-palm-maintenance',
  services: 'palm-gravel-landscaping',
  details: 'side-yard-cactus',
  trust: 'backyard-gravel-tree',
  cta: 'tall-palms-driveway',
};
