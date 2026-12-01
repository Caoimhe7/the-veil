# THE VEIL — EVERYTHING A Junior Must Know

**Purpose of this document:**  
This is the complete study guide for THE VEIL. It explains **every important file**, **every major change**, **how PostgreSQL is used**, **how auth and reservations work**, and **what the code means in plain English** so you can understand the project and explain it to someone else.

**Audience:** self-taught junior developer  
**Project:** celestial cocktail bar website (React + Express + PostgreSQL)  
**Date:** December 2026

---

# PART A — How to use this guide

Read in this order if you are learning from scratch:

1. Part B — what the project is
2. Part C — how frontend and backend connect
3. Part D — every file encyclopedia
4. Part E — page-by-page frontend deep dive
5. Part F — backend + PostgreSQL deep dive
6. Part G — auth, account, reservations end-to-end
7. Part H — what changed and why
8. Part I — how to explain this project in an interview
9. Part J — run, test, prove it yourself
10. Part K — glossary + common junior questions

---

# PART B — What THE VEIL is

THE VEIL is a dark navy-and-gold cocktail bar website with:

- celestial homepage atmosphere
- cocktail menus with photos
- brand story page
- contact details page (UI by design)
- register / login
- book a table (saved to database when logged in)
- My Account (edit profile + view reservations)

## Brand system

| Token | Value | Meaning |
|-------|-------|---------|
| Background | `#0B1020` | deep navy night |
| Gold | `#C9A96B` | luxury accent |
| Dark gold | `#9C804D` | hover / depth |
| Soft text | `#C4C6D9` | readable body text |
| Heading font | Playfair Display | elegant brand voice |
| UI font | Montserrat | clean interface text |

## Tech stack

| Layer | Tools |
|------|--------|
| Frontend | React 19, Vite, React Router |
| Styling | CSS in `App.css` |
| Backend | Node.js, Express |
| Database | PostgreSQL |
| Auth | bcryptjs + JWT |

## Honest scope (important)

Contact is **UI/details only** by design.  
There is no contact-message inbox backend.

This project is a strong junior MVP / portfolio piece, not a full commercial restaurant platform.

---

# PART C — Big picture architecture

```text
BROWSER (React)
  forms, pages, navbar, localStorage session
        |
        |  fetch("/api/...")
        v
VITE DEV PROXY
  forwards /api → http://localhost:3000
        |
        v
EXPRESS API
  validates, hashes, creates JWT, runs SQL
        |
        v
POSTGRESQL
  stores users + reservations permanently
```

### Critical junior truth

React never talks to PostgreSQL directly.  
React talks to Express. Express talks to PostgreSQL.

---

# PART D — Every important file encyclopedia

## D1. Repository root

| File | Meaning |
|------|---------|
| `README.md` | Portfolio project presentation + how to run |
| `.gitignore` | Keeps secrets (`backend/.env`) and `node_modules` out of git |
| `docs/` | Learning guides (this file + older split guides) |

## D2. Frontend config

| File | Meaning |
|------|---------|
| `frontend/package.json` | Dependencies + scripts (`dev`, `build`) |
| `frontend/vite.config.js` | Vite + React plugin + `/api` proxy to backend |
| `frontend/index.html` | HTML shell, fonts, `#root` mount point |
| `frontend/eslint.config.js` | Code quality rules |

### What the Vite proxy means

When frontend code calls:

```js
fetch("/api/auth/login", ...)
```

Vite sends it to:

```text
http://localhost:3000/api/auth/login
```

So both servers must be running for auth/reservations.

## D3. Frontend source entry

### `frontend/src/main.jsx`

Starts React and mounts `<App />` into `#root`.

### `frontend/src/App.jsx`

Traffic controller:

- wraps app in `BrowserRouter`
- renders global `Navbar`
- maps URLs to pages:

| Path | Page |
|------|------|
| `/` | Home |
| `/menus` | Menus |
| `/our-story` | Our Story |
| `/reservations` | Book Now |
| `/login` | Login |
| `/register` | Register |
| `/contact` | Contact |
| `/account` | My Account |

### `frontend/src/App.css`

Main design system for almost every page (navbar, homepage, menus, story, auth, contact, account, reservations).

### `frontend/src/index.css`

Default Vite base styles. Brand look mostly comes from `App.css`.

## D4. Frontend pages

