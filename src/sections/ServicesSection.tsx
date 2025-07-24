import React from 'react'
import ServicesCard from '../components/ServicesCard'

interface ServiceItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const services: ServiceItem[] = [
  {
    title: "Manicure hybrydowy",
    description: "Trwały lakier o lśniącym wykończeniu.",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 22.0001L22 14.0001L30 22.0001" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14 34.0001L22 26.0001L30 34.0001" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  },
  {
    title: "Uzupełnienie żelu",
    description: "Idealne odświeżenie dla odrośniętych paznokci.",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="24" r="10" stroke="#333" strokeWidth="2"/>
        <path d="M24 14V10" stroke="#333" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    )
  },
  {
    title: "Manicure klasyczny",
    description: "Oczyszczanie, nadanie kształtu, lakier — podstawy.",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="10" width="28" height="28" stroke="#333" strokeWidth="2" rx="4"/>
      </svg>
    )
  },
  {
    title: "Pedicure hybrydowy",
    description: "Perfekcyjne stopy z trwałym lakierem.",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 20L24 12L36 20" stroke="#333" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    )
  },
  {
    title: "Zestaw Mani + Pedi",
    description: "Pełna pielęgnacja dłoni i stóp.",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="16" cy="16" r="6" stroke="#333" strokeWidth="2"/>
        <circle cx="32" cy="32" r="6" stroke="#333" strokeWidth="2"/>
      </svg>
    )
  }
];

const ServicesSection: React.FC = () => {
  return (
    <section className="services-section reveal delay-2">
  <div className="services-content">
    <h2>Our Services</h2>
    <h3>Our services are designed for everyone — women and men alike.</h3>
    <div className="services-grid">
      {services.map((service, index) => (
        <ServicesCard
          key={index}
          icon={service.icon}
          title={service.title}
          description={service.description}
        />
      ))}
    </div>
  </div>
</section>
  );
};

export default ServicesSection;
