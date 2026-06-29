import type { CategoryIconName } from '@/components/icons';

export interface ServiceCategory {
  id: string;
  name: string;
  icon: CategoryIconName;
  /** Branded background tint for the icon tile. */
  tint: string;
}

export interface PopularService {
  id: string;
  title: string;
  category: string;
  categoryId: string;
  /** Price in INR. */
  price: number;
  rating: number;
  /** Approx duration in minutes. */
  durationMinutes: number;
  icon: CategoryIconName;
  tint: string;
  /** Short description for the detail screen. */
  description: string;
  /** What's included in the service. */
  includes: string[];
}

export interface Professional {
  id: string;
  name: string;
  rating: number;
  jobsDone: number;
  years: number;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  { id: 'cleaning', name: 'Cleaning', icon: 'cleaning', tint: '#E6F6F3' },
  { id: 'plumbing', name: 'Plumbing', icon: 'plumbing', tint: '#E6F0FB' },
  { id: 'electrical', name: 'Electrical', icon: 'electrical', tint: '#FCF3E0' },
  { id: 'painting', name: 'Painting', icon: 'painting', tint: '#FBE9E1' },
  { id: 'ac', name: 'AC Repair', icon: 'ac', tint: '#E6F0FB' },
  { id: 'carpentry', name: 'Carpentry', icon: 'carpentry', tint: '#FCF3E0' },
  { id: 'pest', name: 'Pest Control', icon: 'pest', tint: '#E9F6EA' },
  { id: 'more', name: 'More', icon: 'more', tint: '#F1F4F6' },
];

const CATEGORY_BY_ID: Record<string, ServiceCategory> = Object.fromEntries(
  SERVICE_CATEGORIES.map((c) => [c.id, c]),
);

const DEFAULT_INCLUDES = [
  'Verified, background-checked professional',
  'All tools and equipment included',
  '30-day service warranty',
];

const SERVICE_TEMPLATES: Record<
  string,
  {
    title: string;
    price: number;
    durationMinutes: number;
    rating: number;
    description: string;
  }[]
> = {
  cleaning: [
    { title: 'Full Home Deep Cleaning', price: 1499, durationMinutes: 180, rating: 4.8, description: 'Top-to-bottom deep clean of your entire home, including floors, bathrooms, and kitchen.' },
    { title: 'Bathroom Deep Cleaning', price: 499, durationMinutes: 60, rating: 4.7, description: 'Intensive scrubbing and sanitisation of tiles, fittings, and fixtures.' },
    { title: 'Sofa & Carpet Shampoo', price: 799, durationMinutes: 90, rating: 4.6, description: 'Deep shampoo and stain removal for sofas and carpets.' },
    { title: 'Kitchen Deep Cleaning', price: 699, durationMinutes: 75, rating: 4.7, description: 'Degreasing and sanitisation of cabinets, counters, and appliances.' },
  ],
  plumbing: [
    { title: 'Tap & Pipe Leak Repair', price: 299, durationMinutes: 45, rating: 4.7, description: 'Fix leaking taps, pipes, and joints with genuine parts.' },
    { title: 'Washbasin Installation', price: 549, durationMinutes: 60, rating: 4.5, description: 'Professional installation of washbasins and fittings.' },
    { title: 'Blocked Drain Cleaning', price: 399, durationMinutes: 50, rating: 4.6, description: 'Clear blocked drains and restore smooth flow.' },
  ],
  electrical: [
    { title: 'Fan & Switchboard Fix', price: 249, durationMinutes: 40, rating: 4.9, description: 'Repair or replace fans, switches, and switchboards safely.' },
    { title: 'Wiring & Socket Repair', price: 349, durationMinutes: 55, rating: 4.7, description: 'Diagnose and fix faulty wiring and power sockets.' },
    { title: 'Light & Fixture Install', price: 299, durationMinutes: 45, rating: 4.8, description: 'Mount and wire lights, chandeliers, and fixtures.' },
  ],
  painting: [
    { title: 'Single Room Painting', price: 2499, durationMinutes: 300, rating: 4.6, description: 'Premium finish painting for a single room, prep included.' },
    { title: 'Wall Texture & Design', price: 3499, durationMinutes: 360, rating: 4.5, description: 'Designer textures and accent walls by expert painters.' },
  ],
  ac: [
    { title: 'AC Service & Gas Refill', price: 599, durationMinutes: 60, rating: 4.6, description: 'Complete AC servicing with gas top-up and filter clean.' },
    { title: 'AC Installation', price: 1299, durationMinutes: 90, rating: 4.5, description: 'Safe installation of split or window AC units.' },
    { title: 'AC Repair Visit', price: 349, durationMinutes: 45, rating: 4.4, description: 'Diagnosis and repair of cooling and electrical faults.' },
  ],
  carpentry: [
    { title: 'Furniture Repair', price: 399, durationMinutes: 60, rating: 4.6, description: 'Fix wobbly, broken, or damaged furniture.' },
    { title: 'Door & Lock Fixing', price: 299, durationMinutes: 45, rating: 4.7, description: 'Repair doors, hinges, and locks for smooth operation.' },
    { title: 'Modular Shelf Install', price: 899, durationMinutes: 120, rating: 4.5, description: 'Design and mount custom shelves and storage.' },
  ],
  pest: [
    { title: 'General Pest Control', price: 799, durationMinutes: 90, rating: 4.7, description: 'Safe, family-friendly treatment for common household pests.' },
    { title: 'Cockroach & Ant Control', price: 599, durationMinutes: 60, rating: 4.6, description: 'Targeted gel and spray treatment for roaches and ants.' },
    { title: 'Termite Treatment', price: 1999, durationMinutes: 150, rating: 4.5, description: 'Comprehensive anti-termite treatment with warranty.' },
  ],
};

