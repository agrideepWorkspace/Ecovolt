export const ECOVOLT_IMAGES = {
  heroHouse: '/src/assets/images/hero_solar_house_1797163319417.jpg',
  productShowcase: '/src/assets/images/product_solar_roof_showcase_1797163321959.jpg',
  teamPatryn: '/src/assets/images/team_patryn_fort_1797163319866.jpg',
  teamChance: '/src/assets/images/team_chance_curtis_1797163320316.jpg',
  teamDulce: '/src/assets/images/team_dulce_frans_1797163320035.jpg',
  teamLennon: '/src/assets/images/team_lennon_plango_1797163323103.jpg',
} as const;

export interface StatMetric {
  id: string;
  target: number;
  suffix: string;
  label: string;
  description: string;
}

export const COMPANY_STATS: StatMetric[] = [
  {
    id: 'experience',
    target: 15,
    suffix: '+',
    label: 'Years of Experience',
    description: 'Delivering reliable and sustainable commercial & residential solar systems.',
  },
  {
    id: 'countries',
    target: 50,
    suffix: '+',
    label: 'Countries Served',
    description: 'Providing clean solar technology and energy solutions across continents.',
  },
  {
    id: 'projects',
    target: 150,
    suffix: '+',
    label: 'Successful Projects',
    description: 'From modern residential rooftops to large-scale commercial installations.',
  },
  {
    id: 'customers',
    target: 30,
    suffix: 'k+',
    label: 'Happy Customers',
    description: 'Empowering households with clean energy savings and grid independence.',
  },
];

export interface SolarProduct {
  id: string;
  titleLines: [string, string, string];
  shortName: string;
  rating: string;
  description: string;
  capsuleImage: string;
  capsuleObjectPos: string;
  specs: Array<{
    label: string;
    value: string;
    note?: string;
  }>;
  highlights: string[];
  efficiency: string;
  priceEstimate: string;
}

