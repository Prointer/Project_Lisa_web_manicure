import React from 'react';

const OfferSection: React.FC = () => {
  return (
    <section className="offer-section">
      <h2>WHAT WE OFFER</h2>
      <p>We offer a comprehensive array of exceptional services devoted to your nail health and well-being.</p>
      <div className="offer-grid">
        <div className="offer-card">
          <h3>Manicure</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero.</p>
          <a href="#">LEARN MORE</a>
        </div>
        <div className="offer-card">
          <h3>Pedicure</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero.</p>
          <a href="#">LEARN MORE</a>
        </div>
        <div className="offer-card">
          <h3>Nail Extensions</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero.</p>
          <a href="#">LEARN MORE</a>
        </div>
      </div>
      <div className="visual-row">
        <img src="/hero_img1.png" alt="Nail tool" />
        <img src="/hero_img2.png" alt="Nail tool" />
        <img src="/hero_img3.png" alt="Nail tool" />
        <img src="/hero_img4.png" alt="Nail tool" />
        <img src="/hero_img5.png" alt="Nail tool" />
      </div>
    </section>
  );
};

export default OfferSection;
