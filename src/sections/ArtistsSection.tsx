import React from 'react';

const ArtistsSection: React.FC = () => {
  return (
    <section className="artists-section">
      <h2>Meet Our Artists</h2>
      <p>Passionate professionals dedicated to creating beauty in every detail.</p>
      <div className="artists-grid">
        <div className="artist-card">
          <img src="/hero_img1.png" alt="Artist 1" />
          <h3>Artist 1</h3>
          <p>Nail Artist</p>
        </div>
        <div className="artist-card">
          <img src="/hero_img2.png" alt="Artist 2" />
          <h3>Artist 2</h3>
          <p>Gel Specialist</p>
        </div>
        <div className="artist-card">
          <img src="/hero_img3.png" alt="Artist 3" />
          <h3>Artist 3</h3>
          <p>Nail Artist</p>
        </div>
      </div>
    </section>
  );
};

export default ArtistsSection;
