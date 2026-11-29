'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { ArrowDownRight, Sparkles } from 'lucide-react';
import { tharaProduct } from '@/data/products';

const AmbientParticles3D = dynamic(() => import('./AmbientParticles3D'), {
  ssr: false,
});

export default function HeroSection() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#FAF7F2] pt-24 pb-16 transition-colors duration-300 dark:bg-luxury-black sm:pt-28 lg:pt-24"
    >
      {/* Dramatic Studio Lighting Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 hidden dark:block"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 62% 48%, rgba(169, 67, 25, 0.24) 0%, rgba(87, 32, 15, 0.12) 45%, rgba(5, 5, 5, 0.98) 80%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 dark:hidden"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 62% 48%, rgba(169, 67, 25, 0.12) 0%, rgba(198, 155, 98, 0.08) 45%, rgba(250, 247, 242, 0.98) 80%)',
        }}
      />
      <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-thara-orange/10 blur-[140px] dark:bg-dark-orange/20" />

      {/* Subtle 3D Floating Cotton Particles (desktop only) */}
      <AmbientParticles3D />

      <div className="container-luxury relative z-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Editorial Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start lg:col-span-6"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-thara-orange/40 bg-thara-orange/10 px-4 py-1.5 backdrop-blur-md dark:bg-dark-orange/25">
            <Sparkles className="h-3.5 w-3.5 text-thara-orange dark:text-gold" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#17120E] dark:text-cream">
              {tharaProduct.gsm} • {tharaProduct.material}
            </span>
          </div>

          <h1 className="font-display text-5xl font-black uppercase leading-[0.94] tracking-tight text-[#17120E] dark:text-white sm:text-6xl md:text-7xl xl:text-[5.25rem]">
            WEAR THE
            <span className="mt-1 block text-gradient-gold">COMFORT.</span>
          </h1>

          <p className="mt-6 font-display text-lg font-medium tracking-wide text-[#3D2E25] dark:text-cream sm:text-xl">
            Premium 200 GSM. 100% Pure Cotton.
          </p>

          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#5D4C41] dark:text-white/65 sm:text-base">
            Made for everyday comfort. Supplied for wholesale excellence.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollTo('#collection')}
              className="btn-luxury-primary"
            >
              Explore Collection
              <ArrowDownRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTo('#enquiry')}
              className="btn-luxury-outline"
            >
              Wholesale Enquiry
            </button>
          </div>

          {/* Key Wholesale Highlights */}
          <div className="mt-12 grid w-full max-w-md grid-cols-3 gap-4 border-t border-black/10 pt-6 dark:border-white/10">
            <div>
              <p className="font-display text-lg font-bold text-[#17120E] dark:text-white sm:text-xl">200 GSM</p>
              <p className="mt-0.5 text-[11px] uppercase tracking-wider text-[#5D4C41] dark:text-cream/60">
                Cotton Knit
              </p>
            </div>
            <div>
              <p className="font-display text-lg font-bold text-[#17120E] dark:text-white sm:text-xl">30 Pcs</p>
              <p className="mt-0.5 text-[11px] uppercase tracking-wider text-[#5D4C41] dark:text-cream/60">
                Per Bundle
              </p>
            </div>
            <div>
              <p className="font-display text-lg font-bold text-[#17120E] dark:text-white sm:text-xl">5 Colours</p>
              <p className="mt-0.5 text-[11px] uppercase tracking-wider text-[#5D4C41] dark:text-cream/60">
                Assorted Pack
              </p>
            </div>
          </div>
        </motion.div>

        {/* Hero T-Shirt Presentation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-center justify-center lg:col-span-6"
        >
          {/* Soft Orange Rim Glow */}
          <div className="pointer-events-none absolute inset-6 rounded-full bg-thara-orange/25 blur-[90px] animate-glow-pulse" />

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-full max-w-xl"
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-charcoal/50 shadow-[0_30px_90px_-20px_rgba(169,67,25,0.45)]">
              <img
                src={tharaProduct.heroImage}
                alt="THARA TEX Dark Burnt-Orange 200 GSM 100% Pure Cotton T-Shirt with left-chest embroidery"
                className="h-auto w-full object-cover"
              />
              {/* Subtle Edge Vignette */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-luxury-black/70 via-transparent to-luxury-black/20" />
            </div>

            {/* Subtle Floor Reflection */}
            <div
              className="mx-auto mt-3 h-8 w-3/4 rounded-full opacity-50 blur-xl"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(169, 67, 25, 0.6) 0%, transparent 70%)',
              }}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#scrollytelling"
        onClick={(e) => {
          e.preventDefault();
          scrollTo('#scrollytelling');
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-medium uppercase tracking-[0.35em] text-[#5D4C41] transition-colors hover:text-thara-orange dark:text-cream/60 dark:hover:text-gold sm:flex"
      >
        <span>Scroll to Experience</span>
        <span className="h-7 w-[1px] bg-gradient-to-b from-thara-orange to-transparent" />
      </motion.a>
    </section>
  );
}
