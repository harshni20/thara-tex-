'use client';

import { motion } from 'framer-motion';
import { Shirt, Scale, Tag, Ruler, PackageCheck, Boxes, Palette } from 'lucide-react';
import { tharaProduct } from '@/data/products';

const specIcons = [Shirt, Scale, Tag, Ruler, PackageCheck, Boxes, Palette];

export default function ProductDetails() {
  return (
    <section className="relative bg-[#FAF7F2] py-24 transition-colors duration-300 dark:bg-luxury-black sm:py-32">
      <div className="container-luxury">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.32em] text-thara-orange dark:text-gold">
            Technical Specifications
          </p>
          <h2 className="font-display text-4xl font-black uppercase tracking-tight text-[#17120E] dark:text-white sm:text-5xl">
            {tharaProduct.detailsSection.headline}
          </h2>
        </motion.div>

        <div className="mx-auto max-w-4xl overflow-hidden rounded-none border border-black/10 bg-[#F2ECE1]/70 backdrop-blur-sm dark:border-white/10 dark:bg-charcoal/70">
          <div className="divide-y divide-black/10 dark:divide-white/10">
            {tharaProduct.detailsSection.specs.map((spec, idx) => {
              const Icon = specIcons[idx] || Shirt;
              return (
                <motion.div
                  key={spec.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="flex flex-col justify-between gap-2 px-6 py-5 transition-colors hover:bg-black/[0.02] dark:hover:bg-white/[0.02] sm:flex-row sm:items-center sm:px-8"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-none border border-thara-orange/35 bg-thara-orange/15 text-thara-orange dark:bg-dark-orange/25 dark:text-gold">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4A3B31] dark:text-cream/65">
                      {spec.label}
                    </span>
                  </div>
                  <span className="font-display text-base font-bold tracking-wide text-[#17120E] dark:text-white sm:text-right sm:text-lg">
                    {spec.value}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
