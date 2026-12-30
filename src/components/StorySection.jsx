import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Coffee, Sun, Trophy } from 'lucide-react'

const EASE = [0.22, 1, 0.36, 1]

const PILLARS = [
  {
    icon: Coffee,
    title: 'Craft Espresso & Matcha',
    detail: 'Single-origin pour-overs, cranberry espresso, pistachio matcha, and slow-steeped cold brew.',
  },
  {
    icon: Sun,
    title: 'Sunlit Conservatory Calm',
    detail: 'Air-conditioned glass indoor seating and breezy open-air corners framed by mature rain trees.',
  },
  {
    icon: Trophy,
    title: 'Play Then Refuel',
    detail: 'Three outdoor pickleball courts right beside the kitchen—move straight from match point to brunch.',
  },
]

export default function StorySection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  // Opposite subtle drift for layered editorial depth
  const mainImgY = useTransform(scrollYProgress, [0, 1], ['4%', '-5%'])
  const insetImgY = useTransform(scrollYProgress, [0, 1], ['12%', '-10%'])

  return (
    <section
      id="story"
      ref={ref}
      style={{
        backgroundColor: 'var(--linen)',
        paddingBlock: 'clamp(4.5rem, 9vw, 8rem)',
        position: 'relative',
      }}
    >
      <div className="container">
        <div className="story-grid">
          {/* Left: Layered Real Architecture Photos */}
          <div className="story-media-stack">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, ease: EASE }}
              style={{
                borderRadius: '18px',
                overflow: 'hidden',
                aspectRatio: '16 / 10',
                backgroundColor: 'var(--linen-deep)',
                boxShadow: '0 24px 60px -28px rgba(35, 27, 21, 0.26)',
              }}
            >
              <motion.img
                src="./images/soo-facade-wide.jpg"
                alt="Wide exterior view of SOO Coffee glass conservatory between rain trees in Jubilee Hills"
                style={{
                  width: '100%',
                  height: '112%',
                  objectFit: 'cover',
                  objectPosition: 'center 34%',
                  y: mainImgY,
                  marginTop: '-6%',
                }}
              />
            </motion.div>

            {/* Overlapping Secondary Real Espresso Bar Frame */}
            <motion.div
              style={{ y: insetImgY }}
              className="story-inset-frame"
            >
              <motion.div
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.9, delay: 0.14, ease: EASE }}
                style={{
                  borderRadius: '14px',
                  overflow: 'hidden',
                  border: '6px solid var(--linen)',
                  aspectRatio: '16 / 10',
                  backgroundColor: 'var(--espresso)',
                  boxShadow: '0 22px 48px -20px rgba(35, 27, 21, 0.35)',
                }}
              >
                <img
                  src="./images/soo-espresso-bar.jpg"
                  alt="SOO Coffee warm walnut wood espresso counter with ambient under-counter lighting"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </motion.div>
              <div
                style={{
                  marginTop: '0.5rem',
                  fontSize: '12px',
                  color: 'var(--espresso-soft)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span>The walnut espresso bar</span>
                <span style={{ opacity: 0.7 }}>Est. 2026</span>
              </div>
            </motion.div>
          </div>

          {/* Right: Editorial Narrative */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, ease: EASE }}
            >
              <span className="overline" style={{ color: 'var(--sage)', display: 'block', marginBottom: '0.9rem' }}>
                The Space · Est. Early 2026
              </span>
              <h2 className="h2-section" style={{ color: 'var(--espresso)', marginBottom: '1.25rem' }}>
                Two worlds shaped by light, coffee &amp; rally.
              </h2>
              <p className="body-editorial" style={{ color: 'var(--espresso-soft)', marginBottom: '1rem' }}>
                Opened in early 2026 on Road Number 66, SOO Coffee reimagines the neighborhood
                coffeehouse as an architectural pause in Jubilee Hills. Black steel mullions,
                raw limestone, and terracotta fins open out to dappled tree canopies—inviting
                unhurried work mornings and golden-hour conversations alike.
              </p>
              <p className="body-editorial" style={{ color: 'var(--espresso-soft)' }}>
                Step past the espresso bar and the rhythm picks up: three dedicated outdoor
                pickleball courts let morning players, weekend squads, and curious first-timers
                share a game before settling back in for iced matcha and comfort plates.
              </p>
            </motion.div>

            {/* Three Architectural Pillars */}
            <div style={{ borderTop: '1px solid var(--rule)', marginTop: '0.5rem' }}>
              {PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.65, delay: idx * 0.08, ease: EASE }}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '40px 1fr',
                      gap: '1rem',
                      paddingBlock: '1.2rem',
                      borderBottom: '1px solid var(--rule)',
                      alignItems: 'start',
                    }}
                  >
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '10px',
                        backgroundColor: 'var(--oat)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--sage)',
                        border: '1px solid var(--rule)',
                      }}
                    >
                      <Icon size={17} strokeWidth={1.9} />
                    </div>
                    <div>
                      <h3 className="h3-menu" style={{ color: 'var(--espresso)', fontSize: '16px', marginBottom: '0.25rem' }}>
                        {pillar.title}
                      </h3>
                      <p className="body-editorial" style={{ fontSize: '14.5px', color: 'var(--espresso-soft)' }}>
                        {pillar.detail}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .story-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.95fr);
          gap: clamp(2.5rem, 6vw, 5.5rem);
          align-items: center;
        }
        .story-media-stack {
          position: relative;
          padding-bottom: 5.5rem;
        }
        .story-inset-frame {
          position: absolute;
          right: -1.5rem;
          bottom: 0;
          width: 58%;
        }
        @media (max-width: 960px) {
          .story-grid {
            grid-template-columns: 1fr;
          }
          .story-media-stack {
            padding-bottom: 0;
          }
          .story-inset-frame {
            position: relative;
            right: 0;
            width: 78%;
            margin-top: -2.25rem;
            margin-left: auto;
          }
        }
      `}</style>
    </section>
  )
}
