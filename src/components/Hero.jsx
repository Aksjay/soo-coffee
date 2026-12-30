import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react'
import { VENUE } from '../data/sooData'
import { getVenueLiveStatus } from '../utils/hours'

const EASE = [0.22, 1, 0.36, 1]

export default function Hero({ onNavigate }) {
  const sectionRef = useRef(null)
  const status = getVenueLiveStatus()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  // Silky scroll-linked architectural parallax
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.08])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const textOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.25])

  return (
    <section
      id="top"
      ref={sectionRef}
      style={{
        position: 'relative',
        backgroundColor: 'var(--oat)',
        paddingTop: 'clamp(5.8rem, 10vw, 7.5rem)',
        paddingBottom: 'clamp(2.5rem, 5vw, 4.5rem)',
        overflow: 'hidden',
      }}
    >
      <div className="container">
        {/* Top editorial split */}
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="hero-top-grid"
        >
          <div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                marginBottom: '1.25rem',
                flexWrap: 'wrap',
              }}
            >
              <span
                style={{
                  width: '9px',
                  height: '9px',
                  borderRadius: '999px',
                  backgroundColor: status.cafeOpen ? '#3B8A57' : 'var(--terracotta)',
                  boxShadow: status.cafeOpen ? '0 0 0 4px rgba(59, 138, 87, 0.2)' : '0 0 0 4px rgba(168, 74, 57, 0.2)',
                  flexShrink: 0,
                }}
                className={status.cafeOpen ? 'status-dot-live' : ''}
              />
              <span className="overline" style={{ color: 'var(--espresso-soft)' }}>
                Jubilee Hills, Hyderabad · {status.cafeLabel}
              </span>
            </motion.div>

            <motion.h1
              className="h1-hero"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.08, ease: EASE }}
              style={{ color: 'var(--espresso)', maxWidth: '16ch' }}
            >
              Something beautiful is{' '}
              <em style={{ fontStyle: 'italic', color: 'var(--espresso)' }}>brewing</em>.
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              gap: '1.5rem',
              paddingBottom: '0.35rem',
            }}
          >
            <p
              className="body-editorial"
              style={{ color: 'var(--espresso-soft)', maxWidth: '40ch' }}
            >
              Crafted with detail, depth &amp; design. Specialty espresso, whisked matcha,
              all-day comfort plates, and three outdoor pickleball courts wrapped in
              Jubilee Hills greenery.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
              <a
                href={VENUE.playo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <span>Reserve a Court</span>
                <ArrowUpRight size={15} strokeWidth={2.2} />
              </a>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => onNavigate('#menu')}
              >
                <span>Explore Menu</span>
                <ArrowDownRight size={15} />
              </button>
            </div>
          </motion.div>
        </motion.div>

        {/* Architectural Real Facade Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.0, delay: 0.28, ease: EASE }}
          style={{
            position: 'relative',
            marginTop: 'clamp(2rem, 4vw, 3.25rem)',
            borderRadius: '20px',
            overflow: 'hidden',
            aspectRatio: '16 / 9',
            maxHeight: '72vh',
            width: '100%',
            backgroundColor: 'var(--linen)',
            boxShadow: '0 28px 70px -30px rgba(35, 27, 21, 0.24)',
          }}
          className="hero-media-frame"
        >
          <motion.img
            src="./images/soo-facade-detail.jpg"
            alt="SOO Coffee & Pickleball real facade with dappled sunlight and black steel glass conservatory on Road No. 66, Jubilee Hills"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 42%',
              y: imgY,
              scale: imgScale,
              willChange: 'transform',
            }}
            fetchPriority="high"
          />

          {/* Delicate bottom scrim strictly for readable floating metadata bar */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(to top, rgba(35,27,21,0.64) 0%, rgba(35,27,21,0.16) 36%, transparent 64%)',
              pointerEvents: 'none',
            }}
          />

          {/* Floating Venue Fact Strip */}
          <div
            className="hero-float-bar"
            style={{
              position: 'absolute',
              left: 'clamp(1rem, 3vw, 2rem)',
              right: 'clamp(1rem, 3vw, 2rem)',
              bottom: 'clamp(1rem, 2.6vw, 1.75rem)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.85rem',
              color: 'var(--oat)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '14px' }}>
              <MapPin size={15} style={{ color: 'var(--sage-tint)', flexShrink: 0 }} />
              <span>{VENUE.streetLine} · {VENUE.metro}</span>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1.25rem',
                fontSize: '12px',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                fontWeight: 600,
              }}
            >
              <span>Café · {VENUE.cafeHoursShort}</span>
              <span style={{ opacity: 0.45 }}>|</span>
              <span>Courts · {VENUE.courtHoursShort}</span>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        .hero-top-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.9fr);
          gap: clamp(1.5rem, 4vw, 4rem);
          align-items: end;
        }
        @media (max-width: 900px) {
          .hero-top-grid {
            grid-template-columns: 1fr;
            gap: 1.25rem;
          }
          .hero-media-frame {
            aspect-ratio: 4 / 3 !important;
            border-radius: 14px !important;
          }
        }
      `}</style>
    </section>
  )
}
