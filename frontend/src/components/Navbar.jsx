import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AUTH_CHANGE_EVENT, clearSession, getUser } from "../lib/auth";

function getInitials(email = "") {
  const name = email.split("@")[0] || "U";
  const parts = name.split(/[._-]+/).filter(Boolean);

  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }

  return name.slice(0, 2).toUpperCase();
}

function getDisplayName(user) {
  if (user?.firstName || user?.lastName) {
    return `${user.firstName || ""} ${user.lastName || ""}`.trim();
  }

  const name = user?.email?.split("@")[0] || "Guest";
  return name.replace(/[._-]+/g, " ");
}

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const profileRef = useRef(null);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [user, setUser] = useState(() => getUser());

  useEffect(() => {
    setUser(getUser());
    setIsProfileOpen(false);
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function syncUser() {
      setUser(getUser());
    }

    window.addEventListener(AUTH_CHANGE_EVENT, syncUser);
    window.addEventListener("storage", syncUser);

    return () => {
      window.removeEventListener(AUTH_CHANGE_EVENT, syncUser);
      window.removeEventListener("storage", syncUser);
    };
  }, []);

  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  function handleLogout() {
    clearSession();
    setUser(null);
    setIsProfileOpen(false);
    closeMenu();
    navigate("/login");
  }

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleEscape(event) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isMenuOpen]);

  return (
    <header
      className={`homepage-header${isMenuOpen ? " homepage-header--menu-open" : ""}`}
    >
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <span className="navbar-brand-name">THE VEIL</span>
          <span className="navbar-brand-tag">Celestial Cocktails</span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary">
          <ul className="navbar-links">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/menus">Menus</Link>
            </li>
            <li>
              <Link to="/our-story">Our Story</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </nav>

        <div className="navbar-actions">
          {location.pathname !== "/" && (
            <Link
              to="/reservations"
              className="book-now-link navbar-book"
              onClick={closeMenu}
            >
              Book Now
            </Link>
          )}

          {user ? (
            <div className="navbar-profile" ref={profileRef}>
              <button
                type="button"
                className="navbar-profile-trigger"
                aria-expanded={isProfileOpen}
                aria-haspopup="menu"
                onClick={() => setIsProfileOpen((open) => !open)}
              >
                <span className="navbar-avatar" aria-hidden="true">
                  {getInitials(user.email)}
                </span>
                <span className="navbar-profile-copy">
                  <span className="navbar-profile-eyebrow">Account</span>
                  <span className="navbar-profile-name">
                    {getDisplayName(user)}
                  </span>
                </span>
              </button>

              {isProfileOpen && (
                <div className="navbar-profile-menu" role="menu">
                  <p className="navbar-profile-email">{user.email}</p>
                  <Link
                    to="/account"
                    className="navbar-menu-link"
                    role="menuitem"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    My Account
                  </Link>
                  <Link
                    to="/account"
                    className="navbar-menu-link"
                    role="menuitem"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    My Reservations
                  </Link>
                  <button
                    type="button"
                    className="navbar-logout"
                    role="menuitem"
                    onClick={handleLogout}
                  >
                    Log Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="navbar-auth">
              <Link to="/login" className="navbar-text-link">
                Log In
              </Link>
              <Link to="/register" className="navbar-register">
                Register
              </Link>
            </div>
          )}

          <button
            className="mobile-menu-button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={
              isMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                fill="none"
                stroke="currentColor"
                className="x-icon"
                viewBox="0 0 16 16"
              >
                <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="hamburger-icon"
              >
                <path d="M4 5h16" />
                <path d="M4 12h16" />
                <path d="M4 19h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav className="mobile-nav" aria-label="Mobile">
          <p className="mobile-nav-brand">THE VEIL</p>
          <ul>
            <li>
              <Link to="/" onClick={closeMenu}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/menus" onClick={closeMenu}>
                Menus
              </Link>
            </li>
            <li>
              <Link to="/our-story" onClick={closeMenu}>
                Our Story
              </Link>
            </li>
            <li>
              <Link to="/contact" onClick={closeMenu}>
                Contact
              </Link>
            </li>
            {location.pathname !== "/" && (
              <li>
                <Link
                  to="/reservations"
                  className="book-now-link"
                  onClick={closeMenu}
                >
                  Book Now
                </Link>
              </li>
            )}
          </ul>

          <div className="mobile-account">
            {user ? (
              <>
                <div className="mobile-account-card">
                  <span className="navbar-avatar" aria-hidden="true">
                    {getInitials(user.email)}
                  </span>
                  <div>
                    <p className="navbar-profile-eyebrow">Signed in</p>
                    <p className="navbar-profile-name">
                      {getDisplayName(user)}
                    </p>
                    <p className="navbar-profile-email">{user.email}</p>
                  </div>
                </div>
                <Link
                  to="/account"
                  className="navbar-menu-link"
                  onClick={closeMenu}
                >
                  My Account
                </Link>
                <button
                  type="button"
                  className="navbar-logout"
                  onClick={handleLogout}
                >
                  Log Out
                </button>
              </>
            ) : (
              <div className="navbar-auth mobile-auth">
                <Link to="/login" className="navbar-text-link" onClick={closeMenu}>
                  Log In
                </Link>
                <Link
                  to="/register"
                  className="navbar-register"
                  onClick={closeMenu}
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
