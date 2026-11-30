/** Single source of truth for everything search engines and share cards read. */
export const SITE = {
  name: 'Realm.Studio',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://realm-studio.vercel.app').replace(/\/$/, ''),
  title: 'Realm.Studio | Web Design & Development Studio in Dehradun',
  description:
    'Dehradun web design and development studio. Fast, characterful websites, booking systems and Instagram growth for restaurants, cafes and hospitality brands.',
  tagline: 'Websites worth the visit',
  email: 'hellorealm.studio@gmail.com',
  phones: ['+919259412501', '+919682976837'],
  locality: 'Dehradun',
  region: 'Uttarakhand',
  country: 'IN',
  locale: 'en_IN',
  logo: '/images/realm-studio-logo.png',
  ogImage: '/og.png',
  sameAs: ['https://linktr.ee/realm.studio'],
  keywords: [
    'web design Dehradun',
    'website development Dehradun',
    'restaurant website design',
    'hospitality web design India',
    'Next.js development studio',
    'booking system development',
    'Instagram growth for restaurants',
    'Realm.Studio',
  ],
} as const;

export const absoluteUrl = (path = '/') => `${SITE.url}${path.startsWith('/') ? path : `/${path}`}`;