export const SOLAR_PRODUCTS: SolarProduct[] = [
  {
    id: 'panel-550w',
    titleLines: ['550W', 'Premium Solar', 'Panel Pack'],
    shortName: '550W Premium Solar Panel Pack',
    rating: '4.9',
    description:
      'Our 550W high-efficiency monocrystalline solar panel pack is engineered for maximum durability, superior low-light capture, and dependable output across residential and commercial roofs.',
    capsuleImage: ECOVOLT_IMAGES.heroHouse,
    capsuleObjectPos: '50% 42%',
    specs: [
      {
        label: 'Inverter Power',
        value: '5.0kW / 10.0kW',
      },
      {
        label: 'Dimensions',
        value: '85.2" × 45.6" × 1.8"',
        note: '(anodized frame)',
      },
      {
        label: 'Warranty',
        value: '25-year performance guarantee',
      },
      {
        label: 'Certification',
        value: 'IEC 61215 / IEC 61730',
        note: 'ISO 9001 Approved',
      },
    ],
    highlights: [
      'N-Type half-cut monocrystalline cells with anti-reflective tempered glass',
      '22.4% module conversion efficiency with positive 0 to +5W tolerance',
      'Heavy snow (5400 Pa) and high wind load (2400 Pa) certified frame',
    ],
    efficiency: '22.4%',
    priceEstimate: 'From $4,850 installed',
  },
  {
    id: 'battery-10kwh',
    titleLines: ['10kWh', 'Smart Home', 'Battery Pack'],
    shortName: '10kWh Smart Home Battery Pack',
    rating: '4.9',
    description:
      'Compact lithium-iron-phosphate energy storage built to capture daytime surplus, stabilize peak utility tariffs, and keep essential home circuits running seamlessly through outages.',
    capsuleImage: ECOVOLT_IMAGES.productShowcase,
    capsuleObjectPos: '54% 62%',
    specs: [
      {
        label: 'Storage Capacity',
        value: '10.2kWh / 20.4kWh',
      },
      {
        label: 'Dimensions',
        value: '44.0" × 29.5" × 6.5"',
        note: '(wall or floor mount)',
      },
      {
        label: 'Warranty',
        value: '15-year cycle guarantee',
      },
      {
        label: 'Certification',
        value: 'UL 9540 / IEC 62619',
        note: 'IP65 Weatherproof',
      },
    ],
    highlights: [
      'Modular stackable architecture scales up to 40.8kWh per residence',
      'Sub-10ms automatic blackout switchover for uninterrupted home power',
      'Cobalt-free LFP chemistry engineered for 6,000+ deep charge cycles',
    ],
    efficiency: '96.2% round-trip',
    priceEstimate: 'From $6,900 installed',
  },
  {
    id: 'inverter-8kw',
    titleLines: ['8.0kW', 'Hybrid Solar', 'Inverter Pro'],
    shortName: '8.0kW Hybrid Solar Inverter Pro',
    rating: '4.8',
    description:
      'Intelligent dual-MPPT hybrid power conversion unit orchestrating rooftop solar generation, battery dispatch, and EV charging with silent fanless thermal management.',
    capsuleImage: ECOVOLT_IMAGES.heroHouse,
    capsuleObjectPos: '38% 45%',
    specs: [
      {
        label: 'Output Power',
        value: '8.0kW / 12.0kW Peak',
      },
      {
        label: 'Dimensions',
        value: '24.8" × 17.5" × 8.2"',
        note: '(die-cast chassis)',
      },
      {
        label: 'Warranty',
        value: '12-year hardware guarantee',
      },
      {
        label: 'Certification',
        value: 'IEEE 1547 / UL 1741',
        note: 'ISO 9001 Approved',
      },
    ],
    highlights: [
      '98.1% CEC weighted conversion efficiency across wide string voltages',
      'Built-in rapid shutdown transmitter and arc-fault circuit protection',
      'Real-time per-array telemetry with local Wi-Fi and Ethernet failover',
    ],
    efficiency: '98.1%',
    priceEstimate: 'From $2,950 installed',
  },
];

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  tenure: string;
  image: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'patryn',
    name: 'Patryn Fort',
    role: 'Lead Solar Architect',
    tenure: '11 yrs in PV Engineering',
    image: ECOVOLT_IMAGES.teamPatryn,
  },
  {
    id: 'chance',
    name: 'Chance Curtis',
    role: 'Grid Integration Director',
    tenure: '9 yrs in Smart Microgrids',
    image: ECOVOLT_IMAGES.teamChance,
  },
  {
    id: 'dulce',
    name: 'Dulce Frans',
    role: 'Head of Sustainability',
    tenure: '10 yrs in Clean Energy',
    image: ECOVOLT_IMAGES.teamDulce,
  },
  {
    id: 'lennon',
    name: 'Lennon Plango',
    role: 'Chief Hardware Engineer',
    tenure: '12 yrs in Power Electronics',
    image: ECOVOLT_IMAGES.teamLennon,
  },
];

export interface GlobalHub {
  id: string;
  name: string;
  country: string;
  flagCode: 'CA' | 'US' | 'FR' | 'CL' | 'EG';
  x: number;
  y: number;
  nodeX: number;
  nodeY: number;
  capacity: string;
  installations: string;
}

export const GLOBAL_HUBS: GlobalHub[] = [
  {
    id: 'canada',
    name: 'North Corridor',
    country: 'Canada',
    flagCode: 'CA',
    x: 170,
    y: 72,
    nodeX: 215,
    nodeY: 118,
    capacity: '185 MW Deployed',
    installations: '4,200+ Homes Powered',
  },
  {
    id: 'usa',
    name: 'Western Grid Hub',
    country: 'United States',
    flagCode: 'US',
    x: 132,
    y: 128,
    nodeX: 215,
    nodeY: 118,
    capacity: '420 MW Deployed',
    installations: '12,800+ Homes Powered',
  },
  {
    id: 'france',
    name: 'European Studio',
    country: 'France & EU',
    flagCode: 'FR',
    x: 342,
    y: 102,
    nodeX: 378,
    nodeY: 136,
    capacity: '340 MW Deployed',
    installations: '8,100+ Installations',
  },
  {
    id: 'egypt',
    name: 'MENA Solar Belt',
    country: 'Egypt & MENA',
    flagCode: 'EG',
    x: 392,
    y: 192,
    nodeX: 378,
    nodeY: 136,
    capacity: '260 MW Deployed',
    installations: '38 Commercial Parks',
  },
  {
    id: 'chile',
    name: 'Andean Solar Hub',
    country: 'Chile',
    flagCode: 'CL',
    x: 520,
    y: 120,
    nodeX: 222,
    nodeY: 256,
    capacity: '195 MW Deployed',
    installations: '4,900+ Homes Powered',
  },
];
