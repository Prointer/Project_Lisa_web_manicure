import React, { useEffect, useRef, useState } from 'react'
import Button from '../components/Button'
import { BOOKING_URL, INSTAGRAM_URL } from '../data/studio'
import { asset } from '../utils/asset'

const SECTIONS = [
  { href: '#uslugi', label: 'Usługi i ceny' },
  { href: '#opinie', label: 'Opinie' },
  { href: '#stylistki', label: 'Stylistki' },
  { href: '#kontakt', label: 'Kontakt' },
];

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  const closeMenu = () => {
    setIsMenuOpen(false);
    burgerRef.current?.focus();
  };

  // Пока меню открыто: фокус внутри, закрытие по Escape, клику вне меню и уходу фокуса
  useEffect(() => {
    if (!isMenuOpen) return;
    const menu = menuRef.current;
    menu?.querySelector('a')?.focus();

    const handleClickOutside = (event: MouseEvent) => {
      if (!menu?.contains(event.target as Node)) setIsMenuOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setIsMenuOpen(false);
      burgerRef.current?.focus();
    };
    const handleFocusIn = (event: FocusEvent) => {
      if (!menu?.contains(event.target as Node)) setIsMenuOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('focusin', handleFocusIn);
    document.body.style.overflow = 'hidden'; // заблокировать scroll

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('focusin', handleFocusIn);
      document.body.style.overflow = ''; // разблокировать scroll
    };
  }, [isMenuOpen]);

  return (
    <header className="header-container">
      {/* обычный хедер */}
      <div className="header-logo">
        <img src={asset('logo_header_404.webp')} alt="LA Studio Nails" width="404" height="144" />
      </div>
<div className="header-actions">
<div className="header-nav">
  <nav className="section-nav" aria-label="Sekcje strony">
    {SECTIONS.map(({ href, label }) => (
      <a key={href} href={href}>{label}</a>
    ))}
  </nav>
  <a
    href={INSTAGRAM_URL}
    target="_blank"
    rel="noopener noreferrer"
    className="button-insta"
  >
    <span className="text">Instagram</span>
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true">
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

      <Button className="header-button" href={BOOKING_URL}>
        Umów wizytę
      </Button>

      <button
        type="button"
        className="burger-menu"
        ref={burgerRef}
        onClick={() => setIsMenuOpen(true)}
        aria-label="Menu"
        aria-expanded={isMenuOpen}
        aria-controls="mobile-menu"
      >
        <span className="burger-line"></span>
        <span className="burger-line"></span>
        <span className="burger-line"></span>
      </button>
      </div>

      {isMenuOpen && (
        <>
          {/* затемнённый фон */}
          <div className="menu-overlay" />

          {/* меню */}
          <div className="mobile-menu-top slide-in" id="mobile-menu" ref={menuRef}>
  <div className="mobile-menu-top-content">
    <div className="mobile-menu-buttons">
      <Button className="menu-button" href={INSTAGRAM_URL}>
        Instagram
      </Button>

      <Button className="menu-button" href={BOOKING_URL}>
        Umów wizytę
      </Button>
    </div>

    <nav className="mobile-section-nav" aria-label="Sekcje strony">
      {SECTIONS.map(({ href, label }) => (
        <a key={href} href={href} onClick={() => setIsMenuOpen(false)}>{label}</a>
      ))}
    </nav>

    <p className="slogan">Piękno • Profesjonalizm • Relaks</p>
  </div>

  <button type="button" className="close-arrow" onClick={closeMenu} aria-label="Zamknij menu">
    ▲
  </button>
</div>
        </>
      )}
    </header>
  );
};

export default Header;