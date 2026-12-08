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
    image: '/assets/pooltech/hero_villa.jpg',
    imageAlt: 'Modern architectural villa with a turquoise rectangular swimming pool and sun deck',
    highlight: 'Turnkey Villa Pools',
  },
  {
    id: 'wellness-suite',
    title: 'Custom Spa, Sauna & Steam Rooms',
    description:
      'Extend your residence or hospitality property with custom-built hydrotherapy spas, aromatic steam suites, and Finnish saunas engineered for year-round comfort.',
    image: '/assets/pooltech/project_jabal.jpg',
    imageAlt: 'Luxury resort poolside loungers and shaded cabanas surrounded by tropical greenery',
    highlight: 'Wellness Engineering',
  },
  {
    id: 'resort-aquatics',
    title: 'Hospitality & Resort Pool Engineering',
    description:
      'Trusted by flagship resorts across Oman and India to deliver infinity-edge pools, overflow deck systems, and high-capacity filtration built for lasting clarity.',
    image: '/assets/aistudio/Rectangle_4282_0a8b8954.png',
    imageAlt: 'Oceanfront infinity pool framed by timber decking and palm trees',
    highlight: 'Commercial & Resorts',
  },
  {
    id: 'precision-care',
    title: 'Scheduled Maintenance & Plant Care',
    description:
      'From weekly water balancing to sand filter media changes and emergency call-outs, our technicians keep every circulation system operating at peak clarity.',
    image: '/assets/aistudio/Rectangle_4278_46e17ef9.png',
    imageAlt: 'Stainless steel pool entry ladder beside clear blue tiled water',
    highlight: '24/7 Technical Care',
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    number: '01',
    title: 'Design',
    summary: 'Dedicated designers for each project to assure aesthetics',
    details: '3D hydraulic modeling, infinity-edge profiling, tile & coping curation, and architectural integration.',
  },
  {
    number: '02',
    title: 'Installation',
    summary: 'Unbelievable speed and quality when it comes to installation',
    details: 'Precision MEP piping, underwater LED lighting, automated dosing controllers, and pressure testing.',
  },
  {
    number: '03',
    title: 'Construction',
    summary: 'Materials and components used in the construction will be of top notch',
    details: 'Reinforced gunite shells, European waterproofing membranes, and corrosion-resistant circulation gear.',
  },
  {
    number: '04',
    title: 'Maintenance',
    summary: 'Impeccable maintenance service after the construction',
    details: 'Weekly, fortnightly, and monthly water chemistry checks, filter backwashing, and pump refurbishment.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'jabal-akhdar',
    name: 'Al Jabal Al Akhdar Resort',
    location: 'Oman',
    region: 'Oman',
    category: 'Mountain Resort Pool & Deck',
    image: '/assets/pooltech/project_jabal.jpg',
    imageAlt: 'Al Jabal Al Akhdar Resort pool deck with striped loungers and cream parasols',
    scope: 'Temperature-controlled resort courtyard pool with stone coping and concealed skimmer circulation.',
    filtration: 'High-rate commercial sand filtration with automated UV sanitation',
    year: '2023',
  },
  {
    id: 'chedi-muscat',
    name: 'The Chedi Muscat',
    location: 'Muscat',
    region: 'Oman',
    category: 'Courtyard Hospitality Pool',
    image: '/assets/aistudio/Rectangle_4276_d13d71e4.png',
    imageAlt: 'The Chedi Muscat serene courtyard swimming pool framed by mature trees and timber sunbeds',
    scope: 'Architectural reflection and leisure pool restoration with precision chemical dosing and resurfacing.',
    filtration: 'Silent variable-speed hydraulic circulation & salt-chlorination',
    year: '2024',
  },
  {
    id: 'mannat-delhi',
    name: 'Hotel Mannat International',
    location: 'Delhi',
    region: 'India',
    category: 'Commercial Overflow Pool',
    image: '/assets/aistudio/Rectangle_4278_46e17ef9.png',
    imageAlt: 'Hotel Mannat International deck-level overflow swimming pool with stainless steel handrails',
    scope: 'Deck-level overflow channel pool built with anti-slip ceramic grating and marine-grade SS-316 ladders.',
    filtration: 'Dual-chamber commercial sand filtration & automated pH balancing',
    year: '2023',
  },
  {
    id: 'panoramic-munnar',
    name: 'The Panoramic Getaway',
    location: 'Munnar',
    region: 'India',
    category: 'Infinity Edge Leisure Pool',
    image: '/assets/aistudio/Rectangle_4282_0a8b8954.png',
    imageAlt: 'The Panoramic Getaway infinity edge swimming pool overlooking coastal horizon and palms',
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
  'Service & Maintenance',
  'Weekly, Fortnightly, Monthly or Holiday Maintenance Visits',
  'Call out service and emergency visits',
  'Servicing of Plant and Sand Filter Changes',
  'Swimming Pool and Spa Chemicals',
  'Repair and Refurbishment',
] as const;
