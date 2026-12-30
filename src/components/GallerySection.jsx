import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Instagram, X } from 'lucide-react'
import { GALLERY_ITEMS, VENUE } from '../data/sooData'

const EASE = [0.22, 1, 0.36, 1]

export default function GallerySection() {
  const [activeIndex, setActiveIndex] = useState(null)

  useEffect(() => {
    if (activeIndex === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveIndex(null)
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i + 1) % GALLERY_ITEMS.length)
      if (e.key === 'ArrowLeft')
        setActiveIndex((i) => (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [activeIndex])

  return (
    <section
      id="gallery"
      style={{
        backgroundColor: 'var(--oat)',
        paddingBlock: 'clamp(4.5rem, 9vw, 7.5rem)',
      }}
    >
      <div className="container">
        {/* Header */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1.5rem',
            marginBottom: 'clamp(2rem, 4vw, 3rem)',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: EASE }}
          >
            <span className="overline" style={{ color: 'var(--sage)', display: 'block', marginBottom: '0.75rem' }}>
              Atmosphere &amp; Craft
            </span>
            <h2 className="h2-section" style={{ color: 'var(--espresso)' }}>
              Inside the pavilion &amp; out on the courts.
            </h2>
          </motion.div>

          <a
            href={VENUE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <Instagram size={15} />
            <span>Follow {VENUE.instagramHandle}</span>
          </a>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="gallery-bento">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              type="button"
              key={item.src}
              onClick={() => setActiveIndex(idx)}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: idx * 0.05, ease: EASE }}
              className={`gallery-tile tile-${idx}`}
              style={{
                position: 'relative',
                borderRadius: '16px',
                overflow: 'hidden',
                backgroundColor: 'var(--linen)',
                textAlign: 'left',
                cursor: 'zoom-in',
              }}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="gallery-tile-img"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
              <div
                className="gallery-tile-overlay"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(to top, rgba(20,16,12,0.86) 0%, rgba(20,16,12,0.34) 44%, transparent 72%)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  padding: '1.1rem 1.2rem',
                  color: 'var(--oat)',
                  transition: 'opacity 0.35s ease',
                  textShadow: '0 1px 8px rgba(0,0,0,0.4)',
                }}
              >
                <span className="overline" style={{ fontSize: '10.5px', color: '#B5D7BC', marginBottom: '0.2rem' }}>
                  {item.label}
                </span>
                <span style={{ fontSize: '14px', fontWeight: 500 }}>{item.caption}</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Gallery preview: ${GALLERY_ITEMS[activeIndex].caption}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 100,
              backgroundColor: 'rgba(20, 16, 12, 0.92)',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 'clamp(1rem, 4vw, 3rem)',
            }}
          >
            <button
              type="button"
              aria-label="Close gallery"
              onClick={() => setActiveIndex(null)}
              style={{
                position: 'fixed',
                top: '1.25rem',
                right: '1.25rem',
                width: '44px',
                height: '44px',
                borderRadius: '999px',
                border: '1px solid rgba(247,244,239,0.28)',
                color: 'var(--oat)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={19} />
            </button>

            <button
              type="button"
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation()
                setActiveIndex((i) => (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)
              }}
              className="lightbox-nav-btn"
              style={{ left: '1.25rem' }}
            >
              <ChevronLeft size={22} />
            </button>

            <motion.figure
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              style={{
                maxWidth: '1040px',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.9rem',
              }}
            >
              <img
                src={GALLERY_ITEMS[activeIndex].src}
                alt={GALLERY_ITEMS[activeIndex].alt}
                style={{
                  maxHeight: '76vh',
                  width: 'auto',
                  maxWidth: '100%',
                  borderRadius: '14px',
                  objectFit: 'contain',
                }}
              />
              <figcaption style={{ color: 'rgba(247,244,239,0.85)', fontSize: '14px', textAlign: 'center' }}>
                {GALLERY_ITEMS[activeIndex].caption} ·{' '}
                <span style={{ opacity: 0.6 }}>
                  {activeIndex + 1} / {GALLERY_ITEMS.length}
                </span>
              </figcaption>
            </motion.figure>

            <button
              type="button"
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation()
                setActiveIndex((i) => (i + 1) % GALLERY_ITEMS.length)
              }}
              className="lightbox-nav-btn"
              style={{ right: '1.25rem' }}
            >
              <ChevronRight size={22} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .gallery-bento {
          display: grid;
          grid-template-columns: repeat(12, minmax(0, 1fr));
          grid-auto-rows: 220px;
          gap: 1rem;
        }
        .tile-0 { grid-column: span 5; grid-row: span 2; }
        .tile-1 { grid-column: span 7; grid-row: span 2; }
        .tile-2 { grid-column: span 3; grid-row: span 1; }
        .tile-3 { grid-column: span 3; grid-row: span 1; }
        .tile-4 { grid-column: span 3; grid-row: span 1; }
        .tile-5 { grid-column: span 3; grid-row: span 1; }
        .gallery-tile:hover .gallery-tile-img {
          transform: scale(1.06);
        }
        .lightbox-nav-btn {
          position: fixed;
          top: 50%;
          transform: translateY(-50%);
          width: 46px;
          height: 46px;
          border-radius: 999px;
          border: 1px solid rgba(247,244,239,0.28);
          background: rgba(35,27,21,0.55);
          color: var(--oat);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 102;
        }
        @media (max-width: 960px) {
          .gallery-bento {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            grid-auto-rows: 210px;
          }
          .tile-0, .tile-1, .tile-2, .tile-3, .tile-4, .tile-5 {
            grid-column: span 1;
            grid-row: span 1;
          }
          .tile-1 {
            grid-column: span 2;
          }
        }
        @media (max-width: 560px) {
          .gallery-bento {
            grid-template-columns: 1fr;
            grid-auto-rows: 230px;
          }
          .tile-1 {
            grid-column: span 1;
          }
        }
      `}</style>
    </section>
  )
}
