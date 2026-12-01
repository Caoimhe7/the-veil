# Learn Navbar Build

**Files:** `components/Navbar.jsx`, navbar CSS in `App.css`, mount point in `App.jsx`

---

## 1. Why navbar is global

Originally navbar was only inside Homepage.  
That meant other pages had no navigation.

Now in `App.jsx`:

```jsx
<>
  <Navbar />
  <Routes>...</Routes>
</>
```

One navbar for every route.

---

## 2. What Navbar contains

1. Brand link (`THE VEIL` + Celestial Cocktails)
2. Desktop link list
3. Mobile menu button (hamburger/X)
4. Mobile fullscreen menu (conditional render)

Links:
- Home, Menus, Our Story, Book Now, Log In, Register, Contact

---

## 3. Key React concepts used

### `useState`
```js
const [isMenuOpen, setIsMenuOpen] = useState(false);
```
Tracks whether mobile menu is open.

### Conditional rendering
```jsx
{isMenuOpen && (<nav className="mobile-nav">...</nav>)}
```
Menu appears only when open.

### `Link`
Client-side routing without full page reload.

### `closeMenu`
Used on mobile links so menu closes after navigation.

---

## 4. Styling ideas

- gradient navy header bar
- gold bottom border
- uppercase spaced links
- underline hover via `::after`
- Book Now as bordered pill CTA
- mobile overlay with radial night gradient

---

## 5. Accessibility

- `aria-label` on menu button
- `aria-expanded` reflects open/closed
- separate aria labels for desktop/mobile nav

---

## 6. Junior debugging tips

- Desktop links missing on small screens? Check `@media (max-width: 960px)` hiding `.desktop-nav`
- Mobile button not showing on large screens? Same media query controls `display`
- Links not working? Confirm `BrowserRouter` wraps app

---

*Next: Menus page guide*
