import authDb from "../data/authdb.json";

// This client-side map is a convenience fallback, not secure authorization.
export const AUTH_DB_AUTH_TYPE = "authdb";

function normalizeEmail(email) {
  return typeof email === "string" ? email.trim().toLowerCase() : "";
}

export function hasAuthDbEmail(email) {
  return Object.prototype.hasOwnProperty.call(authDb, normalizeEmail(email));
}

export function verifyAuthDbCredentials(email, password) {
  const normalizedEmail = normalizeEmail(email);
  return (
    hasAuthDbEmail(normalizedEmail) &&
    authDb[normalizedEmail] === password
  );
}

export function isAuthDbUser(user) {
  return (
    user?.authType === AUTH_DB_AUTH_TYPE && hasAuthDbEmail(user.email)
  );
}
