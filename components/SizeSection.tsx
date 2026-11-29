'use client';

import { motion } from 'framer-motion';
import { Ruler, ArrowRight } from 'lucide-react';
import { tharaProduct, TShirtSize } from '@/data/products';

interface SizeSectionProps {
  selectedSizes: TShirtSize[];
  onToggleSize: (size: TShirtSize) => void;
}

export default function SizeSection({ selectedSizes, onToggleSize }: SizeSectionProps) {
  const scrollToEnquiry = () => {
    const el = document.querySelector('#enquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative bg-[#F2ECE1] py-24 transition-colors duration-300 dark:bg-charcoal sm:py-32">
      <div className="container-luxury">
        <div className="mx-auto max-w-4xl rounded-none border border-black/10 bg-[#FAF7F2] p-7 shadow-sm dark:border-white/10 dark:bg-luxury-black sm:p-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-thara-orange dark:text-gold">
              <Ruler className="h-4 w-4" />
              Available Size Range
            </div>
            <h2 className="font-display text-3xl font-black uppercase tracking-tight text-[#17120E] dark:text-white sm:text-5xl">
              THE RIGHT FIT FOR EVERYDAY.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#4A3B31] dark:text-cream/70">
              Each 30-piece wholesale bundle comes in a single size only (sizes are not mixed in
              one bundle). Select your preferred bundle size(s) below for your enquiry.
            </p>
          </motion.div>

          {/* Interactive Size Selector */}
          <div
            className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
            role="group"
            aria-label="Preferred T-shirt sizes for enquiry"
          >
            {tharaProduct.sizes.map((size) => {
              const isSelected = selectedSizes.includes(size);
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => onToggleSize(size)}
                  aria-pressed={isSelected}
                  className={`flex h-14 min-w-[4.5rem] items-center justify-center rounded-none border px-5 font-display text-base font-bold tracking-wider transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:h-16 sm:min-w-[5.25rem] sm:text-lg ${
                    isSelected
                      ? 'border-thara-orange bg-thara-orange text-white shadow-[0_0_24px_rgba(169,67,25,0.55)]'
                      : 'border-black/15 bg-black/[0.03] text-[#17120E] hover:border-thara-orange/60 dark:border-white/15 dark:bg-white/[0.03] dark:text-cream/80 dark:hover:text-white'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col items-center gap-5">
            <button
              type="button"
              onClick={scrollToEnquiry}
              className="btn-luxury-primary"
            >
              CHECK SIZE AVAILABILITY
              <ArrowRight className="h-4 w-4" />
            </button>

            <p className="max-w-lg text-center text-xs leading-relaxed text-[#5D4C41] dark:text-cream/55">
              Size selection is for enquiry purposes only. One 30-piece bundle contains only one
              single size (no mixed sizes per bundle), subject to available stock.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
