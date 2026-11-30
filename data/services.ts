export interface ServiceItem {
  id: string;
  title: string;
  /** Short sub-heading that names what the service actually delivers */
  subtitle: string;
  description: string;
  /** Button label, specific to what the visitor is buying */
  cta: string;
  /** Starting price in INR */
  price: number;
}

// TODO: Adjust starting prices to match your studio's real quotes
export const servicesList: ServiceItem[] = [
  {
    id: 'frontend',
    title: 'Front-end development',
    subtitle: 'Websites & web apps',
    cta: 'Get a quote',
    description:
      'Clean, semantically structured HTML, modern CSS and lean JavaScript or React. Built for raw speed, cross-device precision and long-term maintainability.',
    price: 35000,
  },
  {
    id: 'design',
    title: 'Interface and visual design',
    subtitle: 'Layouts, UI & visual direction',
    cta: 'Book a design call',
    description:
      'Clear, systematic layouts that guide visitors toward action without decorative noise or confusing interaction patterns.',
    price: 30000,
  },
  {
    id: 'accessibility',
    title: 'Accessibility audits',
    subtitle: 'WCAG review & fixes',
    cta: 'Book an audit',
    description:
      'Thorough WCAG evaluation and code remediation to ensure your web properties are fully functional for assistive technologies and keyboard users.',
    price: 15000,
  },
  {
    id: 'systems',
    title: 'Design systems',
    subtitle: 'Components, tokens & type',
    cta: 'Plan your system',
    description:
      'Modular component libraries, tokens and typographic standards that keep your brand coherent and accelerate engineering across viewports.',
    price: 45000,
  },
];
