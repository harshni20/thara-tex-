'use client';

import { motion } from 'framer-motion';
import { Palette } from 'lucide-react';

const assortmentSlots = [
  {
    number: '01',
    label: 'Assorted Shade 01',
    image: '/images/thara/colours/colour-1.jpg',
    alt: 'THARA TEX 100% pure cotton T-shirt — burnt-orange batch sample',
  },
  {
    number: '02',
    label: 'Assorted Shade 02',
    image: '/images/thara/colours/colour-2.jpg',
    alt: 'THARA TEX 100% pure cotton T-shirt — royal blue batch sample',
  },
  {
    number: '03',
    label: 'Assorted Shade 03',
    image: '/images/thara/colours/colour-3.jpg',
    alt: 'THARA TEX 100% pure cotton T-shirt — deep teal batch sample',
  },
  {
    number: '04',
    label: 'Assorted Shade 04',
    image: '/images/thara/colours/colour-4.jpg',
    alt: 'THARA TEX 100% pure cotton T-shirt — maroon batch sample',
  },
  {
    number: '05',
    label: 'Assorted Shade 05',
    image: '/images/thara/colours/colour-5.jpg',
    alt: 'THARA TEX 100% pure cotton T-shirt — navy blue batch sample',
  },
];

export default function ColourCollection() {
  return (
    <section className="relative overflow-hidden bg-[#F2ECE1] py-24 transition-colors duration-300 dark:bg-charcoal sm:py-32">
      <div className="container-luxury">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.32em] text-thara-orange dark:text-gold">
            Bundle Assortment
          </p>
          <h2 className="font-display text-4xl font-black uppercase leading-[0.95] tracking-tight text-[#17120E] dark:text-white sm:text-5xl">
            FIVE COLOURS. ONE PREMIUM FEEL.
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-[#4A3B31] dark:text-cream/75 sm:text-base">
            Every wholesale bundle includes five assorted colours of 100% pure cotton T-shirts.
          </p>
        </motion.div>

        {/* 5-Assorted-Colours Presentation */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {assortmentSlots.map((slot, idx) => (
            <motion.div
              key={slot.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
              className="group flex flex-col justify-between rounded-none border border-black/10 bg-[#FAF7F2] p-5 shadow-sm transition-colors hover:border-thara-orange/50 dark:border-white/10 dark:bg-luxury-black"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.24em] text-thara-orange dark:text-gold">
                  {slot.number}
                </span>
                <Palette className="h-4 w-4 text-[#4A3B31]/50 dark:text-cream/40" />
              </div>

              <div className="relative mb-5 overflow-hidden rounded-none border border-black/10 bg-white dark:border-white/10 dark:bg-charcoal">
                <img
                  src={slot.image}
                  alt={slot.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent dark:from-luxury-black/40" />
              </div>

              <div>
                <p className="font-display text-sm font-bold uppercase tracking-wider text-[#17120E] dark:text-white">
                  {slot.label}
                </p>
                <p className="mt-1 text-[11px] text-[#5D4C41] dark:text-cream/55">
                  200 GSM • 100% Pure Cotton
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs tracking-wide text-[#5D4C41] dark:text-cream/60">
          * Colours may vary based on the available stock in each batch.
        </p>
      </div>
    </section>
  );
}
