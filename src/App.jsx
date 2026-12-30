import React, { useEffect, useRef, useCallback } from 'react'
import Lenis from 'lenis'
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MarqueeTicker from './components/MarqueeTicker'
import StorySection from './components/StorySection'
import MenuSection from './components/MenuSection'
import PickleballBanner from './components/PickleballBanner'
import GallerySection from './components/GallerySection'
import VisitSection from './components/VisitSection'
import Footer from './components/Footer'
import MobileActionBar from './components/MobileActionBar'

export default function App() {
  const lenisRef = useRef(null)

  const { scrollYProgress } = useScroll()
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  })

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return undefined

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    })
    lenisRef.current = lenis

    let rafId
    const raf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const handleNavigate = useCallback((href) => {
    if (href === '#top') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.1 })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      return
    }
    const target = document.querySelector(href)
    if (!target) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64, duration: 1.15 })
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      {/* Subtle tactile paper grain overlay */}
      <div className="paper-grain" aria-hidden="true" />

      {/* Crisp scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '2.5px',
          backgroundColor: 'var(--sage)',
          transformOrigin: '0% 50%',
          scaleX: progressScale,
          zIndex: 70,
          pointerEvents: 'none',
        }}
      />

      <Navbar onNavigate={handleNavigate} />

      <main>
        <Hero onNavigate={handleNavigate} />
        <MarqueeTicker />
        <StorySection />
        <MenuSection />
        <PickleballBanner />
        <GallerySection />
        <VisitSection />
      </main>

      <Footer onNavigate={handleNavigate} />
      <MobileActionBar onNavigate={handleNavigate} />
    </MotionConfig>
  )
}
