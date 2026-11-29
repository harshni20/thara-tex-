'use client';

import { motion } from 'framer-motion';

export default function EmbroiderySection() {
  return (
    <section className="relative overflow-hidden bg-[#F2ECE1] py-24 transition-colors duration-300 dark:bg-charcoal sm:py-32">
      <div
        className="pointer-events-none absolute inset-0 hidden dark:block"
        style={{
          background:
            'radial-gradient(circle at 65% 50%, rgba(169, 67, 25, 0.22) 0%, rgba(17, 17, 17, 0.96) 65%)',
        }}
      />

      <div className="container-luxury relative z-10 grid items-center gap-12 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.32em] text-thara-orange dark:text-gold">
            Left-Chest Signature
          </p>
          <h2 className="font-display text-4xl font-black uppercase leading-[0.95] tracking-tight text-[#17120E] dark:text-white sm:text-5xl">
            DETAILS THAT DEFINE.
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-[#4A3B31] dark:text-cream/75 sm:text-base">
            A clean, minimal embroidered detail that adds character to everyday comfort.
          </p>

          <div className="mt-8 space-y-3 border-l-2 border-thara-orange pl-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#17120E] dark:text-cream">
              Original Left-Chest Placement
            </p>
            <p className="text-xs leading-relaxed text-[#5D4C41] dark:text-white/60 sm:text-sm">
              Finely stitched THARA TEX insignia positioned on the left chest of the burnt-orange
              200 GSM cotton body for a crisp, understated finish.
            </p>
          </div>
        </motion.div>

        {/* Macro Zoom Visual of the Original Left-Chest Embroidery */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9 }}
          className="lg:col-span-7"
        >
          <div className="group relative overflow-hidden rounded-none border border-white/10 bg-luxury-black shadow-[0_25px_80px_-20px_rgba(169,67,25,0.45)]">
            <div className="aspect-[16/10] w-full overflow-hidden">
              <img
                src="/images/thara/1.jpg"
                alt="Macro focus on the original THARA TEX small left-chest embroidery on the burnt-orange cotton T-shirt"
                loading="lazy"
                className="h-full w-full origin-[56%_36%] scale-[1.85] object-cover transition-transform duration-1000 ease-out group-hover:scale-[2.05]"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-luxury-black/60 via-transparent to-thara-orange/10" />
            <div className="absolute bottom-5 left-5 rounded-none border border-white/15 bg-luxury-black/80 px-4 py-1.5 backdrop-blur-md">
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-cream">
                Left-Chest Embroidery • Original Specification
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
