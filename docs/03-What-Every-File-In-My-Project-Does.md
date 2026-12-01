# Learn Every File In The Repo — Complete Encyclopedia

**Goal:** Know what every application file is for, how it connects, and what “made the project” means end-to-end.

---

## 1. Repository structure

```text
theveilrepository/
├── README.md                 # Bitbucket starter readme (not app logic)
├── .gitignore                # ignores node_modules, dist, .env secrets
├── frontend/                 # React + Vite website
├── backend/                  # Express + PostgreSQL API
└── docs/                     # Learning PDFs/Markdown
```

---

## 2. Frontend files (complete)

### Root frontend config

#### `frontend/package.json`
Defines frontend dependencies and scripts:
- `react`, `react-dom`, `react-router-dom`
- scripts: `dev`, `build`, `lint`, `preview`

#### `frontend/package-lock.json`
Exact dependency versions lockfile. Do not edit by hand.

#### `frontend/vite.config.js`
Vite setup + React plugin + `/api` proxy to `http://localhost:3000`.

#### `frontend/eslint.config.js`
Lint rules for JS/JSX quality (React hooks + refresh rules).

#### `frontend/index.html`
HTML shell:
- font imports (Montserrat, Playfair Display)
- `<div id="root">`
- loads `/src/main.jsx`

#### `frontend/README.md`
Default Vite readme.

---

### Frontend source entry

#### `frontend/src/main.jsx`
App boot file:
1. imports global `index.css`
2. imports `App`
3. mounts React into `#root` with `StrictMode`

#### `frontend/src/index.css`
Default Vite/global base styles (root variables, body, headings defaults).  
Much of brand styling is overridden later by `App.css`.

#### `frontend/src/App.jsx`
App shell:
- `BrowserRouter`
- global `Navbar`
- all `Routes`

This is the traffic controller of the website.

#### `frontend/src/App.css`
Main brand stylesheet for almost every page:
- navbar
- homepage celestial
- menus
- our story
- book now
- auth
- contact
- footer

---

### Frontend pages (`src/pages`)

| File | Route | Role |
|------|-------|------|
| `Home.jsx` | `/` | Thin wrapper → `Homepage` |
| `Menus.jsx` | `/menus` | Renders `Cocktails` + `Footer` |
| `OurStory.jsx` | `/our-story` | Renders `OurStory` component + `Footer` |
| `BookNow.jsx` | `/reservations` | Thin wrapper → `Reservations` |
| `Login.jsx` | `/login` | Auth login form + API call |
| `Register.jsx` | `/register` | Auth register form + API call |
| `Contact.jsx` | `/contact` | UI-only contact form + details |

**Learning idea:** pages are route entry points. Heavy UI often lives in components.

---

### Frontend components (`src/components`)

#### `Navbar.jsx`
Global navigation:
- brand wordmark
- desktop links
- mobile hamburger + fullscreen menu
- Book Now CTA style

#### `Homepage.jsx`
Home shell:
- renders `Heros` only
- navbar removed from here because it is global in `App.jsx`

#### `Heros.jsx`
Homepage visual heart:
- `CelestialSky` (stars/mist/moon)
- desktop + mobile hero sections
- `HeroContent` (logo, tagline, Book Now button)

#### `Cocktails.jsx`
Menus page content:
- hero
- featured cocktail images
- category cards
- reusable `MenuItem`
- wine/beer/spirits groups
- small plates section

#### `OurStory.jsx`
Story content:
- hero
- atmosphere image
- narrative sections
- Atmosphere/Craft/Moments pillars
- CTA links

#### `Reservations.jsx`
Book Now UI form (fields only, no backend submit wiring yet).

#### `Footer.jsx`
Simple footer: `© THE VEIL 2026`.

---

### Frontend libs + assets

#### `frontend/src/lib/auth.js`
Session helpers:
- `getToken`
- `getUser`
- `setSession`
- `clearSession`

Uses `localStorage`.

#### `frontend/public/images/`
Static images:
- `the-veil-desktop-background.png` (homepage/our story atmosphere)
- `the-veil-desktop-photo.png`
- `the-veil-desktop-image.png`
- `cocktail-blue-veil.jpg`
- `cocktail-espresso-martini.jpg`

Images in `public/` are served from `/images/...`.

---

## 3. Backend files (complete)

#### `backend/package.json`
Backend dependencies/scripts:
- express, cors, dotenv, pg, bcryptjs, jsonwebtoken
- `start`, `dev`

#### `backend/package-lock.json`
Locked dependency tree.

#### `backend/app.js`
Server entry:
- load env
- cors + json middleware
- test routes
- mount `/api/auth`
- listen on PORT

#### `backend/db.js`
Postgres pool wrapper (`db.query`).

#### `backend/schema.sql`
Creates `users` table.

#### `backend/routes/auth.js`
Auth business logic:
- `POST /register`
- `POST /login`

#### `backend/.env.example`
Template for:
- `PORT`
- `DATABASE_URL`
- `JWT_SECRET`
- `CORS_ORIGIN`

#### `backend/.env` (local only)
Your real secrets. Gitignored.

#### `backend/README.md`
How to set up and run API/auth.

---

## 4. Docs files

All learning Markdown/PDF guides in `docs/`.  
They explain the project; they are not required to run the app.

---

## 5. End-to-end runtime path

### Frontend boot
```text
index.html
 → main.jsx
 → App.jsx
 → Navbar + matched Page
 → Page components
 → App.css styles
```

### Auth path
```text
Login/Register page
 → fetch /api/auth/...
 → Vite proxy
 → backend app.js
 → routes/auth.js
 → db.js
 → PostgreSQL users table
 → JWT response
 → localStorage session
```

### UI-only path examples
```text
Contact submit → local validation/success (no API)
Book Now form → currently display/form only (no API save)
```

---

## 6. What each major system “means”

- **Routing:** which URL shows which page
- **Components:** reusable UI building blocks
- **CSS classes:** visual design system
- **State:** changing data in forms/menus
- **API:** backend endpoints
- **Database:** permanent user storage
- **JWT:** signed proof of login

---

## 7. Coverage statement

This encyclopedia includes every first-party app/config file that defines THE VEIL behavior.

Intentionally light coverage:
- `node_modules/` (third-party libraries)
- lockfile internals
- generated build output (`dist/`)

Those are tooling artifacts, not your authored application design.

---

*Use the page-specific PDFs next for deep mastery of each feature.*
