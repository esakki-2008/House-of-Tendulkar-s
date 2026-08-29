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

## ⚠️ Image status — TEMPORARY PLACEHOLDERS

The six uploaded restaurant photographs did **not** reach the build sandbox,
so `assets/img/` currently contains **clearly-labelled branded placeholders**
at the exact aspect ratios of the real photos. No stock, AI-generated or
internet images are used anywhere.

To drop in the real photographs (no code changes needed):

```bash
bash scripts/swap-images.sh /path/to/folder-with-uploads --optimize
```

Recognised filenames:

| Uploaded file | Site asset |
|---|---|
| `house-of-tendulkar-s-dombivli-east-thane-sea-food-restaurants-1kojew1e6i(1).webp` | `assets/img/hero-seafood-spread.webp` (hero) |
| `main.jpg` | `assets/img/main.jpg` (about / interior) |
| `main1.jpg` | `assets/img/main1.jpg` (experience / ambience) |
| `images(1).jpeg` | `assets/img/logo.jpg` (official logo — navbar, footer, gallery) |
| `Screenshot 2026-08-29 161240(1).png` | `assets/img/exterior-signboard.png` (location) |
| `Screenshot 2026-08-29 161226(1).png` | `assets/img/signature-thali.png` (featured food) |

After swapping, also consider deriving the favicon from the real logo
(currently a neutral monogram stand-in).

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
