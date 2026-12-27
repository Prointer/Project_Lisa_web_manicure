import React from 'react'
import PriceGroup from '../components/PriceGroup'
import { SERVICE_GROUPS } from '../data/services'
import type { ServiceGroup } from '../data/services'
import { BOOKING_URL } from '../data/studio'
import { useMediaQuery } from '../hooks/useMediaQuery'

const ICONS: Record<ServiceGroup['id'], React.ReactNode> = {
  manicure: (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 22.0001L22 14.0001L30 22.0001" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M14 34.0001L22 26.0001L30 34.0001" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  pedicure: (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 20L24 12L36 20" stroke="#333" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  gel: (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="10" stroke="#333" strokeWidth="2"/>
      <path d="M24 14V10" stroke="#333" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  sets: (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="6" stroke="#333" strokeWidth="2"/>
      <circle cx="32" cy="32" r="6" stroke="#333" strokeWidth="2"/>
    </svg>
  ),
  extra: (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="10" width="28" height="28" stroke="#333" strokeWidth="2" rx="4"/>
    </svg>
  ),
};

const ServicesSection: React.FC = () => {
  // na telefonie kategorie są zwijane, żeby strona nie była za długa
  const isPhone = useMediaQuery('(max-width: 768px)');

  return (
    <section className="services-section" id="uslugi">
      <div className="services-content">
        <h2>Zabiegi dla Ciebie</h2>
        <p className="services-lead">Styl i pielęgnacja — dla każdego, bez wyjątku.</p>
        <div className="services-grid">
          {SERVICE_GROUPS.map((group, index) => (
            <PriceGroup
              key={group.id}
              group={group}
              icon={ICONS[group.id]}
              isCollapsible={isPhone}
              isOpen={index === 0}
            />
          ))}
          <p className="services-links">
            <a className="text-link" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Pełny cennik w Booksy</a>
            <span>Zobacz na Instagramie:</span>
            <a className="text-link" href="https://www.instagram.com/stories/highlights/17909446907715488/" target="_blank" rel="noopener noreferrer">Manicure</a>
            <a className="text-link" href="https://www.instagram.com/stories/highlights/17981021788897772/" target="_blank" rel="noopener noreferrer">Pedicure</a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