| File | Role |
|------|------|
| `pages/Home.jsx` | Thin wrapper → `Homepage` |
| `pages/Menus.jsx` | Menus page → `Cocktails` + `Footer` |
| `pages/OurStory.jsx` | Story page → `OurStory` + `Footer` |
| `pages/BookNow.jsx` | Reservations wrapper → `Reservations` |
| `pages/Login.jsx` | Login form + API call |
| `pages/Register.jsx` | Register form + API call |
| `pages/Contact.jsx` | Contact details + UI form (no DB save) |
| `pages/Account.jsx` | Edit profile + list my reservations |

**Junior pattern:** pages are route entry points. Heavy UI often lives in components.

## D5. Frontend components

| File | Role |
|------|------|
| `Navbar.jsx` | Global nav + auth-aware profile menu |
| `Homepage.jsx` | Home shell (`Heros`) |
| `Heros.jsx` | Celestial sky + logo + Book Now |
| `Cocktails.jsx` | Full menus content + `MenuItem` |
| `OurStory.jsx` | Brand narrative + pillars + CTAs |
| `Reservations.jsx` | Book Now form (saves via API when logged in) |
| `Footer.jsx` | Simple footer |

## D6. Frontend auth helpers

### `frontend/src/lib/auth.js`

| Function | Meaning |
|----------|---------|
| `getToken()` | Read JWT from localStorage |
| `getUser()` | Read user object from localStorage |
| `setSession({token,user})` | Save session + notify navbar |
| `clearSession()` | Log out |
| `authFetch(url, options)` | `fetch` that auto-adds `Authorization: Bearer ...` |
| `AUTH_CHANGE_EVENT` | Custom event so navbar updates immediately after login/logout |

## D7. Frontend images

In `frontend/public/images/`:

- homepage / story atmosphere images
- cocktail feature photos

Served as `/images/...`.

## D8. Backend files

| File | Role |
|------|------|
| `backend/app.js` | Express server entry |
| `backend/db.js` | PostgreSQL pool (`db.query`) |
| `backend/schema.sql` | Creates `users` + `reservations` tables |
| `backend/middleware/auth.js` | JWT protection (`requireAuth`) |
| `backend/routes/auth.js` | register, login, get/update profile |
| `backend/routes/reservations.js` | create booking + list mine |
| `backend/.env` | Local secrets (never commit) |
| `backend/.env.example` | Safe template for secrets |
| `backend/package.json` | Backend dependencies/scripts |
| `backend/README.md` | API setup notes |

---

# PART E — Frontend deep dive (page by page)

## E1. Homepage celestial redesign

### Goal
Make the first screen feel like a night celestial cocktail lounge.

### File chain

```text
/  → Home.jsx → Homepage.jsx → Heros.jsx + App.css
```

### What was changed

1. Full-bleed nightscape background image
2. Dark gradient overlay for readable text
3. Animated stars / mist / crescent moon (`CelestialSky`)
4. Hero fade/rise animation
5. Playfair Display loaded in `index.html`

### Key code idea

```jsx
<button onClick={() => navigate("/reservations")}>Book Now</button>
```

**Meaning:** client-side navigation to Book Now without classic full page reload.

### Bug that was fixed

Celestial overlay made navbar look missing.

**Cause:** stacking/overflow.  
**Fix:** higher navbar z-index + stop clipping the whole homepage container.

### How to explain it

> “I built a layered hero: background image, dark overlay, decorative celestial CSS animations, then brand content and CTA on top.”

---

## E2. Global navbar + account menu

### Goal

1. Navbar on every page
2. Less plain styling
3. Proper logged-in profile UX
4. Hide redundant homepage Book Now

### What changed

- Moved `<Navbar />` into `App.jsx` (global)
- Styled brand + links + gold Book Now pill
- Mobile hamburger overlay
- When logged in: account chip + dropdown
- Dropdown links: My Account, My Reservations, Log Out
- Hide Book Now when already on `/`

### Auth sync idea

```js
window.addEventListener(AUTH_CHANGE_EVENT, syncUser);
```

**Meaning:** after login/register/logout, navbar updates without refresh.

### How to explain it

> “The navbar is global. It reads the session from localStorage and switches between Login/Register and a profile menu. The profile menu is useful because it leads to account editing and reservation history.”

---

## E3. Menus page

### Goal
Make menus feel like a real bar menu.

### What changed

- Menus hero intro
- Featured cocktail photos
- Reusable `MenuItem` component
- Clear drink-group headings (Wine / Beer & Cider / Spirits)
- Cleaner card spacing

### Key pattern

```jsx
<MenuItem name="The Blue Veil" price="£12.00" description="..." />
```

**Meaning:** one reusable component keeps every drink row consistent.  
This is a core React junior skill: stop repeating markup.

### How to explain it

> “I refactored messy repeated drink text into a reusable MenuItem component and grouped drinks under clear section headings.”

