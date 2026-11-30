'use client';

import { useEffect, useState } from 'react';
import type { MouseEvent, ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import PillNav from '@/components/reactbits/PillNav';
import { useSiteTheme } from '@/lib/useSiteTheme';
import ThemeToggle from './ThemeToggle';
import logoStyles from './LogoWordmark.module.css';
import styles from './Header.module.css';

type NavItem = {
  id: string;
  label: string;
};

// Same order as the page, so the pill reads top to bottom
const navItems: NavItem[] = [
  { id: 'work', label: 'Work' },
  { id: 'studio', label: 'Studio' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

const sectionIds = navItems.map((item) => item.id);

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function scrollToSection(id: string) {
  const section = document.getElementById(id);
  if (!section) return;

  section.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  });

  if (window.location.hash !== `#${id}`) {
    window.history.replaceState(null, '', `#${id}`);
  }

  // Move focus with the viewport so keyboard and screen-reader users land on
  // the section they picked.
  const heading = section.querySelector<HTMLElement>('h1, h2');
  if (heading) {
    if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1');
    heading.focus({ preventScroll: true });
  }
}

interface NavLinkProps {
  href: string;
  children?: ReactNode;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  [key: string]: unknown;
}

/** Router-aware link handed to PillNav: smooth-scrolls sections on the home page. */
function NavLink({ href, children, onClick, ...rest }: NavLinkProps) {
  const pathname = usePathname();
  const onHome = pathname === '/';

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (!onHome) return;

    if (href === '/') {
      event.preventDefault();
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname);
      }
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      return;
    }

    if (href.startsWith('#')) {
      event.preventDefault();
      scrollToSection(href.slice(1));
    }
  };

  return (
    <Link href={href} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}

export default function NavBar() {
  const pathname = usePathname();
  const onHome = pathname === '/';
  const theme = useSiteTheme();
  const [active, setActive] = useState('');

  // Highlight whichever section has reached the reading line. Nothing is
  // selected while the hero is on screen.
  useEffect(() => {
    if (!onHome) {
      setActive('');
      return;
    }

    let frame = 0;
    const scrollPadding =
      parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;

    const sync = () => {
      frame = 0;
      const header = document.querySelector<HTMLElement>('[data-site-header]');
      const readingLine = Math.max(
        (header?.getBoundingClientRect().height ?? 68) + 32,
        scrollPadding + 32
      );

      let current = '';
      let nearestTop = Number.NEGATIVE_INFINITY;
      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (!section) continue;
        const top = section.getBoundingClientRect().top;
        if (top <= readingLine && top > nearestTop) {
          nearestTop = top;
          current = id;
        }
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) current = sectionIds[sectionIds.length - 1];

      setActive(current);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(sync);
    };

    sync();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [onHome]);

  // Arriving on the home page with a #hash (e.g. from a case study) needs a
  // manual nudge, since client-side routing does not scroll for us.
  useEffect(() => {
    if (!onHome) return;

    const id = window.location.hash.slice(1);
    if (!sectionIds.includes(id)) return;

    const timer = window.setTimeout(() => scrollToSection(id), 120);
    return () => window.clearTimeout(timer);
  }, [onHome]);

  const hrefFor = (id: string) => (onHome ? `#${id}` : `/#${id}`);

  const items = navItems.map((item) => ({ label: item.label, href: hrefFor(item.id) }));

  // Controlled even with nothing active, so no item is preselected over the hero
  const activeHref = active ? hrefFor(active) : '__none__';

  return (
    <div className={`container ${styles.bar}`}>
      <div className={styles.navWrap}>
        <PillNav
          logo={
            <Image
              src="/images/realm-studio-logo.png"
              alt=""
              width={313}
              height={198}
              priority
              sizes="64px"
              className={logoStyles.image}
            />
          }
          logoAlt="Realm.Studio — home"
          logoHref="/"
          items={items}
          activeHref={activeHref}
          onItemClick={(item) => {
            if (onHome) setActive(item.href?.replace(/^\/?#/, '') ?? '');
          }}
          linkComponent={NavLink}
          theme={theme}
          layout="split"
          itemStyle="pill"
          hoverEffect="fill"
          indicator="dot"
          surface="solid"
          barColor="var(--color-bg)"
          highlightColor="#FFD23F"
          collapse="auto"
          ariaLabel="Primary"
          size="lg"
          className={styles.pillNav}
        />
      </div>

      <ThemeToggle />
    </div>
  );
}
