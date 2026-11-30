import { linktree } from '@/data/links';
import { Arrow } from '@/components/Doodles/Doodles';
import ContactForm from './ContactForm';
import ProximityText from '@/components/ui/ProximityText';
import StarButton from '@/components/ui/StarButton';
import styles from './Contact.module.css';

const email = 'hellorealm.studio@gmail.com';
const phones = ['+919259412501', '+919682976837'];

export default function Contact() {
  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-heading">
      <div className="container">
        <div className={styles.compact}>
          <div>
            <h2 id="contact-heading" className={styles.heading}>
              <ProximityText label="Have something to build?" />
            </h2>
            <p className={styles.lead}>
              Tell us what you are making. A site, a booking system, or the thing you keep
              sketching on paper.
            </p>
          </div>

          <div className={styles.actions}>
            <div className={styles.ctaWrap}>
              <Arrow className={styles.arrow} />
              <StarButton href={`mailto:${email}`} tone="white">
                Start a project
              </StarButton>
              <span className={`hand ${styles.handNote}`}>we reply within a day</span>
            </div>
            <a href={`mailto:${email}`} className={styles.emailLink}>
              {email}
            </a>
          </div>
        </div>

        <div className={styles.formWrap}>
          <ContactForm whatsapp={phones[0].replace('+', '')} />
        </div>

        <div className={styles.linktree}>
          <div>
            <p className={styles.linktreeLabel}>All our links</p>
            <a
              href={linktree.url}
              className={styles.linktreeLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              {linktree.label} <span aria-hidden="true">↗</span>
            </a>
          </div>

          <ul className={styles.quickLinks} aria-label="Quick contact links">
            <li>
              <a href={`mailto:${email}`} className={styles.quickLink}>
                Email
              </a>
            </li>
            <li>
              <a
                href={`https://wa.me/${phones[0].replace('+', '')}`}
                className={styles.quickLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </li>
            {phones.map((phone) => (
              <li key={phone}>
                <a href={`tel:${phone}`} className={styles.quickLink}>
                  {phone.replace('+91', '+91 ').replace(/(\d{5})(\d{5})/, '$1 $2')}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