---

## E4. Our Story

### Goal
Rewrite story into a branded narrative page.

### What it contains

- hero intro
- atmosphere image
- story sections
- Atmosphere / Craft / Moments pillars
- CTAs to book or view menus

### How to explain it

> “Our Story communicates brand identity with layout hierarchy, imagery, and clear calls to action.”

---

## E5. Contact (UI by design)

### Goal
Branded contact details page.

### What it does

- shows venue details
- shows a contact form UI + local success state

### What it does NOT do

- does not save messages to PostgreSQL
- does not email staff

This was intentional project scope, not a missing accident.

### How to explain it

> “Contact is a presentation page. Messaging backend was intentionally out of scope for this MVP.”

---

## E6. Login + Register pages

### What they do

1. Collect email/password
2. `POST` to `/api/auth/login` or `/api/auth/register`
3. On success: `setSession({ token, user })`
4. Navigate into the app as logged in

### Example request idea

```js
await fetch("/api/auth/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ email, password }),
});
```

### How to explain it

> “Auth forms talk to Express. Express checks PostgreSQL. If valid, we store a JWT session in the browser.”

---

## E7. Book Now (Reservations)

### What it does now

- Shows reservation form
- Requires login to save
- Uses `authFetch("/api/reservations", { method: "POST", ... })`
- On success: booking is stored in PostgreSQL
- User can later view it in My Account

### Why login is required

So each reservation is linked to `user_id`.  
That makes “My Reservations” possible.

### How to explain it

> “Book Now is not just a fake form. Logged-in bookings are saved in Postgres and listed on the account page.”

---

## E8. My Account

### Purpose of the account chip

Not decoration. It opens real account features.

### What Account page does

1. Redirects to login if no token
2. Loads profile via `GET /api/auth/me`
3. Loads bookings via `GET /api/reservations/mine`
4. Lets user edit first/last name, email, phone, optional password via `PATCH /api/auth/me`
5. Updates local session after successful save

### How to explain it

> “My Account closes the loop: users can manage profile details and see reservations they booked.”

---

# PART F — Backend + PostgreSQL deep dive

## F1. What the backend is for

The backend is an API server. It:

- receives HTTP requests
- validates data
- talks to PostgreSQL
- returns JSON

It does **not** render the visual website. React does that.

## F2. `app.js` meaning

```js
require("dotenv").config();
app.use(cors({ origin: corsOrigin }));
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/reservations", reservationRoutes);
```

| Line idea | Meaning |
|-----------|---------|
| `dotenv` | load secrets from `.env` |
| `cors` | allow frontend origin to call API |
| `express.json()` | parse JSON bodies into `req.body` |
| mount routers | group endpoints under `/api/auth` and `/api/reservations` |

## F3. Environment variables

From `.env.example` style config:

| Variable | Meaning |
|----------|---------|
| `PORT` | Express port (usually 3000) |
| `DATABASE_URL` | Postgres connection string |
| `JWT_SECRET` | secret key used to sign tokens |
| `CORS_ORIGIN` | allowed frontend URL |

Never put real passwords in docs or git.

## F4. `db.js` — connecting to PostgreSQL

```js
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});
```

**Meaning:**

- `pg` is the Node PostgreSQL client
- `Pool` reuses DB connections efficiently
- routes call `db.query(sql, params)`

## F5. `schema.sql` — what is stored

### users table

| Column | Meaning |
|--------|---------|
| `id` | unique user id |
| `email` | login identity (unique) |
| `password_hash` | hashed password (never plain text) |
| `first_name` | profile field |
| `last_name` | profile field |
| `phone` | profile field |
| `created_at` | account creation time |

### reservations table

| Column | Meaning |
|--------|---------|
| `id` | booking id |
| `user_id` | which account owns the booking |
| guest fields | name/email/phone for the booking |
| `guests` | party size |
| `booking_date` / `booking_time` | when |
| `special_requests` | optional notes |
| `created_at` | when booking was created |

`user_id` references `users(id)` with `ON DELETE CASCADE`.

**Meaning:** if a user is deleted, their reservations are deleted too.

## F6. Parameterized SQL (security)

Safe:

```js
db.query("SELECT id FROM users WHERE email = $1", [email]);
```

`$1`, `$2` are placeholders.  
This protects against SQL injection.

## F7. Backend dependencies and what they do

| Package | Job |
|---------|-----|
| express | routes + middleware |
| cors | cross-origin access |
| dotenv | env loading |
| pg | PostgreSQL access |
| bcryptjs | password hashing/compare |
| jsonwebtoken | JWT create/verify |
| nodemon | auto-restart in development |

