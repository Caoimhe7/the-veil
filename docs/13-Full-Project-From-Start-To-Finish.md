# Learn The Complete Project End-To-End

**This is the capstone guide.**  
It ties frontend + backend + database + every page into one mental model.

---

## 1. What THE VEIL app is

A full-stack cocktail bar website:

- React frontend for customer experience
- Express backend for auth API
- PostgreSQL for permanent user accounts

---

## 2. Boot sequence (frontend)

1. Browser opens Vite app
2. `index.html` loads fonts + `#root`
3. `main.jsx` mounts `<App />`
4. `App.jsx` renders:
   - global `Navbar`
   - route-matched page
5. Page may render components + footer
6. `App.css` styles almost everything

---

## 3. Navigation map

```text
Navbar
├── Home (/) → celestial hero
├── Menus (/menus) → cocktails + photos + categories
├── Our Story (/our-story) → theme narrative
├── Book Now (/reservations) → reservation form UI
├── Log In (/login) → API auth
├── Register (/register) → API auth
└── Contact (/contact) → UI-only enquiry form
```

---

## 4. Data reality map (critical)

### Fully wired to backend/DB
- Register
- Login

### UI only (no DB save yet)
- Contact submit
- Book Now submit

### Content-only pages (no forms to backend)
- Home
- Menus
- Our Story

If you remember only one advanced lesson, remember this map.

---

## 5. Auth end-to-end (compressed)

1. User registers/logs in
2. Frontend posts JSON to `/api/auth/...`
3. Vite proxies to Express
4. Express validates
5. Passwords hashed/compared with bcrypt
6. Users stored/read in PostgreSQL `users`
7. JWT returned
8. Frontend stores token in `localStorage`

Deep detail is in:
- `04-Learn-Backend-Express-And-API.pdf`
- `02-Learn-PostgreSQL-Register-And-Login.pdf`

---

## 6. Design system end-to-end

Across pages you repeatedly see:

- navy backgrounds (`#0B1020`)
- gold headings (`#C9A96B`)
- Montserrat labels
- Playfair Display titles
- thin gold ornaments
- bordered panels
- gold CTA buttons

This repetition is intentional brand consistency.

---

## 7. Responsibility boundaries

| Layer | Owns |
|------|------|
| Pages | Route entry |
| Components | UI sections |
| `App.css` | Visual design |
| `lib/auth.js` | browser session helpers |
| Express routes | API rules |
| `db.js` + Postgres | permanent data |

Good developers always ask: “Which layer should this live in?”

---

## 8. Full mastery checklist

You have mastered the project when you can explain without notes:

1. How `App.jsx` controls routes + navbar
2. How Home celestial effects work
3. How Menus uses `MenuItem`
4. How Our Story communicates theme
5. Why Book Now and Contact are UI-only
6. How Login/Register hit Express
7. How Postgres stores password hashes (not plain passwords)
8. What each backend file does
9. What each frontend page/component file does
10. How to run frontend and backend locally

---

## 9. Suggested final practice project

To prove mastery, add one feature yourself:

**Example:** save Contact messages to PostgreSQL.

Steps you should now understand:
1. create SQL table
2. add Express route
3. connect Contact form `fetch`
4. replace local-only success with API success/error

If you can do that, you understand the whole architecture.

---

## 10. Document set confirmation

This complete learning pack includes:

- Start path
- Change history
- Every-file encyclopedia
- Frontend guide
- Backend guide
- PostgreSQL auth guide
- Homepage guide
- Navbar guide
- Menus guide
- Our Story guide
- Book Now guide
- Contact guide
- This end-to-end capstone

That is the full project learning set for your authored application code.

---

*End of Complete Project End-To-End guide*
