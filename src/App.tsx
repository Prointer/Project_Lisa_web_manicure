import { useEffect } from 'react'
import './App.css'
import Header from './sections/Header'
import HeroSection from './sections/HeroSection'
import ServicesSection from './sections/ServicesSection'

import ArtistsSection from './sections/ArtistsSection'
import Footer from './sections/Footer'
import OfferSection from './sections/OfferSection'

import { initScrollReveal } from './utils/scrollReveal'


function App() {
    useEffect(() => {
    initScrollReveal();
  }, []);
  return (
    <>
      <Header />
      <HeroSection />
      <ServicesSection />
      <OfferSection />
      <ArtistsSection />
      <Footer />
    </>
  );
}

export default App;
