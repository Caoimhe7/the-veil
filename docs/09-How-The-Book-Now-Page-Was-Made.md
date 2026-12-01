# Learn Book Now / Reservations Page

**Files:** `pages/BookNow.jsx`, `components/Reservations.jsx`, book-now CSS in `App.css`

---

## 1. Route chain

```text
/reservations
 → BookNow.jsx
 → Reservations.jsx
```

Navbar “Book Now” and homepage button both go here.

---

## 2. What the page currently is

A branded reservation **UI form** with fields:

- First Name
- Last Name
- Email
- Phone Number
- Number of Guests
- Booking Date
- Booking Time
- Special Requests
- Submit button: Book My Table

---

## 3. Important truth for learners

This form is **not yet wired to PostgreSQL/backend**.

Unlike Login/Register:
- no `fetch`
- no API route
- no DB insert for bookings

It is presentation + HTML form structure ready for future backend.

---

## 4. Structure meaning

`BookNow.jsx` = route wrapper  
`Reservations.jsx` = actual form UI

This mirrors Home/Homepage pattern.

---

## 5. CSS classes used

- `.book-now-background`
- `.book-now-header`
- `.booking-form-container`
- `.booking-field`
- `.book-now-button`

These same field/button styles are reused by Login/Register/Contact for consistency.

---

## 6. How you could extend it later

1. Add React state for each field
2. Validate required values
3. `POST /api/reservations`
4. Create `reservations` table in Postgres
5. Show success/error messages

That would make booking full-stack, like auth.

---

## 7. Junior comparison table

| Feature | Book Now | Login | Contact |
|---------|----------|-------|---------|
| Nice UI | Yes | Yes | Yes |
| React state validation | No (basic HTML) | Yes | Yes |
| API call | No | Yes | No |
| Database | No | Yes | No |

Understanding these differences is a major junior milestone.

---

*You now have page-level mastery docs for all customer-facing areas.*
