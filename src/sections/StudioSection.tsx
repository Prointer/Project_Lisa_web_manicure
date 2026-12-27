import React from 'react'
import { BOOKING_URL } from '../data/studio'

// Informacje z profilu studia w Booksy, stan na 2026-12-27
const FACTS = [
  { title: 'Rezerwacja online', text: 'Wizyty tylko po wcześniejszej rezerwacji. Termin i stylistkę wybierzesz w Booksy.' },
  { title: 'Bezpieczeństwo', text: 'Jednorazowe rękawiczki i dezynfekcja stanowiska po każdej wizycie.' },
  { title: 'Z dzieckiem i pupilem', text: 'Miejsce przyjazne dzieciom, zwierzęta dozwolone. Na miejscu jest Wi-Fi.' },
  { title: 'Karta podarunkowa', text: 'O wartości 170 zł, na wszystkie usługi. Do kupienia w Booksy.' },
]

const StudioSection: React.FC = () => {
  return (
    <section className="studio-section" id="studio">
      <h2>Dobrze wiedzieć</h2>
      <ul className="studio-facts">
        {FACTS.map(({ title, text }) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
      <a className="text-link" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
        Zobacz profil w Booksy
      </a>
    </section>
  )
}

export default StudioSection
