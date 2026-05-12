# Hide & Forge — Landing Page

A premium, production-ready landing page for a handcrafted leather-jacket brand. Structural
layout patterns are inspired by the competitor set you provided (TheJacketMaker, Prada,
Inland Leather, Thursday Boots, RevZilla, AllSaints, Buffalo Jackson, Overland, Alpinestars,
FC-Moto, RST, TrendyJacket, JacketArtisan) — all design, copy, colors and imagery are
original placeholders you can swap with your brand assets.

Closest visual reference: **thejacketmaker.com** (warm parchment palette, serif display
type, craftsmanship storytelling, Made-to-Measure block).

## Sections included

1. Marquee announcement bar (shipping / MTM / returns)
2. Sticky header with mega-menu (Men / Women), search, account, wishlist, cart
3. Full-bleed hero with rotating backgrounds + dual CTAs
4. Trust bar (shipping / custom fit / lifetime repair / secure)
5. Shop by Category (6-tile masonry grid, 2 tall)
6. Bestsellers product grid with filter tabs, hover image swap, quick-add, badges
7. Made-to-Measure promo banner (signature TheJacketMaker pattern)
8. Craftsmanship / heritage story (split layout with stats)
9. Editorial double-tile (Moto / Women)
10. 4-card customer reviews
11. Press logos row
12. UGC / Instagram 6-tile grid
13. Newsletter CTA (dark)
14. 5-column mega footer with social, payment icons, legal bar

## Preview locally

```bash
cd jacket-landing
python3 -m http.server 8080
# open http://localhost:8080
```

or simply open `index.html` in a browser.

## File structure

```
jacket-landing/
├── index.html
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   └── images/      (drop your brand imagery here and swap the Unsplash URLs)
└── README.md
```

## Drop into WordPress

### Option A — Fastest: "Custom HTML" block on a blank page template
1. Create a new Page, choose a **blank / full-width** template (Astra, Kadence, GeneratePress
   and most themes provide one).
2. Upload `assets/css/style.css` and `assets/js/main.js` to your theme (e.g., via FTP into
   `wp-content/themes/your-theme/` or use a plugin like *Simple Custom CSS & JS*).
3. Enqueue them, or paste the CSS into *Appearance → Customize → Additional CSS*.
4. Copy the `<body>` content of `index.html` into a **Custom HTML block** on the page.
5. Replace Unsplash image URLs with Media Library URLs.

### Option B — Convert to an Elementor / Bricks template
- Every section maps 1:1 to an Elementor Section: Hero, Category Grid (Image Box grid),
  Product Grid (Woo Products widget), MTM (Banner), Story (Image + Text), Reviews
  (Testimonials Carousel), UGC (Image Gallery), Newsletter (Form), Footer (Footer Builder).

### Option C — Turn it into a proper theme
- Break `index.html` into `header.php`, `footer.php`, `front-page.php`.
- Replace product cards with `WP_Query` / WooCommerce `[products]` loops.
- Replace newsletter form with Mailchimp / Klaviyo shortcode.

## Swap placeholder content

- **Logo**: `HIDE&FORGE` in `.header__logo` (2 places: header + footer)
- **Brand color**: `--accent: #8a3a1a` in `style.css` (oxblood). Change to match your brand.
- **Images**: all image URLs are `images.unsplash.com/...` — replace with your product shots.
- **Copy**: all text is original placeholder; tune for your voice.

## Notes on IP / compliance

- No HTML, CSS, images, fonts, logos or copy from any referenced competitor has been copied.
- Only the *layout archetypes* (hero → category → products → MTM → story → reviews → footer)
  common to modern leather-apparel ecommerce are replicated. This is standard, legal practice.
