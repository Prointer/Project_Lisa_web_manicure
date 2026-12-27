export interface Service {
  name: string;
  time: string;
  price: string;
}

export interface ServiceGroup {
  id: 'manicure' | 'pedicure' | 'gel' | 'sets' | 'extra';
  title: string;
  description: string;
  items: Service[];
}

// Ceny regularne (bez rabatów) i czas z Booksy, stan na 2026-12-27.
// "od" oznacza, że cena lub czas zależy od długości paznokci albo stylistki.
export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: 'manicure',
    title: 'Manicure',
    description: 'Od klasycznej pielęgnacji dłoni po trwały lakier hybrydowy o lśniącym wykończeniu.',
    items: [
      { name: 'Manicure hybrydowy', time: 'od 1 h 30 min', price: '160 zł' },
      { name: 'Manicure hybrydowy z utwardzeniem', time: '1 h 40 min', price: '170 zł' },
      { name: 'Manicure klasyczny', time: '30 min', price: '80 zł' },
      { name: 'Manicure klasyczny + zwykły lakier', time: '45 min', price: '95 zł' },
      { name: 'Manicure męski', time: '30 min', price: '80 zł' },
    ],
  },
  {
    id: 'pedicure',
    title: 'Pedicure',
    description: 'Usuwanie zrogowaciałego naskórka, opracowanie paznokci i wybrany lakier.',
    items: [
      { name: 'Pedicure hybrydowy', time: '1 h 30 min', price: '170 zł' },
      { name: 'Pedicure ekspresowy hybrydowy, bez opracowania stóp', time: '1 h', price: '140 zł' },
      { name: 'Pedicure frezarkowy, bez malowania', time: '1 h', price: '130 zł' },
      { name: 'Pedicure frezarkowy + zwykły lakier', time: '1 h 30 min', price: '150 zł' },
      { name: 'Pedicure męski', time: '1 h', price: '160 zł' },
    ],
  },
  {
    id: 'gel',
    title: 'Żel i przedłużanie',
    description: 'Stylizacje żelowe i odświeżenie odrośniętych paznokci.',
    items: [
      { name: 'Uzupełnienie żelem', time: 'od 1 h 50 min', price: 'od 160 zł' },
      { name: 'Przedłużanie paznokci', time: '3 h', price: 'od 250 zł' },
    ],
  },
  {
    id: 'sets',
    title: 'Zestawy mani + pedi',
    description: 'Pełna pielęgnacja dłoni i stóp podczas jednej wizyty.',
    items: [
      { name: 'Manicure i pedicure hybrydowy', time: 'od 3 h', price: '330 zł' },
      { name: 'Uzupełnienie żelem + pedicure hybrydowy', time: 'od 3 h 10 min', price: 'od 330 zł' },
      { name: 'Manicure i pedicure klasyczny, bez malowania', time: '1 h 30 min', price: '210 zł' },
      { name: 'Manicure i pedicure klasyczny + zwykły lakier', time: '2 h 15 min', price: '245 zł' },
    ],
  },
  {
    id: 'extra',
    title: 'Dodatkowo',
    description: 'Naprawa, ściągnięcie masy oraz bezpłatna konsultacja.',
    items: [
      { name: 'Naprawa paznokci', time: '15 min', price: '15 zł' },
      { name: 'Ściągnięcie masy żelowej lub hybrydowej', time: '30 min', price: '50 zł' },
      { name: 'Konsultacja: manicure hybrydowy', time: '30 min', price: 'bezpłatnie' },
      { name: 'Konsultacja: pedicure hybrydowy', time: '10 min', price: 'bezpłatnie' },
    ],
  },
];
