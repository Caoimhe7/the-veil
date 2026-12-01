import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiUrl } from "../lib/auth";

function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    setIsSubmitting(true);

    try {
      const response = await fetch(apiUrl("/api/auth/forgot-password"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setError(data.error || "Unable to start password reset.");
        return;
      }

      if (data.resetToken) {
        navigate(`/reset-password?token=${encodeURIComponent(data.resetToken)}`);
        return;
      }

      setMessage(
        data.message ||
          "If that email is registered, check your inbox for reset instructions."
      );
    } catch {
      setError("Unable to reach the server. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="auth-page">
      <header className="auth-hero">
        <p className="auth-eyebrow">THE VEIL</p>
        <h1>Forgot Password</h1>
        <p className="auth-intro">
          Enter the email on your account and we will help you choose a new
          password.
        </p>
        <div className="auth-ornament" aria-hidden="true" />
      </header>

      <div className="auth-form-container">
        <form className="auth-form" onSubmit={handleSubmit}>
          {error ? <p className="auth-error">{error}</p> : null}
          {message ? <p className="auth-success">{message}</p> : null}

          <div className="booking-field">
            <label htmlFor="forgot-email">Email</label>
            <input
              id="forgot-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="booking-field">
            <button
              className="book-now-button"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Checking..." : "Continue"}
            </button>
          </div>
        </form>

        <p className="auth-note">
          Forgot which email you used? Create a new account, or book as a guest
          without signing in.
        </p>

        <p className="auth-switch">
          Remembered it? <Link to="/login">Back to sign in</Link>
        </p>
      </div>
    </main>
  );
}

export default ForgotPassword;
