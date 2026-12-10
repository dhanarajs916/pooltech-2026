export interface HeroSlide {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  highlight: string;
}

export interface ServicePillar {
  number: string;
  title: string;
  summary: string;
  details: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  location: string;
  region: 'Oman' | 'India';
  category: string;
  image: string;
  imageAlt: string;
  scope: string;
  filtration: string;
  year: string;
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Services', href: '#services' },
  { label: 'Contact Us', href: '#contact' },
] as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'dream-pool',
    title: 'Build Your Dream Pool With Experts',
    description:
      'With decades of Middle East expertise, we create luxurious, high-quality pools that transform your home into a private retreat for relaxation, fitness, and entertainment.',
    image: './assets/pooltech/hero_villa.webp',
    imageAlt: 'Modern architectural villa with a turquoise rectangular swimming pool and sun deck',
    highlight: 'Turnkey Villa Pools',
  },
  {
    id: 'wellness-suite',
    title: 'Custom Spa, Sauna & Steam Rooms',
    description:
      'Extend your residence or hospitality property with custom-built hydrotherapy spas, aromatic steam suites, and Finnish saunas engineered for year-round comfort.',
    image: './assets/pooltech/project_jabal.webp',
    imageAlt: 'Luxury resort poolside loungers and shaded cabanas surrounded by tropical greenery',
    highlight: 'Wellness Engineering',
  },
  {
    id: 'resort-aquatics',
    title: 'Hospitality & Resort Pool Engineering',
    description:
      'Trusted by flagship resorts across Oman and India to deliver infinity-edge pools, overflow deck systems, and high-capacity filtration built for lasting clarity.',
    image: './assets/aistudio/Rectangle_4282_0a8b8954.webp',
    imageAlt: 'Oceanfront infinity pool framed by timber decking and palm trees',
    highlight: 'Commercial & Resorts',
  },
  {
    id: 'precision-care',
    title: 'Scheduled Maintenance & Plant Care',
    description:
      'From weekly water balancing to sand filter media changes and emergency call-outs, our technicians keep every circulation system operating at peak clarity.',
    image: './assets/aistudio/Rectangle_4278_46e17ef9.webp',
    imageAlt: 'Stainless steel pool entry ladder beside clear blue tiled water',
    highlight: '24/7 Technical Care',
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    number: '01',
    title: 'Structural Design & Drawings',
    summary: 'Accurate RCC pool blueprints and 3D concept designs.',
    details: 'Site-specific structural drawings, load calculations, infinity-edge profiling, and waterproofing detailing.',
  },
  {
    number: '02',
    title: 'Electro-Mechanical Drawings',
    summary: 'Complete filtration, piping, and underwater lighting MEP layouts.',
    details: 'Balanced surge-tank sizing, pump-room layouts, electrical safety schematics, and UV/salt-chlorinator routing.',
  },
  {
    number: '03',
    title: 'Installation Guidance',
    summary: 'On-site expert supervision for equipment fitting and testing.',
    details: 'Hands-on technical supervision for sand filters, circulation pumps, skimmers, main drains, and LED fixtures.',
  },
  {
    number: '04',
    title: 'Complete Pool Construction & Technical Support',
    summary: 'Turnkey pool construction with full technical and equipment support.',
    details: 'Turnkey villa, rooftop, and resort pool execution paired with dealer-price supply of top swimming pool brands.',
  },
  {
    number: '05',
    title: 'After-Sales Service & Warranty Support',
    summary: 'Reliable maintenance, water care, and genuine warranty support.',
    details: 'Scheduled service visits, filter media replacement, chemical support, and equipment warranty care across Oman & India.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'jabal-akhdar',
    name: 'Al Jabal Al Akhdar Resort',
    location: 'Oman',
    region: 'Oman',
    category: 'Luxury Courtyard Pool & Timber Deck',
    image: './assets/aistudio/IMG-20261208-WA0543_842e6375.webp',
    imageAlt: 'Luxury white courtyard villa swimming pool with turquoise mosaic steps, timber decking, and date palms',
    scope: 'Temperature-controlled resort courtyard pool with stone coping and concealed skimmer circulation.',
    filtration: 'High-rate commercial sand filtration with automated UV sanitation',
    year: '2023',
  },
  {
    id: 'chedi-muscat',
    name: 'The Chedi Muscat',
    location: 'Muscat',
    region: 'Oman',
    category: 'Freeform Palm Courtyard Pool',
    image: './assets/aistudio/IMG-20261208-WA0544_e8ae0038.webp',
    imageAlt: 'Curved mosaic blue swimming pool wrapped around palm trees beneath a modern louvered pergola and timber deck',
    scope: 'Architectural reflection and leisure pool restoration with precision chemical dosing and resurfacing.',
    filtration: 'Silent variable-speed hydraulic circulation & salt-chlorination',
    year: '2024',
  },
  {
    id: 'mannat-delhi',
    name: 'Hotel Mannat International',
    location: 'Delhi',
    region: 'India',
    category: 'Courtyard Hospitality Pool',
    image: './assets/aistudio/IMG-20261208-WA0545_1f8e9a50.webp',
    imageAlt: 'Warm evening-lit courtyard swimming pool framed by terracotta-tiled pavilions and stone lounge deck',
    scope: 'Deck-level overflow channel pool built with anti-slip ceramic grating and marine-grade SS-316 ladders.',
    filtration: 'Dual-chamber commercial sand filtration & automated pH balancing',
    year: '2023',
  },
  {
    id: 'panoramic-munnar',
    name: 'The Panoramic Getaway',
    location: 'Munnar',
    region: 'India',
    category: 'Hillside Resort Infinity Pool',
    image: './assets/aistudio/IMG-20261208-WA0536_818cc97f.webp',
    imageAlt: 'Misty mountain hillside resort swimming pool at sunrise with stainless waterfall spout and warm perimeter LED lighting',
    scope: 'Elevated heated infinity-edge pool engineered for panoramic hillside views and year-round guest use.',
    filtration: 'Heat-pump thermal integration with balanced surge-tank hydraulics',
    year: '2024',
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  quote: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'tariq-al-harthy',
    name: 'Tariq Al Harthy',
    location: 'Al Mouj, Muscat — Oman',
    quote:
      'PoolTech International transformed our villa courtyard with an infinity-edge pool that feels effortless year-round. Their engineering team handled every hydraulic and waterproofing detail on schedule.',
  },
  {
    id: 'arjun-menon',
    name: 'Arjun Menon',
    location: 'Kadavanthra, Kochi — India',
    quote:
      'From 3D design approval to final commissioning, the build quality and crystal-clear filtration exceeded our expectations. Their scheduled maintenance visits keep our water spotless every week.',
  },
  {
    id: 'salim-al-balushi',
    name: 'Salim Al Balushi',
    location: 'Al Jabal Al Akhdar — Oman',
    quote:
      'Delivering a heated resort pool at high altitude requires serious technical experience. PoolTech completed the entire installation seamlessly, and our guests notice the difference immediately.',
  },
  {
    id: 'kavita-sharma',
    name: 'Kavita Sharma',
    location: 'New Delhi — India',
    quote:
      'We partnered with PoolTech for our commercial overflow pool and custom steam suite. Top-grade stainless fittings, quiet plant-room equipment, and responsive after-sales support throughout.',
  },
];

export const FOOTER_SERVICES = [
  'Structural Design & Drawings',
  'Electro-Mechanical Drawings',
  'Installation Guidance',
  'Complete Pool Construction & Technical Support',
  'After-Sales Service & Warranty Support',
  'Swimming Pool Equipment & Materials Supply',
] as const;
