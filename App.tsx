import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Insight from './components/Insight';
import Services from './components/Services';
import Products from './components/Products';
import Cases from './components/Cases';
import Advantages from './components/Advantages';
import Process from './components/Process';
import Pricing from './components/Pricing';
import OfferWizard from './components/OfferWizard';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import Contact from './components/Contact';

export default function App() {
  // Basic scroll progress for sticky nav effects
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = totalScroll / windowHeight;
      setScrollProgress(Number(scroll));
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="font-sans text-white bg-brand-black min-h-screen selection:bg-brand-accent selection:text-brand-black overflow-x-hidden">
      <Navbar scrollProgress={scrollProgress} />
      
      <main className="flex flex-col gap-0">
        <Hero />
        <Insight />
        <Services />
        <Products />
        <Cases />
        <Advantages />
        <Process />
        <Pricing />
        <OfferWizard />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}