# THE VEIL — PostgreSQL + Auth Explained

**For:** self-taught / junior developers  
**Goal:** understand how registered users are saved and how login checks the database  
**Related files:** `backend/db.js`, `backend/schema.sql`, `backend/routes/auth.js`, `frontend/src/lib/auth.js`, Login/Register pages

---

## 1. The core idea in one sentence

PostgreSQL stores user accounts.  
Express reads/writes those accounts.  
React never talks to Postgres directly.

```text
React form  →  Express API  →  PostgreSQL users table
```

---

## 2. What each piece is responsible for

### React (frontend)

- Shows Register/Login forms
- Sends email + password with `fetch`
- Stores returned JWT in `localStorage`
- Does **not** store passwords in the database itself

### Express (backend)

- Validates input
- Hashes passwords
- Runs SQL through `pg`
- Creates JWT tokens

### PostgreSQL (database)

- Permanently stores users
- Stores email + password hash
- Ensures emails are unique

---

## 3. Connecting to PostgreSQL

File: `backend/db.js`

```js
const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});
```

### What this means

- `pg` is the Node library for Postgres
- `Pool` manages DB connections efficiently
- `DATABASE_URL` comes from `.env` (secret config, not committed to git)

Example:

```text
postgresql://USERNAME:PASSWORD@localhost:5432/theveil
```

When auth routes call:

```js
db.query("SQL HERE", [param1, param2])
```

they are asking Postgres to run SQL.

---

## 4. The users table

File: `backend/schema.sql`

```sql
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### Column meanings

| Column | Meaning |
|--------|---------|
| `id` | Unique number for each user (auto-generated) |
| `email` | Login identity (must be unique) |
| `password_hash` | Secure hashed password |
| `created_at` | Timestamp when account was created |

### Critical security point

We never store:

```text
password = "mypassword123"
```

We store something like:

```text
password_hash = "$2a$10$...."
```

That hash cannot be reversed into the original password easily.

---

## 5. Register flow (saving a user)

### Frontend

`Register.jsx` sends:

```js
POST /api/auth/register
body: { email, password }
```

### Backend steps (`routes/auth.js`)

1. Clean email (`trim` + lowercase)
2. Validate email/password
3. Ask Postgres if email already exists:

```sql
SELECT id FROM users WHERE email = $1
```

4. If exists → return error `409`
5. Hash password with bcrypt:

```js
const passwordHash = await bcrypt.hash(password, 10);
```

6. Insert new row:

```sql
INSERT INTO users (email, password_hash)
VALUES ($1, $2)
RETURNING id, email
```

7. Create JWT token from user id/email
8. Return `{ token, user }`

### What `$1` and `$2` mean

They are **parameter placeholders**.

Bad (unsafe):

```sql
-- do not build SQL by sticking user text directly into the string
```

Good (safe):

```js
db.query("SELECT ... WHERE email = $1", [email])
```

This protects against SQL injection.

### After register succeeds

Frontend calls `setSession({ token, user })` and saves:

- token → `localStorage`
- user object → `localStorage`

---

## 6. Login flow (checking a user)

### Frontend

`Login.jsx` sends:

```js
POST /api/auth/login
body: { email, password }
```

### Backend steps

1. Validate email/password present
2. Find user in Postgres:

```sql
SELECT id, email, password_hash FROM users WHERE email = $1
```

3. If no row → invalid login
4. Compare typed password with stored hash:

```js
bcrypt.compare(password, row.password_hash)
```

5. If match → create JWT and return `{ token, user }`
6. If not match → invalid login

### Important

Login does **not** insert a new database row.  
It only **reads** and verifies.

---

## 7. JWT: what it is and what it is not

### What JWT is

A signed token saying roughly:

> “User id 12 with this email logged in successfully.”

Created with `jsonwebtoken` and `JWT_SECRET`.

### What JWT is not

- Not stored in PostgreSQL in this project
- Not the password
- Not magic security by itself

It is proof for the browser/session after a successful DB check.

### Where it lives here

In the browser via `localStorage` helpers in `frontend/src/lib/auth.js`.

---

## 8. Why register and login both return a token

After either action, the user is treated as signed in:

- Register success → logged in immediately
- Login success → logged in

That is a common UX pattern.

---

## 9. Common junior confusions

### “Does React save users in the database?”

No. React sends data to Express. Express saves to Postgres.

### “Is the password in the database?”

Only the hash is. Never the plain password.

### “Does login create a new user?”

No. Login finds an existing user.

### “Where is the JWT in Postgres?”

It is not. JWT is returned to the client and stored in the browser.

### “Why do I need `.env`?”

Because database URL and JWT secret are machine/config secrets, not frontend code.

---

## 10. How to prove it yourself

1. Start PostgreSQL
2. Create DB and run `schema.sql`
3. Start backend (`npm run dev` in `backend`)
4. Start frontend
5. Register a user on `/register`
6. In `psql` run:

```sql
SELECT id, email, password_hash, created_at FROM users;
```

You should see your new row.  
Notice `password_hash` looks scrambled.

7. Log out conceptually (clear site data) and login on `/login`
8. Same email/password should succeed because Postgres row exists and hash matches

---

## 11. Minimal checklist to make auth work locally

1. PostgreSQL installed and running
2. `backend/.env` created from `.env.example`
3. `DATABASE_URL` correct
4. `JWT_SECRET` set
5. `schema.sql` applied
6. Backend running on port 3000
7. Frontend running with `/api` proxy

If any step fails, register/login cannot use the database.

---

## 12. Study map (auth)

Read in this order:

1. `backend/schema.sql` — what is stored
2. `backend/db.js` — how we connect
3. `backend/routes/auth.js` — register/login logic
4. `frontend/src/pages/Register.jsx` — sending register request
5. `frontend/src/pages/Login.jsx` — sending login request
6. `frontend/src/lib/auth.js` — saving session in browser

---

## 13. One-diagram summary

```text
REGISTER
form → API validates → bcrypt hash → INSERT users → JWT → localStorage

LOGIN
form → API validates → SELECT user → bcrypt compare → JWT → localStorage
```

---

*End of PostgreSQL + Auth Explained*
