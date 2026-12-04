import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, Pause, Play, X } from 'lucide-react';

export default function ProjectGallery({ images = [], captions = [], altPrefix }) {
  const shouldReduceMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const openLightbox = useCallback(() => {
    if (images.length === 0) return;
    setIsOpen(true);
    document.body.style.overflow = 'hidden';
  }, [images.length]);

  const closeLightbox = useCallback(() => {
    setIsOpen(false);
    document.body.style.overflow = 'auto';
  }, []);

  const nextImage = useCallback(
    (event) => {
      if (event) event.stopPropagation();
      if (images.length === 0) return;
      setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    },
    [images.length],
  );

  const prevImage = useCallback(
    (event) => {
      if (event) event.stopPropagation();
      if (images.length === 0) return;
      setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    },
    [images.length],
  );

  // Auto-play cinema reel on thumbnail when lightbox is closed
  useEffect(() => {
    if (shouldReduceMotion || !isPlaying || isOpen || images.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, isPlaying, isOpen, images.length]);

  // Keyboard navigation in lightbox
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowRight') nextImage();
      if (event.key === 'ArrowLeft') prevImage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeLightbox, nextImage, prevImage]);

  useEffect(() => () => {
    document.body.style.overflow = 'auto';
  }, []);

  if (!images || images.length === 0) {
    return <div className="project-visual-placeholder" />;
  }

  const activeCaption = captions[currentIndex] || `Screen ${currentIndex + 1}`;

  const handleThumbnailKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openLightbox();
    }
  };

  const handleDragEnd = (_event, { offset, velocity }) => {
    const swipe = Math.abs(offset.x) * velocity.x;
    if (swipe < -10000) {
      nextImage();
    } else if (swipe > 10000) {
      prevImage();
    }
  };

  return (
    <>
      <div className="reel-frame">
        <div className="reel-topbar">
          <div className="reel-status">
            <span className={isPlaying && !shouldReduceMotion ? 'reel-rec-dot is-live' : 'reel-rec-dot'} aria-hidden="true" />
            <span className="reel-caption">{activeCaption}</span>
          </div>
          <div className="reel-controls">
            {images.length > 1 && (
              <button
                type="button"
                className="reel-ctrl-btn"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause screenshot reel' : 'Play screenshot reel'}
                title={isPlaying ? 'Pause reel' : 'Play reel'}
              >
                {isPlaying ? <Pause size={13} /> : <Play size={13} />}
              </button>
            )}
            <button
              type="button"
              className="reel-ctrl-btn"
              onClick={openLightbox}
              aria-label={`Expand ${altPrefix} gallery`}
              title="Fullscreen view"
            >
              <Maximize2 size={13} />
            </button>
          </div>
        </div>

        <div
          className="reel-viewport"
          role="button"
          tabIndex={0}
          onClick={openLightbox}
          onKeyDown={handleThumbnailKeyDown}
          aria-label={`Open ${altPrefix} fullscreen preview (${currentIndex + 1} of ${images.length})`}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={currentIndex}
              src={images[currentIndex]}
              alt={`${altPrefix} — ${activeCaption}`}
              className="reel-image"
              loading="lazy"
              decoding="async"
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.35 }}
            />
          </AnimatePresence>

          <div className="reel-hover-hint">
            <Maximize2 size={18} aria-hidden="true" />
            <span>Expand {currentIndex + 1}/{images.length}</span>
          </div>
        </div>

        {images.length > 1 && (
          <div className="reel-scrubber" role="tablist" aria-label="Select preview frame">
            {images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={currentIndex === idx}
                aria-label={`Frame ${idx + 1}: ${captions[idx] || `Screen ${idx + 1}`}`}
                className={currentIndex === idx ? 'reel-progress-seg is-active' : 'reel-progress-seg'}
                onClick={() => setCurrentIndex(idx)}
              >
                <span className="reel-progress-fill" />
              </button>
            ))}
          </div>
        )}
      </div>

      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="lightbox-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={closeLightbox}
              role="dialog"
              aria-modal="true"
              aria-label={`${altPrefix} gallery`}
            >
              <button
                type="button"
                className="lightbox-close"
                onClick={closeLightbox}
                aria-label="Close gallery"
              >
                <X size={26} />
              </button>

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    className="lightbox-nav nav-left"
                    onClick={prevImage}
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={34} />
                  </button>
                  <button
                    type="button"
                    className="lightbox-nav nav-right"
                    onClick={nextImage}
                    aria-label="Next image"
                  >
                    <ChevronRight size={34} />
                  </button>

                  <div className="lightbox-counter">
                    {currentIndex + 1} / {images.length} · {activeCaption}
                  </div>
                </>
              )}

              <div className="lightbox-content" onClick={(event) => event.stopPropagation()}>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentIndex}
                    src={images[currentIndex]}
                    alt={`${altPrefix} full screenshot ${currentIndex + 1}`}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    drag={images.length > 1 ? 'x' : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={1}
                    onDragEnd={handleDragEnd}
                    className="lightbox-image"
                  />
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}
