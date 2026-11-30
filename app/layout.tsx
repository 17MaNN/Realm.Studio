import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Caveat, Instrument_Sans } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { SITE, absoluteUrl } from '@/lib/site';
import './globals.css';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  display: 'swap',
  // No fixed weight: loads the variable font so VariableProximity can animate 'wght'
  variable: '--font-bricolage',
});

const instrument = Instrument_Sans({
  subsets: ['latin'],
  display: 'swap',
  // Variable font (wght 400 to 700) for the hero subtext proximity effect
  variable: '--font-instrument',
});

// Used sparingly for margin notes, so the site reads as drawn on rather than templated
const caveat = Caveat({
  subsets: ['latin'],
  display: 'swap',
  weight: ['500', '600'],
  variable: '--font-caveat',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [...SITE.keywords],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  category: 'Web design and development',
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    locale: SITE.locale,
    url: '/',
    title: SITE.title,
    description: SITE.description,
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: `${SITE.name}: ${SITE.tagline}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.title,
    description: SITE.description,
    images: [SITE.ogImage],
  },
  formatDetection: { telephone: false },
  verification: {
    google: 'fi0gzeypzMpy0xCmtiN1xyFTJeTaeHDpb5Hylcvpc7I',
  },  
};


// Organisation + site entity, shared by every page
const siteSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': absoluteUrl('/#organization'),
      name: SITE.name,
      url: SITE.url,
      description: SITE.description,
      logo: absoluteUrl(SITE.logo),
      image: absoluteUrl(SITE.ogImage),
      email: SITE.email,
      telephone: SITE.phones[0],
      priceRange: '₹₹',
      address: {
        '@type': 'PostalAddress',
        addressLocality: SITE.locality,
        addressRegion: SITE.region,
        addressCountry: SITE.country,
      },
      areaServed: [
        { '@type': 'City', name: 'Dehradun' },
        { '@type': 'Country', name: 'India' },
      ],
      contactPoint: SITE.phones.map((telephone) => ({
        '@type': 'ContactPoint',
        telephone,
        email: SITE.email,
        contactType: 'sales',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      })),
      sameAs: [...SITE.sameAs],
    },
    {
      '@type': 'WebSite',
      '@id': absoluteUrl('/#website'),
      url: SITE.url,
      name: SITE.name,
      inLanguage: 'en-IN',
      publisher: { '@id': absoluteUrl('/#organization') },
    },
  ],
};

// Runs before paint so a saved theme never flashes the wrong colours
const themeInit = `try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t)}catch(e){}`;

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#E9EEF2' },
    { media: '(prefers-color-scheme: dark)', color: '#0B141C' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-IN"
      className={`${bricolage.variable} ${instrument.variable} ${caveat.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <JsonLd data={siteSchema} />
      </head>
      <body>
        {/* Accessible skip link for keyboard & assistive technology users */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        {/* Global sticky header with responsive navigation */}
        <Header />

        {/* Main landmark */}
        <main id="main-content">{children}</main>

        {/* Global semantic footer */}
        <Footer />
      </body>
    </html>
  );
}
