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
        <div className="social-links">
          <svg width="24px" height="24px" stroke-width="1.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" color="#000000"><path d="M12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16Z" stroke="#000000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M3 16V8C3 5.23858 5.23858 3 8 3H16C18.7614 3 21 5.23858 21 8V16C21 18.7614 18.7614 21 16 21H8C5.23858 21 3 18.7614 3 16Z" stroke="#000000" stroke-width="1.5"></path><path d="M17.5 6.51L17.51 6.49889" stroke="#000000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>
        <a href="https://www.instagram.com/la_studio_nails_" target="_blank" rel="noopener noreferrer">
          @la_studio_nails_
        </a>
        </div>
        <div className="header-button">
          <Button onClick={() => window.open('https://booksy.com/pl-pl/220870_la-studio-nails_paznokcie_4224_zabki#ba_s=dl_1', '_blank')}>
          Umów wizytę
        </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;