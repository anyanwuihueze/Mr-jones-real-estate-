import {
  type AbiaOpportunityItem,
  type GalleryCategory,
  type GalleryItem,
  type ProjectRecord,
} from '../utils/portfolio';

export const COMPANY_INFO = {
  name: 'MEGA EJ CONSTRUCTION',
  shortName: 'MEGA EJ',
  founder: 'Emebradu Jones',
  portraitUrl: '/assets/emebradu-jones-portrait.jpg',
  phoneDisplay: '08121716864',
  phoneInternational: '+2348121716864',
  email: 'Emebradujones800@gmail.com',
  positioning: 'Building Infrastructure. Developing Possibilities. Connecting Opportunities.',
  supportingMessage:
    'MEGA EJ CONSTRUCTION brings together construction experience, professional relationships, transparent project coordination, and a commitment to timely delivery to support residential, commercial, and infrastructure development.',
  founderExperience: 'Approx. 20–23 years (subject to final confirmation)',
  registrationHistory: 'Approx. 15 years (subject to verification)',
};

export const PHOTO_ASSETS = {
  beforeSite: '/src/assets/images/before_site_clearing_1796404089155.jpg',
  duringFrame: '/src/assets/images/during_structural_frame_1796404090164.jpg',
  afterDuplex: '/src/assets/images/after_completed_duplex_1796404090670.jpg',
  estateRoadsDrainage: '/src/assets/images/estate_roads_drainage_1796404092834.jpg',
  mepFinishing: '/src/assets/images/mep_roofing_finishing_1796404092963.jpg',
  completedTerrace: '/src/assets/images/completed_terrace_estate_1796404091737.jpg',
};

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  imageUrl?: string;
  imageAlt?: string;
  highlights: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Building Construction',
    description:
      'End-to-end structural execution for private homes, duplexes, and commercial structures — from excavation, reinforcement, and concrete foundations to blockwork, roofing, and plastering.',
    imageUrl: PHOTO_ASSETS.duringFrame,
    imageAlt: 'Active structural concrete frame and sandcrete blockwork construction in Nigeria',
    highlights: ['Excavation & foundations', 'Reinforced concrete & blockwork', 'Roofing & finishing'],
  },
  {
    number: '02',
    title: 'Residential and Estate Development',
    description:
      'Coordinated delivery of modern two-bedroom units, terraced housing, semi-luxury duplexes, and multi-unit residential compounds built for practical durability and long-term value.',
    imageUrl: PHOTO_ASSETS.completedTerrace,
    imageAlt: 'Completed Nigerian two-bedroom terraced residential estate compound',
    highlights: ['Semi-luxury duplexes', 'Two-bedroom & terrace units', 'Perimeter & compound works'],
  },
  {
    number: '03',
    title: 'Road Construction and Networking',
    description:
      'Sub-grade preparation, compacted laterite roadbeds, kerb laying, and estate access road networking designed to connect residential compounds and community corridors cleanly.',
    imageUrl: PHOTO_ASSETS.estateRoadsDrainage,
    imageAlt: 'Estate access road preparation with concrete kerbs and stormwater drainage',
    highlights: ['Site grading & earthworks', 'Kerbstone & paving alignment', 'Estate road networks'],
  },
  {
    number: '04',
    title: 'Drainage and Civil Infrastructure',
    description:
      'Reinforced concrete stormwater channels, culverts, and site-wide water-management infrastructure engineered to protect roadbeds and residential foundations during heavy rains.',
    highlights: ['Stormwater gutters & culverts', 'Concrete reinforcement', 'Site grading & run-off control'],
  },
  {
    number: '05',
    title: 'Electrical Works',
    description:
      'Structured first-fix conduit piping, cable routing, distribution board coordination, and exterior compound lighting installations integrated cleanly into building schedules.',
    imageUrl: PHOTO_ASSETS.mepFinishing,
    imageAlt: 'Chased block walls with electrical conduits and plumbing pipes before plastering',
    highlights: ['First-fix conduit installation', 'Distribution & earthing', 'Estate & compound lighting'],
  },
  {
    number: '06',
    title: 'Plumbing and Mechanical Services',
    description:
      'Reliable water supply piping, waste drainage stacks, sanitary rough-ins, overhead tank reticulation, and mechanical service integration coordinated alongside structural trades.',
    highlights: ['Water supply reticulation', 'Sanitary & waste lines', 'Mechanical installation support'],
  },
  {
    number: '07',
    title: 'Building-Material Supply',
    description:
      'Dependable sourcing and timely site delivery of core construction inputs — cement, reinforcement steel, aggregates, blocks, roofing materials, and finishing supplies.',
    highlights: ['Cement, steel & aggregates', 'Scheduled site logistics', 'Direct supplier relationships'],
  },
  {
    number: '08',
    title: 'General Construction Services',
    description:
      'Responsive remedial works, perimeter fencing, compound paving, renovation packages, and day-to-day site support for property owners, estate managers, and main contractors.',
    highlights: ['Renovation & remedial works', 'Interlocking & compound paving', 'Perimeter security walls'],
  },
  {
    number: '09',
    title: 'Construction Project Support and Coordination',
    description:
      'Practical site supervision, trade scheduling, material tracking, and transparent client reporting led by over two decades of hands-on Nigerian construction experience.',
    highlights: ['Trade & subcontractor coordination', 'Progress documentation', 'Transparent cost communication'],
  },
];

