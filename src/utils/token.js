// Simulated JWT: a base64-encoded JSON payload { username, email, role, exp }.
// Not a real signed JWT — just enough to demo token-based session restore.

const TOKEN_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours

export function encodeToken({ username, email, role }) {
  const payload = {
    username,
    email,
    role,
    exp: Date.now() + TOKEN_TTL_MS,
  };
  return btoa(JSON.stringify(payload));
}

/** Returns { username, email, role } or null if the token is missing/corrupt/expired. */
export function decodeToken(token) {
  if (!token) return null;
  try {
    const payload = JSON.parse(atob(token));
    if (!payload.username || !payload.role) return null;
    if (typeof payload.exp !== 'number' || payload.exp < Date.now()) return null;
    return { username: payload.username, email: payload.email ?? null, role: payload.role };
  } catch {
    return null;
  }
}
