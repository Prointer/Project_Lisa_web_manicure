import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="footer-section">
      <div className="footer-content">
        <div className="contact-info">
          <h2>How to find us?</h2>
          <ul>
            <li>📍 Ząbki, Poland</li>
            <li><a href="tel:+48123456789">☎️ +48 123 456 789</a></li>
            <li><a href="mailto:contact@nailsalon.com">✉️ contact@nailsalon.com</a></li>
          </ul>
        </div>
        <div className="map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2443.719634995727!2d21.10282361579639!3d52.2891619797712!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471edde6d10d7a6f%3A0x472d2b8607a4a2a0!2zWsSFYmtp!5e0!3m2!1spl!2spl!4v1620312178695!5m2!1spl!2spl"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
