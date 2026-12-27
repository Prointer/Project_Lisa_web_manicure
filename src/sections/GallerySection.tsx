import React, { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import Lightbox from '../components/Lightbox'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { WORKS, WORK_CATEGORIES } from '../data/gallery'
import { INSTAGRAM_URL } from '../data/studio'

const ALL = 'all'
const PREVIEW = 8 // стільки фото видно на комп'ютері до розгортання

const GallerySection: React.FC = () => {
  const [selected, setSelected] = useState(ALL);
  const [isExpanded, setIsExpanded] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const isPhone = useMediaQuery('(max-width: 768px)');

  // розділ з'являється, щойно в src/gallery є фото
  if (WORKS.length === 0) return null;

  const works = selected === ALL ? WORKS : WORKS.filter(({ category }) => category === selected);
  // на телефоні стрічка з усіма фото; решту не рендеримо, щоб не вантажити приховане
  const shown = isPhone || isExpanded ? works : works.slice(0, PREVIEW);
  const filters = [{ id: ALL, label: 'Wszystkie' }, ...WORK_CATEGORIES];

  const select = (id: string) => {
    setSelected(id);
    setIsExpanded(false);
    // на телефоні роботи стоять стрічкою: нову категорію показуємо з початку
    listRef.current?.scrollTo({ left: 0 });
  };

  const expand = () => {
    flushSync(() => setIsExpanded(true));
    listRef.current?.children[PREVIEW]?.querySelector('button')?.focus();
  };

  const open = (index: number, opener: HTMLButtonElement) => {
    openerRef.current = opener;
    setOpenIndex(index);
  };

  const close = () => {
    setOpenIndex(null);
    openerRef.current?.focus({ preventScroll: true });
  };

  return (
    <>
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
        <ul className="gallery-list" ref={listRef} tabIndex={isPhone ? 0 : undefined} aria-label="Zdjęcia prac">
          {shown.map(({ small, large, alt }, index) => (
            <li key={large}>
              <button type="button" className="gallery-card" onClick={(event) => open(index, event.currentTarget)}>
                <img
                  src={large}
                  srcSet={`${small} 360w, ${large} 720w`}
                  sizes="(max-width: 768px) 62vw, 250px"
                  alt={alt}
                  width="720"
                  height="960"
                  loading="lazy"
                  decoding="async"
                />
              </button>
            </li>
          ))}
        </ul>
        <div className="gallery-actions">
          {shown.length < works.length && (
            <button type="button" className="button gallery-more" aria-expanded={false} onClick={expand}>
              Pokaż więcej prac
            </button>
          )}
          <a className="text-link" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            Więcej prac na Instagramie
          </a>
        </div>
      </section>
    {openIndex !== null && <Lightbox works={works} startIndex={openIndex} onClose={close} />}
    </>
  )
}

export default GallerySection
