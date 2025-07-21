import React from 'react'
import Button from '../components/Button'

const HeroSection: React.FC = () => {
  return (
    <section className="hero-section">
      <div className="hero-left">
        <h1>Our studio creates unique nail designs</h1>
        <p>Book your appointment now</p>
        <Button onClick={() => { /* scroll to booking */ }}>
          Book Now
        </Button>
      </div>
      <div className="hero-right">
        <div className="background-text">NAILS</div>
          <div className="portfolio-grid">
            <div className="grid-item"><img src="/hero_img1.png" alt='nails' /></div>
            <div className="grid-item"><img src="/hero_img2.png" alt='nails' /></div>
            <div className="grid-item"><img src="/hero_img3.png" alt='nails' /></div>
            <div className="grid-item"><img src="/hero_img4.png" alt='nails' /></div>
            <div className="grid-item"><img src="/hero_img5.png" alt='nails' /></div>
            <div className="grid-item"><img src="/hero_img1.png" alt='nails' /></div>
            <div className="grid-item"><img src="/hero_img2.png" alt='nails' /></div>
            <div className="grid-item"><img src="/hero_img3.png" alt='nails' /></div>
            <div className="grid-item"><img src="/hero_img4.png" alt='nails' /></div>
          </div>
      </div>
    </section>
  );
};

export default HeroSection;
