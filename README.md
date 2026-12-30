# SOO Coffee & Pickleball

Editorial website for **SOO Coffee & Pickleball** — specialty coffee, matcha bar, all-day dining, and outdoor pickleball courts on Road No. 66, Jubilee Hills, Hyderabad.

## Features
- **Design System:** Warm Oat Milk (`#F7F4EF`), Raw Linen (`#EAE3D5`), Roasted Espresso (`#231B15`), Matcha Sage (`#4A6B53`), and lifted dark-mode sage (`#8EB398`).
- **Typography:** `Instrument Serif` (display headings) paired with `Plus Jakarta Sans` (body, UI, and overlines).
- **Motion & Interaction:** Lenis inertial smooth scrolling, Framer Motion scroll-linked parallax, shared-layout menu tab springs, dish detail modals, gallery lightbox (`role="dialog"`), and mobile fullscreen drawer.
- **Interactive Menu:** 35 real menu selections across 6 categories with Vegetarian / Non-Veg filtering, instant search, and honest pricing guide (`Avg. ₹800 for two · Coffees ₹250–₹300`).
- **Pickleball Club Banner:** Inverted dark Espresso showcase featuring SOO's outdoor terracotta courts, live IST (`Asia/Kolkata`) open/closed status, and direct Playo booking links.
- **SEO Ready:** Complete Open Graph, Twitter, geo metadata, `robots.txt`, `sitemap.xml`, and dual JSON-LD (`CafeOrCoffeeShop` + `SportsActivityLocation`).

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Preview

```bash
npm run build
npm run preview
```

## Swapping Real Photos & Menu Prices
- Replace images in `public/images/` using the same filenames (`pistachio-matcha.jpg`, `cranberry-espresso.jpg`, `xacuti-croissant.jpg`, `thecha-hummus.jpg`, `birria-tacos.jpg`, `mango-sticky-rice.jpg`).
- Update item-by-item pricing or tags in `src/data/sooData.js`.
