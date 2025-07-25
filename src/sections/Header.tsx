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
      <div className={`header-nav ${isMenuOpen ? 'open' : ''}`}>
        <a href="https://www.instagram.com/la_studio_nails_" target="_blank" rel="noopener noreferrer">
          @la_studio_nails_
        </a>
        <Button onClick={() => window.open('https://booksy.com/pl-pl/220870_la-studio-nails_paznokcie_4224_zabki#ba_s=dl_1', '_blank')}>
          Umów wizytę
        </Button>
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