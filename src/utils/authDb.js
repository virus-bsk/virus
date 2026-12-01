import authDb from "../data/authdb.json";

// This client-side allowlist is temporary convenience access, not secure authorization.
export const AUTH_DB_AUTH_TYPE = "authdb";

function normalizeEmail(email) {
  return typeof email === "string" ? email.trim().toLowerCase() : "";
}

export function isTemporaryPaidEmail(email) {
  return authDb[normalizeEmail(email)] === true;
}

export function isAuthDbUser(user) {
  return (
    user?.authType === AUTH_DB_AUTH_TYPE &&
    isTemporaryPaidEmail(user.email)
  );
}
