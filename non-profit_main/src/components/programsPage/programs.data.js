export const programsData = {
  meta: {
    title: "Programs & Partnerships | Yayasan Bumi Bersama",
    description:
      "Explore our six village-led field programs, five-pillar resource allocation, residential volunteer tracks, and corporate ESG partnerships.",
  },
  hero: {
    headlineLead: "Combining Native Reforestation and",
    headlineAccent: "Rural Self-Reliance.",
    leadCopy:
      "Village councils initiate every project and co-design each field step with indigenous leaders. Filter active domains below or explore volunteer and institutional sponsorship tracks.",
  },
  categories: [
    { id: "all", label: "All Programs" },
    { id: "environment", label: "Environment" },
    { id: "education", label: "Education" },
    { id: "community", label: "Community Development" },
    { id: "disaster", label: "Disaster Relief" },
    { id: "health", label: "Health Campaign" },
  ],
  items: [
    {
      id: 1,
      category: "environment",
      categoryLabel: "Environment",
      title: "Community Forest & Watershed Guardian Initiative",
      description:
        "Forty-five highland villages raise native saplings in community nurseries and replant eroded river basins under local sanctuary rules.",
      impact: "120,000+ native trees across 850 hectares",
      location: "Central & East Mountain Ridges",
      status: "Active Field Operations",
      imageKey: "hero",
      imageAlt: "Villagers planting native saplings across highland ridges",
      beneficiaries: "12,400 villagers",
    },
    {
      id: 2,
      category: "education",
      categoryLabel: "Education",
      title: "Rural Eco-Literacy & Mobile Solar Schools",
      description:
        "Off-grid solar classrooms bring environmental science workbooks and digital reading tools to remote village elementary schools.",
      impact: "34 learning hubs built for 4,200 students",
      location: "Outer Island & Highland Districts",
      status: "Expanding to 10 New Sites",
      imageKey: "solarDesk",
      imageAlt: "Solar-powered rural bamboo learning pavilion with students",
      beneficiaries: "4,200 children",
    },
    {
      id: 3,
      category: "community",
      categoryLabel: "Community Development",
      title: "Regenerative Farming & Micro-Cooperative Guilds",
      description:
        "Smallholder farmers replace chemical inputs with shade-grown agroforestry and sell harvests directly through village fair-trade cooperatives.",
      impact: "80+ cooperatives & 65% income gain",
      location: "145 Partner Villages",
      status: "Active Guild Network",
      imageKey: "farming",
      imageAlt: "Smallholder farmers tending terraced organic agroforestry plots",
      beneficiaries: "3,800 farm families",
    },
    {
      id: 4,
      category: "disaster",
      categoryLabel: "Disaster Relief",
      title: "Climate Resilience & Rapid Community Response Network",
      description:
        "Emergency water purification units, storm shelter kits, and village responder training stay staged inside high-risk flood and landslide basins.",
      impact: "24 rapid emergency deployments",
      location: "Flood & Landslide Basins",
      status: "Standby & Preparedness",
      imageKey: "canopy",
      imageAlt: "Restored highland slope protecting downstream village settlements",
      beneficiaries: "15,000+ residents protected",
    },
    {
      id: 5,
      category: "health",
      categoryLabel: "Health Campaign",
      title: "Clean Water Springs & Community Health Stations",
      description:
        "Gravity-fed mountain spring pipelines and village sanitation stations supply clean daily drinking water across coastal and valley settlements.",
      impact: "98% reduction in waterborne illness",
      location: "Coastal & Valley Communities",
      status: "Active Pipeline Infrastructure",
      imageKey: "water",
      imageAlt: "Gravity-fed clean mountain spring water tap in forest village",
      beneficiaries: "9,500 residents",
    },
    {
      id: 6,
      category: "environment",
      categoryLabel: "Environment",
      title: "Coastal Mangrove Sanctuary & Sustainable Fishery",
      description:
        "Coastal youth teams plant tidal mangrove belts to slow shoreline erosion and rebuild nursery habitats for native fish and crabs.",
      impact: "45,000 mangroves along 12km coast",
      location: "Southern Archipelago Estuaries",
      status: "Ongoing Coastal Protection",
      imageKey: "mangrove",
      imageAlt: "Youth conservationists planting mangrove saplings in tidal estuary",
      beneficiaries: "1,900 coastal fishers",
    },
  ],
  matrixSection: {
    title: "Program Scope and Resource Allocation Matrix",
    description:
      "How foundation funds and village leadership roles are structured across our five core pillars.",
    rows: [
      {
        pillar: "Environment & Reforestation",
        focus: "Native tree nurseries, watershed slope stabilization, and coastal mangroves",
        metric: "120,000+ saplings planted",
        leadership: "Customary Forest Elders Guild",
        share: "38%",
      },
      {
        pillar: "Rural Education",
        focus: "Off-grid solar learning pavilions, stewardship curriculum, and kits",
        metric: "34 learning shelters built",
        leadership: "Village Youth & Teachers Union",
        share: "24%",
      },
      {
        pillar: "Community Development",
        focus: "Regenerative agroforestry, soil revival, and fair-trade market access",
        metric: "80+ village cooperatives",
        leadership: "Farmer Cooperative Board",
        share: "18%",
      },
      {
        pillar: "Health Campaign",
        focus: "Gravity-fed mountain spring pipelines and rural sanitation stations",
        metric: "9,500 residents with clean water",
        leadership: "Women Health Taskforce",
        share: "12%",
      },
      {
        pillar: "Disaster Relief",
        focus: "Emergency water filtration units, storm shelters, and readiness drills",
        metric: "24 rapid deployments",
        leadership: "Village Volunteer Responders",
        share: "8%",
      },
    ],
  },
  workflowSection: {
    title: "Our 5-Step Community Co-Design Process",
    steps: [
      {
        icon: "mail",
        title: "Village Invitation",
        description: "Local elders submit a formal council request before any site visit begins.",
      },
      {
        icon: "compass",
        title: "Eco Assessment",
        description: "Residents spend three months mapping native tree species and water sources.",
      },
      {
        icon: "file-text",
        title: "Co-Design Pact",
        description: "Councils and field staff sign shared governance terms and seed budgets.",
      },
      {
        icon: "sprout",
        title: "Field Execution",
        description: "Villagers and volunteers raise saplings, pipe springs, and build classrooms.",
      },
      {
        icon: "shield",
        title: "Annual Public Audit",
        description:
          "Independent auditors review sapling survival counts and publish every receipt.",
      },
    ],
  },
  getInvolvedSection: {
    title: "Volunteer, Partner, or Join Field Research",
    description:
      "Three direct ways to participate alongside village councils around scheduled field stays and audited ESG deliverables.",
    tracks: [
      {
        id: "volunteer",
        icon: "users",
        metric: "320 Active Volunteers",
        title: "Field Volunteer Program",
        description:
          "Stay two to eight weeks in a partner village assisting with nursery propagation, solar pavilion assembly, and participatory watershed mapping.",
        ctaLabel: "Apply for Field Placement",
        href: "/donate/#contact",
      },
      {
        id: "corporate",
        icon: "building",
        metric: "ESG & CSR Alignment",
        title: "Corporate Partnerships",
        description:
          "Fund specific watershed zones or rural solar hubs backed by quarterly GPS survival logs and organized employee field days.",
        ctaLabel: "Inquire About Corporate CSR",
        href: "/donate/#contact",
      },
      {
        id: "internship",
        icon: "graduation-cap",
        metric: "Academic & Research",
        title: "Research Internships",
        description:
          "University students in ecology, development studies, and renewable energy work directly with village elders and senior field staff.",
        ctaLabel: "Submit Internship Inquiry",
        href: "/donate/#contact",
      },
    ],
    tiersHeading: "Partner Impact Tiers Matrix",
    tiers: [
      {
        name: "Village Guardian Partner",
        annualGift: "$2,500 / yr",
        deliverables: "Fund 1 complete village nursery and 1,500 native saplings",
        benefits: "Site marker recognition and quarterly GPS survival updates",
      },
      {
        name: "Solar School Sponsor",
        annualGift: "$7,500 / yr",
        deliverables: "Electrify 1 remote learning pavilion with rooftop solar arrays",
        benefits: "Dedication plaque and guided employee volunteer day",
      },
      {
        name: "Watershed Alliance Sustainer",
        annualGift: "$18,000 / yr",
        deliverables: "Restore 50 hectares of watershed slope and 1 spring water pipeline",
        benefits: "Documentary field report and verified ESG compliance dossier",
      },
    ],
  },
};
