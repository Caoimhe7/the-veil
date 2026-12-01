# THE VEIL — Contact Page Build Walkthrough

**For:** self-taught / junior developers  
**Goal:** understand exactly how the Contact Us page was built, what each part means, and why it is UI-only  
**Main files:** `frontend/src/pages/Contact.jsx`, `frontend/src/App.css` (Contact section), route in `App.jsx`

---

## 1. What we built

A branded **Contact** page where customers can:

- see venue contact details
- fill in a message form
- get validation errors if fields are wrong
- see a success message after submit

### Important scope decision

This page is **UI only**.

That means:

- no Express endpoint
- no PostgreSQL table for messages
- no real email send

Submit simulates success in the browser so the page feels complete for customers/demo, while backend wiring can be added later.

---

## 2. Where it lives in the app

### Route already existed

In `App.jsx`:

```jsx
<Route path="/contact" element={<Contact />} />
```

Navbar already links to `/contact`.

### Before

`Contact.jsx` was only:

```jsx
<h1>Website testing page - contact us</h1>
```

### After

A full themed page with hero, details panel, and form panel.

---

## 3. Design pattern used (same family as Login/Menus)

The Contact page follows the site’s repeating visual language:

1. Eyebrow: `THE VEIL`
2. Big gold title: `Contact`
3. Short supporting intro
4. Gold ornament line
5. Content sections below

This consistency helps the website feel like one brand.

---

## 4. Page structure (JSX anatomy)

High-level structure in `Contact.jsx`:

```text
<main className="contact-page">
  <header className="contact-hero">...</header>

  <div className="contact-layout">
    <aside className="contact-details">...</aside>
    <section className="contact-form-panel">
      <form>...</form>
    </section>
  </div>
</main>
```

### Why this structure

- `<main>` = primary page content
- `<header>` = introduction
- `<aside>` = supporting info (email/phone/hours)
- `<section>` + `<form>` = interaction area

Semantic HTML improves clarity and accessibility.

---

## 5. State setup (React)

```js
const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const [form, setForm] = useState(INITIAL_FORM);
const [error, setError] = useState("");
const [success, setSuccess] = useState("");
const [isSubmitting, setIsSubmitting] = useState(false);
```

### What each state means

| State | Meaning |
|------|---------|
| `form` | current values typed into inputs |
| `error` | validation message shown in red/gold error box |
| `success` | confirmation message after “send” |
| `isSubmitting` | disables button and shows “Sending...” |

### Why `INITIAL_FORM` exists

So we can reset easily after success:

```js
setForm(INITIAL_FORM);
```

---

## 6. Handling typing (`handleChange`)

```js
function handleChange(event) {
  const { name, value } = event.target;
  setForm((current) => ({ ...current, [name]: value }));
}
```

### What this means

Each input has a `name` (`name`, `email`, `subject`, `message`).  
When user types, only that field updates inside the `form` object.

### Controlled inputs

```jsx
<input
  name="email"
  value={form.email}
  onChange={handleChange}
/>
```

React state is the source of truth for the input value.

---

## 7. Submit flow (`handleSubmit`) step by step

```js
event.preventDefault();
```

Stops the browser’s default full-page form reload.

### Step A — clear old messages

```js
setError("");
setSuccess("");
```

### Step B — read and trim values

```js
const name = form.name.trim();
...
```

`trim()` removes accidental spaces.

### Step C — validation rules

1. All fields required
2. Email must look like an email (regex check)
3. Message must be at least 10 characters

If validation fails:

```js
setError("...");
return;
```

No success happens.

### Step D — fake sending delay (UI only)

```js
setIsSubmitting(true);

window.setTimeout(() => {
  setForm(INITIAL_FORM);
  setSuccess("Thank you for reaching out...");
  setIsSubmitting(false);
}, 600);
```

### Why a timeout?

To mimic a short “sending” moment, even though no API call exists yet.  
This improves perceived polish for a UI-only form.

---

## 8. Why `noValidate` is on the form

```jsx
<form ... noValidate>
```

This turns off some default browser validation popups so our custom error messages are the main feedback.  
We still keep `required` attributes for semantics/accessibility support.

