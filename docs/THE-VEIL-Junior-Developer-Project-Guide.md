# THE VEIL — Junior Developer Project Guide

**A first full-stack project by a self-taught junior developer**

This guide explains what THE VEIL is, what was built, how the important code works, and what each part means in plain English.

---

## 1. About this project

THE VEIL is a celestial cocktail-bar website. It was built as a practical first junior project to learn:

- how a real multi-page website is structured
- how frontend and backend talk to each other
- how user accounts and bookings can be saved in a database

It is intentionally scoped as a strong learning / portfolio MVP: complete enough to demonstrate real skills, without pretending to be a full commercial hospitality platform.

---

## 2. What THE VEIL is

A dark navy-and-gold branded site where visitors can:

- explore the atmosphere and story
- browse cocktail menus
- create an account
- book a table
- view and manage account details / reservations
- see contact details

### Brand direction

- Background: deep navy `#0B1020`
- Accents: gold `#C9A96B` / `#9C804D`
- Soft text: `#C4C6D9`
- Fonts: Playfair Display (headings/brand), Montserrat (UI text)

---

## 3. What was built

### Frontend pages

| Page | Purpose |
|------|---------|
| Home | Celestial hero + Book Now |
| Menus | Cocktail categories + featured photos |
| Our Story | Brand narrative and theme |
| Book Now | Reservation form (saved when logged in) |
| Register / Login | Account creation and sign-in |
| My Account | Edit profile + view reservations |
| Contact | Venue details UI (by design, not a backend inbox) |

### Backend features

- Register + login with hashed passwords
- JWT session tokens
- Profile update endpoint
- Create reservation
- List “my reservations”

---

## 4. Project structure

```text
theveilrepository/
├── frontend/                 React + Vite website
│   ├── src/App.jsx           Routes + global navbar
│   ├── src/components/       UI sections
│   ├── src/pages/            Route pages
│   ├── src/lib/auth.js       Browser session helpers
│   └── src/App.css           Brand styles
├── backend/                  Express API
│   ├── app.js                Server entry
│   ├── db.js                 PostgreSQL pool
│   ├── schema.sql            Database tables
│   ├── middleware/auth.js    JWT protection
│   └── routes/               Auth + reservations
└── docs/                     This guide
```

---

## 5. How the app boots (frontend)

### `frontend/index.html`

Loads fonts and provides `<div id="root">`.

### `frontend/src/main.jsx`

```js
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

**Meaning:** React starts and mounts the app into the page.

### `frontend/src/App.jsx`

- wraps everything in `BrowserRouter`
- renders global `Navbar`
- maps URLs to pages

**Meaning:** this file is the traffic controller of the website.

---

## 6. Frontend walkthrough

### 6.1 Navbar + logged-in account

File: `frontend/src/components/Navbar.jsx`

The navbar:

- shows brand + main links
- hides homepage Book Now (homepage already has one)
- shows Log In / Register when logged out
- shows account chip + dropdown when logged in

Key idea:

```js
const [user, setUser] = useState(() => getUser());
```

**Meaning:** the navbar reads the saved user from `localStorage` and updates when auth changes.

Dropdown purpose:

- My Account
- My Reservations
- Log Out

So the account UI is not decoration — it leads to real features.

### 6.2 Homepage celestial hero

Files: `Homepage.jsx`, `Heros.jsx`, homepage CSS in `App.css`

`Heros.jsx` builds:

- decorative star/mist/moon layer
- logo + tagline
- Book Now button

```js
<button onClick={() => navigate("/reservations")}>Book Now</button>
```

**Meaning:** clicking Book Now routes the user to the reservations page without a full classic page reload.

### 6.3 Menus page

Files: `pages/Menus.jsx`, `components/Cocktails.jsx`

Important pattern — reusable menu rows:

```jsx
<MenuItem name="The Blue Veil" price="£12.00" description="..." />
```

**Meaning:** instead of repeating messy markup, one component keeps every drink row consistent.

Also includes:

- featured cocktail photos
- clear drink-group headings (Wine, Beer & Cider, Spirits)

### 6.4 Our Story

File: `components/OurStory.jsx`

Explains the celestial theme with:

- hero intro
- atmosphere image
- story sections
- Atmosphere / Craft / Moments pillars
- CTAs to book or view menus

### 6.5 Contact (UI by design)

File: `pages/Contact.jsx`

Shows venue details and a contact form UI.  
In this project scope, Contact is a branded details page, not a message-saving backend.

### 6.6 Auth forms

Files: `pages/Login.jsx`, `pages/Register.jsx`

Example login request:

```js
const response = await fetch("/api/auth/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ email, password }),
});
```

**Meaning:**

1. browser sends email/password to the API
2. backend checks the database
3. if correct, returns a token + user
4. frontend stores session and navigates home

Session helpers live in `frontend/src/lib/auth.js`:

- `setSession` — save token/user
- `getUser` / `getToken` — read session
- `clearSession` — log out
- `authFetch` — attach Bearer token to protected requests

### 6.7 Book Now + Account

Files: `components/Reservations.jsx`, `pages/Account.jsx`

- Book Now requires login so bookings belong to an account
- successful bookings are saved in PostgreSQL
- Account page lets users:
  - edit name/email/phone/password
  - view their reservations

This gives the logged-in profile a real purpose.

---

## 7. Backend + PostgreSQL walkthrough

### 7.1 Server entry (`backend/app.js`)

```js
app.use(cors({ origin: corsOrigin }));
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/reservations", reservationRoutes);
```

**Meaning:**

- CORS allows the React app to call the API
- `express.json()` reads JSON request bodies
- routes are grouped under `/api/auth` and `/api/reservations`

### 7.2 Database connection (`backend/db.js`)

```js
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});
```

**Meaning:** the backend connects to PostgreSQL using a secret URL from `.env`.

### 7.3 Database tables (`backend/schema.sql`)

**users**

- `id`
- `email` (unique)
- `password_hash`
- `first_name`, `last_name`, `phone`
- `created_at`

**reservations**

- linked to `user_id`
- guest details, date/time, guests count, notes

Important security point:

> Passwords are stored as hashes, never as plain text.

### 7.4 Register (save a user)

File: `backend/routes/auth.js`

Flow:

1. validate email/password
2. check email not already used
3. hash password with bcrypt
4. `INSERT` into `users`
5. return JWT + user

```js
const passwordHash = await bcrypt.hash(password, 10);
```

**Meaning:** even if someone reads the database, they should not see the real password.

### 7.5 Login (check a user)

Flow:

1. find user by email (`SELECT`)
2. compare typed password to hash (`bcrypt.compare`)
3. if match, return JWT + user

Login does **not** create a new row. It only verifies an existing account.

### 7.6 Protected routes

File: `backend/middleware/auth.js`

```js
const payload = jwt.verify(token, process.env.JWT_SECRET);
req.user = { id: payload.sub, email: payload.email };
```

**Meaning:** for account/reservation endpoints, the server checks the Bearer token before allowing access.

### 7.7 Reservations API

File: `backend/routes/reservations.js`

- `POST /api/reservations` — create booking for logged-in user
- `GET /api/reservations/mine` — list that user’s bookings

This connects the Book Now form to My Account.

---

## 8. End-to-end flow diagrams

### Register / Login

```text
React form
  → POST /api/auth/register or /login
  → Express validates
  → PostgreSQL users table
  → JWT returned
  → localStorage session
  → Navbar shows account menu
