import React from 'react'
import Button from '../components/Button'

interface HeaderProps {}

const Header: React.FC<HeaderProps> = ({}) => {
  return (
    <header className="header-container">
      <div className="header-logo">
        <img src="/logo_header.png" alt="logo" />
      </div>
      <div className="header-nav">
        <a href="https://www.instagram.com/la_studio_nails_" target="_blank" rel="noopener noreferrer">
          @la_studio_nails_
        </a>
        <Button onClick={() => window.open('https://booksy.com/pl-pl/220870_la-studio-nails_paznokcie_4224_zabki#ba_s=dl_1', '_blank')}>
          Umów wizytę
        </Button>
      </div>
    </header>
  );
};

export default Header;