---

# PART G — Auth, account, reservations end-to-end

## G1. Register flow (saving a user)

```text
Register form
 → POST /api/auth/register
 → validate email/password
 → SELECT existing email
 → bcrypt.hash(password)
 → INSERT into users
 → create JWT
 → return { token, user }
 → frontend setSession(...)
 → navbar shows account menu
```

### Key backend code meaning

```js
const passwordHash = await bcrypt.hash(password, 10);
```

Stores a one-way hash, not the real password.

```sql
INSERT INTO users (email, password_hash) VALUES ($1, $2)
```

Creates the permanent account row in PostgreSQL.

## G2. Login flow (checking a user)

```text
Login form
 → POST /api/auth/login
 → SELECT user by email
 → bcrypt.compare(typedPassword, password_hash)
 → if match: JWT + user
 → frontend setSession(...)
```

Login does **not** create a new row. It only verifies an existing one.

## G3. JWT meaning

JWT is a signed token saying roughly:

> “This request belongs to user id X.”

- created with `JWT_SECRET`
- stored in browser `localStorage`
- sent as `Authorization: Bearer <token>`
- verified by `requireAuth` middleware

JWT is **not** stored in PostgreSQL in this project.

## G4. Protected routes (`middleware/auth.js`)

```js
const payload = jwt.verify(token, process.env.JWT_SECRET);
req.user = { id: payload.sub, email: payload.email };
```

Used by:

- `GET /api/auth/me`
- `PATCH /api/auth/me`
- `GET /api/reservations/mine`
- `POST /api/reservations`

**Meaning:** private actions require a valid logged-in session.

## G5. Profile update

`PATCH /api/auth/me` can update:

- first name
- last name
- email
- phone
- optional new password (re-hashed if provided)

Then returns fresh `{ token, user }`.

## G6. Create reservation

`POST /api/reservations`:

1. requireAuth
2. validate fields
3. INSERT into `reservations` with `user_id = req.user.id`
4. return created booking

## G7. List my reservations

`GET /api/reservations/mine`:

```sql
SELECT ... FROM reservations WHERE user_id = $1
ORDER BY booking_date DESC, booking_time DESC
```

**Meaning:** only that user’s bookings are returned.

## G8. Full booking loop

```text
Register/Login
 → Book Now form
 → POST /api/reservations
 → row in reservations table
 → My Account loads GET /api/reservations/mine
 → user sees their booking
```

This is the feature that gives the account menu real purpose.

---

# PART H — Change history (what was done and why)

## H1. Homepage celestial redesign

**Why:** homepage felt too plain.  
**What:** nightscape background, overlay, stars/mist/moon, hero motion.  
**Result:** stronger brand first impression.

## H2. Navbar restore + globalize + restyle

**Why:** navbar disappeared / only existed on home / looked plain.  
**What:** global mount, z-index fixes, gold brand styling, mobile menu.  
**Result:** navigation works everywhere and looks on-brand.

## H3. Menus upgrade

**Why:** text-only menus felt unfinished.  
**What:** photos, MenuItem rows, drink group headings, intro spacing.  
**Result:** menus look like a real cocktail list.

## H4. Our Story rewrite

**Why:** story page was weak.  
**What:** narrative sections, pillars, atmosphere image, CTAs.  
**Result:** clearer brand story.

## H5. Auth system (JWT + PostgreSQL)

**Why:** Login/Register were placeholders.  
**What:** users table, register/login API, themed forms, localStorage session.  
**Result:** real accounts.

## H6. Contact UI page

**Why:** needed branded contact presence.  
**What:** details + UI form.  
**Result:** complete page set without inventing unrequested messaging backend.

## H7. Logged-in navbar / profile UX

**Why:** after login, nav still felt wrong / email looked bad.  
**What:** account chip, quieter username styling, dropdown actions.  
**Result:** proper logged-in UI.

## H8. Account + reservations database wiring

**Why:** profile chip needed purpose.  
**What:** reservations table, booking save/list APIs, Account page, profile edit.  
**Result:** end-to-end user value.

## H9. Project presentation polish

**Why:** portfolio clarity.  
**What:** professional README + this complete junior guide.  
**Result:** project can be presented and explained.

---

# PART I — How to explain THE VEIL to someone

Use this script:

### 30-second version

> “THE VEIL is my first full-stack project: a celestial cocktail bar website in React, with an Express API and PostgreSQL. Users can browse menus, create accounts, book tables, and view reservations in My Account.”

### 2-minute technical version

