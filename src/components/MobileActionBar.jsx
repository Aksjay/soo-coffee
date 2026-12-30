import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Coffee, Phone } from 'lucide-react'
import { VENUE } from '../data/sooData'

export default function MobileActionBar({ onNavigate }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let footerInView = false
    const update = () => setVisible(window.scrollY > 360 && !footerInView)

    const footerEl = document.querySelector('footer')
    let observer
    if (footerEl && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          footerInView = entries[0]?.isIntersecting ?? false
          update()
        },
        { threshold: 0.08 }
      )
      observer.observe(footerEl)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      window.removeEventListener('scroll', update)
      if (observer) observer.disconnect()
    }
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="mobile-sticky-bar"
          style={{
            position: 'fixed',
            bottom: '0.85rem',
            left: '0.85rem',
            right: '0.85rem',
            zIndex: 55,
            backgroundColor: 'rgba(35, 27, 21, 0.92)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid rgba(247, 244, 239, 0.14)',
            borderRadius: '999px',
            padding: '0.4rem',
            display: 'none',
            gridTemplateColumns: '1fr 1fr 1.25fr',
            gap: '0.35rem',
            boxShadow: '0 18px 40px -12px rgba(0,0,0,0.5)',
          }}
        >
          <button
            type="button"
            onClick={() => onNavigate('#menu')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.35rem',
              minHeight: '42px',
              borderRadius: '999px',
              color: 'var(--oat)',
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
            }}
          >
            <Coffee size={14} />
            <span>Menu</span>
          </button>

          <a
            href={VENUE.phonePrimaryHref}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.35rem',
              minHeight: '42px',
              borderRadius: '999px',
              color: 'var(--oat)',
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              borderLeft: '1px solid rgba(247,244,239,0.14)',
            }}
          >
            <Phone size={14} />
            <span>Call</span>
          </a>

          <a
            href={VENUE.playo}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.3rem',
              minHeight: '42px',
              borderRadius: '999px',
              backgroundColor: 'var(--sage)',
              color: '#FFFFFF',
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
            }}
          >
            <span>Book Court</span>
            <ArrowUpRight size={14} />
          </a>
        </motion.div>
      )}

      <style>{`
        @media (max-width: 767px) {
          .mobile-sticky-bar {
            display: grid !important;
          }
        }
      `}</style>
    </AnimatePresence>
  )
}
