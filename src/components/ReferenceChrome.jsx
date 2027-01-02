import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getCurrentUser, logout } from "../utils/auth";
import "./ReferenceChrome.css";

function Brand() {
  return (
    <Link className="reference-brand" to="/" aria-label="BSK Coding home">
      <span className="reference-brand-mark">
        <img src={`${import.meta.env.BASE_URL}bsk.png`} alt="BSK Coding" />
      </span>
      <span className="reference-brand-text">
        <span className="reference-brand-name">
          BSK <span>CODING</span>
        </span>
        <span className="reference-brand-tag">Code. Learn. Grow.</span>
      </span>
    </Link>
  );
}

function AuthLinks({ user, compact = false }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  if (user) {
    return (
      <>
        <Link className={compact ? "reference-footer-link" : "reference-btn reference-btn-ghost"} to="/profile">
          {user.name || "Profile"}
        </Link>
        <button
          className={compact ? "reference-footer-link reference-footer-button" : "reference-btn reference-btn-primary"}
          type="button"
          onClick={handleLogout}
        >
          Logout
        </button>
      </>
    );
  }

  return (
    <>
      <Link className={compact ? "reference-footer-link" : "reference-btn reference-btn-ghost"} to="/login">
        Login
      </Link>
      <Link className={compact ? "reference-footer-link" : "reference-btn reference-btn-primary"} to="/register">
        Register
      </Link>
    </>
  );
}

export function ReferenceChromeHeader({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(getCurrentUser());

  useEffect(() => {
    const syncUser = () => setUser(getCurrentUser());
    window.addEventListener("storage", syncUser);
    window.addEventListener("bsk-auth-change", syncUser);
    return () => {
      window.removeEventListener("storage", syncUser);
      window.removeEventListener("bsk-auth-change", syncUser);
    };
  }, []);

  return (
    <header className="reference-chrome-header">
      <div className="reference-chrome-container reference-chrome-nav">
        <Brand />
        <button
          className="reference-chrome-menu-button"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav
          className={`reference-chrome-menu${menuOpen ? " is-open" : ""}`}
          aria-label="Primary"
        >
          <ul className="reference-chrome-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><a href="https://topmate.io/venkatesh_bharath" target="_blank" rel="noreferrer">1:1 Call</a></li>
            <li><a className="reference-youtube" href="https://www.youtube.com/@bskcoding" target="_blank" rel="noreferrer">YouTube</a></li>
          </ul>
          <div className="reference-chrome-actions">
            <AuthLinks user={user} />
          </div>
        </nav>
        <div className="reference-chrome-tools">
          <button
            className="reference-chrome-theme"
            type="button"
            aria-label="Toggle light / dark theme"
            onClick={onToggleTheme}
          >
            {theme === "dark" ? "☀" : "☾"}
          </button>
        </div>
      </div>
    </header>
  );
}

export function ReferenceChromeFooter() {
  const [user, setUser] = useState(getCurrentUser());

  useEffect(() => {
    const syncUser = () => setUser(getCurrentUser());
    window.addEventListener("storage", syncUser);
    window.addEventListener("bsk-auth-change", syncUser);
    return () => {
      window.removeEventListener("storage", syncUser);
      window.removeEventListener("bsk-auth-change", syncUser);
    };
  }, []);

  return (
    <footer className="reference-chrome-footer">
      <div className="reference-chrome-container">
        <div className="reference-chrome-footer-top">
          <Brand />
          <nav aria-label="Footer">
            <ul className="reference-chrome-footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><a href="https://topmate.io/venkatesh_bharath" target="_blank" rel="noreferrer">1:1 Call</a></li>
              <li><a href="https://www.youtube.com/@bskcoding" target="_blank" rel="noreferrer">YouTube</a></li>
              <li><AuthLinks user={user} compact /></li>
            </ul>
          </nav>
        </div>
        <div className="reference-chrome-footer-bottom">
          <span>© 2026 BSK Coding. All rights reserved.</span>
          <span>Code. Learn. Grow.</span>
        </div>
      </div>
    </footer>
  );
}

export default function ReferenceChrome({ children, theme, onToggleTheme }) {
  const [internalTheme, setInternalTheme] = useState(
    () => document.documentElement.dataset.theme || "dark",
  );
  const toggleInternalTheme = () => {
    const next = internalTheme === "light" ? "dark" : "light";
    setInternalTheme(next);
    document.documentElement.dataset.theme = next;
    document.body.dataset.theme = next;
    localStorage.setItem("bsk_theme", next);
    window.dispatchEvent(
      new CustomEvent("bsk-theme-change", { detail: next }),
    );
  };

  return (
    <>
      <ReferenceChromeHeader
        theme={theme || internalTheme}
        onToggleTheme={onToggleTheme || toggleInternalTheme}
      />
      {children}
      <ReferenceChromeFooter />
    </>
  );
}
