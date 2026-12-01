# Learn Homepage Celestial Build

**Files:** `Home.jsx`, `Homepage.jsx`, `Heros.jsx`, homepage sections in `App.css`, images in `public/images`, fonts in `index.html`

---

## 1. Goal of the homepage

Make visitors immediately feel THE VEIL brand:
- dark celestial night atmosphere
- gold wordmark
- clear Book Now action

---

## 2. File chain

```text
Route `/`
 → pages/Home.jsx
 → components/Homepage.jsx
 → components/Heros.jsx
```

`Home.jsx` is intentionally tiny.  
Real visual work is in `Heros.jsx` + CSS.

---

## 3. What `Heros.jsx` does

### A) `CelestialSky`
Decorative layer:
- mist blobs
- crescent moon
- mapped star spans with staggered animation timing
- `aria-hidden="true"` because it is visual only

### B) `HeroContent`
Brand content:
- `THE VEIL`
- tagline
- Book Now button (`navigate("/reservations")`)

### C) Desktop + mobile sections
Two layout sections exist for responsiveness:
- `.homepage-desktop-container`
- `.mobile-homepage-version`

CSS shows/hides by screen width.

---

## 4. How the background was made

In `App.css`, `.homepage-container` uses:
1. navy gradient overlay
2. `url("/images/the-veil-desktop-background.png")`

Overlay keeps text readable on top of the image.

---

## 5. Animations used

- star twinkle (`celestial-twinkle`)
- mist drift (`celestial-drift`)
- moon opacity breathe (`celestial-moon-breathe`)
- hero content rise-in (`celestial-rise`)

These are pure CSS keyframes.

---

## 6. Font loading

`index.html` imports Playfair Display + Montserrat.  
Without that import, brand fonts would fall back to defaults.

---

## 7. Junior takeaways

- Keep route pages thin
- Put visual composition in components
- Absolute decorative layers need careful z-index
- Atmosphere can be CSS-first

---

*Next: Navbar guide*
