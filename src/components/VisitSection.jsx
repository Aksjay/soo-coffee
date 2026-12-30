import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Instagram,
  Mail,
  MapPin,
  Phone,
  TrainFront,
} from 'lucide-react'
import { VENUE } from '../data/sooData'
import { getVenueLiveStatus } from '../utils/hours'

const EASE = [0.22, 1, 0.36, 1]

export default function VisitSection() {
  const [copied, setCopied] = useState(false)
  const status = getVenueLiveStatus()

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(VENUE.address)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      // Fallback ignored quietly
    }
  }

  return (
    <section
      id="visit"
      style={{
        backgroundColor: 'var(--linen)',
        paddingBlock: 'clamp(4.5rem, 9vw, 7.5rem)',
        borderTop: '1px solid var(--rule)',
      }}
    >
      <div className="container">
        <div className="visit-grid">
          {/* Left: Structured Venue & Hours Card */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, ease: EASE }}
            >
              <span className="overline" style={{ color: 'var(--sage)', display: 'block', marginBottom: '0.8rem' }}>
                Visit Us · Jubilee Hills
              </span>
              <h2 className="h2-section" style={{ color: 'var(--espresso)', marginBottom: '0.85rem' }}>
                Find us on Road Number 66.
              </h2>
              <p className="body-editorial" style={{ color: 'var(--espresso-soft)', maxWidth: '44ch' }}>
                Drop in for a quiet morning pour-over, bring your laptop for an afternoon
                reset, or book a court with friends after sunset.
              </p>
            </motion.div>

            {/* Hours Split Box */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '0.85rem',
              }}
              className="hours-pair"
            >
              <div
                style={{
                  backgroundColor: 'var(--oat)',
                  padding: '1.15rem 1.25rem',
                  borderRadius: '14px',
                  border: '1px solid var(--rule)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                  <span className="overline" style={{ fontSize: '11px', color: 'var(--espresso-muted)' }}>
                    Café &amp; Kitchen
                  </span>
                  <Clock size={14} style={{ color: 'var(--sage)' }} />
                </div>
                <p style={{ fontWeight: 600, fontSize: '16px', color: 'var(--espresso)' }}>
                  {VENUE.cafeHours}
                </p>
                <p style={{ fontSize: '12.5px', color: 'var(--sage)', fontWeight: 600, marginTop: '0.2rem' }}>
                  Daily · {status.cafeOpen ? 'Open now' : 'Opens 7 AM'}
                </p>
              </div>

              <div
                style={{
                  backgroundColor: 'var(--espresso)',
                  color: 'var(--oat)',
                  padding: '1.15rem 1.25rem',
                  borderRadius: '14px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                  <span className="overline" style={{ fontSize: '11px', color: 'var(--sage-tint)' }}>
                    Pickleball Courts
                  </span>
                  <Clock size={14} style={{ color: 'var(--sage-tint)' }} />
                </div>
                <p style={{ fontWeight: 600, fontSize: '16px', color: 'var(--oat)' }}>
                  {VENUE.courtHours}
                </p>
                <p style={{ fontSize: '12.5px', color: 'var(--sage-tint)', fontWeight: 600, marginTop: '0.2rem' }}>
                  {VENUE.courtRate} · {status.courtOpen ? 'Open now' : 'Opens 6 AM'}
                </p>
              </div>
            </motion.div>

            {/* Address & Direct Contacts */}
            <div style={{ borderTop: '1px solid var(--rule)' }}>
              <div
                style={{
                  paddingBlock: '1.1rem',
                  borderBottom: '1px solid var(--rule)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}
              >
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                  <MapPin size={18} style={{ color: 'var(--sage)', marginTop: '3px', flexShrink: 0 }} />
                  <div>
                    <p style={{ fontWeight: 600, color: 'var(--espresso)', fontSize: '15px' }}>
                      {VENUE.streetLine}
                    </p>
                    <p style={{ color: 'var(--espresso-soft)', fontSize: '14px' }}>
                      {VENUE.areaLine}
                    </p>
                    <p
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        fontSize: '12.5px',
                        color: 'var(--espresso-muted)',
                        marginTop: '0.3rem',
                      }}
                    >
                      <TrainFront size={13} />
                      {VENUE.metro}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  aria-label="Copy address"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    padding: '0.45rem 0.78rem',
                    borderRadius: '999px',
                    border: '1px solid var(--rule-strong)',
                    backgroundColor: copied ? 'var(--sage)' : 'var(--oat)',
                    color: copied ? '#FFFFFF' : 'var(--espresso)',
                    fontSize: '12px',
                    fontWeight: 600,
                    flexShrink: 0,
                    transition: 'all 0.25s ease',
                  }}
                >
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div
                style={{
                  paddingBlock: '1rem',
                  borderBottom: '1px solid var(--rule)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  flexWrap: 'wrap',
                }}
              >
                <Phone size={17} style={{ color: 'var(--sage)', flexShrink: 0 }} />
                <a href={VENUE.phonePrimaryHref} className="link-underline" style={{ fontWeight: 600, fontSize: '15px' }}>
                  {VENUE.phonePrimary}
                </a>
                <span style={{ color: 'var(--espresso-muted)', fontSize: '13px' }}>Primary</span>
                <span style={{ opacity: 0.35 }}>/</span>
                <a href={VENUE.phoneSecondaryHref} className="link-underline" style={{ fontSize: '14.5px', color: 'var(--espresso-soft)' }}>
                  {VENUE.phoneSecondary}
                </a>
              </div>

              <div
                style={{
                  paddingBlock: '1rem',
                  borderBottom: '1px solid var(--rule)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  flexWrap: 'wrap',
                }}
              >
                <Mail size={17} style={{ color: 'var(--sage)', flexShrink: 0 }} />
                <a href={`mailto:${VENUE.email}`} className="link-underline" style={{ fontSize: '14.5px', color: 'var(--espresso)' }}>
                  {VENUE.email}
                </a>
              </div>
            </div>

            {/* External Action Links */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem' }}>
              <a
                href={VENUE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight size={15} />
              </a>
              <a
                href={VENUE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <Instagram size={15} />
                <span>{VENUE.instagramHandle}</span>
              </a>
              <a
                href={VENUE.zomato}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <span>Zomato</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          {/* Right: Bespoke Interactive Architectural Location Card (Zero API errors, instant load) */}
          <motion.a
            href={VENUE.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open SOO Coffee & Pickleball directions in Google Maps"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: EASE }}
            className="arch-map-card"
            style={{
              position: 'relative',
              borderRadius: '20px',
              overflow: 'hidden',
              border: '1px solid var(--rule-strong)',
              backgroundColor: 'var(--oat)',
              minHeight: '420px',
              height: '100%',
              boxShadow: '0 24px 60px -30px rgba(35, 27, 21, 0.22)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '1.5rem',
            }}
          >
            {/* Architectural Minimalist Street Plan SVG — Road No. 66, Jubilee Hills */}
            <svg
              viewBox="0 0 640 460"
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            >
              <rect width="640" height="460" fill="#EFEAE0" />
              {/* Subtle park / greenery parcels */}
              <rect x="42" y="38" width="136" height="108" rx="16" fill="#DCE4D9" />
              <rect x="436" y="294" width="166" height="122" rx="18" fill="#DCE4D9" />
              <rect x="44" y="318" width="128" height="94" rx="14" fill="#E3DDD1" />
              <rect x="208" y="42" width="146" height="96" rx="14" fill="#E6E0D4" />
              <rect x="412" y="52" width="182" height="118" rx="16" fill="#E5DFD3" />
              {/* Minor grid roads */}
              <path d="M 0 185 Q 190 176 340 198 T 640 182" stroke="#FCFBF8" strokeWidth="12" fill="none" />
              <path d="M 0 280 Q 170 264 335 288 T 640 274" stroke="#FCFBF8" strokeWidth="10" fill="none" />
              <path d="M 192 0 L 180 460" stroke="#FCFBF8" strokeWidth="11" fill="none" />
              <path d="M 392 0 Q 382 210 404 460" stroke="#FCFBF8" strokeWidth="13" fill="none" />
              {/* Road Number 66 Highlight */}
              <path d="M 0 232 Q 160 222 320 226 T 640 218" stroke="#FFFFFF" strokeWidth="22" fill="none" />
              <path d="M 0 232 Q 160 222 320 226 T 640 218" stroke="#CFC5B4" strokeWidth="1" strokeDasharray="7 7" fill="none" />
              {/* Blue Line Metro indicator */}
              <path d="M 526 0 L 526 460" stroke="#4A6B53" strokeWidth="3" strokeDasharray="6 6" opacity="0.55" />
              {/* Metro Station Marker */}
              <circle cx="526" cy="112" r="7" fill="#231B15" />
              <circle cx="526" cy="112" r="3" fill="#F7F4EF" />
              <text x="510" y="96" textAnchor="end" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="600" fill="#52463C" letterSpacing="0.06em">
                PEDDAMMA GUDI METRO
              </text>
              {/* Road labels */}
              <text x="128" y="213" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="700" fill="#52463C" letterSpacing="0.09em">
                ROAD NO. 66
              </text>
              <text x="415" y="346" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="600" fill="#4A6B53" letterSpacing="0.07em">
                JUBILEE HILLS
              </text>
              <text x="64" y="96" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="600" fill="#4A6B53" opacity="0.8">
                GREEN CANOPY
              </text>
              {/* SOO Coffee & Pickleball Pin */}
              <g transform="translate(310, 224)">
                <circle cx="0" cy="0" r="38" fill="#4A6B53" opacity="0.14" className="map-ping-ring" />
                <circle cx="0" cy="0" r="22" fill="#4A6B53" opacity="0.22" />
                <circle cx="0" cy="0" r="11" fill="#231B15" stroke="#F7F4EF" strokeWidth="3" />
                <circle cx="0" cy="0" r="3.5" fill="#8EB398" />
                {/* Terracotta court mini-glyph next to pin */}
                <rect x="18" y="-12" width="18" height="12" rx="2" fill="#A84A39" stroke="#F7F4EF" strokeWidth="1.5" />
                <line x1="27" y1="-12" x2="27" y2="0" stroke="#F7F4EF" strokeWidth="1" />
              </g>
              <g transform="translate(310, 174)">
                <rect x="-86" y="-22" width="172" height="32" rx="16" fill="#231B15" />
                <text x="0" y="-2" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="700" fill="#F7F4EF" letterSpacing="0.08em">
                  SOO · 1236/A
                </text>
              </g>
            </svg>

            {/* Top subtle coordinates badge */}
            <div style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
              <span
                style={{
                  backgroundColor: 'rgba(247, 244, 239, 0.92)',
                  backdropFilter: 'blur(8px)',
                  padding: '0.35rem 0.75rem',
                  borderRadius: '999px',
                  fontSize: '11px',
                  fontWeight: 600,
                  letterSpacing: '0.07em',
                  textTransform: 'uppercase',
                  color: 'var(--espresso)',
                  border: '1px solid var(--rule)',
                }}
              >
                17.4326° N · 78.4071° E
              </span>
              <span
                style={{
                  backgroundColor: 'var(--espresso)',
                  color: 'var(--oat)',
                  padding: '0.35rem 0.75rem',
                  borderRadius: '999px',
                  fontSize: '11px',
                  fontWeight: 600,
                  letterSpacing: '0.07em',
                  textTransform: 'uppercase',
                }}
              >
                Interactive Pin
              </span>
            </div>

            {/* Bottom floating route bar */}
            <div
              style={{
                position: 'relative',
                zIndex: 2,
                backgroundColor: 'rgba(247, 244, 239, 0.94)',
                backdropFilter: 'blur(12px)',
                borderRadius: '14px',
                padding: '1rem 1.15rem',
                border: '1px solid var(--rule-strong)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                flexWrap: 'wrap',
              }}
            >
              <div>
                <p style={{ fontWeight: 700, fontSize: '14px', color: 'var(--espresso)' }}>
                  SOO Coffee &amp; Pickleball
                </p>
                <p style={{ fontSize: '12.5px', color: 'var(--espresso-soft)' }}>
                  1236/A, Road No. 66, Jubilee Hills
                </p>
              </div>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  backgroundColor: 'var(--sage)',
                  color: '#FFFFFF',
                  padding: '0.52rem 1rem',
                  borderRadius: '999px',
                  fontSize: '12px',
                  fontWeight: 600,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                }}
              >
                <span>Get Directions</span>
                <ArrowUpRight size={14} />
              </span>
            </div>
          </motion.a>
        </div>
      </div>

      <style>{`
        .visit-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
          gap: clamp(2.5rem, 6vw, 4.75rem);
          align-items: stretch;
        }
        .arch-map-card {
          transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.45s ease;
        }
        .arch-map-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 30px 70px -28px rgba(35, 27, 21, 0.28);
        }
        @keyframes mapPulse {
          0%, 100% { transform: scale(1); opacity: 0.16; }
          50% { transform: scale(1.25); opacity: 0.06; }
        }
        .map-ping-ring {
          transform-origin: center;
          animation: mapPulse 2.8s ease-in-out infinite;
        }
        @media (max-width: 960px) {
          .visit-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 520px) {
          .hours-pair {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
