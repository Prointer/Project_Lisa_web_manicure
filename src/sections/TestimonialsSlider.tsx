import { useEffect, useMemo, useRef, useState } from "react"
import { useMediaQuery } from "../hooks/useMediaQuery"

export type Testimonial = {
  author: string;
  avatar?: string;
  rating: number;   // 1..5
  text: string;
  date?: string;
};

type Props = {
  reviews: Testimonial[];      // 3 отзыва на слайд, на планшете 2, на телефоне 1
  intervalMs?: number;         // по умолчанию 15000
  googleReviewUrl?: string;    // ссылка на отзывы в Google
};

const STAR = "★";
const EMPTY = "☆";

export default function TestimonialsSlider({
  reviews,
  intervalMs = 15000,
  googleReviewUrl,
}: Props) {
  const isPhone = useMediaQuery("(max-width: 640px)");
  const isTablet = useMediaQuery("(max-width: 1024px)");
  const perSlide = isPhone ? 1 : isTablet ? 2 : 3;
  const slides = useMemo(() => {
    const groups: Testimonial[][] = [];
    for (let i = 0; i < reviews.length; i += perSlide) {
      groups.push(reviews.slice(i, i + perSlide));
    }
    return groups;
  }, [reviews, perSlide]);

  const [position, setIdx] = useState(0);
  const idx = slides.length ? position % slides.length : 0;
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [viewportH, setViewportH] = useState<number | undefined>(undefined);

  // авто-переключение: пауза при наведении и фокусе, стоп после ручного выбора
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [isPaused, setIsPaused] = useState(false);
  const [isManual, setIsManual] = useState(false);
  const isRotating = !prefersReducedMotion && !isPaused && !isManual;
  const showSlide = (next: number) => {
    setIsManual(true);
    setIdx((next + slides.length) % slides.length);
  };

  useEffect(() => {
    if (!isRotating || slides.length <= 1) return;
    const t = window.setInterval(() => {
      setIdx((i) => (i + 1) % slides.length);
    }, intervalMs);
    return () => clearInterval(t);
  }, [isRotating, slides.length, intervalMs]);

  // измеряем высоту текущего слайда и фиксируем высоту вьюпорта
  useEffect(() => {
    const node = panelRefs.current[idx];
    if (!node) return;
    const apply = () => setViewportH(node.offsetHeight);
    apply();
    // авто-подстройка при ресайзе/изменении шрифтов
    const ro = new ResizeObserver(apply);
    ro.observe(node);
    return () => ro.disconnect();
  }, [idx, slides]);

  const trackStyle = useMemo(
    () => ({ transform: `translateX(-${idx * 100}%)` }),
    [idx]
  );
  const touchStartX = useRef<number | null>(null);

const onTouchStart = (e: React.TouchEvent) => {
  touchStartX.current = e.touches[0].clientX;
};
const onTouchEnd = (e: React.TouchEvent) => {
  if (touchStartX.current == null) return;
  const dx = e.changedTouches[0].clientX - touchStartX.current;
  const THRESH = 40; // порог
  if (dx > THRESH) showSlide(idx - 1);
  if (dx < -THRESH) showSlide(idx + 1);
  touchStartX.current = null;
};

  return (
    <section className="testimonials-section" id="opinie" aria-label="Opinie klientów">
      <div className="t-header">
        <h2>Opinie naszych Klientów</h2>
        <p>
          <strong>Dziękujemy za każde ciepłe słowo!</strong> Wasze opinie
          pomagają nam rosnąć i ułatwiają innym znalezienie studia.
          Jeśli macie chwilkę — zostawcie krótką recenzję na{" "}
          <span className="t-link">
            <a
              href="https://www.google.com/maps/place/LA+Studio+Nails/@52.2783667,21.1182563,17z/data=!4m15!1m8!3m7!1s0x471ece147f71b477:0x9cd8cf058370b17a!2sPowsta%C5%84c%C3%B3w+6a,+05-091+Warszawa!3b1!8m2!3d52.2783667!4d21.1208312!16s%2Fg%2F11pcpxht1p!3m5!1s0x471ecfcaec29f0df:0xe34127db1628bfb0!8m2!3d52.2776299!4d21.1203878!16s%2Fg%2F11ld064q7d?entry=ttu&g_ep=EgoyMDI1MDgwNi4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google
            </a>
          </span>.
        </p>
        {googleReviewUrl && (
          <a
            className="t-cta"
            href={googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Napisz opinię w Google
          </a>
        )}
      </div>

      <div
        className="t-viewport"
        ref={viewportRef}
        style={viewportH ? { height: viewportH } : undefined}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div className="t-track" style={trackStyle} aria-live={isRotating ? "off" : "polite"}>
          {slides.map((group, i) => (
            <div
              className="t-panel fade-slide"
              key={`panel-${i}`}
              ref={(el) => { panelRefs.current[i] = el; }}
              role="group"
              inert={i !== idx}
              aria-label={`Slajd ${i + 1} z ${slides.length}`}
            >
              <div className="t-grid">
                {group.map((r, k) => (
                  <article className="t-card" key={`card-${i}-${k}`}>
                    <div className="t-body">
                      <ReviewText text={r.text} author={r.author} onExpand={() => setIsManual(true)} />
                    </div>

                    <div className="t-footer">
                      <div className="t-meta">
                        <strong className="t-author">{r.author}</strong>
                        <span className="t-source">Opinia z Google</span>
                        {r.date && <time className="t-date">{r.date}</time>}
                      </div>
                      <div className="t-stars" role="img" aria-label={`Ocena ${r.rating}/5`}>
                        {STAR.repeat(r.rating)}
                        {EMPTY.repeat(5 - r.rating)}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* точки */}
        <div className="t-dots" role="group" aria-label="Nawigacja opinii">
          {slides.map((_, i) => (
            <button
              key={`dot-${i}`}
              type="button"
              aria-current={i === idx}
              className={`t-dot ${i === idx ? "active" : ""}`}
              onClick={() => showSlide(i)}
              aria-label={`Slajd ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

const LONG_TEXT = 200; // дальше карточка заметно выше остальных

function ReviewText({ text, author, onExpand }: { text: string; author: string; onExpand: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const isLong = text.length > LONG_TEXT;

  return (
    <>
      <p className={isLong && !isOpen ? "t-text t-text-short" : "t-text"}>{text}</p>
      {isLong && (
        <button
          type="button"
          className="t-more"
          aria-expanded={isOpen}
          aria-label={`${isOpen ? "Zwiń" : "Czytaj całość"}: ${author}`}
          onClick={() => { setIsOpen(!isOpen); onExpand(); }}
        >
          {isOpen ? "Zwiń" : "Czytaj całość"}
        </button>
      )}
    </>
  );
}
