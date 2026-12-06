export const portfolioCatalogLabels = {
  filterAriaLabel: 'Filter projects by category',
  clientPrefix: 'Client ·',
  readCaseStudyLabel: 'Case Study',
  readCaseStudyAriaPrefix: 'Explore case study details for',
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
    client: 'Kestrel Touring Ltd',
    location: 'Canal Ring Arena, Amsterdam',
    year: '2024',
    imageKey: 'concertArena',
    imageAlt: 'Arena concert stage with suspended lighting grid and catwalk',
    scope: ['28-Ton Kinetic Rig', 'L-Acoustics K1 Array', 'Rolling Risers', 'Timecoded Video'],
    story:
      'A 17,000-capacity arena show with suspended lighting pods, two rolling band risers, and wraparound IMAG screens.',
    challenge:
      'The back-to-back touring schedule allowed five hours for arena load-in, line-array calibration, and safety checks.',
    approach:
      'Pre-wired truss carts and pre-patched fiber racks reduced cabling time on site.',
    result:
      'Doors opened on time at all six European venues, with no audio or video dropouts reported.',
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
      'A 10-hour electronic music event across a turbine room and mezzanine, with live hardware acts and back-to-back DJ sets.',
    challenge:
      'Local noise limits after midnight restrict low-frequency sound outside the industrial hall.',
    approach:
      'A cardioid subwoofer array, acoustic panels behind the booth, and synchronized DMX lighting helped manage sound and atmosphere.',
    result:
      'The event ran until 06:00 for 4,200 guests while staying within the exterior noise limit.',
  },
  {
    id: 'proj-3',
    category: 'launch',
    categoryLabel: 'Corporate Launches',
    title: 'Tarmac EV Concept Unveiling',
    client: 'Tarmac Mobility',
    location: 'Isar Exhibition Hall 4, Munich',
    year: '2024',
    imageKey: 'evExpo',
    imageAlt: 'Electric vehicle unveiling stage and exhibition lighting',
    scope: ['18m Turntable Rig', 'Motorized Scrim Wall', 'Press Demo Bays', 'Global 4K Stream'],
    story:
      'An international electric vehicle launch for 3,200 automotive journalists, dealers, and remote press rooms.',
    challenge:
      'The stage plan must reveal two full-weight prototype vehicles while preserving sightlines across tiered press seating.',
    approach:
      'An 18-meter low-profile turntable sat behind a transparent LED screen that rose on cue.',
    result:
      'The launch reached 4.1 million livestream views and handled 1,400 scheduled press test-track check-ins.',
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
      'A three-day developer conference for 5,000 engineers, with a keynote theater and 12 technical demo spaces.',
    challenge:
      'The venue roof limit rules out suspending the four-ton curved display overhead.',
    approach:
      'A self-supporting steel frame and redundant fiber lines supported the live hardware demonstrations.',
    result:
      'The event recorded 99.6 percent session satisfaction across 64 talks, with no keynote AV faults.',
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
      'An invitation-only collection preview and seated dinner for 380 guests and international fashion editors.',
    challenge:
      'The concrete exhibition rooms create echo and uneven daylight across the fabrics.',
    approach:
      'Matte-black acoustic drapes and high-CRI gallery lighting helped preserve textile colors.',
    result:
      'Private viewing appointments and dinner service ran in the same quiet room.',
  },
  {
    id: 'proj-6',
    category: 'nightlife',
    categoryLabel: 'Nightlife & Club',
    title: 'Quayside Echo Weekender',
    client: 'Quayside Collective',
    location: 'Harbor Quay Terminal, San Francisco',
    year: '2023',
    imageKey: 'galaDinner',
    imageAlt: 'Waterfront night festival crowd and illuminated dual-stage rigging',
    scope: ['Wind-Rated Stage Towers', 'Twin Stage Audio Isolation', 'VIP Harbor Deck', 'Artist Broadcast'],
    story:
      'A two-night electronic festival across indoor terminal bays and open-air waterfront decks.',
    challenge:
      'Evening wind and sound transfer between rooms shape the staging and audio plan.',
    approach:
      'Ballasted outdoor towers and timed room changes with directional PA delays kept each area ready for its next set.',
    result:
      'The festival welcomed 8,500 attendees over two nights, with sound separated between the main and warehouse rooms.',
  },
];
