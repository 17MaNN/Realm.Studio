'use client';

import { useEffect, useState } from 'react';

export type SiteTheme = 'light' | 'dark';

const read = (): SiteTheme => {
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr === 'light' || attr === 'dark') return attr;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

/** Tracks the site theme (data-theme on <html>, falling back to the OS setting). */
export function useSiteTheme(): SiteTheme {
  const [theme, setTheme] = useState<SiteTheme>('light');

  useEffect(() => {
    const sync = () => setTheme(read());
    sync();

    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    media.addEventListener('change', sync);

    return () => {
      observer.disconnect();
      media.removeEventListener('change', sync);
    };
  }, []);

  return theme;
}
