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
  				  <img src="/hero_img1.png" />
  				  <img src="/hero_img2.png" />
  				  <img src="/hero_img3.png" />
  				  <img src="/hero_img4.png" />
  				  <img src="/hero_img5.png" />
  				</div>
      </div>
    </section>
  );
};

export default HeroSection;
