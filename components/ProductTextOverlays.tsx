'use client';

import { MotionValue, motion, useTransform } from 'framer-motion';
import { tharaProduct, StorySection } from '@/data/products';

interface OverlayItemProps {
  section: StorySection;
  index: number;
  scrollYProgress: MotionValue<number>;
}

function OverlayItem({ section, index, scrollYProgress }: OverlayItemProps) {
  const [start, end] = section.range;
  const fadeInEnd = start + (end - start) * 0.25;
  const fadeOutStart = end - (end - start) * 0.25;

  const opacity = useTransform(
    scrollYProgress,
    [start, fadeInEnd, fadeOutStart, end],
    [0, 1, 1, 0]
  );

  const y = useTransform(
    scrollYProgress,
    [start, fadeInEnd, fadeOutStart, end],
    [20, 0, 0, -16]
  );

  const scale = useTransform(
    scrollYProgress,
    [start, fadeInEnd, fadeOutStart, end],
    [0.95, 1, 1, 0.96]
  );

  const isRightAligned = index % 2 === 1;

  return (
    <motion.div
      style={{ opacity, y, scale }}
      className={`pointer-events-none absolute inset-x-0 bottom-6 z-20 px-4 pt-24 sm:bottom-10 sm:px-6 md:inset-0 md:flex md:items-end md:pb-14 lg:pb-16 ${
        isRightAligned ? 'md:justify-end' : 'md:justify-start'
      }`}
    >
      <div
        className={`container-luxury flex ${
          isRightAligned ? 'justify-center md:justify-end md:text-right' : 'justify-center md:justify-start md:text-left'
        }`}
      >
        <div className="w-full max-w-sm rounded-none border border-white/10 bg-luxury-black/75 p-4 text-center backdrop-blur-md sm:p-6 md:max-w-md md:text-inherit lg:bg-luxury-black/60">
          <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.35em] text-gold">
            0{index + 1} / THARA TEX
          </p>
          <h2 className="font-display text-xl font-extrabold uppercase leading-[0.98] tracking-tight text-white sm:text-3xl lg:text-4xl">
            {section.headline}
          </h2>
          <p className="mt-2 font-serif text-base italic leading-relaxed text-cream/90 sm:text-lg">
            {section.subline}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProductTextOverlays({
  scrollYProgress,
}: {
  scrollYProgress: MotionValue<number>;
}) {
  return (
    <div className="pointer-events-none absolute inset-0 z-20">
      {tharaProduct.storySections.map((section, idx) => (
        <OverlayItem
          key={section.id}
          section={section}
          index={idx}
          scrollYProgress={scrollYProgress}
        />
      ))}
    </div>
  );
}
