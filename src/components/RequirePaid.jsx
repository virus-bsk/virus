import { useEffect, useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { getCurrentUser } from "../utils/auth";
import { isAuthDbUser } from "../utils/authDb";
import useMembership from "../hooks/useMembership";
import BrandLoader from "./BrandLoader";

/**
 * Gate for paid content (the MAANG kit and the Resume Builder). Accounts in
 * the local auth database bypass the Firestore membership lookup.
 *
 * Firebase-authenticated accounts require isPaid === true in their live
 * users/{email-prefix} Firestore document. Firebase lookup errors fail closed.
 */
export default function RequirePaid({ children }) {
  const [currentUser, setCurrentUser] = useState(getCurrentUser);

  useEffect(() => {
    const refreshUser = () => setCurrentUser(getCurrentUser());
    window.addEventListener("storage", refreshUser);
    return () => window.removeEventListener("storage", refreshUser);
  }, []);

  if (isAuthDbUser(currentUser)) return children;
  return <FirebasePaidGate>{children}</FirebasePaidGate>;
}

function FirebasePaidGate({ children }) {
  const location = useLocation();
  const { user, authReady, path, loading, error, doc, isPaid } =
    useMembership();

  if (!authReady) {
    // Branded gate: the BSK logo ring stays visible while Firebase loads, so
    // the boot loader hands off seamlessly instead of a bare spinner.
    return <BrandLoader label="Checking your login…" />;
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (loading) {
    return <BrandLoader label="Checking your membership…" />;
  }

  if (error) {
    const denied = error?.code === "permission-denied";
    return (
      <div className="gate-screen" role="alert">
        <span className="gate-lock" aria-hidden="true">
          🔒
        </span>
        <h1 className="gate-title">We could not verify your membership</h1>
        <p className="gate-text">
          {denied
            ? `Firestore denied the read of ${path}: ${error.message}`
            : `Firestore could not read ${path || "the user document"} (${error.code || "unknown error"}): ${error.message || "Please try again in a moment."}`}
        </p>
        <div className="gate-actions">
          <Link to="/payment" className="gate-secondary">
            Go to Payment
          </Link>
        </div>
      </div>
    );
  }

  if (!isPaid) {
    const name = doc?.userName || user?.name || "";
    return (
      <div className="gate-screen gate-paywall" role="alert">
        <span className="gate-lock" aria-hidden="true">
          🔒
        </span>
        <h1 className="gate-title">The MAANG Kit is a paid product</h1>
        <p className="gate-text">
          {name ? `${name}, your` : "Your"} current plan is{" "}
          <strong>{doc ? "Free" : "unknown"}</strong>. Upgrade to unlock the
          full preparation kit and the Resume Builder.
        </p>
        <ul className="gate-list">
          <li>MAANG preparation kit — DSA, System Design, LLD &amp; HLD</li>
          <li>Resume Builder with PDF export</li>
          <li>Access tied to this Firebase account — no coupon codes</li>
        </ul>
        <div className="gate-actions">
          <Link to="/payment" className="gate-cta">
            View payment options
          </Link>
        </div>
      </div>
    );
  }

  return children;
}