export interface DifferentiatorItem {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export const DIFFERENTIATORS: DifferentiatorItem[] = [
  {
    number: '01',
    title: 'Timely Delivery',
    summary: 'A commitment to organized project execution and responsible delivery timelines.',
    detail:
      'Work packages are sequenced realistically across foundation, structural frame, MEP first-fix, and finishing so sites keep moving without avoidable trade bottlenecks.',
  },
  {
    number: '02',
    title: 'Transparency',
    summary: 'Clear communication, accountability, and openness throughout project engagement.',
    detail:
      'Clients and main contractors receive straightforward scope definitions, honest progress updates, and clear visibility into materials and site milestones.',
  },
  {
    number: '03',
    title: 'Strong Professional Network',
    summary: 'Established professional relationships that support project coordination and access to relevant construction expertise.',
    detail:
      'Drawing on ~20–23 years of personal industry experience, Emebradu Jones connects projects with vetted artisans, material suppliers, engineers, and site specialists.',
  },
  {
    number: '04',
    title: 'Practical Financing Support',
    summary:
      'An understanding that financing is a major challenge for many clients. MEGA EJ CONSTRUCTION can help clients explore financing-related options and opportunities, subject to project circumstances and available arrangements.',
    detail:
      'Note: Financing discussions are exploratory and subject to individual project circumstances and third-party or structured arrangements; MEGA EJ CONSTRUCTION does not promise guaranteed funding, loans, or financing approval.',
  },
];

export const DEFAULT_PROJECTS: ProjectRecord[] = [
  {
    id: 'project-01',
    code: 'PROJECT 01',
    title: 'Residential Estate Development',
    statusLabel: 'Subcontract Record · Editable Details',
    isTemplate: false,
    location: 'Editable — Specify Estate Location',
    completionDate: 'Editable — Specify Completion Date',
    category: 'Estate Development',
    client: 'Main Contractor (Disclosure Optional)',
    scaleSummary: 'Estate scale: Approx. 200 residential units (two-bedroom & terrace housing)',
    subcontractUnitDetails: 'Editable — Specify exact number and type of units covered by subcontract',
    role: 'Subcontractor to the main contractor',
    scopeOfWork:
      'Editable — Specify precise subcontract scope across building works, drainage, electrical, plumbing, and mechanical services.',
    technicalDetails:
      'Editable — Add structural specs, drainage gradients, MEP standards, or site handover notes.',
    description:
      'Large-scale residential estate development involving two-bedroom and terrace-style housing, alongside associated drainage, electrical works, plumbing, and mechanical services. MEGA EJ CONSTRUCTION served as a subcontractor to the main contractor (not the main contractor across the full 200-unit estate).',
    associatedElements: ['Drainage', 'Electrical works', 'Plumbing', 'Mechanical services'],
    stages: {
      before: {
        imageUrl: PHOTO_ASSETS.beforeSite,
        caption: 'Illustrative visual: Initial site clearing and layout pegs prior to estate infrastructure.',
        isIllustrative: true,
      },
      during: {
        imageUrl: PHOTO_ASSETS.estateRoadsDrainage,
        caption: 'Illustrative visual: Estate drainage channels, kerbs, and terrace housing under roofing.',
        isIllustrative: true,
      },
      completed: {
        imageUrl: PHOTO_ASSETS.completedTerrace,
        caption: 'Illustrative visual: Completed two-bedroom terraced residential estate streetscape.',
        isIllustrative: true,
      },
    },
  },
  {
    id: 'project-02',
    code: 'PROJECT 02',
    title: 'Aja Aja Project',
    statusLabel: 'Awaiting Project Documentation',
    isTemplate: false,
    isBlankPlaceholder: true,
    location: '',
    completionDate: '',
    category: 'Residential Buildings',
    client: '',
    scaleSummary: '',
    subcontractUnitDetails: '',
    role: '',
    scopeOfWork: '',
    technicalDetails: '',
    description:
      'Dedicated record slot for the Aja Aja Project. All project details—location, client, scope, timeline, role, and site photographs—are intentionally left blank for authentic entry once verified documentation is ready.',
    associatedElements: [],
    stages: {
      before: {
        imageUrl: '',
        caption: 'Upload "Before" site photograph when available.',
        isIllustrative: false,
      },
      during: {
        imageUrl: '',
        caption: 'Upload "During construction" photograph when available.',
        isIllustrative: false,
      },
      completed: {
        imageUrl: '',
        caption: 'Upload "Completed development" photograph when available.',
        isIllustrative: false,
      },
    },
  },
  {
    id: 'template-01',
    code: 'TEMPLATE 01',
    title: 'Semi-Luxury Residential Duplex Template',
    statusLabel: 'Reusable Project Template',
    isTemplate: true,
    location: 'Pending Project Entry',
    completionDate: 'Pending Timeline',
    category: 'Residential Buildings',
    client: 'Client Name (Where Disclosure Is Authorized)',
    scaleSummary: 'Single or multi-unit residential duplex development',
    subcontractUnitDetails: 'Specify unit count and typology',
    role: 'Specify Main Contractor / Subcontractor / Project Coordination Role',
    scopeOfWork: 'Foundation, structural frame, roofing, MEP services, and exterior compound finishing.',
    technicalDetails: 'Editable technical specification slot.',
    description:
      'Reusable documentation template designed to capture a residential duplex build from raw land clearing through concrete frame construction to final handover.',
    associatedElements: ['Foundation & frame', 'Electrical & plumbing', 'Exterior finishing'],
    stages: {
      before: {
        imageUrl: PHOTO_ASSETS.beforeSite,
        caption: 'Illustrative placeholder: Undeveloped residential plot.',
        isIllustrative: true,
      },
      during: {
        imageUrl: PHOTO_ASSETS.duringFrame,
        caption: 'Illustrative placeholder: Reinforced concrete frame & blockwork.',
        isIllustrative: true,
      },
      completed: {
        imageUrl: PHOTO_ASSETS.afterDuplex,
        caption: 'Illustrative placeholder: Completed semi-luxury residential duplex.',
        isIllustrative: true,
      },
    },
  },
  {
    id: 'template-02',
    code: 'TEMPLATE 02',
    title: 'Road & Stormwater Drainage Package Template',
    statusLabel: 'Reusable Project Template',
    isTemplate: true,
    location: 'Pending Project Entry',
    completionDate: 'Pending Timeline',
    category: 'Roads and Drainage',
    client: 'Client Name (Where Disclosure Is Authorized)',
    scaleSummary: 'Specify road length (km/m) and drainage dimensions',
    subcontractUnitDetails: 'Civil works package details',
    role: 'Specify Civil Subcontractor / Road & Drainage Execution Role',
    scopeOfWork: 'Earthworks, laterite sub-base compaction, concrete gutter drainage, culverts, and kerbs.',
    technicalDetails: 'Editable drainage gradient, concrete mix, and compaction notes.',
    description:
      'Reusable civil infrastructure template for estate access roads, community road rehabilitation, and reinforced concrete stormwater drainage channels.',
    associatedElements: ['Earthworks & grading', 'Reinforced drainage', 'Kerbstone installation'],
    stages: {
      before: {
        imageUrl: PHOTO_ASSETS.beforeSite,
        caption: 'Illustrative placeholder: Unpaved corridor prior to grading.',
        isIllustrative: true,
      },
      during: {
        imageUrl: PHOTO_ASSETS.estateRoadsDrainage,
        caption: 'Illustrative placeholder: Active concrete channel casting and roadbed grading.',
        isIllustrative: true,
      },
      completed: {
        imageUrl: PHOTO_ASSETS.completedTerrace,
        caption: 'Illustrative placeholder: Paved access road with finished concrete drains.',
        isIllustrative: true,
      },
    },
  },
  {
    id: 'template-03',
    code: 'TEMPLATE 03',
    title: 'MEP & Interior Finishing Package Template',
    statusLabel: 'Reusable Project Template',
    isTemplate: true,
    location: 'Pending Project Entry',
    completionDate: 'Pending Timeline',
    category: 'Building Services',
    client: 'Client Name (Where Disclosure Is Authorized)',
    scaleSummary: 'Specify number of residential or commercial units serviced',
    subcontractUnitDetails: 'Electrical, plumbing, and mechanical scope breakdown',
    role: 'Specify Building Services Subcontractor Role',
    scopeOfWork: 'First-fix conduit chasing, plumbing stacks, roofing trusses, plastering, tiling, and painting.',
    technicalDetails: 'Editable MEP testing and commissioning notes.',
    description:
      'Reusable template for tracking electrical, plumbing, mechanical, roofing, and interior finishing packages on residential or commercial developments.',
    associatedElements: ['Electrical conduits', 'Plumbing & sanitary', 'Plastering & painting'],
    stages: {
      before: {
        imageUrl: '',
        caption: 'Upload unplastered blockwork shell photograph.',
        isIllustrative: false,
      },
      during: {
        imageUrl: PHOTO_ASSETS.mepFinishing,
        caption: 'Illustrative placeholder: Electrical conduit chasing, plumbing piping, and roof trusses.',
        isIllustrative: true,
      },
      completed: {
        imageUrl: '',
        caption: 'Upload completed interior finishing photograph.',
        isIllustrative: false,
      },
    },
  },
  {
    id: 'template-04',
    code: 'TEMPLATE 04',
    title: 'Building-Material Supply & Coordination Template',
    statusLabel: 'Reusable Project Template',
    isTemplate: true,
    location: 'Pending Project Entry',
    completionDate: 'Pending Timeline',
    category: 'Construction in Progress',
    client: 'Client Name (Where Disclosure Is Authorized)',
    scaleSummary: 'Specify material tonnage, block volume, or phased delivery schedule',
    subcontractUnitDetails: 'Supply and coordination schedule',
    role: 'Material Supply & Project Support Partner',
    scopeOfWork: 'Procurement scheduling, quality verification, and phased site delivery of core building materials.',
    technicalDetails: 'Editable delivery log and supplier coordination notes.',
    description:
      'Reusable record template for structured material supply agreements and site coordination support across residential and infrastructure builds.',
    associatedElements: ['Cement & steel supply', 'Aggregates & blocks', 'Site logistics coordination'],
    stages: {
      before: {
        imageUrl: '',
        caption: 'Upload site staging area photograph.',
        isIllustrative: false,
      },
      during: {
        imageUrl: PHOTO_ASSETS.duringFrame,
        caption: 'Illustrative placeholder: Active site material staging and structural progress.',
        isIllustrative: true,
      },
      completed: {
        imageUrl: '',
        caption: 'Upload completed project handover photograph.',
        isIllustrative: false,
      },
    },
  },
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Residential Buildings',
  'Estate Development',
  'Roads and Drainage',
  'Construction in Progress',
  'Completed Projects',
  'Building Services',
];

export const DEFAULT_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-before-plot',
    title: '01 · Undeveloped Residential Plot & Survey Pegs',
    categories: ['Residential Buildings', 'Construction in Progress'],
    stageLabel: 'Before',
    location: 'Concept Reference (Replaceable)',
    year: 'Illustrative Visual',
    role: 'Site Preparation & Layout',
    description:
      'Cleared Nigerian laterite building plot with timber boundary pegs and string lines prior to foundation excavation.',
    imageUrl: PHOTO_ASSETS.beforeSite,
    isIllustrative: true,
    linkedProjectId: 'template-01',
  },
  {
    id: 'gal-during-frame',
    title: '02 · Reinforced Concrete Frame & Blockwork',
    categories: ['Residential Buildings', 'Construction in Progress'],
    stageLabel: 'During Construction',
    location: 'Concept Reference (Replaceable)',
    year: 'Illustrative Visual',
    role: 'Structural Execution',
    description:
      'Active two-storey duplex frame showing timber deck formwork, hollow sandcrete blocks, and safety-equipped site crew.',
    imageUrl: PHOTO_ASSETS.duringFrame,
    isIllustrative: true,
    linkedProjectId: 'template-01',
  },
  {
    id: 'gal-after-duplex',
    title: '03 · Completed Semi-Luxury Residential Duplex',
    categories: ['Residential Buildings', 'Completed Projects'],
    stageLabel: 'Completed Project',
    location: 'Concept Reference (Replaceable)',
    year: 'Illustrative Visual',
    role: 'Full Construction Delivery',
    description:
      'Finished contemporary duplex from the same street-level orientation with stone-clad column, anodized glazing, and interlocking paving.',
    imageUrl: PHOTO_ASSETS.afterDuplex,
    isIllustrative: true,
    linkedProjectId: 'template-01',
  },
  {
    id: 'gal-roads-drainage',
    title: '04 · Estate Stormwater Drainage & Access Road',
    categories: ['Roads and Drainage', 'Estate Development', 'Construction in Progress'],
    stageLabel: 'During Construction',
    location: 'Concept Reference (Replaceable)',
    year: 'Illustrative Visual',
    role: 'Subcontractor · Civil & Drainage Works',
    description:
      'Reinforced concrete gutter channels with expansion joints and precast kerbs beside terraced housing under roofing.',
    imageUrl: PHOTO_ASSETS.estateRoadsDrainage,
    isIllustrative: true,
    linkedProjectId: 'project-01',
  },
  {
    id: 'gal-mep-services',
    title: '05 · First-Fix Electrical, Plumbing & Roof Trusses',
    categories: ['Building Services', 'Construction in Progress'],
    stageLabel: 'During Construction',
    location: 'Concept Reference (Replaceable)',
    year: 'Illustrative Visual',
    role: 'Electrical & Plumbing Works',
    description:
      'Chased sandcrete walls fitted with electrical conduits and PVC plumbing pipes beneath seasoned hardwood roof trusses.',
    imageUrl: PHOTO_ASSETS.mepFinishing,
    isIllustrative: true,
    linkedProjectId: 'template-03',
  },
  {
    id: 'gal-completed-estate',
    title: '06 · Completed Terraced Estate Streetscape',
    categories: ['Estate Development', 'Completed Projects', 'Roads and Drainage'],
    stageLabel: 'Completed Project',
    location: 'Concept Reference (Replaceable)',
    year: 'Illustrative Visual',
    role: 'Estate Housing & Infrastructure',
    description:
      'Finished row of modern two-bedroom terraced homes served by a paved estate access road and covered concrete drainage.',
    imageUrl: PHOTO_ASSETS.completedTerrace,
    isIllustrative: true,
    linkedProjectId: 'project-01',
  },
];

