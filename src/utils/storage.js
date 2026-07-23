// Single home for the app's localStorage footprint and its error policy.
// Corrupt or unavailable storage never crashes the app — reads fall back,
// writes warn and continue.

export const STORAGE_KEYS = {
  token: 'adtech_token',
  campaigns: 'adtech_campaigns',
  users: 'adtech_users',
};

export function readJSON(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (err) {
    console.warn(`storage: failed to read "${key}"`, err);
    return fallback;
  }
}

export function writeJSON(key, value) {
  try {
    if (value === undefined || value === null) {
      window.localStorage.removeItem(key);
    } else {
      window.localStorage.setItem(key, JSON.stringify(value));
    }
  } catch (err) {
    console.warn(`storage: failed to write "${key}"`, err);
  }
}
