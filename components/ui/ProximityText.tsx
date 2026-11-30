'use client';

import { useEffect, useRef, useState } from 'react';
import VariableProximity from '@/components/reactbits/VariableProximity';

interface ProximityTextProps {
  label: string;
  /** Block-level wrapper for paragraphs; headings stay inline-block */
  block?: boolean;
  radius?: number;
  falloff?: 'linear' | 'exponential' | 'gaussian';
  /** Resting variation settings (default keeps headings a touch lighter) */
  from?: string;
  /** Settings reached right under the cursor */
  to?: string;
}

/**
 * Cursor-proximity weight effect that inherits the surrounding font.
 * Re-mounts on width changes so line breaks are re-measured after a resize.
 */
export default function ProximityText({
  label,
  block = false,
  radius = 140,
  falloff = 'gaussian',
  from = "'wght' 600",
  to = "'wght' 800",
}: ProximityTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [epoch, setEpoch] = useState(0);

  useEffect(() => {
    let width = window.innerWidth;
    let timer = 0;
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (window.innerWidth === width) return;
        width = window.innerWidth;
        setEpoch((value) => value + 1);
      }, 150);
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <span
      ref={ref}
      style={{ display: block ? 'block' : 'inline-block', maxWidth: '100%' }}
    >
      <VariableProximity
        key={epoch}
        label={label}
        containerRef={ref}
        radius={radius}
        falloff={falloff}
        fromFontVariationSettings={from}
        toFontVariationSettings={to}
        smoothing={0.2}
        style={{ fontFamily: 'inherit' }}
      />
    </span>
  );
}
