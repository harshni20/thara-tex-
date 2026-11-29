'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { buildWhatsappEnquiryUrl } from '@/data/products';
import BrandWordmark from './BrandWordmark';

export default function FinalCTA() {
  const whatsappUrl = buildWhatsappEnquiryUrl();

  const scrollToExperience = () => {
    const el = document.querySelector('#scrollytelling');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative overflow-hidden bg-luxury-black py-24 sm:py-36">
      {/* Dark-to-Burnt-Orange Angled Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-90"
        style={{
          background:
            'linear-gradient(125deg, #050505 18%, #57200F 62%, #A94319 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute -right-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-gold/20 blur-[140px]"
      />

      <div className="container-luxury relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-4xl text-center"
        >
          <div className="mb-5 flex justify-center">
            <BrandWordmark size="md" />
          </div>
          <h2 className="font-display text-4xl font-black uppercase leading-[0.94] tracking-tight text-white sm:text-6xl lg:text-7xl">
            COMFORT IS THE NEW LUXURY.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-sm font-medium tracking-wide text-cream/85 sm:text-lg">
            Premium 200 GSM. 100% Pure Cotton. Wholesale Excellence.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              type="button"
              onClick={scrollToExperience}
              className="btn-luxury w-full bg-white text-luxury-black hover:bg-cream sm:w-auto"
            >
              EXPERIENCE THARA TEX
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-luxury-outline w-full border-white/40 bg-luxury-black/30 text-white hover:bg-luxury-black/60 sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              ENQUIRE ON WHATSAPP
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
