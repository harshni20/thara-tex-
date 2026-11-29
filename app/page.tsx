'use client';

import { useState } from 'react';
import { TShirtSize } from '@/data/products';
import LoadingScreen from '@/components/LoadingScreen';
import SmoothScroll from '@/components/SmoothScroll';
import KineticScrollProgress from '@/components/KineticScrollProgress';
import KineticMarquee from '@/components/KineticMarquee';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ProductBottleScroll from '@/components/ProductBottleScroll';
import ProductShowcase from '@/components/ProductShowcase';
import FabricSection from '@/components/FabricSection';
import EmbroiderySection from '@/components/EmbroiderySection';
import ProductDetails from '@/components/ProductDetails';
import ColourCollection from '@/components/ColourCollection';
import WholesaleBundle from '@/components/WholesaleBundle';
import SizeSection from '@/components/SizeSection';
import WhatsAppEnquiry from '@/components/WhatsAppEnquiry';
import StoreLocations from '@/components/StoreLocations';
import ContactSection from '@/components/ContactSection';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';

export default function HomePage() {
  const [selectedSizes, setSelectedSizes] = useState<TShirtSize[]>([]);

  const handleToggleSize = (size: TShirtSize) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((item) => item !== size) : [...prev, size]
    );
  };

  const handleClearSizes = () => {
    setSelectedSizes([]);
  };

  return (
    <SmoothScroll>
      <LoadingScreen />
      <KineticScrollProgress />
      <Navbar />
      <main className="min-h-screen bg-[#FAF7F2] text-[#17120E] transition-colors duration-300 dark:bg-luxury-black dark:text-white">
        <HeroSection
          selectedSizes={selectedSizes}
          onToggleSize={handleToggleSize}
        />
        <KineticMarquee />
        <ProductBottleScroll />
        <ProductShowcase />
        <FabricSection />
        <EmbroiderySection />
        <KineticMarquee />
        <ProductDetails />
        <ColourCollection />
        <WholesaleBundle />
        <SizeSection
          selectedSizes={selectedSizes}
          onToggleSize={handleToggleSize}
        />
        <WhatsAppEnquiry
          selectedSizes={selectedSizes}
          onToggleSize={handleToggleSize}
          onClearSizes={handleClearSizes}
        />
        <StoreLocations />
        <ContactSection />
        <FinalCTA />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
