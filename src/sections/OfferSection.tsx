import React from 'react'

const OfferSection: React.FC = () => {
  return (
    <section className="offer-section reveal delay-3">
  <h2>CO OFERUJEMY</h2>
  <p>Oferujemy kompleksowy zakres usług, które dbają o zdrowie i piękno Twoich paznokci.</p>

  <div className="offer-grid">
    <div className="offer-card">
      <h3>Manicure</h3>
      <p>Profesjonalna pielęgnacja dłoni i paznokci — od klasycznego manicure po stylizacje hybrydowe i żelowe. Twoje dłonie będą wyglądać pięknie i zadbane każdego dnia.</p>
      <a href="https://www.instagram.com/stories/highlights/17909446907715488/">DOWIEDZ SIĘ WIĘCEJ</a>
    </div>

    <div className="offer-card">
      <h3>Pedicure</h3>
      <p>Kompleksowa pielęgnacja stóp — usuwanie zrogowaciałego naskórka, opracowanie paznokci oraz aplikacja lakieru klasycznego lub hybrydowego. Idealna świeżość i komfort dla Twoich stóp.</p>
      <a href="https://www.instagram.com/stories/highlights/17981021788897772/">DOWIEDZ SIĘ WIĘCEJ</a>
    </div>

    <div className="offer-card">
      <h3>Sterylizacja</h3>
      <p>W naszym studio bezpieczeństwo jest priorytetem. Wszystkie narzędzia przechodzą pełny proces sterylizacji w autoklawie medycznym, zgodnie z najwyższymi standardami higieny.</p>
      <a href="https://www.instagram.com/stories/highlights/18081905236660808/">DOWIEDZ SIĘ WIĘCEJ</a>
    </div>
  </div>
</section>
  );
};

export default OfferSection;
