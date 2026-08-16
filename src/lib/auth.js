// Static demo auth — no real API. Credentials are hardcoded and the session
// is tracked with a simple cookie so the proxy can guard routes server-side.

export const DEMO_EMAIL = "fintech202@gmail.com";
export const DEMO_PASSWORD = "Fintech@12";
export const AUTH_COOKIE = "fintech_auth";

const COOKIE_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

export function isValidCredentials(email, password) {
  return (
    typeof email === "string" &&
    typeof password === "string" &&
    email.trim().toLowerCase() === DEMO_EMAIL.toLowerCase() &&
    password === DEMO_PASSWORD
  );
}

export function setAuthCookie() {
  if (typeof document === "undefined") return;
  document.cookie = `${AUTH_COOKIE}=1; path=/; max-age=${COOKIE_MAX_AGE}; SameSite=Lax`;
}

export function clearAuthCookie() {
  if (typeof document === "undefined") return;
  document.cookie = `${AUTH_COOKIE}=; path=/; max-age=0; SameSite=Lax`;
}

export function hasAuthCookie() {
  if (typeof document === "undefined") return false;
  return document.cookie
    .split(";")
    .map((c) => c.trim())
    .some((c) => c === `${AUTH_COOKIE}=1` || c.startsWith(`${AUTH_COOKIE}=`));
}
