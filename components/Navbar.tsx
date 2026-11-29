'use client';

import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTheme } from './ThemeProvider';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Collection', href: '#collection' },
  { label: 'Fabric', href: '#fabric' },
  { label: 'Wholesale', href: '#wholesale' },
  { label: 'Locations', href: '#locations' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      setMobileOpen(false);
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-black/10 bg-[#FAF7F2]/85 py-3.5 backdrop-blur-xl dark:border-white/10 dark:bg-luxury-black/80'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container-luxury flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-md"
          aria-label="THARA TEX Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-thara-orange/50 bg-thara-orange/10 text-thara-orange transition-colors group-hover:border-gold group-hover:bg-thara-orange group-hover:text-white dark:bg-dark-orange/30 dark:text-cream">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-4 w-4 stroke-current"
              strokeWidth={1.7}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.5 4.5 5 6.5 2.5 10l3.2 2.2L7 10.5V19.5h10V10.5l1.3 1.7L21.5 10 19 6.5l-3.5-2a3.7 3.7 0 0 1-7 0Z"
              />
            </svg>
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-base font-extrabold tracking-[0.22em] text-[#17120E] dark:text-white sm:text-lg">
              THARA TEX
            </span>
            <span className="text-[9px] font-medium uppercase tracking-[0.28em] text-thara-orange dark:text-gold/80">
              Pure Cotton
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary Navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-xs font-medium uppercase tracking-[0.18em] text-[#4A3B31] transition-colors hover:text-thara-orange focus-visible:outline-none focus-visible:text-gold dark:text-cream/75 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Theme Toggle, Order Now CTA & Mobile Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-black/[0.04] text-[#17120E] transition-colors hover:border-thara-orange hover:text-thara-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold dark:border-white/15 dark:bg-white/5 dark:text-cream dark:hover:border-thara-orange dark:hover:text-gold"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="#enquiry"
            onClick={(e) => handleLinkClick(e, '#enquiry')}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-thara-orange px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-deep-orange hover:shadow-[0_0_24px_rgba(169,67,25,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            Order Now
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-black/[0.04] text-[#17120E] transition-colors hover:border-thara-orange lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold dark:border-white/15 dark:bg-white/5 dark:text-white"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-black/10 bg-[#FAF7F2]/95 backdrop-blur-xl lg:hidden dark:border-white/10 dark:bg-luxury-black/95"
          >
            <nav
              className="container-luxury flex flex-col gap-1 py-6"
              aria-label="Mobile Navigation"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="rounded-lg px-3 py-3 font-display text-base font-semibold uppercase tracking-[0.18em] text-[#17120E]/85 transition-colors hover:bg-black/5 hover:text-thara-orange dark:text-cream/85 dark:hover:bg-white/5 dark:hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#enquiry"
                onClick={(e) => handleLinkClick(e, '#enquiry')}
                className="btn-luxury-primary mt-4 w-full text-center"
              >
                Order Now
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
