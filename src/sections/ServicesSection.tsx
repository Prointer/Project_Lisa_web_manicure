import React from 'react'
import PriceGroup from '../components/PriceGroup'
import { SERVICE_GROUPS } from '../data/services'
import { BOOKING_URL } from '../data/studio'
import { useMediaQuery } from '../hooks/useMediaQuery'

const ServicesSection: React.FC = () => {
  // na telefonie kategorie są zwijane, żeby strona nie była za długa
  const isPhone = useMediaQuery('(max-width: 768px)');

  return (
    <section className="services-section" id="uslugi">
      <div>
        <div className="section-head">
          <h2>Zabiegi dla Ciebie</h2>
          <p>Styl i pielęgnacja — dla każdego, bez wyjątku.</p>
        </div>
        <div className="price-groups">
          {SERVICE_GROUPS.map((group, index) => (
            <PriceGroup
              key={group.id}
              group={group}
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
