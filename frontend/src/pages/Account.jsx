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
  const [isSaving, setIsSaving] = useState(false);
  const [isLoadingReservations, setIsLoadingReservations] = useState(true);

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
                <h3>
                  {formatDate(reservation.booking_date)} ·{" "}
                  {formatTime(reservation.booking_time)}
                </h3>
                <p>
                  {reservation.guests} guest{reservation.guests === 1 ? "" : "s"}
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
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default Account;
