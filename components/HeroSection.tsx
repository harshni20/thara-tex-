'use client';

import { useRef } from 'react';
import dynamic from 'next/dynamic';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronRight, Sparkles } from 'lucide-react';
import { tharaProduct, TShirtSize } from '@/data/products';

const AmbientParticles3D = dynamic(() => import('./AmbientParticles3D'), {
  ssr: false,
});

interface HeroSectionProps {
  selectedSizes: TShirtSize[];
  onToggleSize: (size: TShirtSize) => void;
}

export default function HeroSection({ selectedSizes, onToggleSize }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -32]);

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#FAF7F2] pt-24 pb-16 transition-colors duration-300 dark:bg-luxury-black sm:pt-28 lg:pt-24"
    >
      {/* Pinterest-Inspired Warm Amber Editorial Stage */}
      <div className="pointer-events-none absolute inset-3 rounded-none bg-pinterest-amber-light opacity-95 shadow-2xl dark:bg-pinterest-amber dark:opacity-90 sm:inset-5 lg:inset-6" />

      {/* Soft Seamless Bottom Fade into Next Section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#FAF7F2] via-[#FAF7F2]/60 to-transparent dark:from-luxury-black dark:via-luxury-black/60" />

      {/* Subtle 3D Floating Cotton Particles (desktop only) */}
      <AmbientParticles3D />

      <div className="container-luxury relative z-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
        {/* LEFT COLUMN: Editorial Headline & White Pill CTA */}
        <motion.div
          style={{ y: textY }}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start text-white lg:col-span-4"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-none border border-white/25 bg-black/20 px-4 py-1.5 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-cream">
              {tharaProduct.gsm} • {tharaProduct.material}
            </span>
          </div>

          <h1 className="font-display text-4xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-5xl xl:text-[3.5rem]">
            Wear the{' '}
            <span className="block font-serif text-5xl font-normal italic tracking-normal text-cream sm:text-6xl xl:text-[4rem]">
              purest comfort.
            </span>
          </h1>

          <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/85 sm:text-[15px]">
            Made for everyday comfort and supplied for wholesale excellence. Crafted in 200 GSM
            100% pure cotton with signature left-chest embroidery.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTo('#scrollytelling')}
              className="inline-flex items-center gap-2 rounded-none bg-white px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-luxury-black shadow-lg transition-all duration-300 hover:bg-cream hover:scale-[1.02] active:scale-[0.98]"
            >
              Explore 360°
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTo('#enquiry')}
              className="inline-flex items-center gap-2 rounded-none border border-white/35 bg-black/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-black/35"
            >
              Wholesale Enquiry
            </button>
          </div>
        </motion.div>

        {/* CENTER COLUMN: Dominant Burnt-Orange T-Shirt Stage */}
        <motion.div
          style={{ y: imageY, scale: imageScale }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col items-center justify-center lg:col-span-4"
        >
          <motion.div
            animate={{ y: [0, -9, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-full max-w-md"
          >
            <div className="relative overflow-hidden rounded-none border border-white/20 bg-black/30 shadow-[0_32px_90px_-15px_rgba(0,0,0,0.65)]">
              <img
                src={tharaProduct.heroImage}
                alt="THARA TEX Dark Burnt-Orange 200 GSM 100% Pure Cotton T-Shirt with left-chest embroidery"
                className="h-auto w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </div>

            {/* Floor Contact Shadow */}
            <div
              className="mx-auto mt-3 h-6 w-2/3 rounded-full opacity-70 blur-xl"
              style={{
                background: 'radial-gradient(ellipse at center, rgba(0, 0, 0, 0.85) 0%, transparent 72%)',
              }}
            />
          </motion.div>

          <p className="mt-2 text-center font-serif text-xl italic tracking-wide text-cream/90 sm:text-2xl">
            Comfort. Crafted. Confidence.
          </p>
        </motion.div>

        {/* RIGHT COLUMN: Wholesale Bundle Specs & Interactive Size Pills */}
        <motion.div
          style={{ y: textY }}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start text-white lg:items-end lg:text-right lg:col-span-4"
        >
          <div className="w-full max-w-xs rounded-none border border-white/20 bg-black/25 p-6 backdrop-blur-xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold">
              Wholesale Bundle
            </p>
            <p className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-white">
              30 Pieces
            </p>
            <p className="mt-1 text-xs text-cream/80">
              5 Assorted Colours • 1 Single Size / Bundle
            </p>

            <div className="mt-6 border-t border-white/15 pt-5">
              <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-cream/85">
                Choose your bundle size:
              </p>
              <div className="flex flex-wrap gap-2 lg:justify-end">
                {tharaProduct.sizes.map((size) => {
                  const active = selectedSizes.includes(size);
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => onToggleSize(size)}
                      aria-pressed={active}
                      className={`flex h-10 w-10 items-center justify-center rounded-none border font-display text-xs font-bold transition-all duration-200 ${
                        active
                          ? 'border-white bg-white text-luxury-black shadow-md scale-105'
                          : 'border-white/25 bg-black/25 text-white hover:border-white/70'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom-Right Assortment Preview Card (matching Pinterest ref) */}
            <button
              type="button"
              onClick={() => scrollTo('#collection')}
              className="mt-6 flex w-full items-center justify-between gap-3 rounded-none border border-white/15 bg-black/30 p-2.5 text-left transition-colors hover:border-white/40"
            >
              <img
                src="/images/thara/colours/colour-2.jpg"
                alt="Preview of THARA TEX 5 assorted colour batch"
                className="h-11 w-14 rounded-none object-cover"
              />
              <div className="flex-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-white">
                  5 Assorted Shades
                </p>
                <p className="text-[10px] text-cream/70">View Colour Collection →</p>
              </div>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
