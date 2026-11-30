import { servicesList } from '@/data/services';
import { Underline } from '@/components/Doodles/Doodles';
import ProximityText from '@/components/ui/ProximityText';
import ServiceCards from './ServiceCards';
import styles from './Services.module.css';

export default function Services() {
  return (
    <section id="services" className={styles.section} aria-labelledby="services-heading">
      <div className="container">
        <div className={styles.header}>
          <div>
            <p className={styles.eyebrow}>Services &amp; pricing</p>
            <h2 id="services-heading" className={styles.heading}>
              <ProximityText label="What we" />{' '}
              <span className={styles.underlined}>
                <ProximityText label="do" />
                <Underline className={styles.underline} />
              </span>
            </h2>
            <p className={`hand ${styles.handNote}`}>pick one, or stitch them together</p>
          </div>
        </div>

        <ServiceCards services={servicesList} />

        <p className={styles.footnote}>
          Starting prices in INR, excluding GST. Final quote depends on scope and timeline.
        </p>
      </div>
    </section>
  );
}
