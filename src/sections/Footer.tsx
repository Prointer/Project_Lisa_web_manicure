import React from "react"

const Footer: React.FC = () => {
  return (
    <footer className="footer-section reveal delay-5">
      <div className="footer-content">
        <div className="contact-info">
          <h2>Znajdź nas łatwo i szybko</h2>
          <p>Z pasją i precyzją troszczymy się o Twoje dłonie.</p>
          <ul>
            <li>📍LA Studio Nails, Powstańców 6A, 05-091 Ząbki</li>
            <li>
              <a href="tel:+48452206571">☎️ +48 452 206 571</a>
            </li>
            <li>
              <a href="mailto:manager@la-nails-studio.pl">
                ✉️ manager@la-nails-studio.pl
              </a>
            </li>
          </ul>
        </div>
        <div className="map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2441.1139533956057!2d21.1178128771547!3d52.27763315414477!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471ecfcaec29f0df%3A0xe34127db1628bfb0!2sLA%20Studio%20Nails!5e0!3m2!1sru!2spl!4v1753011210977!5m2!1sru!2spl"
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
