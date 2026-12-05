export const portfolioPageData = {
  metaTitle: 'Event Portfolio (Showcase Demo) | Stagegrid Live Production',
  metaDescription:
    'Dummy case studies across fictional arena concert tours, warehouse nightlife shows, corporate launches, architectural staging, and private luxury galas.',
  heroTitle: 'Production',
  heroTitleAccent: 'Case Studies',
  heroSubtitle:
    'Six distinct live productions across arenas, industrial turbine halls, convention centers, and private salons showing how our crew solved site limits.',
  heroMeta: 'Showcase Archive · Dummy Case Studies · Concerts · Nightlife · Staging · Corporate Launches',
  heroFrameTitle: 'Live Stage & Lighting Craft',
  heroFrameCaption: 'Full-room sightlines, directional audio, and timecoded cues',
  ctaHeading: 'Planning a comparable arena tour, club takeover, or flagship launch?',
  ctaButton: 'Discuss Your Brief',
};

export const portfolioCategories = [
  { id: 'all', label: 'All Projects (6)' },
  { id: 'concert', label: 'Concerts & Tours' },
  { id: 'nightlife', label: 'Nightlife & Club' },
  { id: 'launch', label: 'Corporate Launches' },
  { id: 'staging', label: 'Flagship Staging' },
  { id: 'premium', label: 'Premium Events' },
];

