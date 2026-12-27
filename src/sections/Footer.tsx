import React, { useState } from "react"
import { OPENING_HOURS } from "../data/studio"

const Footer: React.FC = () => {
  const [isMapShown, setIsMapShown] = useState(false);

  return (
    <footer className="footer-section" id="kontakt">
      <div className="footer-content">
        <div className="contact-info">
          <h2>Znajdź nas łatwo i szybko</h2>
          <p>Z pasją i precyzją troszczymy się o Twoje dłonie.</p>
          <ul>
            <li><a href='https://www.google.com/maps/place/LA+Studio+Nails/@52.2783667,21.1182563,17z/data=!4m15!1m8!3m7!1s0x471ece147f71b477:0x9cd8cf058370b17a!2sPowsta%C5%84c%C3%B3w+6a,+05-091+Warszawa!3b1!8m2!3d52.2783667!4d21.1208312!16s%2Fg%2F11pcpxht1p!3m5!1s0x471ecfcaec29f0df:0xe34127db1628bfb0!8m2!3d52.2776299!4d21.1203878!16s%2Fg%2F11ld064q7d?entry=ttu&g_ep=EgoyMDI1MDgwNi4wIKXMDSoASAFQAw%3D%3D' target='_blank' rel='noopener noreferrer'><span aria-hidden="true">📍</span> LA Studio Nails, Powstańców 6A, 05-091 Ząbki</a><span className="address-note">Domofon 25, piętro 1, lokal 1</span></li>
            <li>
              <a href="tel:+48452206571"><span aria-hidden="true">☎️</span> +48 452 206 571</a>
            </li>
            <li>
              <a href="mailto:manager@la-nails-studio.pl">
                <span aria-hidden="true">✉️</span> manager@la-nails-studio.pl
              </a>
            </li>
          </ul>
          <h3>Godziny otwarcia</h3>
          <dl className="opening-hours">
            {OPENING_HOURS.map(({ days, hours }) => (
              <div key={days}>
                <dt>{days}</dt>
                <dd>{hours}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="map-container">
          {isMapShown ? (
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2441.1139533956057!2d21.1178128771547!3d52.27763315414477!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471ecfcaec29f0df%3A0xe34127db1628bfb0!2sLA%20Studio%20Nails!5e0!3m2!1sru!2spl!4v1753011210977!5m2!1sru!2spl"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              title="Mapa dojazdu do LA Studio Nails"
            ></iframe>
          ) : (
            <button
              type="button"
              className="map-button"
              onClick={() => setIsMapShown(true)}
            >
              <span>Pokaż mapę</span>
              <small>Mapa zostanie wczytana z Google</small>
            </button>
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