export interface AbiaTheme {
  code: string;
  title: string;
  facts: string;
  relevance: string[];
}

export const ABIA_THEMES: AbiaTheme[] = [
  {
    code: 'A',
    title: 'Integrated Infrastructure Development',
    facts:
      "Abia State's Integrated Infrastructure Development Project, launched in July 2025 with an announced investment package of approximately $263.8 million, involves the African Development Bank, Islamic Development Bank, Federal Government, and Abia State Government.",
    relevance: [
      'Urban infrastructure',
      'Mobility and transportation',
      'Climate-resilient infrastructure',
      'Civil engineering and supporting infrastructure',
    ],
  },
  {
    code: 'B',
    title: 'Road Infrastructure and Connectivity',
    facts:
      'Continuing state road infrastructure and rehabilitation priorities across key transportation corridors, including the Umuahia–Uzuakoli–Ohafia route.',
    relevance: [
      'Road construction',
      'Drainage',
      'Road rehabilitation',
      'Supporting civil engineering works',
      'Building-material supply',
    ],
  },
  {
    code: 'C',
    title: 'Housing and Estate Development',
    facts:
      'Publicly announced housing initiatives including the Renewed Hope Housing Estate in Umuahia (announced as a 1,200-unit housing development) and the Onuinyan Bende housing project.',
    relevance: [
      'Residential construction',
      'Building-material supply',
      'Supporting infrastructure',
      'Electrical and plumbing services',
      'Estate roads and drainage',
    ],
  },
  {
    code: 'D',
    title: 'Existing Estate Rehabilitation',
    facts:
      'Announced rehabilitation and remedial works involving established housing estates across Aba and Umuahia.',
    relevance: [
      'Estate infrastructure',
      'Road and drainage improvements',
      'Building rehabilitation',
      'Maintenance and construction support',
    ],
  },
];

