import Image from 'next/image';
import Link from 'next/link';
import { workList } from '@/data/work';
import { Underline } from '@/components/Doodles/Doodles';
import ProximityText from '@/components/ui/ProximityText';
import ScrollStack, { ScrollStackItem } from '@/components/reactbits/ScrollStack';
import styles from './WorkList.module.css';

const pad = (value: number) => String(value).padStart(2, '0');

export default function WorkList() {
  return (
    <section id="work" className={styles.section} aria-labelledby="work-heading">
      <div className={`container ${styles.headingWrap}`}>
        <div className={styles.headingRow}>
          <h2 id="work-heading" className={styles.heading}>
            <ProximityText label="Selected" />{' '}
            <span className={styles.underlined}>
              <ProximityText label="work" />
              <Underline className={styles.underline} />
            </span>
          </h2>

          <p className={`hand ${styles.headingNote}`}>({workList.length}, for now)</p>
        </div>

        <p className={styles.lede}>
          Scroll and the projects stack up, newest on top. Open any card to read its case study.
        </p>
      </div>

      <ScrollStack
        useWindowScroll
        smoothScroll={false}
        itemDistance={140}
        itemStackDistance={24}
        stackPosition="15%"
        itemScale={0.04}
        baseScale={0.85}
        dimAmount={0.18}
        holdDistance={160}
      >
        {workList.map((item, index) => {
          const fit = item.showcaseFit ?? item.imageFit ?? 'cover';
          const background = item.showcaseBg ?? item.imageBg;

          return (
            <ScrollStackItem key={item.id} itemClassName={styles.card}>
              <article className={styles.cardInner}>
                <Link
                  href={`/work/${item.slug}/`}
                  className={styles.media}
                  style={background ? { backgroundColor: background } : undefined}
                  aria-label={`Open the case study for ${item.title}`}
                  tabIndex={-1}
                >
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 899px) 100vw, 60vw"
                    className={styles.mediaImage}
                    style={{ objectFit: fit, objectPosition: item.showcasePosition ?? 'center' }}
                  />
                </Link>

                <div className={styles.info}>
                  <p className={styles.meta}>
                    <span className={styles.metaIndex}>{pad(index + 1)}</span>
                    {item.client} · {item.year}
                  </p>
                  <h3 className={styles.slideTitle}>{item.title}</h3>
                  <p className={styles.summary}>{item.summary}</p>

                  <div className={styles.infoActions}>
                    <ul className={styles.tagList} aria-label={`${item.title} tags`}>
                      {item.tags.map((tag) => (
                        <li key={tag} className={styles.tag}>
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/work/${item.slug}/`}
                      className={styles.caseButton}
                      aria-label={`Read the case study for ${item.title}`}
                    >
                      Read the case <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </article>
            </ScrollStackItem>
          );
        })}
      </ScrollStack>
    </section>
  );
}
