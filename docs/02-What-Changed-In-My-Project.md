# THE VEIL — Project Changes Learning Guide

**For:** self-taught / junior developers  
**Goal:** understand what changed in the project, why it changed, and what each part means  
**Date:** December 2026

---

## 1. What this project is

THE VEIL is a celestial cocktail bar website built with:

- **Frontend:** React + Vite + React Router
- **Styling:** CSS in `App.css` (navy + gold brand theme)
- **Backend:** Express (Node.js)
- **Database:** PostgreSQL (for user accounts)

Brand colours you will see often:

- Navy background: `#0B1020`
- Gold text/accents: `#C9A96B` / `#9C804D`
- Soft silver text: `#C4C6D9`

---

## 2. The big story of the recent work

In one development session the site moved from “basic pages” to a more complete brand experience:

1. Homepage got a celestial atmosphere
2. Navbar became global and more polished
3. Menus page became a real cocktail-menu layout
4. Our Story explained the theme better
5. Login/Register became real auth with PostgreSQL
6. Contact page became a branded UI form

Think of it as: **design polish + shared layout + first real backend feature (auth).**

---

## 3. How the frontend is organised

### Pages vs components

- **Page** (`frontend/src/pages/...`): tied to a URL route
- **Component** (`frontend/src/components/...`): reusable UI pieces

Examples:

- `/menus` route → `pages/Menus.jsx` → renders `components/Cocktails.jsx`
- `/` route → `pages/Home.jsx` → renders `components/Homepage.jsx` → `Heros.jsx`

### Why this matters

Keeping pages thin helps you see routing clearly.  
Putting real UI in components keeps files focused.

---

## 4. Homepage celestial changes

### What you see

- Night lounge background image
- Twinkling stars / mist / crescent moon
- Logo, tagline, Book Now button

### What it means technically

- Background image is applied with CSS on `.homepage-container`
- A dark gradient overlay keeps gold text readable
- `CelestialSky` in `Heros.jsx` is an absolute decorative layer
- `pointer-events: none` means decorations do not block clicks
- Animations are CSS keyframes (no animation library)

### Key learning

Visual atmosphere can be done with **CSS + a few React elements**. You do not always need heavy frameworks.

---

## 5. Navbar changes

### Problem 1: navbar looked missing

Celestial layers used absolute positioning over the page.  
Stacking/`overflow` made the nav hard to see.

**Lesson:** when layers overlap, `position` + `z-index` + parent `overflow` matter.

### Problem 2: navbar only on homepage

Originally Navbar lived inside `Homepage.jsx`.

**Fix:** put `<Navbar />` in `App.jsx` so every route shares it.

**Lesson:** shared chrome (nav/footer) usually belongs in the app shell.

### Polish

- Brand wordmark on the left
- Gold border bar
- Hover underlines
- Book Now CTA style
- Mobile menu closes on link click

---

## 6. Menus page changes

### What improved

- Hero intro matching brand pattern
- Cocktail photos
- Clean drink rows via `MenuItem`
- Clear drink group headings (Wine, Beer & Cider, Spirits)

### Important line for juniors

```jsx
<div className="menu-ornament" aria-hidden="true" />
```

- Decorative gold line only
- `aria-hidden="true"` hides it from screen readers

**Lesson:** accessibility is part of good UI, not an extra.

### `MenuItem` lesson

Instead of repeating messy text and `<br />` tags, one component handles:

- name
- dotted leader
- price
- description

That is reusable design.

---

## 7. Our Story changes

### Goal

Help customers understand the celestial theme, not just read plain paragraphs.

### Structure used

1. Hero intro
2. Atmosphere image
3. Story sections
4. Pillars: Atmosphere / Craft / Moments
5. CTA to book or view menu

**Lesson:** content pages still need hierarchy and visual anchors.

---

## 8. Contact page (UI only)

### What it does

- Shows contact details
- Collects Name, Email, Subject, Message
- Validates in the browser
- Shows a local success message

### What it does NOT do

- Does not save to PostgreSQL
- Does not send email

**Lesson:** UI-only forms are useful for presentation/demo. Real message delivery needs backend later.

---

## 9. Auth (high level)

Login/Register are different from Contact:

- They talk to Express
- Express talks to PostgreSQL
- Passwords are hashed
- A JWT token is returned and stored in `localStorage`

Full deep dive is in the Auth + PostgreSQL learning PDF.

---

## 10. Suggested study order

If you are self-taught, open files in this order:

1. `frontend/src/App.jsx` — routes + global navbar
2. `frontend/src/components/Heros.jsx` — composition + celestial layer
3. `frontend/src/components/Cocktails.jsx` — `MenuItem` pattern
4. `frontend/src/pages/Contact.jsx` — form state in React
5. `frontend/src/pages/Login.jsx` — frontend talking to API
6. `backend/routes/auth.js` — backend logic
7. `backend/schema.sql` — database shape

---

## 11. Glossary

- **Route:** URL path mapped to a page component
- **Component:** reusable UI function/piece
- **Props:** data passed into a component
- **State:** data that can change and re-render UI
- **API:** backend endpoints your frontend calls
- **JWT:** signed token proving a user logged in
- **Hash:** one-way transformed password stored in DB
- **Proxy:** Vite forwards `/api` calls to Express during development

---

*End of Project Changes Learning Guide*
