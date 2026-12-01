# THE VEIL — Full Backend Walkthrough

**For:** self-taught / junior developers  
**Goal:** understand the entire backend folder — how Express is set up, how routes work, how PostgreSQL is connected, and how auth fits together  
**Companion PDFs:** `02-POSTGRESQL-AUTH-EXPLAINED.pdf` (deeper auth/SQL detail)

---

## 1. What the backend is for

The backend is a small **API server**.  
It does not render the pretty website. The React frontend does that.

The backend’s job is:

- listen for HTTP requests
- run business logic
- talk to PostgreSQL
- return JSON responses

Right now, the main real feature on the backend is **authentication** (register + login).

---

## 2. Backend folder map

```text
backend/
├── app.js              # main server file (starts Express)
├── db.js               # PostgreSQL connection helper
├── schema.sql          # SQL to create users table
├── routes/
│   └── auth.js         # /api/auth/register and /api/auth/login
├── .env.example        # template for secrets/config
├── .env                # your real local secrets (not committed)
├── package.json        # dependencies + scripts
└── README.md           # setup instructions
```

### What each file means

| File | Purpose |
|------|---------|
| `app.js` | Creates the server, middleware, mounts routes |
| `db.js` | Lets routes run SQL safely through a connection pool |
| `schema.sql` | Defines database structure (`users` table) |
| `routes/auth.js` | Auth endpoint logic |
| `.env` | Private config (DB URL, JWT secret) |
| `package.json` | Libraries and run commands |

---

## 3. Dependencies (what packages do)

From `package.json`:

### Runtime dependencies

- **express** — web framework for routes/middleware
- **cors** — allows frontend origin to call the API
- **dotenv** — loads `.env` into `process.env`
- **pg** — PostgreSQL client for Node
- **bcryptjs** — hashes and compares passwords
- **jsonwebtoken** — creates JWT session tokens

### Dev dependency

- **nodemon** — restarts server when files change (`npm run dev`)

### Scripts

- `npm start` → `node app.js`
- `npm run dev` → `nodemon app.js`

---

## 4. Environment variables (`.env`)

Template is in `.env.example`:

```text
PORT=3000
DATABASE_URL=postgresql://postgres:password@localhost:5432/theveil
JWT_SECRET=change-me-to-a-long-random-string
CORS_ORIGIN=http://localhost:5173
```

### Why `.env` exists

Secrets and machine-specific config should not be hard-coded.  
`.env` is gitignored so passwords/secrets are not pushed to Git.

### Meaning of each variable

- `PORT` — which port Express listens on
- `DATABASE_URL` — how to connect to Postgres
- `JWT_SECRET` — key used to sign login tokens
- `CORS_ORIGIN` — which frontend URL is allowed

---

## 5. `app.js` line-by-line meaning

### Load env first

```js
require("dotenv").config();
```

Makes `.env` values available as `process.env.*`.

### Create app

```js
const express = require("express");
const app = express();
```

`app` is your server object.

### Middleware

```js
app.use(cors({ origin: corsOrigin }));
app.use(express.json());
```

- **cors**: browser security allowance for frontend calls
- **express.json()**: parses JSON request bodies into `req.body`

Without `express.json()`, `req.body.email` would be empty/undefined.

### Basic health/test routes

```js
app.get("/", ...)
app.get("/api", ...)
```

Useful to confirm the server is alive.

### Mount auth router

```js
app.use("/api/auth", authRoutes);
```

This means:

- routes inside `auth.js` are prefixed with `/api/auth`
- so `router.post("/login")` becomes `POST /api/auth/login`

### Start listening

```js
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
```

Server is now waiting for requests.

---

## 6. `db.js` — how Postgres is connected

```js
const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

module.exports = {
  query: (text, params) => pool.query(text, params),
  pool,
};
```

### What a pool is

Opening a brand-new DB connection for every request is slow.  
A **pool** keeps reusable connections ready.

### How routes use it

```js
const db = require("../db");
await db.query("SELECT ...", [email]);
```

