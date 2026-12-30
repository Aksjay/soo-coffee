import React from 'react'
import { ArrowUp } from 'lucide-react'
import { VENUE } from '../data/sooData'

export default function Footer({ onNavigate }) {
  return (
    <footer
      className="mobile-safe-footer"
      style={{
        backgroundColor: 'var(--espresso)',
        color: 'var(--oat)',
        paddingTop: 'clamp(3.5rem, 7vw, 5.5rem)',
        paddingBottom: '2.25rem',
        overflow: 'hidden',
      }}
    >
      <div className="container">
        {/* Top Row */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '2rem',
            paddingBottom: '3rem',
            borderBottom: '1px solid var(--rule-dark)',
          }}
        >
          <div style={{ maxWidth: '38ch' }}>
            <p className="overline" style={{ color: 'var(--sage-tint)', marginBottom: '0.65rem' }}>
              Jubilee Hills · Hyderabad
            </p>
            <p className="font-serif" style={{ fontSize: '28px', lineHeight: 1.18, color: 'var(--oat)' }}>
              {VENUE.tagline}
            </p>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 'clamp(2rem, 5vw, 4rem)',
              fontSize: '14px',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <span className="overline" style={{ fontSize: '11px', color: 'rgba(247,244,239,0.52)', marginBottom: '0.2rem' }}>
                Explore
              </span>
              {[
                { label: 'Story', href: '#story' },
                { label: 'Menu', href: '#menu' },
                { label: 'Pickleball Courts', href: '#courts' },
                { label: 'Gallery', href: '#gallery' },
                { label: 'Visit', href: '#visit' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate(link.href)
                  }}
                  style={{ color: 'rgba(247,244,239,0.82)' }}
                  className="link-underline"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <span className="overline" style={{ fontSize: '11px', color: 'rgba(247,244,239,0.52)', marginBottom: '0.2rem' }}>
                Connect
              </span>
              <a href={VENUE.playo} target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(247,244,239,0.82)' }} className="link-underline">
                Playo Bookings
              </a>
              <a href={VENUE.zomato} target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(247,244,239,0.82)' }} className="link-underline">
                Zomato Listing
              </a>
              <a href={VENUE.instagram} target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(247,244,239,0.82)' }} className="link-underline">
                Instagram {VENUE.instagramHandle}
              </a>
              <a href={VENUE.phonePrimaryHref} style={{ color: 'rgba(247,244,239,0.82)' }} className="link-underline">
                {VENUE.phonePrimary}
              </a>
            </div>
          </div>
        </div>

        {/* Sculptural Display Wordmark */}
        <div
          style={{
            paddingBlock: 'clamp(1.75rem, 4vw, 3rem)',
            textAlign: 'center',
            userSelect: 'none',
          }}
        >
          <span
            className="font-serif"
            style={{
              display: 'block',
              fontSize: 'clamp(4.8rem, 19vw, 14rem)',
              lineHeight: 0.85,
              letterSpacing: '0.08em',
              color: 'rgba(247, 244, 239, 0.94)',
            }}
          >
            SOO
          </span>
          <span
            className="overline"
            style={{
              display: 'block',
              marginTop: '0.85rem',
              color: 'var(--sage-tint)',
              letterSpacing: '0.32em',
              fontSize: '12px',
            }}
          >
            COFFEE • PICKLEBALL
          </span>
        </div>

        {/* Bottom Copyright + Back to Top */}
        <div
          style={{
            paddingTop: '1.25rem',
            borderTop: '1px solid var(--rule-dark)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            fontSize: '12.5px',
            color: 'rgba(247,244,239,0.62)',
          }}
        >
          <span>© {new Date().getFullYear()} SOO Coffee &amp; Pickleball · 1236/A, Road No. 66, Jubilee Hills, Hyderabad</span>
          <button
            type="button"
            onClick={() => onNavigate('#top')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: 'var(--oat)',
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            <span>Back to top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  )
}
