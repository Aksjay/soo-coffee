import React from 'react'

const ITEMS = [
  'Specialty Espresso',
  'Jubilee Hills · Road No. 66',
  'Pistachio & Mango Matcha',
  'All-Day Comfort Dining',
  'Artisanal Croissants',
  '3 Outdoor Pickleball Courts',
  'Café 7 AM – 11 PM',
  'Courts 6 AM – 12 AM',
]

export default function MarqueeTicker() {
  const repeated = [...ITEMS, ...ITEMS]

  return (
    <div
      className="marquee-wrapper"
      aria-hidden="true"
      style={{
        backgroundColor: 'var(--linen)',
        borderTop: '1px solid var(--rule)',
        borderBottom: '1px solid var(--rule)',
        paddingBlock: '0.95rem',
        overflow: 'hidden',
      }}
    >
      <div className="marquee-track">
        {repeated.map((label, idx) => (
          <div
            key={idx}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '2.25rem',
              paddingRight: '2.25rem',
            }}
          >
            <span
              className="overline"
              style={{
                color: 'var(--espresso)',
                fontSize: '12px',
                letterSpacing: '0.12em',
                opacity: 0.85,
              }}
            >
              {label}
            </span>
            <span
              style={{
                width: '5px',
                height: '5px',
                borderRadius: '999px',
                backgroundColor: idx % 2 === 0 ? 'var(--sage)' : 'var(--terracotta)',
                opacity: 0.85,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
