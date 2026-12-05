export const servicesPageData = {
  metaTitle: 'Services & AV Inventory (Showcase Demo) | Stagegrid Live Production',
  metaDescription:
    'Stage engineering, arena concert touring, warehouse nightlife production, major corporate product launches, and private patron galas across global venues.',
  heroTitle: 'Production',
  heroTitleAccent: 'Disciplines',
  heroMeta: 'Stage Engineering · Concerts · Nightlife · Corporate Launches · Premium Events',
  heroSubtitle:
    'From structural truss calculations and cardioid club sound tuning to late-night show calling and load-out under one production crew.',
  heroFrameTitle: 'In-House Rigging & Touring Inventory',
  heroFrameCaption: 'Load-tested aluminum spans, line-array audio, and high-brightness LED walls',
  ctaHeading: 'Need custom stage rigging or multi-city touring production?',
  ctaButton: 'Request a Technical Proposal',
};

export const servicesList = [
  {
    id: 'staging',
    title: 'Stage Engineering & Rigging',
    subtitle: 'Ground-Support Towers · Cantilevered Catwalks · Motorized Turntables',
    imageKey: 'crewRigging',
    imageAlt: 'Production riggers calibrating overhead aluminum stage truss',
    desc: 'Structural CAD design and load-certified truss fabrication for venues with strict roof weight caps, waterfront winds, or complex automated reveals.',
    scope: [
      '3D CAD & Structural Load Sign-Off',
      'Self-Supporting Steel Ground Frames',
      'Motorized Turntables & Scrim Lifts',
      'Wind-Rated Outdoor Ballast Towers',
      'Pre-Wired Rolling Truss Carts',
    ],
  },
  {
    id: 'concert',
    title: 'Concerts & Arena Tours',
    subtitle: 'Headline Arena Runs · Amphitheaters · Multi-Stage Festivals',
    imageKey: 'concertArena',
    imageAlt: 'Arena concert main stage with suspended truss and catwalk',
    desc: 'Full touring production covering FOH and monitor mixing, rolling band risers, artist advancing, and tight turnaround arena load-ins.',
    scope: [
      'L-Acoustics K1 & K2 Arena Audio',
      'Rolling Drum & Keyboard Risers',
      'IMAG Side Screens & Camera Pits',
      'Artist Backline & Hospitality Advancing',
      'Multi-City Freight & Crew Routing',
    ],
  },
  {
    id: 'nightlife',
    title: 'Nightlife & Club Stages',
    subtitle: 'Warehouse Weekenders · Club Takeovers · Brand Afterparties',
    imageKey: 'nightlifeWarehouse',
    imageAlt: 'Warehouse nightlife dancefloor with overhead laser trusses',
    desc: 'Late-night electronic music shows and touring club takeovers built around directional sub-bass punch, timecoded lasers, and strict curfew sound limits.',
    scope: [
      'Timecoded DMX Strobe & Laser Arrays',
      'Cardioid Sub-Bass & Curfew Isolation',
      'Multi-Zone VIP Booth & Bar Decks',
      'DJ Booth Monitoring & Rider Prep',
      'Door Flow & Late-Night Crowd Safety',
    ],
  },
  {
    id: 'corporate',
    title: 'Big Corporate Launches',
    subtitle: 'Global Hardware Keynotes · Automotive Reveals · Press Summits',
    imageKey: 'productLaunch',
    imageAlt: 'Corporate product reveal stage with focused volumetric light beams',
    desc: 'High-stakes product unveilings and annual developer conferences uniting multi-camera 4K broadcast redundancy with clean press testing bays.',
    scope: [
      '360-Degree Curved LED Main Walls',
      'Automated Vehicle & Hardware Reveals',
      'Redundant Fiber Signal & Teleprompters',
      'Multi-Camera 4K Global Livestreams',
      'Press Briefing & Hands-On Demo Zones',
    ],
  },
  {
    id: 'premium',
    title: 'Premium Brand Galas',
    subtitle: 'Patron Art Dinners · Runway Trunk Shows · Private Estates',
    imageKey: 'premiumSalon',
    imageAlt: 'Long architectural dinner setting lit by warm vertical spotlights',
    desc: 'Invitation-only runway previews, museum dinners, and collector galas executed with high-CRI museum pin-spotting and quiet acoustic control.',
    scope: [
      'Monolithic Architectural Table Builds',
      'High-CRI Pin-Spot Gallery Lighting',
      'Acoustic Velvet Wall Treatments',
      'Private Security & Guest Concierge',
      'Live Ensemble & Afterparty Transitions',
    ],
  },
  {
    id: 'av',
    title: 'Touring AV & Power',
    subtitle: 'Line Arrays · P2.6 LED Walls · MA3 Desks · Silent Generators',
    imageKey: 'crewAudio',
    imageAlt: 'Audio engineer operating a digital mixing console during soundcheck',
    desc: 'Standalone audio, video wall, lighting console, and synchronized backup generator deployment for promoters and agencies running their own shows.',
    scope: [
      'Line Array Audio Up to 50,000 Watts',
      'P2.6 / P3.9 High-Brightness LED Walls',
      'MA3 Lighting & Timecode Control Racks',
      'Dual Backup Signal & Processor Lines',
      'Synchronized Silent Diesel Generators',
    ],
  },
];

export const equipmentSpecs = [
  {
    equipment: 'Sound System',
    spec: 'Line Array L-Acoustics K1 / K2 & Cardioid Subwoofers',
    capacity: 'Up to 50,000 Watts (Indoor & Outdoor)',
    redundancy: 'Dual Backup Console & Fiber Loops',
  },
  {
    equipment: 'Visual Screens',
    spec: 'Touring P2.6 / P3.9 High-Definition LED Wall',
    capacity: '150 sq.m Total Screen Area',
    redundancy: 'Redundant Novastar Video Processors',
  },
  {
    equipment: 'Lighting & Lasers',
    spec: '380W Beams, Strobe Bars, Pin-Spots & Timecoded Lasers',
    capacity: '120 Moving-Head Units',
    redundancy: 'MA3 Console Dual-Node Backup',
  },
  {
    equipment: 'Power Supply',
    spec: 'Silent Synchronized Diesel Generator Sets',
    capacity: '250 kVA Synchronized Units',
    redundancy: 'Auto-Transfer Switch Under 0.5 Seconds',
  },
];
