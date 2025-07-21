import React from 'react'
import ServicesCard from '../components/ServicesCard'

interface ServiceItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const services: ServiceItem[] = [
  {
    title: "Hybrid Manicure",
    description: "Long-lasting polish with glossy finish.",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 22.0001L22 14.0001L30 22.0001" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14 34.0001L22 26.0001L30 34.0001" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  },
  {
    title: "Gel Refill",
    description: "Perfect refresh for grown-out nails.",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="24" r="10" stroke="#333" strokeWidth="2"/>
        <path d="M24 14V10" stroke="#333" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    )
  },
  {
    title: "Classic Manicure",
    description: "Clean, shape, polish — the essentials.",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="10" width="28" height="28" stroke="#333" strokeWidth="2" rx="4"/>
      </svg>
    )
  },
  {
    title: "Hybrid Pedicure",
    description: "Perfect toes with durable polish.",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 20L24 12L36 20" stroke="#333" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    )
  },
  {
    title: "Mani + Pedi Set",
    description: "Full hand and foot treatment combo.",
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
    <section className="services-section">
      <h2>Our Services</h2>
      <h3>Our services are designed for everyone — women and men alike.</h3>
      <div className="services-grid">
       {services.map((service, index)=>(<ServicesCard key={index} icon={service.icon} title={service.title} description={service.description} />))}
      </div>
    </section>
  );
};

export default ServicesSection;
