import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Clock, MapPin, Phone, Users } from 'lucide-react'
import { VENUE } from '../data/sooData'
import { getVenueLiveStatus } from '../utils/hours'

const EASE = [0.22, 1, 0.36, 1]

const SPECS = [
  { icon: Clock, label: 'Court Hours', value: '6:00 AM – 12:00 AM' },
  { icon: Users, label: 'Hourly Rate', value: '₹1,500 / hour' },
  { icon: MapPin, label: 'Setup', value: '3 Outdoor Courts' },
]

export default function PickleballBanner() {
  const ref = useRef(null)
  const status = getVenueLiveStatus()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const courtY = useTransform(scrollYProgress, [0, 1], ['-5%', '6%'])
  const courtScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.02, 1.06])

  return (
    <section
      id="courts"
      ref={ref}
      style={{
        backgroundColor: 'var(--espresso)', // #231B15 inverted dark feature block
        color: 'var(--oat)',                // #F7F4EF high-contrast cream ink
        paddingBlock: 'clamp(4.5rem, 9vw, 8rem)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle architectural radial glow referencing sage & terracotta court warmth */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-18%',
          right: '-8%',
          width: '520px',
          height: '520px',
          borderRadius: '999px',
          background: 'radial-gradient(circle, rgba(74, 107, 83, 0.24) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="court-grid">
          {/* Left Content Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              {/* Uses #8EB398 (6.6:1 contrast on #231B15 — WCAG AA!) */}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  marginBottom: '1rem',
                }}
              >
                <span
                  className={status.courtOpen ? 'status-dot-live' : ''}
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '999px',
                    backgroundColor: 'var(--sage-tint)',
                  }}
                />
                <span className="overline" style={{ color: 'var(--sage-tint)' }}>
                  SOO Pickleball Club · {status.courtLabel}
                </span>
              </div>

              <h2
                className="h2-section"
                style={{
                  color: 'var(--oat)',
                  fontSize: 'clamp(2.3rem, 4.1vw, 3.35rem)',
                  lineHeight: 1.08,
                  marginBottom: '1.15rem',
                }}
              >
                Early rallies. Late floodlights. Espresso between sets.
              </h2>

              <p
                className="body-editorial"
                style={{
                  color: 'rgba(247, 244, 239, 0.78)',
                  maxWidth: '46ch',
                }}
              >
                Three crisp terracotta outdoor courts nestled inside Jubilee Hills palms,
                with glass-balustrade viewing and direct access to our all-day kitchen.
                Courts open an hour earlier than the café and run till midnight.
              </p>
            </motion.div>

            {/* Court Specifications */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: '0.85rem',
                paddingBlock: '1.35rem',
                borderTop: '1px solid var(--rule-dark)',
                borderBottom: '1px solid var(--rule-dark)',
              }}
              className="court-specs"
            >
              {SPECS.map((s) => {
                const Icon = s.icon
                return (
                  <div key={s.label} style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--sage-tint)' }}>
                      <Icon size={14} />
                      <span className="overline" style={{ fontSize: '10.5px', color: 'var(--sage-tint)' }}>
                        {s.label}
                      </span>
                    </div>
                    <span style={{ fontSize: '15.5px', fontWeight: 600, color: 'var(--oat)' }}>
                      {s.value}
                    </span>
                  </div>
                )
              })}
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.18, ease: EASE }}
              style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem', alignItems: 'center' }}
            >
              <a
                href={VENUE.playo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <span>Book Court on Playo</span>
                <ArrowUpRight size={15} strokeWidth={2.2} />
              </a>

              <a href={VENUE.phonePrimaryHref} className="btn-ghost-dark">
                <Phone size={14} />
                <span>Call {VENUE.phonePrimary}</span>
              </a>
            </motion.div>
          </div>

          {/* Right: REAL Playo Photo of SOO's 3 Terracotta Courts */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: EASE }}
            style={{
              position: 'relative',
              borderRadius: '20px',
              overflow: 'hidden',
              aspectRatio: '4 / 3',
              border: '1px solid rgba(247, 244, 239, 0.14)',
              boxShadow: '0 34px 80px -24px rgba(0, 0, 0, 0.55)',
              backgroundColor: '#19130F',
            }}
          >
            <motion.img
              src="./images/soo-playo-court.jpg"
              alt="Actual SOO Coffee & Pickleball outdoor terracotta courts surrounded by palm trees in Jubilee Hills, Hyderabad"
              loading="lazy"
              style={{
                width: '100%',
                height: '112%',
                objectFit: 'cover',
                y: courtY,
                scale: courtScale,
                marginTop: '-6%',
                willChange: 'transform',
              }}
            />

            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(35,27,21,0.58) 0%, transparent 45%)',
                pointerEvents: 'none',
              }}
            />

            <div
              style={{
                position: 'absolute',
                bottom: '1rem',
                left: '1.15rem',
                right: '1.15rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                fontSize: '12px',
                color: 'var(--oat)',
                fontWeight: 600,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              <span>Actual Venue Photo · Road No. 66</span>
              <span
                style={{
                  backgroundColor: 'var(--sage)',
                  color: '#FFFFFF',
                  padding: '0.28rem 0.65rem',
                  borderRadius: '999px',
                  fontSize: '11px',
                }}
              >
                Playo Verified
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .court-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1.08fr);
          gap: clamp(2.5rem, 6vw, 5rem);
          align-items: center;
        }
        @media (max-width: 960px) {
          .court-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 520px) {
          .court-specs {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
          }
        }
      `}</style>
    </section>
  )
}