This is the bridge between Express and PostgreSQL.

---

## 7. `schema.sql` — database structure

```sql
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### Key ideas

- `SERIAL PRIMARY KEY` → auto id
- `UNIQUE` email → no duplicate accounts
- `password_hash` → stores hashed password only
- `IF NOT EXISTS` → safe to re-run

You apply this once (or whenever setting up a fresh DB).

---

## 8. Routing architecture

```text
Incoming request
   ↓
app.js middleware (cors, json)
   ↓
path starts with /api/auth ?
   ↓ yes
routes/auth.js handles it
   ↓
maybe db.query(...)
   ↓
res.json(...) back to frontend
```

### Current endpoints

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/` | server alive message |
| GET | `/api` | API welcome message |
| POST | `/api/auth/register` | create user in DB |
| POST | `/api/auth/login` | verify user from DB |

Contact form does **not** hit the backend (UI only).

---

## 9. Auth router responsibilities (`routes/auth.js`)

### Shared helpers

- `createToken(user)` — signs JWT with user id/email
- `publicUser(row)` — returns safe user object (no password hash)

### Register responsibilities

1. validate input
2. check email not already in DB
3. hash password
4. INSERT user
5. return token + user

### Login responsibilities

1. validate input
2. SELECT user by email
3. compare password to hash
4. return token + user

### Why errors are careful

Invalid login returns a generic message:

> Invalid email or password

This avoids telling attackers whether an email exists.

---

## 10. How frontend reaches backend in development

Frontend calls:

```text
/api/auth/login
```

Vite proxy (in `frontend/vite.config.js`) forwards `/api` to:

```text
http://localhost:3000
```

So browser → Vite → Express.

That is why both servers must be running for auth to work.

---

## 11. Request lifecycle example (login)

1. User submits Login form
2. React `fetch("/api/auth/login", { method: "POST", body: ... })`
3. Vite proxies to Express `:3000`
4. `express.json()` fills `req.body`
5. `auth.js` runs validation
6. `db.query` selects user from Postgres
7. bcrypt compares password
8. JWT created
9. JSON response returned
10. React stores token in `localStorage`

---

## 12. What the backend does NOT do yet

Useful for learning expectations:

- no contact-message saving
- no reservation saving
- no password reset
- no protected route middleware checking JWT on every private page
- no email sending

The backend is intentionally small right now: solid auth foundation first.

---

## 13. How to run backend locally (checklist)

1. Install/start PostgreSQL
2. Create database (example: `theveil`)
3. Copy `.env.example` → `.env` and edit values
4. Run schema:

```bash
psql "$DATABASE_URL" -f schema.sql
```

5. Install packages:

```bash
cd backend
npm install
```

6. Start server:

```bash
npm run dev
```

7. Visit `http://localhost:3000/` — should say server is running

---

## 14. How to verify learning

Practice tasks:

1. Add a new test route `GET /api/health` returning `{ ok: true }`
2. Log `req.body` inside login (then remove it)
3. Use `psql` to `SELECT` users after registering
4. Intentionally use wrong password and inspect Network response status `401`
5. Read one JWT at [jwt.io](https://jwt.io) (do this only with your own local test token)

---

## 15. Junior backend glossary

- **API:** interface for sending/receiving data over HTTP
- **Middleware:** functions that run before route handlers
- **Router:** grouped set of related endpoints
- **JSON:** data format used between frontend and backend
- **Hashing:** one-way password transformation
- **JWT:** signed token representing a logged-in session
- **SQL injection:** attack prevented by parameterized queries (`$1`, `$2`)
- **CORS:** browser rule controlling cross-origin requests

---

## 16. Suggested backend study order

1. `package.json`
2. `.env.example`
3. `app.js`
4. `db.js`
5. `schema.sql`
6. `routes/auth.js`
7. Then re-read `02-POSTGRESQL-AUTH-EXPLAINED.pdf`

---

*End of Full Backend Walkthrough*
