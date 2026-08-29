# House of Tendulkar's — Restaurant Website

Premium static website for **House of Tendulkar's** (हाउस ऑफ तेंदुलकर'स),
a seafood / Maharashtrian / Malvani restaurant at Gharda Circle, Dombivli East.

## Preview locally

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

No build step and no dependencies — plain HTML + CSS + vanilla ES modules.

## Structure

```
index.html            all sections (hero, about, experience, signature,
                      menu tabs, gallery + lightbox, reviews, location,
                      reservation, footer, mobile action bar)
css/style.css         full design system (colors, type, components, responsive)
js/data.js            ★ central configuration — restaurant info, image paths,
                        menu data, gallery data, review themes. Edit this file.
js/main.js            navbar, mobile menu, reveals, form, actions wiring
js/menu.js            interactive menu tabs (from data)
js/gallery.js         masonry gallery + filters + lightbox (from data)
js/reviews.js         review-theme cards (from data)
assets/img/           the six real photographs (see below)
assets/icons/         favicon + apple touch icon
scripts/swap-images.sh   one-command restore of the real photographs
scripts/make-placeholders.sh  regenerate temporary branded placeholders
```

## Images — REAL photographs installed ✓

All six photographs live in `assets/img/`, web-optimized
(hero ≤1920px, interiors ≤1600px, quality ~82). Originals remain on the
repository's `main` branch.

| Photograph | Site asset | Used in |
|---|---|---|
| `house-of-tendulkar-s-…webp` | `assets/img/hero-seafood-spread.webp` | Hero, Signature, Gallery |
| `main.jpg` | `assets/img/main.jpg` | About (interior), Gallery |
| `main1.jpg` | `assets/img/main1.jpg` | Experience (ambience), Gallery |
| `images (1).jpeg` — official logo | `assets/img/logo.jpg` | Navbar, Footer, Gallery |
| `images (2).jpeg` — illuminated exterior | `assets/img/exterior-signboard.png` | Location, Gallery |
| `images.jpeg` — signature thali | `assets/img/signature-thali.png` | About accent, Signature, Gallery |

The favicon (`assets/icons/`) is derived directly from the official logo's
crab emblem.

If photographs ever need to be re-placed from a folder of originals:

```bash
bash scripts/swap-images.sh /path/to/folder --optimize
```

`scripts/make-placeholders.sh` regenerates temporary branded placeholders
but refuses to run while `assets/img/.real-images` exists (use `FORCE=1`
to override deliberately).

## Editing content

- **All restaurant facts** (name, phone, address, rating, links) → `js/data.js`
- **Menu items/categories** → `js/data.js → HOT.menu` (empty categories show
  “Menu details coming soon”; never invent dishes or prices)
- **Gallery / captions / categories** → `js/data.js → HOT.gallery`
- **Canonical URL & og:url domain** → search `TODO` in `index.html`

## Integrity notes

- Reservation form is a **request** only — no backend is connected and no
  instant confirmation is claimed.
- No invented history, owners, awards, opening hours, prices, ingredients,
  review names or quotations. Review section shows paraphrased themes only.
- Map shows a styled placeholder card (no fake live map). To embed a real
  Google Map later, replace `.map-card` in `index.html` with the embed iframe.
- JSON-LD `Restaurant` schema includes only verified information.
