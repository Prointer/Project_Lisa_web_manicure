import React, { useEffect, useRef, useState } from 'react'
import Button from './Button'
import { BOOKING_URL } from '../data/studio'
import type { Work } from '../data/gallery'

interface LightboxProps {
  works: Work[];
  startIndex: number;
  onClose: () => void;
}

const SWIPE = 40; // px

const Lightbox: React.FC<LightboxProps> = ({ works, startIndex, onClose }) => {
  const [index, setIndex] = useState(startIndex);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const total = works.length;
  const { large, alt } = works[index];

  // гортаємо по колу
  const move = (step: number) => setIndex((current) => (current + step + total) % total);
  const close = () => dialogRef.current?.close();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  // сусідні фото вантажимо наперед
  useEffect(() => {
    for (const step of [1, -1]) new Image().src = works[(index + step + total) % total].large;
  }, [works, index, total]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  };

  const onTouchStart = ({ touches }: React.TouchEvent) => {
    touchStart.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
  };

  const onTouchEnd = ({ changedTouches }: React.TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const dx = changedTouches[0].clientX - start.x;
    const dy = changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > SWIPE && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
  };

  return (
    <dialog
      className="lightbox"
      ref={dialogRef}
      aria-label="Zdjęcia prac"
      onClose={onClose}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      // закриває клік по фону, а не по фото чи кнопках
      onClick={(event) => {
        if ((event.target as HTMLElement).dataset.backdrop !== undefined) close();
      }}
    >
      <div className="lightbox-bar" data-backdrop>
        <p aria-live="polite">{index + 1} / {total}</p>
        <button type="button" className="lightbox-button" onClick={close}>Zamknij</button>
      </div>

      <div className="lightbox-stage" data-backdrop>
        <img key={large} src={large} alt={alt} width="720" height="960" />
      </div>

      <div className="lightbox-controls" data-backdrop>
        <button type="button" className="lightbox-button lightbox-arrow" onClick={() => move(-1)} aria-label="Poprzednie zdjęcie">
          ‹
        </button>
        <Button className="button-solid" href={BOOKING_URL}>Umów wizytę</Button>
        <button type="button" className="lightbox-button lightbox-arrow" onClick={() => move(1)} aria-label="Następne zdjęcie">
          ›
        </button>
      </div>
    </dialog>
  )
}

export default Lightbox
