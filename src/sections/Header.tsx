import React, { useEffect, useRef, useState } from 'react'
import Button from '../components/Button'
import { BOOKING_URL, INSTAGRAM_URL } from '../data/studio'
import { asset } from '../utils/asset'
import { WORKS } from '../data/gallery'

const SECTIONS = [
  { href: '#uslugi', label: 'Usługi i ceny' },
  ...(WORKS.length > 0 ? [{ href: '#prace', label: 'Prace' }] : []),
  { href: '#opinie', label: 'Opinie' },
  { href: '#stylistki', label: 'Stylistki' },
  { href: '#kontakt', label: 'Kontakt' },
];

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  // над первым экраном шапка прозрачная, дальше получает фон
  useEffect(() => {
    const update = () => setIsScrolled(window.scrollY > 40);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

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
    <header className={isScrolled ? 'header is-scrolled' : 'header'}>
      <img className="header-logo" src={asset('logo_light.webp')} alt="LA Studio Nails" width="360" height="91" />

      <nav className="section-nav" aria-label="Sekcje strony">
        {SECTIONS.map(({ href, label }) => (
          <a key={href} href={href}>{label}</a>
        ))}
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a>
      </nav>

      <Button className="header-button" href={BOOKING_URL}>Umów wizytę</Button>

      <button
        type="button"
        className="burger-menu"
        ref={burgerRef}
        onClick={() => setIsMenuOpen(true)}
        aria-label="Menu"
        aria-expanded={isMenuOpen}
        aria-controls="mobile-menu"
      >
        <span></span>
        <span></span>
      </button>

      {isMenuOpen && (
        <div className="mobile-menu" id="mobile-menu" ref={menuRef}>
          <button type="button" className="menu-close" onClick={closeMenu} aria-label="Zamknij menu">×</button>
          <nav aria-label="Sekcje strony">
            {SECTIONS.map(({ href, label }) => (
              <a key={href} href={href} onClick={() => setIsMenuOpen(false)}>{label}</a>
            ))}
          </nav>
          <div className="menu-actions">
            <Button className="button-solid" href={BOOKING_URL}>Umów wizytę</Button>
            <Button href={INSTAGRAM_URL}>Instagram</Button>
          </div>
          <p>Piękno • Profesjonalizm • Relaks</p>
        </div>
      )}
    </header>
  );
};

export default Header;
