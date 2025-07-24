import React from 'react'
import ArtistCard from '../components/ArtistCard'
import InstagramIcon from '../components/icons/InstagramSVG'

const ArtistsSection: React.FC = () => {
  return (
    <section className="artists-section reveal delay-4">
      <h2>Poznaj Nasze Stylistki</h2>
      <p>Pełne pasji profesjonalistki, które tworzą piękno w każdym detalu.</p>

      <div className="artists-grid">
        <ArtistCard
          name="Marysia"
          linkBks="https://booksy.com/pl-pl/220870_la-studio-nails_paznokcie_4224_zabki/staffer/683987#ba_s=dl_1"
          linkInst="https://www.instagram.com/la_studio_nails_/" // или персональный, если есть
          picture={
            <picture>
              <source srcSet="/Worker_3_1200.webp" media="(min-width: 1024px)" type="image/webp" />
              <source srcSet="/Worker_3_768.webp" media="(max-width: 1023px)" type="image/webp" />
              <img src="/Worker_3.jpg" alt="Zdjęcie Marysi" width="1600" height="900" />
            </picture>
          }
          icon={<InstagramIcon/>}
        />

        <ArtistCard
          name="Eliza"
          linkBks="https://booksy.com/pl-pl/220870_la-studio-nails_paznokcie_4224_zabki/staffer/471376#ba_s=dl_1"
          linkInst="https://www.instagram.com/la_studio_nails_/"
          picture={
            <picture>
              <source srcSet="/Worker_1_1200.webp" media="(min-width: 1024px)" type="image/webp" />
              <source srcSet="/Worker_1_768.webp" media="(max-width: 1023px)" type="image/webp" />
              <img src="/Worker_1.jpg" alt="Zdjęcie Elizy" width="1600" height="900" />
            </picture>
          }
          icon={<InstagramIcon/>}
        />

        <ArtistCard
          name="Elena"
          linkBks="https://booksy.com/pl-pl/220870_la-studio-nails_paznokcie_4224_zabki/staffer/623976#ba_s=dl_1"
          linkInst="https://www.instagram.com/la_studio_nails_/"
          picture={
            <picture>
              <source srcSet="/Worker_2_1200.webp" media="(min-width: 1024px)" type="image/webp" />
              <source srcSet="/Worker_2_768.webp" media="(max-width: 1023px)" type="image/webp" />
              <img src="/Worker_2.jpg" alt="Zdjęcie Eleny" width="1600" height="900" />
            </picture>
          }
          icon={<InstagramIcon/>}
        />
      </div>
    </section>
  );
};

export default ArtistsSection;