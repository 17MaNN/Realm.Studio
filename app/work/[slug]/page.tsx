import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { workList } from '@/data/work';
import JsonLd from '@/components/JsonLd';
import { SITE, absoluteUrl } from '@/lib/site';
import styles from './caseStudy.module.css';

interface CaseStudyPageProps {
  params: {
    slug: string;
  };
}

// Pre-render all case study pages to static HTML at build time
export function generateStaticParams() {
  return workList.map((item) => ({
    slug: item.slug,
  }));
}

// Only the slugs above exist; anything else is a 404 rather than a runtime render
export const dynamicParams = false;

export function generateMetadata({ params }: CaseStudyPageProps): Metadata {
  const item = workList.find((w) => w.slug === params.slug);

  if (!item) {
    return {
      title: 'Case study not found',
      robots: { index: false, follow: false },
    };
  }

  const path = `/work/${item.slug}/`;
  const title = `${item.title}: Case Study`;

  return {
    title,
    description: item.summary,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      url: path,
      siteName: SITE.name,
      locale: SITE.locale,
      title: `${item.title} | ${SITE.name}`,
      description: item.summary,
      images: [{ url: item.image, alt: item.imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${item.title} | ${SITE.name}`,
      description: item.summary,
      images: [item.image],
    },
  };
}

export default function CaseStudyPage({ params }: CaseStudyPageProps) {
  const item = workList.find((w) => w.slug === params.slug);

  if (!item) {
    notFound();
  }

  const pageUrl = absoluteUrl(`/work/${item.slug}/`);
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        '@id': `${pageUrl}#work`,
        name: item.title,
        headline: item.title,
        description: item.summary,
        url: pageUrl,
        image: absoluteUrl(item.image),
        dateCreated: item.year,
        keywords: item.tags.join(', '),
        inLanguage: 'en-IN',
        creator: { '@id': absoluteUrl('/#organization') },
        publisher: { '@id': absoluteUrl('/#organization') },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: SITE.name, item: absoluteUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'Selected work', item: absoluteUrl('/#work') },
          { '@type': 'ListItem', position: 3, name: item.title, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <article className={styles.pageContainer}>
      <JsonLd data={schema} />
      <div className="container">
        {/* Accessible back link */}
        <Link href="/#work" className={styles.backLink}>
          <span aria-hidden="true">←</span> Back to selected work
        </Link>

        {/* Case Study Header */}
        <header className={styles.header}>
          <div className={styles.metaRow}>
            <span>{item.client}</span>
            <span aria-hidden="true">·</span>
            <span>{item.year}</span>
          </div>

          <h1 className={styles.title}>{item.title}</h1>
          <p className={styles.summary}>{item.summary}</p>

          <ul className={styles.tagList} aria-label="Project disciplines">
            {item.tags.map((tag) => (
              <li key={tag} className={styles.tag}>
                {tag}
              </li>
            ))}
          </ul>
        </header>

        {/* Featured Case Study Image */}
        <div
          className={styles.heroImageFrame}
          style={item.imageBg ? { backgroundColor: item.imageBg } : undefined}
        >
          <Image
            src={item.image}
            alt={item.imageAlt}
            width={800}
            height={500}
            className={styles.heroImage}
            style={{ objectFit: item.imageFit ?? 'cover' }}
            priority
            sizes="(max-width: 1240px) 100vw, 1200px"
          />
        </div>

        {item.imageNote ? (
          <p className={`hand ${styles.imageNote}`}>{item.imageNote}</p>
        ) : null}

        {/* Narrative Details Grid */}
        <div className={styles.detailsGrid}>
          <aside className={styles.sidebar} aria-label="Project deliverables">
            <div className={styles.sidebarBlock}>
              <h2 className={styles.sidebarHeading}>Client</h2>
              <p className={styles.sidebarItem}>{item.client}</p>
            </div>

            <div className={styles.sidebarBlock}>
              <h2 className={styles.sidebarHeading}>Timeline</h2>
              <p className={styles.sidebarItem}>{item.year}</p>
            </div>

            <div className={styles.sidebarBlock}>
              <h2 className={styles.sidebarHeading}>Deliverables</h2>
              <ul className={styles.sidebarList}>
                {item.deliverables.map((deliverable) => (
                  <li key={deliverable} className={styles.sidebarItem}>
                    {deliverable}
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className={styles.mainContent}>
            <section className={styles.narrativeBlock} aria-labelledby="challenge-heading">
              <h2 id="challenge-heading" className={styles.blockHeading}>
                The Challenge
              </h2>
              <p className={styles.blockText}>{item.challenge}</p>
            </section>

            <section className={styles.narrativeBlock} aria-labelledby="solution-heading">
              <h2 id="solution-heading" className={styles.blockHeading}>
                Our Solution
              </h2>
              <p className={styles.blockText}>{item.solution}</p>
            </section>

            <section className={styles.narrativeBlock} aria-labelledby="impact-heading">
              <h2 id="impact-heading" className={styles.blockHeading}>
                Results &amp; Impact
              </h2>
              <p className={styles.blockText}>{item.impact}</p>
              <div className={styles.impactHighlight}>
                {item.impactHighlight ??
                  'Speed, clarity and accessibility resulted in immediate measurable business gains.'}
              </div>
            </section>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className={styles.bottomNav}>
          <Link href="/#work" className={styles.backLink}>
            <span aria-hidden="true">←</span> Back to selected work
          </Link>

          <Link href="/#contact" className={styles.ctaPill}>
            Start a project like this
          </Link>
        </div>
      </div>
    </article>
  );
}
