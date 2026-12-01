import { useState } from "react";
import { Link } from "react-router-dom";
import { apiUrl } from "../lib/auth";

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (!name || !email || !subject || !message) {
      setError("Please complete all fields before sending your message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (message.length < 10) {
      setError("Please share a little more detail in your message.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(apiUrl("/api/contact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setError(data.error || "Unable to send your message right now.");
        return;
      }

      setForm(INITIAL_FORM);
      setSuccess(
        data.message ||
          "Thank you for reaching out. Your message has been received, and our team will be in touch soon."
      );
    } catch {
      setError("Unable to reach the server. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="contact-page">
      <header className="contact-hero">
        <p className="contact-eyebrow">THE VEIL</p>
        <h1>Contact</h1>
        <p className="contact-intro">
          Questions about reservations, private evenings, or our celestial
          cocktail menu? Send us a note and we will help you plan the night.
        </p>
        <div className="contact-ornament" aria-hidden="true" />
      </header>

      <div className="contact-layout">
        <aside className="contact-details">
          <h2>Visit & Enquire</h2>
          <p className="contact-details-copy">
            We are here for bookings, celebrations, and anything you would like
            to know before stepping through The Veil.
          </p>

          <div className="contact-detail-item">
            <h3>Email</h3>
            <p>hello@theveil.bar</p>
          </div>

          <div className="contact-detail-item">
            <h3>Phone</h3>
            <p>+44 20 7946 0123</p>
          </div>

          <div className="contact-detail-item">
            <h3>Address</h3>
            <p>
              14 Nightingale Lane
              <br />
              London, W1K 2AB
            </p>
          </div>

          <div className="contact-detail-item">
            <h3>Hours</h3>
            <p>
              Tue – Thu: 5pm – 12am
              <br />
              Fri – Sat: 5pm – 1am
              <br />
              Sunday: 4pm – 11pm
            </p>
          </div>

          <p className="contact-reserve-note">
            Prefer a table tonight?{" "}
            <Link to="/reservations">Book a reservation</Link>
          </p>
        </aside>

        <section className="contact-form-panel" aria-label="Contact form">
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            {error ? <p className="contact-error">{error}</p> : null}
            {success ? <p className="contact-success">{success}</p> : null}

            <div className="booking-field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="booking-field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="booking-field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="booking-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={6}
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            <div className="booking-field">
              <button
                className="book-now-button"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}

export default Contact;
