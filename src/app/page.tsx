'use client';

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import PartnersCarousel from '@/components/PartnersCarousel';
import NewsCarousel from '@/components/NewsCarousel';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';

export default function Home() {
  useSmoothScroll();

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <PartnersCarousel />
      <NewsCarousel />
      <Contact />
      <Footer />
    </main>
  );
}
