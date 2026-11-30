/** Self-initiated concept projects. Not client work and not live. */
export interface InDevelopmentItem {
  id: string;
  name: string;
  status: string;
  image: string;
  imageAlt: string;
}

// Concept projects: the brands are invented, so the section labels them as such
export const inDevelopmentList: InDevelopmentItem[] = [
  {
    id: 'koto',
    name: 'Koto Ceramics',
    status: 'E-commerce store',
    image: '/images/dev-1.svg',
    imageAlt: 'Concept mockup for Koto Ceramics bespoke e-commerce store',
  },
  {
    id: 'basics',
    name: 'Basics Journal',
    status: 'Editorial site',
    image: '/images/dev-2.svg',
    imageAlt: 'Concept mockup for Basics Journal digital publication',
  },
  {
    id: 'helix',
    name: 'Helix Robotics',
    status: 'Marketing site',
    image: '/images/dev-3.svg',
    imageAlt: 'Concept mockup for Helix Robotics technical marketing site',
  },
  {
    id: 'tether',
    name: 'Tether Audio',
    status: 'Product catalogue',
    image: '/images/dev-4.svg',
    imageAlt: 'Concept mockup for Tether Audio high-fidelity sound catalog',
  },
  {
    id: 'vanguard',
    name: 'Vanguard Transit',
    status: 'Route explorer app',
    image: '/images/dev-5.svg',
    imageAlt: 'Concept mockup for Vanguard Transit public route explorer',
  },
];