> “The frontend is React with React Router and a global navbar. Styling uses a navy/gold design system. Auth forms send email/password to Express. Passwords are hashed with bcrypt and stored in PostgreSQL. On success, the API returns a JWT which the browser stores. Protected routes use Bearer tokens. Bookings are saved against the logged-in user id and listed on the account page. Contact is intentionally UI-only for this MVP.”

### If asked “Where is data stored?”

> “In PostgreSQL. Users and reservations are tables. React never writes to the DB directly; Express does.”

### If asked “How is password security handled?”

> “We store password hashes, not plain passwords. Login uses bcrypt.compare.”

### If asked “What would you add next?”

Possible honest upgrades:

- deploy hosting
- admin view for staff
- cancel/edit reservations
- contact message storage/email (if desired later)

---

# PART J — How to run and prove everything

## J1. Run checklist

1. PostgreSQL running
2. Database `theveil` exists
3. `backend/.env` configured
4. Apply `schema.sql`
5. `cd backend` → `npm install` → `npm run dev`
6. `cd frontend` → `npm install` → `npm run dev`
7. Open `http://localhost:5173`

Windows tip: if PowerShell blocks npm scripts, use `npm.cmd run dev`.

## J2. Prove auth works

1. Register a user
2. In SQL tool / psql:

```sql
SELECT id, email, password_hash, first_name, last_name, phone, created_at
FROM users;
```

You should see the user.  
`password_hash` should look scrambled.

3. Log in with same credentials

## J3. Prove reservations work

1. Stay logged in
2. Book a table
3. Run:

```sql
SELECT id, user_id, first_name, booking_date, booking_time, guests
FROM reservations;
```

4. Open My Account and confirm the booking appears

## J4. Prove protected routes work

1. Log out
2. Try opening `/account`
3. You should be redirected to login

---

# PART K — Glossary + junior FAQ

## Glossary

| Term | Meaning |
|------|---------|
| Component | Reusable UI building block |
| Route | URL → page mapping |
| State | Data that can change in the UI |
| API | Backend endpoints that exchange JSON |
| Middleware | Code that runs before route handlers |
| Pool | Reusable database connections |
| Hash | One-way transformed password |
| JWT | Signed login token |
| Bearer token | JWT sent in Authorization header |
| Proxy | Vite forwards `/api` to Express in development |
| Cascade delete | Deleting user also deletes their reservations |

## Common junior questions

### Does React save users in the database?
No. Express does, using PostgreSQL.

### Is the password in the database?
Only the hash.

### Does login create a new user?
No. Register creates. Login verifies.

### Where is the JWT stored?
In browser localStorage (this project).

### Why do both frontend and backend need to run?
Frontend shows UI. Backend + DB handle real account/booking data. Vite proxy connects them.

### Why is Contact not saving messages?
By design for this MVP scope.

### Why must Book Now require login?
So reservations belong to an account and can appear under My Account.

---

# PART L — Skills this project proves

- Multi-page React app with shared layout
- Component reuse (`MenuItem`, hero sections)
- CSS design systems + responsive layout
- Form handling and validation UX
- REST API design with Express
- PostgreSQL schema design and SQL queries
- Auth fundamentals (hashing, JWT, middleware)
- Wiring UI → API → database end-to-end
- Clear documentation and explanation ability

---

# PART M — Final mastery checklist

You should be able to answer all of these out loud:

1. What is THE VEIL?
2. What does each major page do?
3. Why is the navbar global?
4. How does login talk to PostgreSQL?
5. What is stored in `users` vs `reservations`?
6. Why do we hash passwords?
7. What does JWT do in this app?
8. How does Book Now save a booking?
9. What does My Account show and update?
10. What was intentionally left out of scope?

If you can answer those, you understand this project.

---

# PART N — Quick file study order (recommended)

1. `frontend/src/App.jsx`
2. `frontend/src/components/Navbar.jsx`
3. `frontend/src/components/Heros.jsx`
4. `frontend/src/components/Cocktails.jsx`
5. `frontend/src/lib/auth.js`
6. `frontend/src/pages/Login.jsx` + `Register.jsx`
7. `frontend/src/components/Reservations.jsx`
8. `frontend/src/pages/Account.jsx`
9. `backend/app.js`
10. `backend/db.js`
11. `backend/schema.sql`
12. `backend/middleware/auth.js`
13. `backend/routes/auth.js`
14. `backend/routes/reservations.js`

Read each file and ask:  
**What does this file do? What would break if I deleted it?**

---

# End of guide

This document is the complete junior mastery pack for THE VEIL: architecture, every important file, PostgreSQL usage, auth, reservations, account features, change history, and how to explain it.

Keep this PDF with your project.
