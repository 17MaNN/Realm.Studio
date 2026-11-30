'use client';

import PixelCard from '@/components/reactbits/PixelCard';
import StarButton from '@/components/ui/StarButton';
import { useSiteTheme } from '@/lib/useSiteTheme';
import type { ServiceItem } from '@/data/services';
import styles from './Services.module.css';

const inr = (value: number) => `₹${value.toLocaleString('en-IN')}`;

// PixelCard paints on a canvas, which cannot read CSS variables, so the pixel
// colours are the site's own tokens resolved per theme.
const PIXELS = {
  light: {
    colors: ['#12202B', '#4A5B68', '#1F4FFF'],
    glow: '#1F4FFF',
  },
  dark: {
    colors: ['#E9EEF2', '#9FB0BD', '#7C9BFF'],
    glow: '#7C9BFF',
  },
} as const;

export default function ServiceCards({ services }: { services: ServiceItem[] }) {
  const theme = useSiteTheme();
  const pixels = PIXELS[theme];

  return (
    <ul className={styles.grid}>
      {services.map((service, index) => (
        <li key={service.id} className={styles.cell}>
          <PixelCard
            className={styles.card}
            theme={theme}
            colors={[...pixels.colors]}
            glowColor={pixels.glow}
            shape="square"
            origin="center"
            gap={5}
            pixelSize={2}
            speed={35}
            revealDuration={600}
            spotlight={0.5}
            glow={0.5}
            opacity={0.35}
            fade={0.7}
            trigger="hover"
            radius={20}
            clickPulse
            intro
            introDelay={index * 140}
          >
            <div className={styles.body}>
              <div className={styles.copy}>
                <h3 className={styles.title}>{service.title}</h3>
                <p className={styles.subtitle}>{service.subtitle}</p>
                <p className={styles.description}>{service.description}</p>
              </div>

              <div className={styles.foot}>
                <div className={styles.price}>
                  <span className={styles.priceNow}>{inr(service.price)}</span>
                  <span className={styles.priceLabel}>starting from</span>
                </div>
                <StarButton
                  href="#contact"
                  size="sm"
                  ariaLabel={`${service.cta} — ${service.title}`}
                  className={styles.cta}
                >
                  {service.cta}
                </StarButton>
              </div>
            </div>
          </PixelCard>
        </li>
      ))}
    </ul>
  );
}
