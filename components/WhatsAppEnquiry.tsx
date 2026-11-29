'use client';

import { motion } from 'framer-motion';
import { MessageCircle, Phone, Check } from 'lucide-react';
import { buildWhatsappEnquiryUrl, tharaProduct, TShirtSize } from '@/data/products';

interface WhatsAppEnquiryProps {
  selectedSizes: TShirtSize[];
  onToggleSize: (size: TShirtSize) => void;
  onClearSizes: () => void;
}

export default function WhatsAppEnquiry({
  selectedSizes,
  onToggleSize,
  onClearSizes,
}: WhatsAppEnquiryProps) {
  const whatsappHref = buildWhatsappEnquiryUrl(selectedSizes);

  return (
    <section
      id="enquiry"
      className="relative overflow-hidden bg-[#FAF7F2] py-24 transition-colors duration-300 dark:bg-luxury-black sm:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0 hidden dark:block"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(169, 67, 25, 0.18) 0%, rgba(5, 5, 5, 0) 70%)',
        }}
      />

      <div className="container-luxury relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-4xl overflow-hidden rounded-none border border-thara-orange/30 bg-[#F2ECE1] p-7 shadow-xl dark:border-thara-orange/35 dark:bg-charcoal/90 dark:shadow-[0_24px_80px_-20px_rgba(169,67,25,0.4)] sm:p-12"
        >
          <div className="flex flex-col gap-3 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.32em] text-thara-orange dark:text-gold">
              Direct Wholesale Desk
            </span>
            <h2 className="font-display text-3xl font-black uppercase tracking-tight text-[#17120E] dark:text-white sm:text-5xl">
              WHOLESALE ENQUIRY.
            </h2>
            <p className="mx-auto max-w-xl text-sm leading-relaxed text-[#4A3B31] dark:text-cream/75">
              Connect directly with THARA TEX on WhatsApp or phone for catalogue, colour
              combinations, size availability, and wholesale pricing.
            </p>
          </div>

          {/* Size Selector for WhatsApp Message */}
          <div className="mt-10 rounded-none border border-black/10 bg-white/80 p-6 dark:border-white/10 dark:bg-luxury-black/75">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#17120E] dark:text-cream/80">
                Optional: Select Preferred Bundle Size(s) — 1 Size Per Bundle
              </span>
              {selectedSizes.length > 0 && (
                <button
                  type="button"
                  onClick={onClearSizes}
                  className="text-xs font-medium text-thara-orange underline-offset-4 hover:underline dark:text-gold"
                >
                  Clear selection
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2.5">
              {tharaProduct.sizes.map((size) => {
                const active = selectedSizes.includes(size);
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => onToggleSize(size)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-2 rounded-none border px-4 py-2.5 font-display text-sm font-bold tracking-wider transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                      active
                        ? 'border-thara-orange bg-thara-orange text-white'
                        : 'border-black/15 bg-black/[0.03] text-[#17120E] hover:border-thara-orange/50 dark:border-white/15 dark:bg-white/[0.03] dark:text-cream/75 dark:hover:text-white'
                    }`}
                  >
                    {active && <Check className="h-3.5 w-3.5" />}
                    {size}
                  </button>
                );
              })}
            </div>

            <p className="mt-4 text-xs text-[#5D4C41] dark:text-cream/55">
              {selectedSizes.length > 0
                ? `Preferred sizes included in WhatsApp message: ${selectedSizes.join(', ')}`
                : 'No sizes selected — a general wholesale catalogue enquiry message will be prepared.'}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-luxury-primary w-full sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              ENQUIRE ON WHATSAPP
            </a>

            <a
              href={tharaProduct.contactDetails.phoneUrl}
              className="btn-luxury-outline w-full sm:w-auto"
            >
              <Phone className="h-4 w-4" />
              CALL NOW ({tharaProduct.contactDetails.phone})
            </a>
          </div>

          <p className="mt-6 text-center text-[11px] text-[#5D4C41] dark:text-white/50">
            Wholesale supply only (minimum 1 bundle = 30 pieces, single size per bundle—not mixed).
            Opening WhatsApp initiates a direct enquiry; final stock and pricing are confirmed by
            THARA TEX.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
