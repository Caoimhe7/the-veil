# Learn Menus Page Build

**Files:** `pages/Menus.jsx`, `components/Cocktails.jsx`, menus CSS in `App.css`, cocktail images in `public/images`

---

## 1. Route chain

```text
/menus
 → Menus.jsx
 → Cocktails.jsx + Footer.jsx
```

---

## 2. What was improved

Before: plain text cards.  
After:
- brand hero
- featured cocktail photos
- cleaner drink rows
- clear subsection headings for wine/beer/spirits

---

## 3. Hero pattern

- eyebrow `THE VEIL`
- title `Menus`
- intro sentence
- `menu-ornament` gold line (`aria-hidden`)

---

## 4. Featured images

Two figures:
- `/images/cocktail-blue-veil.jpg`
- `/images/cocktail-espresso-martini.jpg`

Each has name + label (Signature/Classic).

---

## 5. `MenuItem` component (important pattern)

```jsx
<MenuItem name="..." price="..." description="..." />
```

Renders:
- name
- dotted leader
- price
- description paragraph

This replaced messy repeated text/`<br />` content.

**Lesson:** repeated UI should become a component.

---

## 6. Drink groups in Wine/Beer/Spirits card

Sections:
1. Champagne & Wine
2. Beer & Cider
3. Spirits · 25ml

Styled with `.drink-group-heading` so headings clearly introduce drinks underneath.

---

## 7. Layout technique

Desktop uses CSS columns for category cards.  
Mobile switches to single-column grid via media query.

---

## 8. Junior exercises

1. Add one new cocktail with `MenuItem`
2. Change a featured image caption
3. Rename “Beer & Cider” and observe heading style still applies

---

*Next: Our Story guide*
