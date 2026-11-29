'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const items = [
  { text: '200 GSM PURE COTTON', italic: false },
  { text: 'Comfort, Crafted in Cotton', italic: true },
  { text: '30-PIECE WHOLESALE BUNDLE', italic: false },
  { text: 'One Size Per Bundle', italic: true },
  { text: '5 ASSORTED COLOURS', italic: false },
  { text: 'Tiruppur & Erode', italic: true },
];

export default function KineticMarquee() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Subtle horizontal kinetic drift driven by scroll position
  const xDrift = useTransform(scrollYProgress, [0, 1], ['0%', '-8%']);

  return (
    <div
      ref={ref}
      className="relative overflow-hidden border-y border-black/10 bg-[#EFE6D8] py-4 transition-colors duration-300 dark:border-white/10 dark:bg-[#0B0908] sm:py-5"
      aria-hidden="true"
    >
      <motion.div style={{ x: xDrift }} className="flex w-max">
        <div className="animate-kinetic-marquee flex shrink-0 items-center gap-8 pr-8">
          {[...items, ...items].map((item, idx) => (
            <div key={`a-${idx}`} className="flex items-center gap-8">
              <span
                className={
                  item.italic
                    ? 'font-serif text-lg italic tracking-wide text-thara-orange dark:text-gold sm:text-xl'
                    : 'font-display text-xs font-bold uppercase tracking-[0.26em] text-[#17120E]/85 dark:text-cream/85 sm:text-sm'
                }
              >
                {item.text}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-thara-orange/70" />
            </div>
          ))}
        </div>
        <div className="animate-kinetic-marquee flex shrink-0 items-center gap-8 pr-8">
          {[...items, ...items].map((item, idx) => (
            <div key={`b-${idx}`} className="flex items-center gap-8">
              <span
                className={
                  item.italic
                    ? 'font-serif text-lg italic tracking-wide text-thara-orange dark:text-gold sm:text-xl'
                    : 'font-display text-xs font-bold uppercase tracking-[0.26em] text-[#17120E]/85 dark:text-cream/85 sm:text-sm'
                }
              >
                {item.text}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-thara-orange/70" />
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
