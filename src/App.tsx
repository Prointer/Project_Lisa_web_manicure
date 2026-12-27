import './App.css'
import Header from './sections/Header'
import HeroSection from './sections/HeroSection'
import ServicesSection from './sections/ServicesSection'
import GallerySection from './sections/GallerySection'

import ArtistsSection from './sections/ArtistsSection'
import Footer from './sections/Footer'
import StudioSection from './sections/StudioSection'
import SterilizationSection from './sections/SterilizationSection'

import type { Testimonial } from './sections/TestimonialsSlider'
import TestimonialsSlider from './sections/TestimonialsSlider'

const reviews: Testimonial[] = [
  { author: "Agnieszka K.", rating: 5, text: "Bardzo pięknie i starannie wykonane paznokcie, miła atmosfera. Zawsze chętnie wracam 🥰 …", avatar: "/avatars/mary.jpg", date: "2025-07-22" },
  { author: "Hanna T.", rating: 5, text: "Najlepsza jakość usługi, indywidualne podejście do klienta, piękne pazurki i pomoc w dobieraniu koloru . Polecam od samego serca!!(dziewczyny nie boją się wyzwań, bardzo dobrze poradziły z moim problemem!!!!! Ponieważ mam na wszystko uczulenie. Zawsze miła atmosfera ,dobra kawa.. Dziękuję bardzo za waszą pracę!", avatar: "/avatars/eliza.jpg" },
  { author: "Wioletta L.", rating: 5, text: "Miła atmosfera, piękne paznokcie, sympatyczne Panie Polecam:)", avatar: "/avatars/elena.jpg" },
  { author: "Renata U.", rating: 5, text: "Super usługa, paznokcie piękne, Panie miłe, czysto i komfortowo!", avatar: "/avatars/mary.jpg", date: "2025-07-12" },
  { author: "Bunny B.", rating: 5, text: "Paznokcie są profesjonalne i bardzo dokladnie, starannie zrobione. Zawsze się dobrze trzymają przez 6 tygodni, a robię je bardzo dawno u Elizy. Atmosfera jest świetna, można się pośmiać i zapomnieć o ciężkim dniu. Zawsze są oryginalne i takie jaką mam wizję. Polecam ten salon, jest czysto i profesjonalnie, a osobowość wlascicielki sprawia, że chce się tam wracać", avatar: "/avatars/elena.jpg" },
  { author: "Agata R.", rating: 5, text: "Super obsługa . Bardzo polecam 👍 …", avatar: "/avatars/elena.jpg", date: "2025-04-10" },
  { author: "Valentyn S.", rating: 5, text: "Mama zostala bardzo zadowolona. Dzieki:)", avatar: "/avatars/mary.jpg", date: "2025-07-22" },
  { author: "Oliwia N.", rating: 5, text: "Bardzo polecam ❤️", avatar: "/avatars/eliza.jpg", date: "2025-07-29" },
  { author: "Anastasia C.", rating: 5, text: "Jedne z najlepszych paznokci jakie miałam wykonane. Pani która tam pracuje, jest osobą, która zna się rzeczy i wie co robi. Zaufałam jej i nie żałuję. Dziekuje", avatar: "/avatars/eliza.jpg" },
];

function App() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <GallerySection />
        <TestimonialsSlider reviews={reviews} intervalMs={15000} />
        <SterilizationSection />
        <StudioSection />
        <ArtistsSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
