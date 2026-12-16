'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView } from 'framer-motion';
import { PawGlyph } from '@/components/brand/Logo';

/** Number that counts up the first time it scrolls into view. */
export function CountUp({ to, suffix = '', duration = 1.6 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, duration]);

  return (
    <span ref={ref}>
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}

/** Fades + rises children in when they scroll into view. */
export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** A trail of paw prints that "walks" across a section, step by step, on a loop. */
export function PawTrail({ className, steps = 9, color = '#3F7D4E' }: { className?: string; steps?: number; color?: string }) {
  return (
    <svg className={className} viewBox="0 0 900 260" fill="none" aria-hidden="true">
      {Array.from({ length: steps }).map((_, i) => {
        const x = 20 + i * 102;
        const y = 180 - i * 14 + (i % 2 === 0 ? 0 : -40);
        const rot = 64;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(1.5)`}>
            <g
              className="paw-step"
              style={{
                animationDelay: `${i * 0.42}s`,
                transformBox: 'fill-box',
                transformOrigin: 'center',
                ['--r' as string]: `${rot}deg`,
              }}
            >
              <PawGlyph fill={color} />
            </g>
          </g>
        );
      })}
    </svg>
  );
}

/** Hand-drawn underline that draws itself in. */
export function Scribble({ color = '#E39B3B', delay = 0.6 }: { color?: string; delay?: number }) {
  return (
    <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
      <motion.path
        d="M4 14C60 6 120 4 176 7c40 2 80 5 120 2"
        stroke={color}
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, delay, ease: 'easeInOut' }}
      />
    </svg>
  );
}
