import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authFetch, getToken, getUser, setSession } from "../lib/auth";

function formatDate(value) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatTime(value) {
  if (!value) return "";
  return String(value).slice(0, 5);
}

function toDateInput(value) {
  if (!value) return "";
  const raw = String(value);
  if (/^\d{4}-\d{2}-\d{2}/.test(raw)) return raw.slice(0, 10);
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().slice(0, 10);
}

function reservationToForm(reservation) {
  return {
    firstName: reservation.first_name || "",
    lastName: reservation.last_name || "",
    email: reservation.email || "",
    phone: reservation.phone || "",
    guests: String(reservation.guests || 1),
    bookingDate: toDateInput(reservation.booking_date),
    bookingTime: formatTime(reservation.booking_time),
    specialRequests: reservation.special_requests || "",
  };
}

function Account() {
  const navigate = useNavigate();
  const existingUser = getUser();

  const [form, setForm] = useState({
    firstName: existingUser?.firstName || "",
    lastName: existingUser?.lastName || "",
    email: existingUser?.email || "",
    phone: existingUser?.phone || "",
    password: "",
  });
  const [reservations, setReservations] = useState([]);
  const [profileMessage, setProfileMessage] = useState("");
  const [profileError, setProfileError] = useState("");
  const [reservationsError, setReservationsError] = useState("");
  const [reservationMessage, setReservationMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isLoadingReservations, setIsLoadingReservations] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState(null);
  const [isSavingReservation, setIsSavingReservation] = useState(false);

  useEffect(() => {
    if (!getToken()) {
      navigate("/login");
      return;
    }

    async function loadAccount() {
      try {
        const profileResponse = await authFetch("/api/auth/me");
        const profileData = await profileResponse.json().catch(() => ({}));

        if (!profileResponse.ok) {
          navigate("/login");
          return;
        }

        setForm({
          firstName: profileData.user.firstName || "",
          lastName: profileData.user.lastName || "",
          email: profileData.user.email || "",
          phone: profileData.user.phone || "",
          password: "",
        });
        setSession({ token: getToken(), user: profileData.user });

        const reservationsResponse = await authFetch("/api/reservations/mine");
        const reservationsData = await reservationsResponse.json().catch(() => ({}));

        if (!reservationsResponse.ok) {
          setReservationsError(
            reservationsData.error || "Unable to load reservations."
          );
          return;
        }

        setReservations(reservationsData.reservations || []);
      } catch {
        setReservationsError("Unable to reach the server.");
      } finally {
        setIsLoadingReservations(false);
      }
    }

    loadAccount();
  }, [navigate]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleEditChange(event) {
    const { name, value } = event.target;
    setEditForm((current) => ({ ...current, [name]: value }));
  }

  function startEditing(reservation) {
    setReservationsError("");
    setReservationMessage("");
    setEditingId(reservation.id);
    setEditForm(reservationToForm(reservation));
  }

  function cancelEditing() {
    setEditingId(null);
    setEditForm(null);
  }

  async function handleProfileSubmit(event) {
    event.preventDefault();
    setProfileError("");
    setProfileMessage("");
    setIsSaving(true);

    try {
      const response = await authFetch("/api/auth/me", {
        method: "PATCH",
        body: JSON.stringify({
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          phone: form.phone,
          password: form.password || undefined,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setProfileError(data.error || "Unable to update account.");
        return;
      }

      setSession({ token: data.token, user: data.user });
      setForm((current) => ({
        ...current,
        firstName: data.user.firstName || "",
        lastName: data.user.lastName || "",
        email: data.user.email || "",
        phone: data.user.phone || "",
        password: "",
      }));
      setProfileMessage("Your account details have been updated.");
    } catch {
      setProfileError("Unable to reach the server.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleReservationSave(event) {
    event.preventDefault();
    if (!editingId || !editForm) return;

    setReservationsError("");
    setReservationMessage("");
    setIsSavingReservation(true);

    try {
      const response = await authFetch(`/api/reservations/${editingId}`, {
        method: "PATCH",
        body: JSON.stringify({
          firstName: editForm.firstName,
          lastName: editForm.lastName,
          email: editForm.email,
          phone: editForm.phone,
          guests: Number(editForm.guests),
          bookingDate: editForm.bookingDate,
          bookingTime: editForm.bookingTime,
          specialRequests: editForm.specialRequests,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setReservationsError(data.error || "Unable to update reservation.");
        return;
      }

      setReservations((current) =>
        current.map((item) =>
          item.id === editingId ? data.reservation : item
        )
      );
      setReservationMessage("Reservation updated.");
      cancelEditing();
    } catch {
      setReservationsError("Unable to reach the server.");
    } finally {
      setIsSavingReservation(false);
    }
  }

  async function handleReservationCancel(reservationId) {
    const confirmed = window.confirm(
      "Cancel this reservation? This cannot be undone."
    );
    if (!confirmed) return;

    setReservationsError("");
    setReservationMessage("");

    try {
      const response = await authFetch(`/api/reservations/${reservationId}`, {
        method: "DELETE",
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setReservationsError(data.error || "Unable to cancel reservation.");
        return;
      }

      setReservations((current) =>
        current.filter((item) => item.id !== reservationId)
      );
      if (editingId === reservationId) {
        cancelEditing();
      }
      setReservationMessage("Reservation cancelled.");
    } catch {
      setReservationsError("Unable to reach the server.");
    }
  }

  return (
    <main className="account-page">
      <header className="account-hero">
        <p className="account-eyebrow">THE VEIL</p>
        <h1>My Account</h1>
        <p className="account-intro">
          View your reservations and keep your details up to date.
        </p>
        <div className="account-ornament" aria-hidden="true" />
      </header>

      <div className="account-layout">
        <section className="account-panel">
          <h2>Account Details</h2>
          <p className="account-panel-copy">
            Edit your profile information. Leave password blank to keep your
            current password.
          </p>

          <form className="account-form" onSubmit={handleProfileSubmit}>
            {profileError ? <p className="account-error">{profileError}</p> : null}
            {profileMessage ? (
              <p className="account-success">{profileMessage}</p>
            ) : null}

            <div className="booking-field">
              <label htmlFor="account-first-name">First Name</label>
              <input
                id="account-first-name"
                name="firstName"
                type="text"
                value={form.firstName}
                onChange={handleChange}
              />
            </div>

            <div className="booking-field">
              <label htmlFor="account-last-name">Last Name</label>
              <input
                id="account-last-name"
                name="lastName"
                type="text"
                value={form.lastName}
                onChange={handleChange}
              />
            </div>

            <div className="booking-field">
              <label htmlFor="account-email">Email</label>
              <input
                id="account-email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="booking-field">
              <label htmlFor="account-phone">Phone</label>
              <input
                id="account-phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
              />
            </div>

            <div className="booking-field">
              <label htmlFor="account-password">New Password</label>
              <input
                id="account-password"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                minLength={8}
                placeholder="Leave blank to keep current password"
              />
            </div>

            <div className="booking-field">
              <button className="book-now-button" type="submit" disabled={isSaving}>
                {isSaving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </section>

        <section className="account-panel">
          <div className="account-panel-header">
            <h2>My Reservations</h2>
            <Link to="/reservations" className="account-book-link">
              Book another table
            </Link>
          </div>

          {isLoadingReservations ? (
            <p className="account-panel-copy">Loading reservations...</p>
          ) : null}

          {reservationsError ? (
            <p className="account-error">{reservationsError}</p>
          ) : null}

          {reservationMessage ? (
            <p className="account-success">{reservationMessage}</p>
          ) : null}

          {!isLoadingReservations && !reservationsError && reservations.length === 0 ? (
            <div className="account-empty">
              <p>You have no reservations yet.</p>
              <Link to="/reservations" className="book-now-button">
                Book Now
              </Link>
            </div>
          ) : null}

          <div className="reservation-list">
            {reservations.map((reservation) => (
              <article key={reservation.id} className="reservation-card">
                {editingId === reservation.id && editForm ? (
                  <form
                    className="reservation-edit-form"
                    onSubmit={handleReservationSave}
                  >
                    <h3>Edit reservation</h3>

                    <div className="booking-field">
                      <label htmlFor={`edit-first-${reservation.id}`}>
                        First Name
                      </label>
                      <input
                        id={`edit-first-${reservation.id}`}
                        name="firstName"
                        type="text"
                        value={editForm.firstName}
                        onChange={handleEditChange}
                        required
                      />
                    </div>

                    <div className="booking-field">
                      <label htmlFor={`edit-last-${reservation.id}`}>
                        Last Name
                      </label>
                      <input
                        id={`edit-last-${reservation.id}`}
                        name="lastName"
                        type="text"
                        value={editForm.lastName}
                        onChange={handleEditChange}
                        required
                      />
                    </div>

                    <div className="booking-field">
                      <label htmlFor={`edit-email-${reservation.id}`}>
                        Email
                      </label>
                      <input
                        id={`edit-email-${reservation.id}`}
                        name="email"
                        type="email"
                        value={editForm.email}
                        onChange={handleEditChange}
                        required
                      />
                    </div>

                    <div className="booking-field">
                      <label htmlFor={`edit-phone-${reservation.id}`}>
                        Phone
                      </label>
                      <input
                        id={`edit-phone-${reservation.id}`}
                        name="phone"
                        type="tel"
                        value={editForm.phone}
                        onChange={handleEditChange}
                        required
                      />
                    </div>

                    <div className="booking-field">
                      <label htmlFor={`edit-guests-${reservation.id}`}>
                        Guests
                      </label>
                      <input
                        id={`edit-guests-${reservation.id}`}
                        name="guests"
                        type="number"
                        min="1"
                        value={editForm.guests}
                        onChange={handleEditChange}
                        required
                      />
                    </div>

                    <div className="booking-field">
                      <label htmlFor={`edit-date-${reservation.id}`}>
                        Date
                      </label>
                      <input
                        id={`edit-date-${reservation.id}`}
                        name="bookingDate"
                        type="date"
                        value={editForm.bookingDate}
                        onChange={handleEditChange}
                        required
                      />
                    </div>

                    <div className="booking-field">
                      <label htmlFor={`edit-time-${reservation.id}`}>
                        Time
                      </label>
                      <input
                        id={`edit-time-${reservation.id}`}
                        name="bookingTime"
                        type="time"
                        value={editForm.bookingTime}
                        onChange={handleEditChange}
                        required
                      />
                    </div>

                    <div className="booking-field">
                      <label htmlFor={`edit-notes-${reservation.id}`}>
                        Special Requests
                      </label>
                      <textarea
                        id={`edit-notes-${reservation.id}`}
                        name="specialRequests"
                        value={editForm.specialRequests}
                        onChange={handleEditChange}
                      />
                    </div>

                    <div className="reservation-actions">
                      <button
                        className="book-now-button"
                        type="submit"
                        disabled={isSavingReservation}
                      >
                        {isSavingReservation ? "Saving..." : "Save Reservation"}
                      </button>
                      <button
                        type="button"
                        className="reservation-secondary-button"
                        onClick={cancelEditing}
                        disabled={isSavingReservation}
                      >
                        Cancel Edit
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <h3>
                      {formatDate(reservation.booking_date)} ·{" "}
                      {formatTime(reservation.booking_time)}
                    </h3>
                    <p>
                      {reservation.guests} guest
                      {reservation.guests === 1 ? "" : "s"}
                    </p>
                    <p>
                      {reservation.first_name} {reservation.last_name}
                    </p>
                    <p>{reservation.email}</p>
                    <p>{reservation.phone}</p>
                    {reservation.special_requests ? (
                      <p className="reservation-notes">
                        Notes: {reservation.special_requests}
                      </p>
                    ) : null}

                    <div className="reservation-actions">
                      <button
                        type="button"
                        className="reservation-secondary-button"
                        onClick={() => startEditing(reservation)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="reservation-danger-button"
                        onClick={() => handleReservationCancel(reservation.id)}
                      >
                        Cancel Booking
                      </button>
                    </div>
                  </>
                )}
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default Account;
