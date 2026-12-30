import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { VENUE } from '../data/sooData'

const NAV_LINKS = [
  { label: 'Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Courts', href: '#courts' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Visit', href: '#visit' },
]

export default function Navbar({ onNavigate }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setMobileOpen(false)
    onNavigate(href)
  }

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 60,
          transition: 'background-color 0.4s ease, border-color 0.4s ease, padding 0.4s ease',
          paddingBlock: scrolled ? '0.7rem' : '1.15rem',
        }}
        className={scrolled ? 'nav-frosted' : ''}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem',
          }}
        >
          {/* Logo Wordmark (trimmed transparent PNG in pure Espresso ink) */}
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, '#top')}
            aria-label="SOO Coffee & Pickleball Home"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              flexShrink: 0,
            }}
          >
            <img
              src="./images/soo-logo.png"
              alt="SOO Coffee & Pickleball"
              style={{
                height: scrolled ? '32px' : '38px',
                width: 'auto',
                objectFit: 'contain',
                transition: 'height 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="desktop-nav"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '2.1rem',
            }}
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="overline link-underline"
                style={{
                  color: 'var(--espresso)',
                  fontSize: '12px',
                  fontWeight: 600,
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right CTA & Mobile Trigger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <a
              href={VENUE.playo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary desktop-cta"
              style={{ minHeight: '42px', padding: '0 1.25rem', fontSize: '12px' }}
            >
              <span>Book a Court</span>
              <ArrowUpRight size={14} strokeWidth={2.2} />
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '999px',
                border: '1px solid var(--rule-strong)',
                display: 'none',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(247, 244, 239, 0.72)',
              }}
            >
              <Menu size={19} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 80,
              backgroundColor: 'var(--espresso)',
              color: 'var(--oat)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '1.5rem var(--gutter) 2.5rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span
                className="font-serif"
                style={{ fontSize: '28px', letterSpacing: '0.06em', color: 'var(--oat)' }}
              >
                SOO
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '999px',
                  border: '1px solid rgba(247,244,239,0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--oat)',
                }}
              >
                <X size={20} />
              </button>
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + idx * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="font-serif"
                  style={{
                    fontSize: 'clamp(2.4rem, 11vw, 3.6rem)',
                    lineHeight: 1.08,
                    color: 'var(--oat)',
                    borderBottom: '1px solid rgba(247,244,239,0.12)',
                    paddingBlock: '0.55rem',
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>{item.label}</span>
                  <span className="overline" style={{ color: 'var(--sage-tint)', fontSize: '11px' }}>
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <a
                href={VENUE.playo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ width: '100%' }}
              >
                <span>Book Pickleball on Playo</span>
                <ArrowUpRight size={15} />
              </a>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '13px',
                  color: 'rgba(247,244,239,0.72)',
                }}
              >
                <span>Café · {VENUE.cafeHoursShort}</span>
                <span>Courts · {VENUE.courtHoursShort}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav, .desktop-cta { display: none !important; }
          .mobile-menu-btn { display: inline-flex !important; }
        }
      `}</style>
    </>
  )
}
