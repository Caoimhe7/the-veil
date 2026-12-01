# THE VEIL — Full Project Change Document

**Project:** theveilrepository  
**Audience:** Junior developers  
**Purpose:** Explain every meaningful change made during the recent development session — what changed, why, and how it works.  
**Date:** 1 December 2026

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [How to Read This Document](#2-how-to-read-this-document)
3. [Homepage Celestial Redesign](#3-homepage-celestial-redesign)
4. [Navbar Fixes and Global Navigation](#4-navbar-fixes-and-global-navigation)
5. [Menus Page Upgrade](#5-menus-page-upgrade)
6. [Our Story Page Redesign](#6-our-story-page-redesign)
7. [Login Page and Authentication Backend](#7-login-page-and-authentication-backend)
8. [File-by-File Change Map](#8-file-by-file-change-map)
9. [Architecture After Changes](#9-architecture-after-changes)
10. [How to Run the Project](#10-how-to-run-the-project)
11. [Junior Developer Lessons](#11-junior-developer-lessons)
12. [What Was Intentionally Left Out](#12-what-was-intentionally-left-out)

---

## 1. Project Overview

THE VEIL is a celestial cocktail bar website. The brand identity uses:

- Deep navy backgrounds (`#0B1020`)
- Gold accents (`#C9A96B`, `#9C804D`)
- Soft lavender/silver text (`#C4C6D9`)
- Fonts: **Playfair Display** (headings/brand) and **Montserrat** (UI text)

Before this session, many pages were plain or incomplete:

- Homepage: simple logo + button on flat navy
- Navbar: only on the homepage
- Menus: text-only cards
- Our Story: plain text sections
- Login / Register: placeholder “testing page” headings
- Backend: bare Express server with no auth

---

## 2. How to Read This Document

Each major feature section includes:

- **Goal** — what the user asked for
- **Problem / starting point**
- **What we changed**
- **How it was done** (technical explanation)
- **Key files**

If you are new to React or Express, start with section 11 (Junior Developer Lessons), then revisit the feature sections.

---

## 3. Homepage Celestial Redesign

### Goal

Add celestial detail to the homepage so it feels like a night cocktail experience.

### Starting point

- `Home.jsx` only rendered `<Homepage />`
- `Homepage.jsx` contained Navbar + Heros
- `Heros.jsx` showed “THE VEIL”, tagline, and Book Now
- Background images already existed in `frontend/public/images/` but were unused

### What we changed

1. Used `the-veil-desktop-background.png` as a full-bleed homepage background
2. Added a dark gradient overlay for text readability
3. Added animated celestial details:
   - Twinkling stars
   - Soft drifting mist
   - A faint crescent moon
4. Added a gentle fade/rise animation for hero content
5. Loaded Playfair Display in `index.html` (it was used in CSS but not imported)

### How it was done

**Background layer (CSS)**  
`.homepage-container` now stacks:

1. A translucent navy gradient
2. The lounge/nightscape image underneath

**Atmosphere layer (React + CSS)**  
`Heros.jsx` includes a `CelestialSky` component:

- Absolutely positioned over the page (`inset: 0`)
- `pointer-events: none` so clicks still reach buttons/links
- Stars are small spans with staggered `animation-delay`
- Mist uses blurred radial gradients + slow translate animation
- Crescent moon is a CSS circle with an inset shadow

**Why this approach**  
No heavy animation library was needed. Pure CSS animations keep the page light and on-brand.

### Key files

- `frontend/src/components/Heros.jsx`
- `frontend/src/components/Homepage.jsx`
- `frontend/src/pages/Home.jsx`
- `frontend/src/App.css` (homepage + celestial sections)
- `frontend/index.html`

### Navbar visibility issue (related)

After celestial layers were added, the navbar looked missing.

**Cause:** absolute celestial overlay + weak stacking / `overflow: hidden`.

**Fix:**

- Raised `.homepage-header` z-index
- Removed `overflow: hidden` from `.homepage-container`
- Kept clipping only on `.celestial-sky`

---

## 4. Navbar Fixes and Global Navigation

### Goal

1. Restore visible navbar
2. Keep navbar on every webpage
3. Make navbar look less plain

### Starting point

Navbar lived only inside `Homepage.jsx`, so Menus / Our Story / Login etc. had no navigation.

### What we changed

#### A. Global navbar

Moved `<Navbar />` into `App.jsx` so it wraps all routes:

```text
BrowserRouter
  └── Navbar
  └── Routes (Home, Menus, Our Story, ...)
```

Removed Navbar from `Homepage.jsx` to avoid duplicates.

#### B. Visual redesign

Navbar now includes:

- Brand wordmark: **THE VEIL**
- Sub-label: Celestial Cocktails
- Soft navy gradient bar + gold bottom border
- Uppercase links with underline hover
- Book Now styled as an outlined gold CTA pill
- Mobile overlay with brand title
- Mobile links close the menu on click

### How it was done

- Structure: `.navbar-inner` flex layout (brand left, links right)
- Hover underlines use `::after` pseudo-elements + `scaleX`
- Book Now disables the underline pseudo-element and uses border fill on hover
- Scoped list styles under `.homepage-header` so global `ul` styles do not break other pages

### Key files

- `frontend/src/App.jsx`
- `frontend/src/components/Navbar.jsx`
- `frontend/src/components/Homepage.jsx`
- `frontend/src/App.css` (navbar section)

---

## 5. Menus Page Upgrade

### Goal

Make the menus page feel like a real cocktail bar menu (photos + cleaner layout), and make wine/beer/spirits headings clearly group drinks underneath.

### Starting point

`Cocktails.jsx` was mostly bordered text cards with raw text + `<br />` tags. Prices used dotted leaders typed manually in content.

### What we changed

1. Added a Menus hero (eyebrow, title, intro, ornament line)
2. Added two featured cocktail photos:
   - `cocktail-blue-veil.jpg`
   - `cocktail-espresso-martini.jpg`
3. Introduced a reusable `MenuItem` component:

```jsx
<MenuItem name="..." price="..." description="..." />
```

4. Restructured Wine / Champagne / Beer / Spirits into clear groups:
   - Champagne & Wine
   - Beer & Cider
   - Spirits · 25ml
5. Fixed cramped intro text spacing (wider max-width, higher line-height, letter-spacing)

### About `menu-ornament`

```jsx
<div className="menu-ornament" aria-hidden="true" />
```

This is a decorative gold line under the hero.  
`aria-hidden="true"` tells assistive technology to ignore it because it is visual-only.

### How it was done

- `MenuItem` renders a flex row: name + dotted leader + price, then description
- `.drink-group-heading` uses uppercase Montserrat + bottom border so subsection titles stand out
- Cards kept the existing gold border language, with slightly richer padding/background

### Key files

- `frontend/src/components/Cocktails.jsx`
- `frontend/src/pages/Menus.jsx`
- `frontend/src/App.css` (menus section)
- `frontend/public/images/cocktail-blue-veil.jpg`
- `frontend/public/images/cocktail-espresso-martini.jpg`

---

## 6. Our Story Page Redesign

### Goal

Make Our Story look better and help customers understand the celestial theme.

### Starting point

Three short text sections with little visual hierarchy and no imagery.

### What we changed

1. Hero matching site pattern (THE VEIL / Our Story / intro)
2. Atmosphere image using the lounge nightscape
3. Stronger theme-focused copy (nightfall, soft gold light, crafted pours)
4. Three pillars:
   - Atmosphere
   - Craft
   - Moments
5. Call-to-action:
   - Book a Table
   - Explore the Menu

### How it was done

- Content rewritten in `OurStory.jsx` component
- Layout/CSS added under “OUR STORY PAGE DESIGN” in `App.css`
- Pillars are a 3-column grid on desktop, stacked on mobile
- CTA reuses button language consistent with Book Now / navbar

### Key files

- `frontend/src/components/OurStory.jsx`
- `frontend/src/pages/OurStory.jsx`
- `frontend/src/App.css`

---

## 7. Login Page and Authentication Backend

### Goal

Build a real login page **and** working auth (not UI-only).

### Starting point

- Login/Register pages were placeholders
- Backend had Express + `pg`/`cors`/`dotenv` installed, but no auth routes

### Approach chosen

Email + password authentication with:

- PostgreSQL users table
- bcrypt password hashing
- JWT tokens
- Frontend localStorage session helpers

Register was included because login is useless without account creation.

### Backend changes

#### New / updated files

- `backend/app.js` — loads dotenv, CORS, JSON body parsing, mounts auth routes
- `backend/db.js` — PostgreSQL pool wrapper
- `backend/schema.sql` — creates `users` table
- `backend/routes/auth.js` — register + login endpoints
- `backend/.env.example` — env template
- `backend/README.md` — setup instructions
- `backend/package.json` — scripts + auth dependencies

#### Endpoints

| Method | Path | Purpose |
|--------|------|---------|
| POST | `/api/auth/register` | Create account, return JWT + user |
| POST | `/api/auth/login` | Verify credentials, return JWT + user |

#### Security basics implemented

- Passwords stored as hashes (never plain text)
- Email normalized to lowercase
- Validation for missing fields / short passwords / duplicate email
- Generic invalid-login message (does not reveal whether email exists)

### Frontend changes

- `frontend/src/pages/Login.jsx` — themed form, error states, calls login API
- `frontend/src/pages/Register.jsx` — email/password/confirm, calls register API
- `frontend/src/lib/auth.js` — `getToken`, `getUser`, `setSession`, `clearSession`
- `frontend/vite.config.js` — proxies `/api` to `http://localhost:3000`
- Auth styles appended in `App.css`

### Auth flow (simple)

```text
Register/Login form
   → fetch('/api/auth/...')
   → backend validates + DB lookup/insert
   → returns { token, user }
   → frontend stores session in localStorage
   → navigate to Home
```

### Key files

- `backend/app.js`
- `backend/db.js`
- `backend/schema.sql`
- `backend/routes/auth.js`
- `backend/.env.example`
- `backend/README.md`
- `frontend/src/pages/Login.jsx`
- `frontend/src/pages/Register.jsx`
- `frontend/src/lib/auth.js`
- `frontend/vite.config.js`

---

## 8. File-by-File Change Map

### Frontend

| File | Change summary |
|------|----------------|
| `src/App.jsx` | Global Navbar; cleaned route shell |
| `src/App.css` | Celestial home, navbar, menus, our story, auth styles |
| `src/index.html` (via `frontend/index.html`) | Added Playfair Display font import |
| `src/pages/Home.jsx` | Simplified wrapper |
| `src/pages/Menus.jsx` | Cleaned wrapper |
| `src/pages/OurStory.jsx` | Cleaned wrapper |
| `src/pages/Login.jsx` | Full login UI + API integration |
| `src/pages/Register.jsx` | Full register UI + API integration |
| `src/components/Homepage.jsx` | Removed local Navbar; hero only |
| `src/components/Heros.jsx` | Celestial sky + shared hero content |
| `src/components/Navbar.jsx` | Brand bar, CTA, mobile polish |
| `src/components/Cocktails.jsx` | Hero, photos, MenuItem, drink groups |
| `src/components/OurStory.jsx` | Theme narrative, image, pillars, CTA |
| `src/lib/auth.js` | Session helpers (new) |
| `vite.config.js` | `/api` proxy |
| `public/images/cocktail-*.jpg` | Featured cocktail images (new) |

### Backend

| File | Change summary |
|------|----------------|
| `app.js` | CORS, JSON, dotenv, auth mount |
| `db.js` | Postgres pool (new) |
| `schema.sql` | Users table (new) |
| `routes/auth.js` | Register/login (new) |
| `.env.example` | Env template (new) |
| `README.md` | Setup guide (new) |
| `package.json` | start/dev scripts + bcrypt/jwt/nodemon |

### Repo hygiene

| File | Change summary |
|------|----------------|
| `.gitignore` | Ignore `.env` / secrets |

---

## 9. Architecture After Changes

```text
frontend (Vite + React Router)
├── Navbar (global)
├── Pages/Components (Home, Menus, Our Story, Book Now, Auth)
└── fetch('/api/...')  ──proxy──►  backend :3000
                                      ├── Express app
                                      ├── /api/auth/register
                                      ├── /api/auth/login
                                      └── PostgreSQL (users)
```

### Design system consistency

Across Menus, Our Story, and Auth pages you will notice the same pattern:

1. Eyebrow (`THE VEIL`)
2. Large gold serif title
3. Soft intro sentence
4. Thin gold ornament line
5. Content below

This repetition is intentional. It makes the site feel like one brand.

---

## 10. How to Run the Project

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend + Auth

1. Create a PostgreSQL database
2. Copy `backend/.env.example` to `backend/.env`
3. Set `DATABASE_URL`, `JWT_SECRET`, and `CORS_ORIGIN`
4. Apply schema:

```bash
psql "$DATABASE_URL" -f schema.sql
```

5. Start API:

```bash
cd backend
npm install
npm run dev
```

6. Open the frontend, go to `/register`, create an account, then use `/login`

---

## 11. Junior Developer Lessons

### 1) Pages vs components

- **Page** (`pages/Menus.jsx`): route-level wrapper
- **Component** (`components/Cocktails.jsx`): actual UI/content

Keeping pages thin makes routing easy to understand.

### 2) Global layout belongs in App

If every page needs a navbar, put it in `App.jsx` once. Do not copy-paste it into each page.

### 3) Stacking contexts matter

`position: absolute` layers can cover siblings. Use `z-index` carefully and avoid unnecessary `overflow: hidden` on parents.

### 4) Reusable pieces reduce bugs

`MenuItem` replaced messy repeated text/`<br />` markup. One component = one consistent layout.

### 5) Accessibility is part of polish

`aria-hidden="true"` on decorative ornaments prevents screen readers from announcing useless empty elements.

### 6) Auth is more than a form

A login form alone is not authentication. You need:

1. Secure password storage
2. Credential verification
3. A token/session strategy
4. Frontend storage + later route protection (future work)

### 7) Environment secrets stay out of git

`.env` is gitignored. Commit `.env.example` only.

---

## 12. What Was Intentionally Left Out

These were not completed in this session:

- Password reset / “forgot password”
- OAuth (Google etc.)
- Protected routes (pages that require login)
- Navbar state change after login (show email / Log out)
- Contact page redesign (still a stub)
- Full reservation form backend wiring

Those are natural next steps.

---

## Closing Summary

This session transformed THE VEIL from a mostly static shell into a more branded multi-page experience:

- Celestial homepage atmosphere
- Persistent, styled navigation
- Richer cocktail menu presentation
- Theme-focused Our Story narrative
- Working email/password authentication with JWT + PostgreSQL

If you are studying the codebase as a junior developer, start with:

1. `App.jsx` (routing + global nav)
2. `Heros.jsx` (UI composition)
3. `Cocktails.jsx` (`MenuItem` pattern)
4. `backend/routes/auth.js` + `frontend/src/pages/Login.jsx` (full-stack request cycle)

---

*End of document.*
