'use client';

import { motion } from 'framer-motion';
import { tharaProduct } from '@/data/products';

const showcaseViews = [
  {
    src: '/images/thara/1.jpg',
    caption: 'Front Silhouette & Left-Chest Embroidery',
    alt: 'THARA TEX burnt-orange T-shirt front view showing crew-neck collar and left-chest embroidery',
  },
  {
    src: '/images/thara/30.jpg',
    caption: 'Sleeve Proportion & Shoulder Seam',
    alt: 'THARA TEX burnt-orange T-shirt angled view highlighting sleeve length and cotton drape',
  },
  {
    src: '/images/thara/60.jpg',
    caption: 'Structured 200 GSM Back Drape',
    alt: 'THARA TEX burnt-orange T-shirt rear view highlighting 200 GSM cotton fabric drape',
  },
];

export default function ProductShowcase() {
  return (
    <section
      id="collection"
      className="relative overflow-hidden bg-[#F2ECE1] py-24 transition-colors duration-300 dark:bg-charcoal sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-thara-radial opacity-20 dark:opacity-35" />

      <div className="container-luxury relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.32em] text-thara-orange dark:text-gold">
              Editorial Presentation
            </p>
            <h2 className="font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-[#17120E] dark:text-white sm:text-5xl lg:text-6xl">
              A BETTER FEEL.
              <span className="mt-1 block font-serif text-5xl font-normal italic normal-case text-thara-orange sm:text-6xl lg:text-7xl">
                Every single day.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#4A3B31] dark:text-cream/70">
            {tharaProduct.description}
          </p>
        </motion.div>

        {/* Asymmetrical Editorial Grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Primary Large Frame */}
          <motion.figure
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="group relative overflow-hidden rounded-none border border-black/10 bg-[#FAF7F2] shadow-sm dark:border-white/10 dark:bg-luxury-black lg:col-span-7"
          >
            <div className="aspect-[16/10] w-full overflow-hidden">
              <img
                src={showcaseViews[0].src}
                alt={showcaseViews[0].alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <figcaption className="flex items-center justify-between border-t border-black/10 px-6 py-4 dark:border-white/10">
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#17120E] dark:text-cream/85">
                {showcaseViews[0].caption}
              </span>
              <span className="text-[11px] uppercase tracking-[0.2em] text-thara-orange dark:text-gold">
                01
              </span>
            </figcaption>
          </motion.figure>

          {/* Secondary Stacked Frames */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {showcaseViews.slice(1).map((view, idx) => (
              <motion.figure
                key={view.src}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, delay: 0.1 * (idx + 1) }}
                className="group relative overflow-hidden rounded-none border border-black/10 bg-[#FAF7F2] shadow-sm dark:border-white/10 dark:bg-luxury-black"
              >
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={view.src}
                    alt={view.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="flex items-center justify-between border-t border-black/10 px-5 py-3.5 dark:border-white/10">
                  <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#17120E] dark:text-cream/85">
                    {view.caption}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-thara-orange dark:text-gold">
                    0{idx + 2}
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
