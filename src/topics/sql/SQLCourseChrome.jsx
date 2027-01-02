import { useState } from "react";
import { Link } from "react-router-dom";
import "./SQLCourseChrome.css";

function CodeMark() {
  return (
    <span className="sql-chrome-brand-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
      </svg>
    </span>
  );
}

function Brand() {
  return (
    <Link className="sql-chrome-brand" to="/" aria-label="BSK Coding home">
      <CodeMark />
      <span>
        <b>BSK <span>CODING</span></b>
        <small>Code. Learn. Grow.</small>
      </span>
    </Link>
  );
}

export function SQLCourseHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "dark",
  );

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    document.body.dataset.theme = next;
    localStorage.setItem("bsk_theme", next);
  };

  return (
    <header className="sql-chrome-header">
      <div className="sql-chrome-container sql-chrome-nav">
        <Brand />
        <nav
          className={`sql-chrome-menu${menuOpen ? " is-open" : ""}`}
          aria-label="Primary"
        >
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><a href="https://topmate.io/venkatesh_bharath" target="_blank" rel="noreferrer">1:1 Call</a></li>
            <li><a href="https://www.youtube.com/@bskcoding" target="_blank" rel="noreferrer">YouTube</a></li>
          </ul>
          <div className="sql-chrome-actions">
            <Link className="sql-chrome-btn ghost" to="/login">Login</Link>
            <Link className="sql-chrome-btn primary" to="/register">Register</Link>
          </div>
        </nav>
        <div className="sql-chrome-tools">
          <button
            type="button"
            className="sql-chrome-icon"
            aria-label="Toggle light / dark theme"
            onClick={toggleTheme}
          >
            {theme === "dark" ? "☀" : "☾"}
          </button>
          <button
            type="button"
            className="sql-chrome-icon sql-chrome-burger"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

export function SQLCourseFooter() {
  return (
    <footer className="sql-chrome-footer">
      <div className="sql-chrome-container">
        <div className="sql-chrome-footer-top">
          <Brand />
          <nav aria-label="Footer">
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><a href="https://topmate.io/venkatesh_bharath" target="_blank" rel="noreferrer">1:1 Call</a></li>
              <li><a href="https://www.youtube.com/@bskcoding" target="_blank" rel="noreferrer">YouTube</a></li>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/register">Register</Link></li>
            </ul>
          </nav>
        </div>
        <div className="sql-chrome-footer-bottom">
          <span>© 2026 BSK Coding. All rights reserved.</span>
          <span>Code. Learn. Grow.</span>
        </div>
      </div>
    </footer>
  );
}
