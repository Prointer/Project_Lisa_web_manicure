import React from 'react'
import Button from '../components/Button'
import { BOOKING_URL } from '../data/studio'
import { asset } from '../utils/asset'

const HeroSection: React.FC = () => {
  return (
    <section className="hero-section">
      <div className="hero-photo">
        <img
          src={asset('hero_1024.webp')}
          srcSet={`${asset('hero_480.webp')} 480w, ${asset('hero_800.webp')} 800w, ${asset('hero_1024.webp')} 1024w`}
          sizes="(max-width: 768px) 100vw, 57vw"
          alt="Zbliżenie dłoni z mlecznym manicure i brokatem"
          width="1024"
          height="1536"
          fetchPriority="high"
        />
      </div>
      <h1>
        <span className="hero-small">Tworzymy</span>{' '}
        <span>wyjątkowe</span>{' '}
        <span className="script">stylizacje</span>{' '}
        <span>paznokci</span>
      </h1>
      <div className="hero-details">
        <p className="hero-lead">W naszym studio każdy detal ma znaczenie — bo wiemy, że kobieta to sztuka w ruchu.</p>
        <div className="hero-booking">
          <Button className="button-solid" href={BOOKING_URL}>Umów wizytę</Button>
          <p>Zarezerwuj termin online przez Booksy</p>
        </div>
        <a className="hero-rating" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
          <span aria-hidden="true">★</span> 5,0 w Booksy · ponad 500 opinii
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
