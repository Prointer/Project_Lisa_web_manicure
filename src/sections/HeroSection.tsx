import React from 'react'
import Button from '../components/Button'
import { BOOKING_URL } from '../data/studio'
import { asset } from '../utils/asset'

const PHOTOS = [
  { id: 1, height: 853 },
  { id: 2, height: 853 },
  { id: 3, height: 853 },
  { id: 4, height: 853 },
  { id: 5, height: 853 },
  { id: 6, height: 853 },
  { id: 7, height: 812 },
  { id: 8, height: 820 },
  { id: 9, height: 960 },
]

const HeroSection: React.FC = () => {
  return (
    <section className="hero-section">
      <div className="hero-left">
        <h1>Tworzymy wyjątkowe stylizacje paznokci</h1>
        <p className="hero-lead">W naszym studio każdy detal ma znaczenie — bo wiemy, że kobieta to sztuka w ruchu.</p>
        <p>Zarezerwuj termin online przez Booksy</p>
        <Button href={BOOKING_URL}>Umów wizytę</Button>
        <a className="hero-rating" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
          <span aria-hidden="true">★</span> 5,0 w Booksy · ponad 500 opinii
        </a>
      </div>
      <div className="hero-right">
        <div className="background-text" aria-hidden="true">NAILS</div>
          <div className="portfolio-grid">
            {PHOTOS.map(({ id, height }) => (
              <div className="grid-item" key={id}>
                <img
                  src={asset(`photo_${id}_640.webp`)}
                  srcSet={`${asset(`photo_${id}_360.webp`)} 360w, ${asset(`photo_${id}_640.webp`)} 640w`}
                  sizes="(min-width: 1441px) 17vw, 160px"
                  alt={`Stylizacja paznokci w LA Studio Nails, zdjęcie ${id}`}
                  width="640"
                  height={height}
                  loading={id > 4 ? 'lazy' : 'eager'}
                  decoding="async"
                />
              </div>
            ))}
          </div>
      </div>
    </section>
  );
};

export default HeroSection;
