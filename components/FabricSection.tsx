'use client';

import { motion } from 'framer-motion';
import { Layers, Feather, Sun, Award } from 'lucide-react';
import { tharaProduct } from '@/data/products';

const featureIcons = [Layers, Feather, Sun, Award];

export default function FabricSection() {
  return (
    <section
      id="fabric"
      className="relative overflow-hidden bg-[#FAF7F2] py-24 transition-colors duration-300 dark:bg-luxury-black sm:py-32"
    >
      {/* Subtle Fabric-Inspired Ambient Glow */}
      <div
        className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full opacity-25 blur-[150px]"
        style={{ background: 'radial-gradient(circle, #A94319 0%, transparent 70%)' }}
      />

      <div className="container-luxury relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left: Macro Cotton Visual */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-none border border-white/10 bg-charcoal">
              <img
                src="/images/thara/1.jpg"
                alt="Close-up look at THARA TEX 200 GSM 100% pure cotton fabric texture"
                loading="lazy"
                className="aspect-[4/5] w-full scale-125 object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/25 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <div>
                  <p className="font-display text-3xl font-black text-white sm:text-4xl">
                    200 GSM
                  </p>
                  <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold">
                    100% Pure Cotton
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Copy & 4 Feature Cards */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
            >
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.32em] text-thara-orange dark:text-gold">
                Textile Craftsmanship
              </p>
              <h2 className="font-display text-4xl font-black uppercase leading-[0.95] tracking-tight text-[#17120E] dark:text-white sm:text-5xl">
                FEEL THE DIFFERENCE.
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#4A3B31] dark:text-cream/75 sm:text-base">
                Carefully selected pure cotton fabric designed to provide a comfortable feel and a
                premium everyday wearing experience.
              </p>
            </motion.div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {tharaProduct.features.map((feature, idx) => {
                const Icon = featureIcons[idx] || Layers;
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: idx * 0.08 }}
                    className="group rounded-none border border-black/10 bg-[#F2ECE1]/70 p-6 transition-all duration-300 hover:border-thara-orange/50 hover:bg-[#F2ECE1] dark:border-white/10 dark:bg-charcoal/80 dark:hover:bg-charcoal"
                  >
                    <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-none border border-thara-orange/40 bg-thara-orange/15 text-thara-orange transition-colors group-hover:bg-thara-orange group-hover:text-white dark:bg-dark-orange/30 dark:text-gold">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold tracking-tight text-[#17120E] dark:text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#4A3B31] dark:text-cream/65 sm:text-sm">
                      {feature.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
