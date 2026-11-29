'use client';

import { motion } from 'framer-motion';
import { Boxes, CheckCircle2, MessageCircle, ShieldAlert } from 'lucide-react';
import { buildWhatsappEnquiryUrl, tharaProduct } from '@/data/products';

export default function WholesaleBundle() {
  const whatsappUrl = buildWhatsappEnquiryUrl();

  return (
    <section
      id="wholesale"
      className="relative overflow-hidden bg-[#FAF7F2] py-24 transition-colors duration-300 dark:bg-luxury-black sm:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0 hidden dark:block"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 35%, rgba(169, 67, 25, 0.22) 0%, rgba(5, 5, 5, 0) 75%)',
        }}
      />

      <div className="container-luxury relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.32em] text-thara-orange dark:text-gold">
            Wholesale Supply Only
          </p>
          <h2 className="font-display text-4xl font-black uppercase leading-[0.95] tracking-tight text-[#17120E] dark:text-white sm:text-5xl lg:text-6xl">
            {tharaProduct.wholesaleSection.headline}
          </h2>
          <p className="mt-4 font-display text-base font-bold uppercase tracking-[0.18em] text-thara-orange sm:text-lg">
            {tharaProduct.wholesaleSection.subheading}
          </p>
          <p className="mt-5 text-sm leading-relaxed text-[#4A3B31] dark:text-cream/75 sm:text-base">
            {tharaProduct.wholesaleSection.description}
          </p>
        </motion.div>

        {/* Large Premium Bundle Information Card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="mx-auto mt-14 max-w-5xl overflow-hidden rounded-none border border-thara-orange/35 bg-gradient-to-br from-[#F2ECE1] via-[#FAF7F2] to-thara-orange/10 p-7 shadow-xl dark:border-thara-orange/40 dark:from-charcoal dark:via-luxury-black dark:to-dark-orange/25 dark:shadow-[0_30px_90px_-25px_rgba(169,67,25,0.45)] sm:p-10 lg:p-12"
        >
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* Bundle Highlight Metrics */}
            <div className="space-y-6 lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 rounded-none border border-thara-orange/35 bg-thara-orange/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-thara-orange dark:border-gold/30 dark:bg-gold/10 dark:text-gold">
                <Boxes className="h-4 w-4" />
                1 Wholesale Bundle = 30 Pieces
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-none border border-black/10 bg-white/70 p-5 dark:border-white/10 dark:bg-white/[0.03]">
                  <p className="font-display text-3xl font-black text-[#17120E] dark:text-white sm:text-4xl">
                    30
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#4A3B31] dark:text-cream/70">
                    Pieces Per Bundle
                  </p>
                </div>
                <div className="rounded-none border border-black/10 bg-white/70 p-5 dark:border-white/10 dark:bg-white/[0.03]">
                  <p className="font-display text-3xl font-black text-thara-orange sm:text-4xl">
                    5
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#4A3B31] dark:text-cream/70">
                    Assorted Colours
                  </p>
                </div>
                <div className="rounded-none border border-black/10 bg-white/70 p-5 dark:border-white/10 dark:bg-white/[0.03]">
                  <p className="font-display text-xl font-bold text-[#17120E] dark:text-white">100% Pure</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#4A3B31] dark:text-cream/70">
                    Cotton
                  </p>
                </div>
                <div className="rounded-none border border-black/10 bg-white/70 p-5 dark:border-white/10 dark:bg-white/[0.03]">
                  <p className="font-display text-xl font-bold text-[#17120E] dark:text-white">200 GSM</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#4A3B31] dark:text-cream/70">
                    Fabric Weight
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-luxury-primary w-full sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" />
                  ENQUIRE FOR WHOLESALE
                </a>
              </div>
            </div>

            {/* Purchasing Rules */}
            <div className="rounded-none border border-black/10 bg-white/80 p-6 dark:border-white/10 dark:bg-luxury-black/75 sm:p-8 lg:col-span-6">
              <div className="mb-5 flex items-center gap-2.5">
                <ShieldAlert className="h-4 w-4 text-thara-orange dark:text-gold" />
                <h3 className="font-display text-sm font-bold uppercase tracking-[0.22em] text-thara-orange dark:text-gold">
                  Wholesale Purchasing Rules
                </h3>
              </div>
              <ul className="space-y-3.5">
                {tharaProduct.wholesaleSection.rules.map((rule) => (
                  <li key={rule} className="flex items-start gap-3 text-sm text-[#3D2E25] dark:text-cream/85">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-thara-orange" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
