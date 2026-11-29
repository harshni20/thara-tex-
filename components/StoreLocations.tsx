'use client';

import { motion } from 'framer-motion';
import { MapPin, ExternalLink } from 'lucide-react';
import { tharaProduct } from '@/data/products';

export default function StoreLocations() {
  return (
    <section id="locations" className="relative bg-[#F2ECE1] py-24 transition-colors duration-300 dark:bg-charcoal sm:py-32">
      <div className="container-luxury">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.32em] text-thara-orange dark:text-gold">
            Wholesale Hubs
          </p>
          <h2 className="font-display text-4xl font-black uppercase tracking-tight text-[#17120E] dark:text-white sm:text-5xl">
            VISIT THARA TEX.
          </h2>
        </motion.div>

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          {tharaProduct.contactDetails.locations.map((loc, idx) => (
            <motion.article
              key={loc.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.1 }}
              className="group flex flex-col justify-between rounded-none border border-black/10 bg-[#FAF7F2] p-7 shadow-sm transition-all duration-300 hover:border-thara-orange/50 dark:border-white/10 dark:bg-luxury-black sm:p-9"
            >
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-none border border-thara-orange/40 bg-thara-orange/15 text-thara-orange transition-colors group-hover:bg-thara-orange group-hover:text-white dark:bg-dark-orange/25 dark:text-gold">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <span className="rounded-none border border-black/10 bg-black/[0.04] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#4A3B31] dark:border-white/10 dark:bg-white/[0.04] dark:text-cream/80">
                    {loc.city}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold tracking-tight text-[#17120E] dark:text-white">
                  {loc.storeName}
                </h3>
                {loc.shopNumber && (
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.22em] text-thara-orange">
                    Shop Number: {loc.shopNumber}
                  </p>
                )}

                <p className="mt-4 text-sm leading-relaxed text-[#4A3B31] dark:text-cream/70">{loc.address}</p>
              </div>

              <div className="mt-8 border-t border-black/10 pt-4 dark:border-white/10">
                <a
                  href={loc.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-luxury-outline w-full"
                >
                  GET DIRECTIONS
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
