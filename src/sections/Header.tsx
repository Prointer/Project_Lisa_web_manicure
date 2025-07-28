import React, { useState } from 'react';
import Button from '../components/Button';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header-container">
      <div className="header-logo">
        <img src="/logo_header.png" alt="logo" />
      </div>

      <div className="header-nav">
        <div className="social-links">
          <a
  href="https://www.instagram.com/la_studio_nails_/"
  target="_blank"
  rel="noopener noreferrer"
  className="button-insta"
>
  <span className="text">Instagram</span>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <path
      fill="currentColor"
      d="M7 2C4.243 2 2 4.243 2 7v10c0 2.757 2.243 5 5 5h10c2.757 
         0 5-2.243 5-5V7c0-2.757-2.243-5-5-5H7zm0 2h10c1.654 
         0 3 1.346 3 3v10c0 1.654-1.346 3-3 
         3H7c-1.654 0-3-1.346-3-3V7c0-1.654 
         1.346-3 3-3zm5 3a5 5 0 100 10 5 5 
         0 000-10zm0 2a3 3 0 110 6 3 3 
         0 010-6zm4.5-.5a1.5 1.5 0 11-3 
         0 1.5 1.5 0 013 0z"
    />
  </svg>
</a>
        </div>
        <div className="header-button">
          <Button onClick={() => window.open('https://booksy.com/pl-pl/220870_la-studio-nails_paznokcie_4224_zabki#ba_s=dl_1', '_blank')}>
      <div className={`header-nav ${isMenuOpen ? 'open' : ''}`}>
        <a href="https://www.instagram.com/la_studio_nails_" target="_blank" rel="noopener noreferrer">
          @la_studio_nails_
        </a>
        <Button onClick={() => window.open('https://booksy.com/pl-pl/220870_la-studio-nails_paznokcie_4224_zabki#ba_s=dl_1', '_blank')}>

          Umów wizytę
        </Button>
        </div>
      </div>
      <div className="burger-menu" onClick={toggleMenu}>
        <div className="burger-line"></div>
        <div className="burger-line"></div>
        <div className="burger-line"></div>
      </div>
    </header>
  );
};

export default Header;