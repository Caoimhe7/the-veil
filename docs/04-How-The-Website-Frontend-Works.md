# THE VEIL — Frontend Code Walkthrough

**For:** self-taught / junior developers  
**Goal:** understand how the React frontend is structured and what important patterns mean

---

## 1. Entry points

### `frontend/index.html`

- Loads fonts (Montserrat + Playfair Display)
- Provides `<div id="root">` where React mounts

### `frontend/src/main.jsx`

- Starts the React app
- Renders `<App />` into `#root`

### `frontend/src/App.jsx`

- Sets up React Router
- Renders global `<Navbar />`
- Defines all page routes

**Mental model:**

```text
index.html → main.jsx → App.jsx → Navbar + current Page
```

---

## 2. Routing (what URL means what page)

In `App.jsx`:

| Path | Page |
|------|------|
| `/` | Home |
| `/menus` | Menus |
| `/our-story` | Our Story |
| `/reservations` | Book Now |
| `/login` | Login |
| `/register` | Register |
| `/contact` | Contact |

### What “route” means

A route connects a URL to a React component.  
When the URL changes, React shows a different page without a full classic page reload.

---

## 3. Global Navbar pattern

`Navbar` is in `App.jsx`, not inside every page.

### Why

- One place to maintain links
- Appears on all pages automatically
- Avoids copy-paste bugs

### Useful concepts in Navbar

- `useState` for open/closed mobile menu
- `Link` from React Router for client-side navigation
- Closing menu on link click improves mobile UX

---

## 4. Home page composition

```text
Home.jsx
  └── Homepage.jsx
        └── Heros.jsx
```

### Why nested like this?

- `Home.jsx` = route page
- `Homepage.jsx` = page shell
- `Heros.jsx` = actual hero UI + celestial effects

This is composition: small pieces combined into a page.

---

## 5. State in forms (Contact / Login / Register)

Forms use React state, for example:

```js
const [email, setEmail] = useState("");
```

### What state means

State is data React remembers.  
When state changes, React re-renders the UI with the new values.

### Controlled inputs

```jsx
<input value={email} onChange={(e) => setEmail(e.target.value)} />
```

The input value is controlled by React state.  
This makes validation and submit handling easier.

---

## 6. Reusable components: MenuItem example

In `Cocktails.jsx`, drinks are rendered with:

```jsx
<MenuItem name="..." price="..." description="..." />
```

### Why this is better than copy-paste markup

- Consistent layout
- Easier updates
- Less duplicated code
- Clearer intent

When you see repeated UI, ask: “Should this be a component?”

---

## 7. Styling approach in this project

Most styles live in `frontend/src/App.css`.

### Patterns you will notice

- Page background navy + soft radial gradient
- Gold headings with Playfair Display
- Uppercase Montserrat labels/eyebrows
- Thin gold ornament lines under heroes
- Bordered panels for forms/cards

### Class naming

Examples:

- `.menu-hero`
- `.auth-form`
- `.contact-layout`

Class names describe UI purpose, which helps readability.

---

## 8. Talking to the backend from React

Login example:

```js
const response = await fetch("/api/auth/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ email, password }),
});
```

### What each part means

- `fetch`: browser function to call APIs
- `POST`: sending data
- `headers`: tells server body is JSON
- `JSON.stringify`: converts JS object to JSON text

### Why `/api/...` works in development

`vite.config.js` proxies `/api` to `http://localhost:3000`.

So frontend can call `/api/auth/login` and Vite forwards it to Express.

---

## 9. localStorage session helpers

File: `frontend/src/lib/auth.js`

Helpers:

- `setSession` — save token + user
- `getToken` — read token
- `getUser` — read user
- `clearSession` — remove session

### What this means

After login/register, the browser remembers you are signed in.  
This is client-side session storage for this project stage.

Note: more advanced apps may use httpOnly cookies.  
This project uses localStorage for simplicity.

---

## 10. UI-only vs real backend forms

### Contact form

- Validates locally
- Shows success message
- Does not call API

### Login/Register forms

- Validate locally
- Call API
- Depend on Postgres through Express

**Lesson:** same visual form pattern can be demo-only or fully wired.

---

## 11. Accessibility snippets you saw

```jsx
aria-hidden="true"
```

Used on decorative ornaments.

```jsx
aria-label="..."
```

Used on buttons/sections for clearer screen-reader names.

Good habit: if something is visual-only, hide it from assistive tech.

---

## 12. Debugging mindset for juniors

When something looks broken, ask:

1. Is the route correct in `App.jsx`?
2. Is the component actually rendered?
3. Is CSS class spelled the same in JSX and CSS?
4. For auth: is backend running?
5. For auth: is Postgres configured and `users` table created?
6. Open browser DevTools → Network tab to inspect API calls
7. Open Console for JavaScript errors

---

## 13. Practice exercises

Try these to learn faster:

1. Change the Contact success message text
2. Add a new menu drink using `MenuItem`
3. Change navbar brand subtitle
4. Add a new route page called `/events` (even if simple)
5. Read one register request in DevTools Network tab end-to-end

---

## 14. File map cheat sheet

| Want to change... | Open... |
|-------------------|---------|
| Routes / global nav | `src/App.jsx`, `components/Navbar.jsx` |
| Homepage celestial look | `components/Heros.jsx`, `App.css` |
| Cocktail menu content | `components/Cocktails.jsx` |
| Our Story content | `components/OurStory.jsx` |
| Contact form | `pages/Contact.jsx` |
| Login UI | `pages/Login.jsx` |
| Register UI | `pages/Register.jsx` |
| Auth session helpers | `lib/auth.js` |
| Most visual styling | `App.css` |

---

*End of Frontend Code Walkthrough*