```

### Book a table

```text
Logged-in user opens /reservations
  → submits booking form
  → POST /api/reservations (Bearer token)
  → row saved in reservations table
  → visible later on /account
```

---

## 9. Important files cheat sheet

| Want to change... | Open this |
|-------------------|-----------|
| Routes / global nav | `frontend/src/App.jsx`, `Navbar.jsx` |
| Homepage look | `Heros.jsx`, `App.css` |
| Menu drinks | `Cocktails.jsx` |
| Story content | `OurStory.jsx` |
| Booking form | `Reservations.jsx` |
| Account page | `Account.jsx` |
| Auth session helpers | `lib/auth.js` |
| API server setup | `backend/app.js` |
| Auth logic | `backend/routes/auth.js` |
| Booking logic | `backend/routes/reservations.js` |
| DB shape | `backend/schema.sql` |

---

## 10. How to run and test

1. Start PostgreSQL and ensure database `theveil` exists
2. Configure `backend/.env`
3. Run `schema.sql`
4. Start backend: `cd backend && npm run dev`
5. Start frontend: `cd frontend && npm run dev`
6. Register a user
7. Book a table
8. Open My Account and confirm the reservation appears

Useful SQL check:

```sql
SELECT id, email, created_at FROM users;
SELECT id, user_id, booking_date, booking_time, guests FROM reservations;
```

---

## 11. What was intentionally out of scope

By design for this junior MVP:

- Contact message backend / email inbox
- Admin dashboard for staff
- Payment deposits
- Hosted production deployment

These can be future learning upgrades.

---

## 12. Skills this project demonstrates

- Building a multi-page React app with shared layout
- Component reuse and clean UI structure
- CSS design systems and responsive layout
- REST API endpoints with Express
- Relational data modeling in PostgreSQL
- Auth fundamentals (hashing, JWT, protected routes)
- Connecting UI features all the way to persistent data
- Writing clear project documentation

---

## 13. Reflection for a self-taught junior developer

This project shows more than “pretty pages.”  
It shows an ability to:

1. break a product into pages and features
2. implement frontend and backend pieces
3. store real user data securely enough for a learning app
4. explain the work in plain language

That combination — building + understanding + documenting — is exactly what a strong first junior project should prove.

---

## 14. Final summary

THE VEIL is a complete first full-stack junior project:

- branded celestial cocktail website
- working authentication
- account management
- reservation saving/viewing
- clear documentation of how it all works

It is ready to present as a self-taught developer portfolio piece.

---

*End of guide*
