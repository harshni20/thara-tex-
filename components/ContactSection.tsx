'use client';

import { motion } from 'framer-motion';
import { Phone, MessageCircle, MapPin, ArrowUpRight } from 'lucide-react';
import { buildWhatsappEnquiryUrl, tharaProduct } from '@/data/products';

export default function ContactSection() {
  const whatsappUrl = buildWhatsappEnquiryUrl();

  return (
    <section id="contact" className="relative bg-[#FAF7F2] py-24 transition-colors duration-300 dark:bg-luxury-black sm:py-32">
      <div className="container-luxury">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.32em] text-thara-orange dark:text-gold">
              Direct Channels
            </p>
            <h2 className="font-display text-4xl font-black uppercase tracking-tight text-[#17120E] dark:text-white sm:text-5xl">
              LET&apos;S CONNECT.
            </h2>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-luxury-primary self-start md:self-auto"
          >
            <MessageCircle className="h-4 w-4" />
            Wholesale Enquiry
          </a>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Call Us */}
          <motion.a
            href={tharaProduct.contactDetails.phoneUrl}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="group flex flex-col justify-between rounded-none border border-black/10 bg-[#F2ECE1] p-7 transition-all duration-300 hover:border-thara-orange/60 dark:border-white/10 dark:bg-charcoal/80"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-none border border-thara-orange/40 bg-thara-orange/15 text-thara-orange dark:bg-dark-orange/25 dark:text-gold">
                <Phone className="h-5 w-5" />
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#4A3B31]/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-thara-orange dark:text-cream/40 dark:group-hover:text-gold" />
            </div>
            <div className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5D4C41] dark:text-cream/60">
                Call Us
              </p>
              <p className="mt-2 font-display text-2xl font-bold tracking-wide text-[#17120E] dark:text-white">
                {tharaProduct.contactDetails.phone}
              </p>
            </div>
          </motion.a>

          {/* WhatsApp */}
          <motion.a
            href={tharaProduct.contactDetails.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="group flex flex-col justify-between rounded-none border border-black/10 bg-[#F2ECE1] p-7 transition-all duration-300 hover:border-thara-orange/60 dark:border-white/10 dark:bg-charcoal/80"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-none border border-thara-orange/40 bg-thara-orange/15 text-thara-orange dark:bg-dark-orange/25 dark:text-gold">
                <MessageCircle className="h-5 w-5" />
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#4A3B31]/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-thara-orange dark:text-cream/40 dark:group-hover:text-gold" />
            </div>
            <div className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5D4C41] dark:text-cream/60">
                WhatsApp
              </p>
              <p className="mt-2 font-display text-2xl font-bold tracking-wide text-[#17120E] dark:text-white">
                {tharaProduct.contactDetails.phone}
              </p>
            </div>
          </motion.a>

          {/* Visit Our Stores */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="flex flex-col justify-between rounded-none border border-black/10 bg-[#F2ECE1] p-7 dark:border-white/10 dark:bg-charcoal/80"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-none border border-thara-orange/40 bg-thara-orange/15 text-thara-orange dark:bg-dark-orange/25 dark:text-gold">
                <MapPin className="h-5 w-5" />
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-thara-orange dark:text-gold">
                2 Branches
              </span>
            </div>
            <div className="mt-8 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5D4C41] dark:text-cream/60">
                Visit Our Stores
              </p>
              <div className="space-y-2">
                {tharaProduct.contactDetails.locations.map((loc) => (
                  <a
                    key={loc.id}
                    href={loc.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-none border border-black/10 bg-white/75 px-3.5 py-2 text-xs font-medium text-[#17120E] transition-colors hover:border-thara-orange dark:border-white/10 dark:bg-luxury-black/60 dark:text-cream/85 dark:hover:text-white"
                  >
                    <span>
                      {loc.city}
                      {loc.shopNumber ? ` (${loc.storeName}, ${loc.shopNumber})` : ' Store'}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-thara-orange dark:text-gold" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
