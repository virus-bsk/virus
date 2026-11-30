import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getFirebaseMaintenanceMessage,
  registerWithEmail,
} from "../utils/firebaseAuth";
import "./Register.css";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Password validation checks
  const hasMinLength = password.length >= 6;
  const hasNumber = /\d/.test(password);
  const hasSpecialChar = /[^a-zA-Z0-9]/.test(password);
  const isPasswordValid = hasMinLength && hasNumber && hasSpecialChar;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    // Password validation
    if (!isPasswordValid) {
      setError("Please meet all password requirements.");
      return;
    }

    try {
      const user = await registerWithEmail(name, email, password);
      localStorage.setItem(
        "bsk_current_user",
        JSON.stringify({
          id: user.uid,
          name: user.displayName || name,
          email: user.email,
        }),
      );
      navigate("/");
    } catch (err) {
      const code = err?.code || "";
      const maintenanceMessage = getFirebaseMaintenanceMessage(err);
      let msg = maintenanceMessage || "Registration failed. Please try again.";

      if (!maintenanceMessage && code === "auth/email-already-in-use") {
        msg =
          "This email is already registered. Please use a different email or sign in.";
      } else if (!maintenanceMessage && code === "auth/invalid-email") {
        msg = "Please enter a valid email address.";
      } else if (!maintenanceMessage && code === "auth/weak-password") {
        msg = "Password is too weak. Please use a stronger password.";
      } else if (!maintenanceMessage && code === "auth/too-many-requests") {
        msg = "Too many attempts. Please try again later.";
      } else if (!maintenanceMessage && err?.message) {
        msg = err.message;
      }

      setError(msg);
      console.error("Register error:", err);
    }
  };

  return (
    <div className="main-container auth-page">
      <div className="register-card">
        {/* Top icon */}
        <div className="register-icon">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect x="2" y="3" width="20" height="14" rx="2" fill="#3b82f6" />
            <path d="M7 9h10v4H7z" fill="#1e1b2e" opacity="0.9" />
          </svg>
        </div>

        <h2 className="register-heading">Create Your Account</h2>
        <p className="register-sub">
          Join BSK Coding and start learning today.
        </p>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit} className="register-form">
          <div className="register-input-wrap">
            <span className="register-input-icon">👤</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              required
            />
          </div>

          <div className="register-input-wrap">
            <span className="register-input-icon">📧</span>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="Email"
              required
            />
          </div>

          <div className="register-input-wrap">
            <span className="register-input-icon">🔒</span>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Password"
              required
            />
          </div>

          {/* Password validation checklist - hide when all requirements met */}
          {password && !isPasswordValid && (
            <div className="password-requirements">
              <div className={`requirement ${hasMinLength ? "valid" : ""}`}>
                <span className="check-icon">{hasMinLength ? "✓" : "○"}</span>
                <span>At least 6 characters</span>
              </div>
              <div className={`requirement ${hasNumber ? "valid" : ""}`}>
                <span className="check-icon">{hasNumber ? "✓" : "○"}</span>
                <span>At least 1 number</span>
              </div>
              <div className={`requirement ${hasSpecialChar ? "valid" : ""}`}>
                <span className="check-icon">{hasSpecialChar ? "✓" : "○"}</span>
                <span>At least 1 special character (!@#$%^&*)</span>
              </div>
            </div>
          )}

          <button type="submit" className="register-btn">
            Register
          </button>
        </form>

        <p className="register-footer">
          Already have an account?{" "}
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="register-link"
          >
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
}

export default Register;