export const portfolioProjects = [
  {
    id: 'proj-1',
    category: 'concert',
    categoryLabel: 'Concerts & Tours',
    title: 'Kestrel Live: European Arena Run',
    client: 'Kestrel Touring Demo Ltd',
    location: 'Canal Ring Arena, Amsterdam',
    year: '2024',
    imageKey: 'concertArena',
    imageAlt: 'Arena concert stage with suspended lighting grid and catwalk',
    scope: ['28-Ton Kinetic Rig', 'L-Acoustics K1 Array', 'Rolling Risers', 'Timecoded Video'],
    story:
      'A 17,000-capacity arena headline show integrating suspended kinetic lighting pods, dual rolling band risers, and wrap-around IMAG LED screens.',
    challenge:
      'Back-to-back touring schedule required full arena load-in, line-array calibration, and safety sign-off inside five hours.',
    approach:
      'Pre-wired rolling truss carts and pre-patched fiber stage racks cut on-site cabling time by more than half.',
    result:
      'Doors opened on the minute across all six European arena stops with zero audio or video dropouts.',
  },
  {
    id: 'proj-2',
    category: 'nightlife',
    categoryLabel: 'Nightlife & Club',
    title: 'Gridroom All-Nighter Warehouse',
    client: 'Gridroom Collective',
    location: 'Spree Boiler Hall, Berlin',
    year: '2024',
    imageKey: 'nightlifeWarehouse',
    imageAlt: 'Laser trusses and dark dancefloor rig at Gridroom All-Nighter in Berlin',
    scope: ['Timecoded Laser Rig', 'Cardioid Sub-Bass Array', 'VIP Mezzanine Build', 'Door & Crowd Flow'],
    story:
      'A 10-hour overnight electronic music showcase featuring live hardware acts and back-to-back DJ sets across a main turbine room and mezzanine deck.',
    challenge:
      'Strict municipal low-frequency noise limits outside the historic industrial hall after midnight threatened full-room club SPL levels.',
    approach:
      'Deployed a directional cardioid sub-bass array paired with modular acoustic baffling behind the booth and synchronized DMX strobe trusses.',
    result:
      'Maintained clean dancefloor punch until 06:00 for 4,200 guests with zero exterior dB limit breaches.',
  },
  {
    id: 'proj-3',
    category: 'launch',
    categoryLabel: 'Corporate Launches',
    title: 'Tarmac EV Concept Unveiling',
    client: 'Tarmac Mobility Demo',
    location: 'Isar Exhibition Hall 4, Munich',
    year: '2024',
    imageKey: 'evExpo',
    imageAlt: 'Electric vehicle unveiling stage and exhibition lighting',
    scope: ['18m Turntable Rig', 'Motorized Scrim Wall', 'Press Demo Bays', 'Global 4K Stream'],
    story:
      'International flagship electric vehicle launch for 3,200 automotive journalists, institutional dealers, and live remote press rooms.',
    challenge:
      'Revealing two full-weight prototype chassis simultaneously while maintaining clear sightlines across tiered press risers.',
    approach:
      'Engineered an 18-meter low-profile motorized turntable hidden behind a high-transparency LED scrim that lifted cleanly on cue.',
    result:
      'Delivered 4.1 million livestream views and handled 1,400 scheduled press test-track check-ins without queue delays.',
  },
  {
    id: 'proj-4',
    category: 'staging',
    categoryLabel: 'Flagship Staging',
    title: 'Switchboard Cloud Developer Summit',
    client: 'Switchboard Cloud Labs',
    location: 'Pacific Convention Hall, San Francisco',
    year: '2024',
    imageKey: 'fintechSummit',
    imageAlt: 'Dual-sided conference keynote theater and curved LED stage',
    scope: ['360 Ground-Support Frame', 'Fiber Signal Routing', 'Live Code Demos', 'Breakout Tracks'],
    story:
      'Three-day enterprise developer conference uniting 5,000 engineers across a central keynote theater and 12 technical demo theaters.',
    challenge:
      'Strict roof truss weight ceilings prevented hanging a four-ton curved main stage display directly overhead.',
    approach:
      'Built a self-supporting high-tensile steel ground frame paired with redundant fiber lines for live developer hardware demos.',
    result:
      'Maintained 99.6 percent session satisfaction across 64 live talks with zero keynote AV glitches.',
  },
  {
    id: 'proj-5',
    category: 'premium',
    categoryLabel: 'Premium Events',
    title: 'Atelier Marlowe Autumn Trunk Show',
    client: 'Atelier Marlowe Studio',
    location: 'Galerie Rive Gauche, Paris',
    year: '2024',
    imageKey: 'premiumSalon',
    imageAlt: 'Architectural private salon seating lit by warm vertical pin-spots',
    scope: ['Architectural Runway', 'Museum Pin-Spot Optics', 'Acoustic Velvet Walls', 'VIP Salon Hospitality'],
    story:
      'An invitation-only seasonal collection preview and seated buyer dinner for 380 private clients and international fashion editors.',
    challenge:
      'Raw concrete exhibition rooms created harsh acoustic echo and uneven daylight reflections across fine fabrics.',
    approach:
      'Installed custom matte-black acoustic drape corridors and high-CRI gallery pin-spots calibrated to preserve exact textile color.',
    result:
      'Delivered private viewing appointments and seated dinner service in one quiet architectural room without external venue bleed.',
  },
  {
    id: 'proj-6',
    category: 'nightlife',
    categoryLabel: 'Nightlife & Club',
    title: 'Quayside Echo Weekender',
    client: 'Quayside Demo Collective',
    location: 'Harbor Quay Terminal, San Francisco',
    year: '2023',
    imageKey: 'galaDinner',
    imageAlt: 'Waterfront night festival crowd and illuminated dual-stage rigging',
    scope: ['Wind-Rated Stage Towers', 'Twin Stage Audio Isolation', 'VIP Harbor Deck', 'Artist Broadcast'],
    story:
      'Two-night waterfront electronic festival and late-night afterparty program spanning indoor cruise terminal bays and open-air bayfront decks.',
    challenge:
      'High evening bay gusts and open water reflections required wind-rated ballast towers and zero audio bleed between adjacent rooms.',
    approach:
      'Anchored heavy-ballast steel towers outdoors and timed cross-room transitions with directional PA delay stacks.',
    result:
      'Hosted 8,500 attendees across two sold-out nights with clear sound separation between main and warehouse rooms.',
  },
];