const buildService = (
  categoryId: string,
  t: { title: string; price: number; durationMinutes: number; rating: number; description: string },
  i: number,
): PopularService => {
  const category = CATEGORY_BY_ID[categoryId];
  return {
    id: `${categoryId}-${i}`,
    title: t.title,
    category: category?.name ?? categoryId,
    categoryId,
    price: t.price,
    rating: t.rating,
    durationMinutes: t.durationMinutes,
    icon: category?.icon ?? 'more',
    tint: category?.tint ?? '#F1F4F6',
    description: t.description,
    includes: DEFAULT_INCLUDES,
  };
};

/** All services for a given category id (empty for unknown / 'more'). */
export const getServicesByCategory = (categoryId: string): PopularService[] => {
  const templates = SERVICE_TEMPLATES[categoryId];
  if (!templates) return [];
  return templates.map((t, i) => buildService(categoryId, t, i));
};

/** Look up a single service by its generated id (e.g. "cleaning-0"). */
export const getServiceById = (id: string): PopularService | undefined => {
  const categoryId = id.slice(0, id.lastIndexOf('-'));
  return getServicesByCategory(categoryId).find((s) => s.id === id);
};

/** A curated set shown on the home screen. */
export const POPULAR_SERVICES: PopularService[] = [
  buildService('cleaning', SERVICE_TEMPLATES.cleaning[0], 0),
  buildService('plumbing', SERVICE_TEMPLATES.plumbing[0], 0),
  buildService('electrical', SERVICE_TEMPLATES.electrical[0], 0),
  buildService('ac', SERVICE_TEMPLATES.ac[0], 0),
];

/** Sample professionals shown when booking a service. */
export const PROFESSIONALS: Professional[] = [
  { id: 'p1', name: 'Ramesh Kumar', rating: 4.9, jobsDone: 1240, years: 8 },
  { id: 'p2', name: 'Anil Verma', rating: 4.8, jobsDone: 980, years: 6 },
  { id: 'p3', name: 'Sunita Devi', rating: 4.9, jobsDone: 1530, years: 9 },
  { id: 'p4', name: 'Imran Shaikh', rating: 4.7, jobsDone: 760, years: 5 },
];

export const getProfessionalById = (id: string): Professional | undefined =>
  PROFESSIONALS.find((p) => p.id === id);
