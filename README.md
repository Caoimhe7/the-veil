# THE VEIL

A celestial cocktail bar website built as a **first full-stack junior developer project** by a self-taught developer.

THE VEIL is a dark, elegant booking-and-browse experience: cocktail menus, brand story, reservations, and user accounts — with a React frontend and an Express + PostgreSQL backend.

---

## Features

- Celestial-themed homepage and brand UI
- Global navigation with logged-in account menu
- Menus page with featured cocktail photos
- Our Story brand narrative
- Contact page with venue details (UI by design)
- Register / Login with JWT authentication
- My Account: edit profile details
- Book Now: save reservations to the database
- View personal reservations in My Account

---

## Tech Stack

| Layer | Tools |
|------|--------|
| Frontend | React, Vite, React Router |
| Styling | CSS (custom navy/gold design system) |
| Backend | Node.js, Express |
| Database | PostgreSQL |
| Auth | bcrypt password hashing, JWT sessions |

---

## Project Structure

```text
theveilrepository/
├── frontend/     # React website
├── backend/      # Express API + PostgreSQL
└── docs/         # Project learning / portfolio guide
```

---

## How to Run Locally

### 1) Database

1. Create a PostgreSQL database named `theveil`
2. In `backend/`, copy `.env.example` to `.env` and set:
   - `DATABASE_URL`
   - `JWT_SECRET`
   - `CORS_ORIGIN` (usually `http://localhost:5173`)
3. Apply the schema:

```bash
cd backend
psql "$DATABASE_URL" -f schema.sql
```

### 2) Backend

```bash
cd backend
npm install
npm run dev
```

API runs at `http://localhost:3000`

> On Windows PowerShell, if `npm run dev` is blocked by execution policy, use:
> `npm.cmd run dev`

### 3) Frontend

```bash
cd frontend
npm install
npm run dev
```

Site runs at `http://localhost:5173`  
Vite proxies `/api` requests to the backend.

---

## Main Routes

| URL | Page |
|-----|------|
| `/` | Home |
| `/menus` | Cocktail menus |
| `/our-story` | Brand story |
| `/reservations` | Book a table |
| `/login` | Log in |
| `/register` | Create account |
| `/account` | Profile + reservations |
| `/contact` | Contact details UI |

---

## Scope Notes

- **Contact** is a branded details/UI page (not a message-saving backend), by design.
- Reservations require login so bookings stay linked to the user account.
- This project is intended as a junior portfolio / learning MVP, not a production hospitality platform.

---

## Documentation

Full junior mastery guide (every important file, PostgreSQL, auth, reservations, and how to explain it):

- [`docs/THE-VEIL-EVERYTHING-A-Junior-Must-Know.pdf`](docs/THE-VEIL-EVERYTHING-A-Junior-Must-Know.pdf)

---

## Skills Demonstrated

- React component composition and routing
- Form handling and client-side validation
- REST API design with Express
- PostgreSQL schema + SQL queries
- Secure auth basics (hashing + JWT)
- End-to-end feature wiring (UI → API → database)