---

## 9. Contact details panel (left/aside)

Includes:

- Email: `hello@theveil.bar`
- Phone: `+44 20 7946 0123`
- Address
- Opening hours
- Link to `/reservations`

These are placeholder brand-appropriate details for the fictional venue.

### Why include details + form

Customers often want either:

- quick info (phone/hours), or
- a written enquiry

A good contact page provides both.

---

## 10. Form fields explained

| Field | Purpose |
|------|---------|
| Name | who is contacting |
| Email | where the bar could reply |
| Subject | quick topic |
| Message | full enquiry text |

Button states:

- normal: `Send Message`
- submitting: `Sending...` + disabled

Disabled button prevents double-clicks while “sending”.

---

## 11. Success and error UI

```jsx
{error ? <p className="contact-error">{error}</p> : null}
{success ? <p className="contact-success">{success}</p> : null}
```

### Conditional rendering meaning

- If `error` has text → show error box
- If `success` has text → show success box
- If empty string → show nothing

This is a very common React pattern.

---

## 12. CSS: how the page was styled

Styles were added at the bottom of `App.css` under:

```css
/* CONTACT PAGE */
```

### Key classes

| Class | Role |
|------|------|
| `.contact-page` | navy page background + padding |
| `.contact-hero` | centered intro block |
| `.contact-ornament` | thin gold decorative line |
| `.contact-layout` | 2-column grid (details + form) |
| `.contact-details` | info panel styling |
| `.contact-form` | form panel styling |
| `.contact-error` / `.contact-success` | feedback boxes |

### Layout behaviour

Desktop:

```text
[ details panel ] [ form panel ]
```

Mobile (`max-width: 860px`):

```text
[ details panel ]
[ form panel ]
```

Grid switches to one column so it remains readable on phones.

### Reused existing styles

Contact reuses:

- `.booking-field` for label/input spacing
- `.book-now-button` for the gold CTA button style

That keeps visual consistency with Book Now / Login.

---

## 13. Accessibility choices

- `htmlFor` + matching input `id` connects labels to inputs
- `aria-label="Contact form"` on the form section
- decorative ornament uses `aria-hidden="true"`
- semantic landmarks (`main`, `header`, `aside`, `section`)

These help keyboard and screen-reader users.

---

## 14. What was intentionally not done

No backend for Contact means:

- messages are not stored in PostgreSQL
- staff cannot view submissions in an admin table
- no email notification is sent

### How you could extend it later (learning path)

1. Create `contact_messages` table in Postgres
2. Add `POST /api/contact` in Express
3. Replace `setTimeout` success with real `fetch("/api/contact")`
4. Show API error messages if saving fails

That would turn this UI-only form into a full-stack feature, similar to auth.

---

## 15. How this differs from Login/Register

| Topic | Contact | Login/Register |
|------|---------|----------------|
| Talks to Express? | No | Yes |
| Uses PostgreSQL? | No | Yes |
| Stores password hash? | No | Yes |
| Success means | local UI confirmation | real account auth token |
| Can work with backend offline? | Yes | No |

This comparison is important for juniors: **similar form UI can hide very different system behaviour**.

---

## 16. Study exercises for Contact

1. Change success message text
2. Add a Phone field to the form state + JSX + validation
3. Change hours text in the details panel
4. Make message minimum length 20 and update the error text
5. Remove the timeout and make success appear instantly — then put it back and notice UX difference

---

## 17. Quick file checklist

To understand Contact fully, open:

1. `frontend/src/App.jsx` (route)
2. `frontend/src/components/Navbar.jsx` (link to Contact)
3. `frontend/src/pages/Contact.jsx` (all behaviour)
4. `frontend/src/App.css` from `/* CONTACT PAGE */` downward (all styling)

---

## 18. One-paragraph summary

The Contact page was rebuilt from a placeholder heading into a branded two-panel customer page. React state manages form values, validation errors, submitting status, and success feedback. Because the request was UI-only, submit does not call the backend; it validates locally and then shows a success message after a short simulated delay. Styling matches The Veil navy/gold system and reuses existing form/button patterns for consistency.

---

*End of Contact Page Build Walkthrough*
