import Hero from '@/components/Hero';
import WorkList from '@/components/WorkList';
import Studio from '@/components/Studio';
import Services from '@/components/Services';
import InDevelopment from '@/components/InDevelopment';
import Contact from '@/components/Contact';
import JsonLd from '@/components/JsonLd';
import { servicesList } from '@/data/services';
import { workList } from '@/data/work';
import { absoluteUrl } from '@/lib/site';

// What the studio sells, and the projects it has shipped, as structured data
const catalogSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'OfferCatalog',
      '@id': absoluteUrl('/#services'),
      name: 'Realm.Studio services',
      provider: { '@id': absoluteUrl('/#organization') },
      itemListElement: servicesList.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          description: service.description,
          provider: { '@id': absoluteUrl('/#organization') },
        },
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: service.price,
          priceCurrency: 'INR',
        },
      })),
    },
    {
      '@type': 'ItemList',
      '@id': absoluteUrl('/#work'),
      name: 'Selected work',
      itemListElement: workList.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: absoluteUrl(`/work/${item.slug}/`),
        name: item.title,
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={catalogSchema} />
      <Hero />
      <WorkList />
      <Studio />
      <Services />
      <InDevelopment />
      <Contact />
    </>
  );
}