export const DEFAULT_ABIA_OPPORTUNITIES: AbiaOpportunityItem[] = [
  {
    id: 'abia-opp-1',
    group: 'Current opportunities being monitored',
    title: 'Urban Drainage & Supporting Civil Packages (Umuahia & Aba)',
    corridorOrSite: 'Umuahia / Aba Corridors',
    statusNote: 'Monitoring official procurement notices & main contractor awards',
  },
  {
    id: 'abia-opp-2',
    group: 'Potential subcontracting engagements',
    title: 'Two-Bedroom & Terrace Blockwork, Roofing & MEP Subcontracts',
    corridorOrSite: 'Umuahia / Bende Housing Zones',
    statusNote: 'Open for main contractor pre-qualification & trade discussions',
  },
  {
    id: 'abia-opp-3',
    group: 'Supplier partnerships',
    title: 'Aggregates, Cement, Reinforcement Steel & Block Supply Logistics',
    corridorOrSite: 'Umuahia–Uzuakoli–Ohafia & Aba Axis',
    statusNote: 'Seeking aligned material vendors and fleet haulage partners',
  },
  {
    id: 'abia-opp-4',
    group: 'Project collaboration enquiries',
    title: 'Estate Rehabilitation & Joint Project Coordination Enquiries',
    corridorOrSite: 'Abia State Residential Estates',
    statusNote: 'Available for project owners, developers, and engineering consultants',
  },
];
