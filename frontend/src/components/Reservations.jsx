import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiUrl, authFetch, getToken, getUser } from "../lib/auth";

const INITIAL_FORM = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  guests: "2",
  bookingDate: "",
  bookingTime: "",
  specialRequests: "",
};

function Reservations() {
  const user = getUser();
  const isLoggedIn = Boolean(getToken());

  const [form, setForm] = useState({
    ...INITIAL_FORM,
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    email: user?.email || "",
    phone: user?.phone || "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const currentUser = getUser();
    if (!currentUser) return;

    setForm((current) => ({
      ...current,
      firstName: current.firstName || currentUser.firstName || "",
      lastName: current.lastName || currentUser.lastName || "",
      email: current.email || currentUser.email || "",
      phone: current.phone || currentUser.phone || "",
    }));
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setIsSubmitting(true);

    const payload = {
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      phone: form.phone,
      guests: Number(form.guests),
      bookingDate: form.bookingDate,
      bookingTime: form.bookingTime,
      specialRequests: form.specialRequests,
    };

    try {
      const response = isLoggedIn
        ? await authFetch("/api/reservations", {
            method: "POST",
            body: JSON.stringify(payload),
          })
        : await fetch(apiUrl("/api/reservations"), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setError(data.error || "Unable to save reservation.");
        return;
      }

      setSuccess(
        isLoggedIn
          ? "Your table is booked. You can view it anytime in My Account."
          : "Your table is booked as a guest. Create an account next time to keep reservations in My Account."
      );
      setForm((current) => ({
        ...INITIAL_FORM,
        firstName: current.firstName,
        lastName: current.lastName,
        email: current.email,
        phone: current.phone,
        guests: "2",
      }));
    } catch {
      setError("Unable to reach the server. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="book-now-background">
      <div className="book-now-header">
        <h1>Book Now</h1>
        <p>
          Join us at THE VEIL for an unforgettable evening. Reserve your table
          and we will take care of the rest.
        </p>
      </div>

      <div className="booking-form-container">
        {!isLoggedIn ? (
          <div className="booking-login-note">
            <p>
              You can reserve as a guest, or{" "}
              <Link to="/login">log in</Link> /{" "}
              <Link to="/register">create an account</Link> to keep bookings in
              My Account.
            </p>
          </div>
        ) : null}

        <form onSubmit={handleSubmit}>
          {error ? <p className="account-error">{error}</p> : null}
          {success ? <p className="account-success">{success}</p> : null}

          <div className="booking-field">
            <label htmlFor="booking-first-name">First Name</label>
            <input
              id="booking-first-name"
              name="firstName"
              type="text"
              value={form.firstName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="booking-field">
            <label htmlFor="booking-last-name">Last Name</label>
            <input
              id="booking-last-name"
              name="lastName"
              type="text"
              value={form.lastName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="booking-field">
            <label htmlFor="booking-email">Email</label>
            <input
              id="booking-email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="booking-field">
            <label htmlFor="booking-phone">Phone Number</label>
            <input
              id="booking-phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="booking-field">
            <label htmlFor="booking-guests">Number of Guests</label>
            <input
              id="booking-guests"
              name="guests"
              type="number"
              min="1"
              value={form.guests}
              onChange={handleChange}
              required
            />
          </div>

          <div className="booking-field">
            <label htmlFor="booking-date">Booking Date</label>
            <input
              id="booking-date"
              name="bookingDate"
              type="date"
              value={form.bookingDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="booking-field">
            <label htmlFor="booking-time">Booking Time</label>
            <input
              id="booking-time"
              name="bookingTime"
              type="time"
              value={form.bookingTime}
              onChange={handleChange}
              required
            />
          </div>

          <div className="booking-field">
            <label htmlFor="booking-requests">Special Requests</label>
            <textarea
              id="booking-requests"
              name="specialRequests"
              value={form.specialRequests}
              onChange={handleChange}
            />
          </div>

          <div className="booking-field">
            <button
              className="book-now-button"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Booking..."
                : isLoggedIn
                  ? "Book My Table"
                  : "Book as Guest"}
            </button>
          </div>

          {isLoggedIn ? (
            <p className="booking-account-hint">
              After booking, view everything in{" "}
              <Link to="/account">My Account</Link>.
            </p>
          ) : (
            <p className="booking-account-hint">
              Want saved reservations later?{" "}
              <Link to="/register">Create an account</Link>.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default Reservations;
