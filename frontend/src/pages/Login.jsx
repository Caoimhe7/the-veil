import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiUrl, setSession } from "../lib/auth";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch(apiUrl("/api/auth/login"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setError(data.error || "Unable to sign in.");
        return;
      }

      setSession({ token: data.token, user: data.user });
      navigate("/");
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
        <h1>Log In</h1>
        <p className="auth-intro">
          Welcome back. Sign in to continue your evening with us.
        </p>
        <div className="auth-ornament" aria-hidden="true" />
      </header>

      <div className="auth-form-container">
        <form className="auth-form" onSubmit={handleSubmit}>
          {error ? <p className="auth-error">{error}</p> : null}

          <div className="booking-field">
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="booking-field">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          <p className="auth-forgot">
            <Link to="/forgot-password">Forgot password?</Link>
          </p>

          <div className="booking-field">
            <button
              className="book-now-button"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Signing In..." : "Sign In"}
            </button>
          </div>
        </form>

        <p className="auth-switch">
          New to The Veil? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </main>
  );
}

export default Login;
