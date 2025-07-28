import React from 'react'
import Button from '../components/Button'

const HeroSection: React.FC = () => {
  return (
    <section className="hero-section reveal delay-1">
      <div className="hero-left">
        <h1>Tworzymy wyjątkowe stylizacje paznokci</h1>
        <h2>W naszym studio każdy detal ma znaczenie — bo wiemy, że kobieta to sztuka w ruchu.</h2>
        <p>Book your appointment now</p>
        <Button onClick={() => { /* scroll to booking */ }}>
          Book Now
        </Button>
      </div>
      <div className="hero-right">
        <div className="background-text">NAILS</div>
          <div className="portfolio-grid">
            <div className="grid-item">
              <picture>
                <source srcSet="/photo_1_1200.webp" media="(min-width: 1024px)" type="image/webp" />
                <source srcSet="/photo_1_768.webp" media="(max-width: 1023px)" type="image/webp" />
                <img src="/photo_1.jpg" alt="Gallery image" width="1600" height="900" />
              </picture>
              </div>
            <div className="grid-item"><picture>
                <source srcSet="/photo_2_1200.webp" media="(min-width: 1024px)" type="image/webp" />
                <source srcSet="/photo_2_768.webp" media="(max-width: 1023px)" type="image/webp" />
                <img src="/photo_2.jpg" alt="Gallery image" width="1600" height="900" />
              </picture></div>
            <div className="grid-item"><picture>
                <source srcSet="/photo_3_1200.webp" media="(min-width: 1024px)" type="image/webp" />
                <source srcSet="/photo_3_768.webp" media="(max-width: 1023px)" type="image/webp" />
                <img src="/photo_3.jpg" alt="Gallery image" width="1600" height="900" />
              </picture></div>
            <div className="grid-item"><picture>
                <source srcSet="/photo_4_1200.webp" media="(min-width: 1024px)" type="image/webp" />
                <source srcSet="/photo_4_768.webp" media="(max-width: 1023px)" type="image/webp" />
                <img src="/photo_4.jpg" alt="Gallery image" width="1600" height="900" />
              </picture></div>
            <div className="grid-item"><picture>
                <source srcSet="/photo_5_1200.webp" media="(min-width: 1024px)" type="image/webp" />
                <source srcSet="/photo_5_768.webp" media="(max-width: 1023px)" type="image/webp" />
                <img src="/photo_5.jpg" alt="Gallery image" width="1600" height="900" />
              </picture></div>
            <div className="grid-item"><picture>
                <source srcSet="/photo_6_1200.webp" media="(min-width: 1024px)" type="image/webp" />
                <source srcSet="/photo_6_768.webp" media="(max-width: 1023px)" type="image/webp" />
                <img src="/photo_6.jpg" alt="Gallery image" width="1600" height="900" />
              </picture></div>
            <div className="grid-item"><picture>
                <source srcSet="/photo_7_1200.webp" media="(min-width: 1024px)" type="image/webp" />
                <source srcSet="/photo_7_768.webp" media="(max-width: 1023px)" type="image/webp" />
                <img src="/photo_7.jpg" alt="Gallery image" width="1600" height="900" />
              </picture></div>
            <div className="grid-item"><picture>
                <source srcSet="/photo_8_1200.webp" media="(min-width: 1024px)" type="image/webp" />
                <source srcSet="/photo_8_768.webp" media="(max-width: 1023px)" type="image/webp" />
                <img src="/photo_8.jpg" alt="Gallery image" width="1600" height="900" />
              </picture></div>
            <div className="grid-item"><picture>
                <source srcSet="/photo_9_1200.webp" media="(min-width: 1024px)" type="image/webp" />
                <source srcSet="/photo_9_768.webp" media="(max-width: 1023px)" type="image/webp" />
                <img src="/photo_9.jpg" alt="Gallery image" width="1600" height="900" />
              </picture></div>
          </div>
      </div>
    </section>
  );
};

export default HeroSection;
