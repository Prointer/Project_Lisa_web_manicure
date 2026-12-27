import React, { useRef, useState } from 'react'
import { WORKS, WORK_CATEGORIES } from '../data/gallery'
import { INSTAGRAM_URL } from '../data/studio'

const ALL = 'all'

const GallerySection: React.FC = () => {
  const [selected, setSelected] = useState(ALL);
  const listRef = useRef<HTMLUListElement>(null);

  // розділ з'являється, щойно в src/gallery є фото
  if (WORKS.length === 0) return null;

  const works = selected === ALL ? WORKS : WORKS.filter(({ category }) => category === selected);
  const filters = [{ id: ALL, label: 'Wszystkie' }, ...WORK_CATEGORIES];

  const select = (id: string) => {
    setSelected(id);
    // на телефоні роботи стоять стрічкою: нову категорію показуємо з початку
    listRef.current?.scrollTo({ left: 0 });
  };

  return (
    <section className="gallery-section" id="prace">
      <h2>Nasze <span className="script">prace</span></h2>
      {WORK_CATEGORIES.length > 1 && (
        <div className="gallery-filters" role="group" aria-label="Kategoria prac">
          {filters.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={selected === id} onClick={() => select(id)}>
              {label}
            </button>
          ))}
        </div>
      )}
      <ul className="gallery-list" ref={listRef} tabIndex={0} aria-label="Zdjęcia prac">
        {works.map(({ small, large, alt }) => (
          <li key={large}>
            <img
              src={large}
              srcSet={`${small} 360w, ${large} 720w`}
              sizes="(max-width: 768px) 62vw, (max-width: 1240px) 24vw, 280px"
              alt={alt}
              width="720"
              height="960"
              loading="lazy"
              decoding="async"
            />
          </li>
        ))}
      </ul>
      <a className="text-link" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
        Więcej prac na Instagramie
      </a>
    </section>
  )
}

export default GallerySection
