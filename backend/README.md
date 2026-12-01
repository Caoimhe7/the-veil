# THE VEIL API

Express backend for THE VEIL: authentication, user profile updates, and reservations with PostgreSQL.

## Setup

1. Create a PostgreSQL database (example name: `theveil`).
2. Copy env values:

```bash
cp .env.example .env
```

3. Edit `.env` and set:
   - `PORT` — usually `3000`
   - `DATABASE_URL` — your Postgres connection string
   - `JWT_SECRET` — a long random secret
   - `CORS_ORIGIN` — usually `http://localhost:5173`

4. Apply schema (users + reservations):

```bash
psql "$DATABASE_URL" -f schema.sql
```

5. Install and run:

```bash
npm install
npm run dev
```

API base: `http://localhost:3000`

> Windows tip: if PowerShell blocks npm scripts, use `npm.cmd run dev`.

## Endpoints

### Auth

- `POST /api/auth/register` — `{ email, password }`
- `POST /api/auth/login` — `{ email, password }`
- `GET /api/auth/me` — requires Bearer token
- `PATCH /api/auth/me` — update profile (`firstName`, `lastName`, `email`, `phone`, optional `password`)

Register/login return `{ token, user }`.

### Reservations

- `GET /api/reservations/mine` — list logged-in user’s bookings (auth required)
- `POST /api/reservations` — create booking for logged-in user (auth required)

## Frontend

From `frontend/`, run `npm run dev`.  
Vite proxies `/api` to this server on port 3000.
