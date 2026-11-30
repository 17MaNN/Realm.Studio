'use client';

import type { ReactNode } from 'react';
import StarBorder from '@/components/reactbits/StarBorder';
import { useSiteTheme } from '@/lib/useSiteTheme';
import styles from './StarButton.module.css';

interface StarButtonProps {
  href: string;
  children: ReactNode;
  /** ink: follows the page theme (dark button on light page, light on dark).
   *  white: always white, for use on the blue contact band. */
  tone?: 'ink' | 'white';
  size?: 'md' | 'sm';
  sparkle?: boolean;
  ariaLabel?: string;
  className?: string;
}

/**
 * The site's call-to-action button: a pill with a star lapping its border
 * (React Bits StarBorder). StarBorder draws on a canvas, which cannot read CSS
 * variables, so the colours are resolved here from the current site theme.
 */
export default function StarButton({
  href,
  children,
  tone = 'ink',
  size = 'md',
  sparkle = false,
  ariaLabel,
  className = '',
}: StarButtonProps) {
  const pageTheme = useSiteTheme();

  const look =
    tone === 'white'
      ? { theme: 'light' as const, surface: '#FFFFFF', text: '#12202B', track: 'rgba(18, 32, 43, 0.16)', star: '#12202B' }
      : pageTheme === 'dark'
        ? { theme: 'light' as const, surface: '#E9EEF2', text: '#0B141C', track: 'rgba(11, 20, 28, 0.18)', star: '#0B141C' }
        : { theme: 'dark' as const, surface: '#12202B', text: '#FFFFFF', track: 'rgba(255, 255, 255, 0.18)', star: '#FFFFFF' };

  return (
    <StarBorder
      as="a"
      href={href}
      aria-label={ariaLabel}
      theme={look.theme}
      backgroundColor={look.surface}
      textColor={look.text}
      borderColor={look.track}
      color={look.star}
      radius={999}
      thickness={size === 'sm' ? 1.5 : 2}
      duration={size === 'sm' ? 5 : 4}
      glow={size === 'sm' ? 0.4 : 0.55}
      trailLength={0.3}
      hover="lap"
      sparkle={sparkle}
      className={`${styles.button} ${size === 'sm' ? styles.sm : styles.md} ${className}`.trim()}
    >
      {children}
    </StarBorder>
  );
}
