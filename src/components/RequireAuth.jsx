import { Navigate, useLocation } from "react-router-dom";
import { getCurrentUser, isAuthenticated } from "../utils/auth";
import { isAuthDbUser } from "../utils/authDb";

export default function RequireAuth({ children }) {
  const location = useLocation();
  if (!isAuthenticated()) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  if (
    isAuthDbUser(getCurrentUser()) &&
    location.pathname !== "/resume-builder" &&
    location.pathname !== "/maang" &&
    !location.pathname.startsWith("/maang/")
  ) {
    return <Navigate to="/maang" replace />;
  }
  return children;
}
