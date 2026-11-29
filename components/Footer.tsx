'use client';

import { buildWhatsappEnquiryUrl, tharaProduct } from '@/data/products';

export default function Footer() {
  const whatsappUrl = buildWhatsappEnquiryUrl();

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <footer className="border-t border-black/10 bg-[#FAF7F2] pt-16 pb-10 transition-colors duration-300 dark:border-white/10 dark:bg-luxury-black">
      <div className="container-luxury">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand */}
          <div>
            <p className="font-display text-xl font-extrabold tracking-[0.22em] text-[#17120E] dark:text-white">
              THARA TEX
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#4A3B31] dark:text-cream/65">
              Premium 200 GSM 100% Pure Cotton T-Shirts.
            </p>
          </div>

          {/* Column 2: Explore */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-thara-orange dark:text-gold">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4A3B31] dark:text-cream/70">
              <li>
                <a
                  href="#home"
                  onClick={(e) => handleScroll(e, '#home')}
                  className="transition-colors hover:text-thara-orange dark:hover:text-white"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#collection"
                  onClick={(e) => handleScroll(e, '#collection')}
                  className="transition-colors hover:text-thara-orange dark:hover:text-white"
                >
                  Collection
                </a>
              </li>
              <li>
                <a
                  href="#fabric"
                  onClick={(e) => handleScroll(e, '#fabric')}
                  className="transition-colors hover:text-thara-orange dark:hover:text-white"
                >
                  Fabric
                </a>
              </li>
              <li>
                <a
                  href="#wholesale"
                  onClick={(e) => handleScroll(e, '#wholesale')}
                  className="transition-colors hover:text-thara-orange dark:hover:text-white"
                >
                  Wholesale
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Locations */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-thara-orange dark:text-gold">
              Locations
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4A3B31] dark:text-cream/70">
              {tharaProduct.contactDetails.locations.map((loc) => (
                <li key={loc.id}>
                  <a
                    href={loc.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-thara-orange dark:hover:text-white"
                  >
                    {loc.city} Store
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-thara-orange dark:text-gold">
              Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4A3B31] dark:text-cream/70">
              <li>
                <a
                  href={tharaProduct.contactDetails.phoneUrl}
                  className="transition-colors hover:text-thara-orange dark:hover:text-white"
                >
                  Phone: {tharaProduct.contactDetails.phone}
                </a>
              </li>
              <li>
                <a
                  href={tharaProduct.contactDetails.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-thara-orange dark:hover:text-white"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-thara-orange dark:hover:text-white"
                >
                  Wholesale Enquiry
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-black/10 pt-8 text-xs text-[#5D4C41] dark:border-white/10 dark:text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} THARA TEX. All rights reserved.</p>
          <p>200 GSM • 100% Pure Cotton • Wholesale Supply Only</p>
        </div>
      </div>
    </footer>
  );
}
