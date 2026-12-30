import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../../data/events';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { modalBackdrop, modalPanel } from '../../lib/motion';
import { SectionHeading } from '../ui/SectionHeading';
import { SuitGlyph } from '../ui/SuitGlyph';
import './Gallery.css';

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
        );
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex]);

  const showPrev = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
    );
  };

  const showNext = () => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
  };

  return (
    <section id="gallery" className="gallery surface-parchment section-pad" aria-labelledby="gallery-heading">
      <div className="grain-overlay" aria-hidden="true" />
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <SectionHeading
          id="gallery-heading"
          eyebrow="From The Archive"
          title="Moments From Past Editions"
          description="Trading floors, team games and full houses. Select any photograph to view it in full."
          align="center"
          suit="heart"
        />

        <div className="gallery__grid">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`gallery-tile gallery-tile--${item.aspect}`}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Open ${item.label} in lightbox`}
            >
              <span className="gallery-tile__expand" aria-hidden="true">
                <Maximize2 size={14} />
              </span>

              {item.src ? (
                <>
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="gallery-tile__img"
                    style={{ objectPosition: item.focus }}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="gallery-tile__overlay">
                    <span className="gallery-tile__event">{item.subtitle}</span>
                    <span className="gallery-tile__title">{item.label}</span>
                  </span>
                </>
              ) : (
                <div className="gallery-tile__placeholder">
                  <div className="gallery-tile__top">
                    <span className="gallery-tile__badge">Placeholder</span>
                    <SuitGlyph suit={item.suit} size={18} />
                  </div>
                  <div className="gallery-tile__caption">
                    <p className="gallery-tile__title">{item.label}</p>
                    <p className="gallery-tile__sub">{item.subtitle}</p>
                  </div>
                </div>
              )}
            </button>
          ))}
        </div>

      </div>

      <AnimatePresence>
        {activeItem && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.label}
            variants={modalBackdrop}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={() => setActiveIndex(null)}
          >
            <motion.div
              className="lightbox__panel"
              variants={modalPanel}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="lightbox__btn lightbox__close"
                aria-label="Close lightbox"
                onClick={() => setActiveIndex(null)}
              >
                <X size={18} />
              </button>

              <div className="lightbox__media">
                {activeItem.src ? (
                  <img src={activeItem.src} alt={activeItem.alt} />
                ) : (
                  <>
                    <span className="lightbox__placeholder-suit">
                      <SuitGlyph suit={activeItem.suit} size={46} />
                    </span>
                    <span className="placeholder-tag">Photo Slot Available</span>
                    <p className="lightbox__placeholder-note">{activeItem.subtitle}</p>
                  </>
                )}
              </div>

              <div className="lightbox__footer">
                <div>
                  <h3 className="lightbox__title">{activeItem.label}</h3>
                  <p className="lightbox__sub tabular-nums">
                    {activeItem.subtitle} &middot; {(activeIndex ?? 0) + 1} of {GALLERY_ITEMS.length} 
                  </p>
                </div>
                <div className="lightbox__controls">
                  <button
                    type="button"
                    className="lightbox__btn"
                    aria-label="Previous image"
                    onClick={showPrev}
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    className="lightbox__btn"
                    aria-label="Next image"
                    onClick={showNext}
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
