import React, { useMemo, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Phone, Search, X, Sparkles } from 'lucide-react'
import { MENU_CATEGORIES, MENU_ITEMS, VENUE } from '../data/sooData'

const EASE = [0.22, 1, 0.36, 1]

export default function MenuSection() {
  const [activeCat, setActiveCat] = useState('all')
  const [dietFilter, setDietFilter] = useState('all') // 'all' | 'veg' | 'nonveg'
  const [query, setQuery] = useState('')
  const [selectedDish, setSelectedDish] = useState(null)

  const featuredItems = useMemo(
    () => MENU_ITEMS.filter((item) => Boolean(item.image)),
    []
  )

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase()
    return MENU_ITEMS.filter((item) => {
      const catOk = activeCat === 'all' || item.category === activeCat
      const dietOk = dietFilter === 'all' || item.diet === dietFilter
      const queryOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      return catOk && dietOk && queryOk
    })
  }, [activeCat, dietFilter, query])

  const groupedByCategory = useMemo(() => {
    if (activeCat !== 'all') {
      const meta = MENU_CATEGORIES.find((c) => c.id === activeCat)
      return meta ? [{ ...meta, items: filteredItems }] : []
    }
    return MENU_CATEGORIES.filter((c) => c.id !== 'all')
      .map((cat) => ({
        ...cat,
        items: filteredItems.filter((item) => item.category === cat.id),
      }))
      .filter((group) => group.items.length > 0)
  }, [activeCat, filteredItems])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedDish(null)
    }
    if (selectedDish) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onKey)
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [selectedDish])

  return (
    <section
      id="menu"
      style={{
        backgroundColor: 'var(--oat)',
        paddingBlock: 'clamp(4.5rem, 9vw, 8rem)',
        position: 'relative',
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div
          className="menu-header-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 0.8fr)',
            gap: 'clamp(1.25rem, 3vw, 3rem)',
            alignItems: 'end',
            marginBottom: 'clamp(2.25rem, 4.5vw, 3.5rem)',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: EASE }}
          >
            <span
              className="overline"
              style={{ color: 'var(--sage)', display: 'block', marginBottom: '0.85rem' }}
            >
              The All-Day Menu · Coffee, Matcha &amp; Kitchen
            </span>
            <h2 className="h2-section" style={{ color: 'var(--espresso)' }}>
              Crafted for slow sips &amp; post-game appetites.
            </h2>
          </motion.div>

          {/* Honest pricing overview pill block (zero fake per-item prices) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.1, ease: EASE }}
            style={{
              backgroundColor: 'var(--linen)',
              borderRadius: '14px',
              padding: '1.15rem 1.35rem',
              border: '1px solid var(--rule)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.45rem',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                flexWrap: 'wrap',
              }}
            >
              <span className="overline" style={{ color: 'var(--espresso)', fontSize: '12px' }}>
                {VENUE.avgCost}
              </span>
              <span
                style={{
                  fontSize: '12px',
                  fontWeight: 600,
                  color: 'var(--sage)',
                  backgroundColor: 'var(--oat)',
                  padding: '0.2rem 0.65rem',
                  borderRadius: '999px',
                  border: '1px solid var(--rule)',
                }}
              >
                {VENUE.coffeePriceGuide}
              </span>
            </div>
            <p style={{ fontSize: '13.5px', color: 'var(--espresso-soft)', lineHeight: 1.5 }}>
              Full item-by-item pricing is served in-store. Ask about vegan, gluten-free, or
              oat milk swaps directly with the bar at{' '}
              <a
                href={VENUE.phonePrimaryHref}
                style={{ color: 'var(--espresso)', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '3px' }}
              >
                {VENUE.phonePrimary}
              </a>
              .
            </p>
          </motion.div>
        </div>

        {/* Visual Signature Highlights Carousel / Grid */}
        <div style={{ marginBottom: 'clamp(2.75rem, 5vw, 4.25rem)' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1.15rem',
              gap: '1rem',
            }}
          >
            <span
              className="overline"
              style={{
                color: 'var(--espresso-soft)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
              }}
            >
              <Sparkles size={14} style={{ color: 'var(--sage)' }} />
              <span>House Signatures</span>
            </span>
            <span style={{ fontSize: '13px', color: 'var(--espresso-muted)' }}>
              Tap any plate to inspect notes
            </span>
          </div>

          <div className="signature-grid">
            {featuredItems.map((item, idx) => (
              <motion.button
                type="button"
                key={item.id}
                onClick={() => setSelectedDish(item)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: idx * 0.06, ease: EASE }}
                whileHover={{ y: -4 }}
                className="signature-card"
                style={{
                  textAlign: 'left',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  backgroundColor: 'var(--linen)',
                  border: '1px solid var(--rule)',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'box-shadow 0.35s ease, border-color 0.35s ease',
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    aspectRatio: '4 / 3',
                    overflow: 'hidden',
                    width: '100%',
                    backgroundColor: 'var(--linen-deep)',
                  }}
                >
                  <img
                    src={item.image}
                    alt={`${item.name} at SOO Coffee & Pickleball`}
                    loading="lazy"
                    className="sig-img"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      top: '0.75rem',
                      left: '0.75rem',
                      backgroundColor: 'rgba(247, 244, 239, 0.92)',
                      backdropFilter: 'blur(8px)',
                      padding: '0.28rem 0.62rem',
                      borderRadius: '999px',
                      fontSize: '11px',
                      fontWeight: 600,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      color: 'var(--espresso)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                    }}
                  >
                    <span
                      className={`diet-mark ${item.diet === 'veg' ? 'diet-veg' : 'diet-nonveg'}`}
                      style={{ width: '12px', height: '12px' }}
                    />
                    {item.tags[0]}
                  </span>
                </div>

                <div
                  style={{
                    padding: '1.1rem 1.15rem 1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.35rem',
                    flexGrow: 1,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '0.5rem' }}>
                    <h3 className="h3-menu" style={{ color: 'var(--espresso)', fontSize: '17px' }}>
                      {item.name}
                    </h3>
                    <ArrowUpRight size={15} style={{ color: 'var(--espresso-muted)', flexShrink: 0 }} />
                  </div>
                  <p
                    className="body-editorial"
                    style={{
                      fontSize: '14px',
                      lineHeight: 1.5,
                      color: 'var(--espresso-soft)',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {item.description}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Sticky Editorial Filter Bar */}
        <div
          className="menu-controls-wrap"
          style={{
            position: 'sticky',
            top: '62px',
            zIndex: 35,
            backgroundColor: 'rgba(247, 244, 239, 0.92)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            borderTop: '1px solid var(--rule)',
            borderBottom: '1px solid var(--rule)',
            paddingBlock: '0.9rem',
            marginBottom: '2.25rem',
          }}
        >
          {/* Category Tabs with shared layoutId spring indicator */}
          <div className="tabs-fade-wrap">
            <div
              className="no-scrollbar"
              role="tablist"
              aria-label="Menu categories"
              style={{
                display: 'flex',
                gap: '0.3rem',
                overflowX: 'auto',
                paddingBottom: '0.65rem',
                paddingRight: '2.25rem',
                alignItems: 'center',
              }}
            >
              {MENU_CATEGORIES.map((cat) => {
                const active = activeCat === cat.id
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCat(cat.id)}
                    style={{
                      position: 'relative',
                      padding: '0.5rem 0.92rem',
                      borderRadius: '999px',
                      fontSize: '12px',
                      fontWeight: 600,
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase',
                      whiteSpace: 'nowrap',
                      color: active ? '#FFFFFF' : 'var(--espresso-soft)',
                      transition: 'color 0.25s ease',
                    }}
                  >
                    {active && (
                      <motion.span
                        layoutId="menu-cat-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        style={{
                          position: 'absolute',
                          inset: 0,
                          borderRadius: '999px',
                          backgroundColor: 'var(--espresso)',
                          zIndex: -1,
                        }}
                      />
                    )}
                    {cat.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Dietary Filter & Search Row */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
            }}
          >
            <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center', flexWrap: 'wrap' }}>
              {[
                { id: 'all', label: 'All Dishes' },
                { id: 'veg', label: 'Vegetarian' },
                { id: 'nonveg', label: 'Non-Veg' },
              ].map((opt) => {
                const isSelected = dietFilter === opt.id
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDietFilter(opt.id)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      padding: '0.38rem 0.85rem',
                      borderRadius: '999px',
                      fontSize: '12.5px',
                      fontWeight: 600,
                      border: `1px solid ${isSelected ? 'var(--sage)' : 'var(--rule-strong)'}`,
                      backgroundColor: isSelected ? 'var(--sage)' : 'transparent',
                      color: isSelected ? '#FFFFFF' : 'var(--espresso)',
                      transition: 'all 0.22s ease',
                    }}
                  >
                    {opt.id !== 'all' && (
                      <span
                        className={`diet-mark ${opt.id === 'veg' ? 'diet-veg' : 'diet-nonveg'}`}
                        style={{
                          width: '12px',
                          height: '12px',
                          color: isSelected ? '#FFFFFF' : opt.id === 'veg' ? 'var(--sage)' : 'var(--terracotta)',
                        }}
                      />
                    )}
                    {opt.label}
                  </button>
                )
              })}
              <span style={{ fontSize: '12.5px', color: 'var(--espresso-muted)', marginLeft: '0.35rem' }}>
                {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}
              </span>
            </div>

            {/* Clean Search Input */}
            <div style={{ position: 'relative', minWidth: '210px', flex: '0 1 280px' }}>
              <Search
                size={15}
                style={{
                  position: 'absolute',
                  left: '0.85rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--espresso-muted)',
                  pointerEvents: 'none',
                }}
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search coffee, dishes..."
                aria-label="Search menu items"
                style={{
                  width: '100%',
                  padding: '0.5rem 2.2rem 0.5rem 2.35rem',
                  borderRadius: '999px',
                  border: '1px solid var(--rule-strong)',
                  backgroundColor: 'var(--oat-elevated)',
                  fontSize: '13.5px',
                  color: 'var(--espresso)',
                  outline: 'none',
                }}
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  style={{
                    position: 'absolute',
                    right: '0.6rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--espresso-muted)',
                    padding: '0.2rem',
                  }}
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Full Linen-Print Two-Column Menu Catalog */}
        <AnimatePresence mode="wait">
          {groupedByCategory.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              style={{
                textAlign: 'center',
                paddingBlock: '4rem',
                backgroundColor: 'var(--linen)',
                borderRadius: '16px',
                border: '1px solid var(--rule)',
              }}
            >
              <p className="font-serif" style={{ fontSize: '28px', marginBottom: '0.5rem' }}>
                No dishes match &ldquo;{query}&rdquo;
              </p>
              <p style={{ color: 'var(--espresso-soft)', fontSize: '14.5px', marginBottom: '1.25rem' }}>
                Try another keyword or reset your dietary filter.
              </p>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setQuery('')
                  setDietFilter('all')
                  setActiveCat('all')
                }}
              >
                Reset Menu Filters
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={`${activeCat}-${dietFilter}-${query}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: EASE }}
              style={{ display: 'flex', flexDirection: 'column', gap: '3.25rem' }}
            >
              {groupedByCategory.map((group) => (
                <div key={group.id}>
                  {/* Category Header Rule */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      justifyContent: 'space-between',
                      paddingBottom: '0.8rem',
                      borderBottom: '1px solid var(--rule-strong)',
                      marginBottom: '0.5rem',
                    }}
                  >
                    <h3
                      className="font-serif"
                      style={{
                        fontSize: 'clamp(1.75rem, 2.6vw, 2.2rem)',
                        lineHeight: 1.15,
                        color: 'var(--espresso)',
                      }}
                    >
                      {group.label}
                    </h3>
                    <span className="overline" style={{ fontSize: '11px', color: 'var(--espresso-muted)' }}>
                      {group.items.length} {group.items.length === 1 ? 'selection' : 'selections'}
                    </span>
                  </div>

                  {/* Two-Column Crisp Editorial Item Rows */}
                  <div className="menu-items-grid">
                    {group.items.map((item) => (
                      <motion.button
                        type="button"
                        key={item.id}
                        onClick={() => setSelectedDish(item)}
                        whileHover={{ x: 4 }}
                        transition={{ duration: 0.25, ease: EASE }}
                        className="menu-row-btn"
                        style={{
                          textAlign: 'left',
                          paddingBlock: '1.25rem',
                          borderBottom: '1px solid var(--rule)',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.4rem',
                          width: '100%',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '0.75rem',
                            width: '100%',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', minWidth: 0 }}>
                            <span
                              className={`diet-mark ${item.diet === 'veg' ? 'diet-veg' : 'diet-nonveg'}`}
                              aria-label={item.diet === 'veg' ? 'Vegetarian' : 'Non-vegetarian'}
                            />
                            <h4 className="h3-menu" style={{ color: 'var(--espresso)' }}>
                              {item.name}
                            </h4>
                            {item.signature && (
                              <span
                                style={{
                                  fontSize: '10.5px',
                                  fontWeight: 700,
                                  textTransform: 'uppercase',
                                  letterSpacing: '0.07em',
                                  color: 'var(--sage)',
                                  backgroundColor: 'rgba(74, 107, 83, 0.1)',
                                  padding: '0.16rem 0.48rem',
                                  borderRadius: '4px',
                                  flexShrink: 0,
                                }}
                              >
                                House Pick
                              </span>
                            )}
                          </div>

                          {item.priceNote && (
                            <span
                              style={{
                                fontSize: '12.5px',
                                fontWeight: 500,
                                color: 'var(--espresso-muted)',
                                whiteSpace: 'nowrap',
                                flexShrink: 0,
                              }}
                            >
                              {item.priceNote}
                            </span>
                          )}
                        </div>

                        <p
                          className="body-editorial"
                          style={{
                            fontSize: '14.5px',
                            color: 'var(--espresso-soft)',
                            paddingLeft: '1.5rem',
                          }}
                        >
                          {item.description}
                        </p>

                        <div
                          style={{
                            paddingLeft: '1.5rem',
                            display: 'flex',
                            gap: '0.45rem',
                            flexWrap: 'wrap',
                            marginTop: '0.15rem',
                          }}
                        >
                          {item.tags.map((t) => (
                            <span
                              key={t}
                              style={{
                                fontSize: '11px',
                                color: 'var(--espresso-muted)',
                                backgroundColor: 'var(--linen)',
                                padding: '0.15rem 0.55rem',
                                borderRadius: '999px',
                              }}
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Menu Action Footer */}
        <div
          style={{
            marginTop: '3.25rem',
            padding: '1.5rem 1.75rem',
            borderRadius: '16px',
            backgroundColor: 'var(--linen)',
            border: '1px solid var(--rule)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <div>
            <p className="font-serif" style={{ fontSize: '24px', color: 'var(--espresso)', lineHeight: 1.2 }}>
              Planning a group brunch or allergen-specific order?
            </p>
            <p style={{ fontSize: '14px', color: 'var(--espresso-soft)', marginTop: '0.2rem' }}>
              Specific vegan, gluten-free, and alternative milk options are confirmed live by our team.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem' }}>
            <a href={VENUE.phonePrimaryHref} className="btn-primary" style={{ minHeight: '44px' }}>
              <Phone size={14} />
              <span>Call {VENUE.phonePrimary}</span>
            </a>
            <a
              href={VENUE.zomato}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ minHeight: '44px' }}
            >
              <span>View on Zomato</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>

      {/* Dish Detail Editorial Modal */}
      <AnimatePresence>
        {selectedDish && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedDish(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 95,
              backgroundColor: 'rgba(35, 27, 21, 0.72)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.25rem',
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedDish.name}
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 18 }}
              transition={{ duration: 0.35, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              style={{
                backgroundColor: 'var(--oat)',
                borderRadius: '20px',
                overflow: 'hidden',
                maxWidth: '560px',
                width: '100%',
                border: '1px solid var(--rule)',
                boxShadow: '0 36px 90px -20px rgba(0,0,0,0.45)',
                position: 'relative',
              }}
            >
              <button
                type="button"
                onClick={() => setSelectedDish(null)}
                aria-label="Close dish details"
                style={{
                  position: 'absolute',
                  top: '0.9rem',
                  right: '0.9rem',
                  zIndex: 2,
                  width: '38px',
                  height: '38px',
                  borderRadius: '999px',
                  backgroundColor: 'rgba(247, 244, 239, 0.92)',
                  border: '1px solid var(--rule)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--espresso)',
                }}
              >
                <X size={17} />
              </button>

              {selectedDish.image && (
                <div style={{ aspectRatio: '4 / 3', width: '100%', overflow: 'hidden', backgroundColor: 'var(--linen)' }}>
                  <img
                    src={selectedDish.image}
                    alt={selectedDish.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              )}

              <div style={{ padding: '1.65rem 1.75rem 1.9rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.5rem' }}>
                  <span className={`diet-mark ${selectedDish.diet === 'veg' ? 'diet-veg' : 'diet-nonveg'}`} />
                  <span className="overline" style={{ fontSize: '11px', color: 'var(--espresso-muted)' }}>
                    {selectedDish.diet === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'}
                    {selectedDish.priceNote ? ` · ${selectedDish.priceNote}` : ''}
                  </span>
                </div>

                <h3 className="font-serif" style={{ fontSize: '34px', lineHeight: 1.12, color: 'var(--espresso)', marginBottom: '0.65rem' }}>
                  {selectedDish.name}
                </h3>

                <p className="body-editorial" style={{ color: 'var(--espresso-soft)', marginBottom: '1.25rem' }}>
                  {selectedDish.description}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.4rem' }}>
                  {selectedDish.tags.map((t) => (
                    <span
                      key={t}
                      style={{
                        fontSize: '12px',
                        fontWeight: 500,
                        padding: '0.28rem 0.7rem',
                        borderRadius: '999px',
                        backgroundColor: 'var(--linen)',
                        color: 'var(--espresso)',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div
                  style={{
                    paddingTop: '1rem',
                    borderTop: '1px solid var(--rule)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.7rem',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span style={{ fontSize: '12.5px', color: 'var(--espresso-muted)' }}>
                    Confirm exact price &amp; allergens at the bar
                  </span>
                  <a href={VENUE.phonePrimaryHref} className="btn-primary" style={{ minHeight: '42px', padding: '0 1.25rem' }}>
                    <Phone size={14} />
                    <span>Call Café</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .signature-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1.25rem;
        }
        .signature-card:hover {
          box-shadow: 0 20px 44px -22px rgba(35, 27, 21, 0.25);
          border-color: var(--rule-strong);
        }
        .signature-card:hover .sig-img {
          transform: scale(1.055);
        }
        .menu-items-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          column-gap: clamp(2rem, 5vw, 4.5rem);
        }
        @media (max-width: 960px) {
          .menu-header-grid {
            grid-template-columns: 1fr !important;
          }
          .signature-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 720px) {
          .signature-grid {
            grid-template-columns: 1fr;
          }
          .menu-items-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  )
}
