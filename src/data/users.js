// Simulated user profiles — no backend, so credentials live here (demo users)
// and in localStorage (signed-up users).

import { STORAGE_KEYS, readJSON, writeJSON } from '../utils/storage';

export const DEMO_USERS = [
  { username: 'Dana', email: 'user@adtech.com', password: 'user123', role: 'user' },
  { username: 'Alex', email: 'admin@adtech.com', password: 'admin123', role: 'admin' },
  { username: 'Sam', email: 'super@adtech.com', password: 'super123', role: 'superadmin' },
];

const normalizeEmail = (email) => email.trim().toLowerCase();

function readRegisteredUsers() {
  const stored = readJSON(STORAGE_KEYS.users, []);
  return Array.isArray(stored) ? stored : [];
}

const toSession = ({ username, email, role }) => ({ username, email, role });

/** Returns { username, email, role } on a credential match, else null. */
export function authenticate(email, password) {
  const normalized = normalizeEmail(email);
  const match = [...DEMO_USERS, ...readRegisteredUsers()].find(
    (u) => u.email === normalized && u.password === password
  );
  return match ? toSession(match) : null;
}

/**
 * Saves a new account to localStorage.
 * Returns { user } on success or { error } if the email is taken.
 */
export function registerUser({ username, email, password, role }) {
  const registered = readRegisteredUsers();
  const normalized = normalizeEmail(email);
  const taken = [...DEMO_USERS, ...registered].some((u) => u.email === normalized);
  if (taken) return { error: 'An account with this email already exists.' };

  const account = { username: username.trim(), email: normalized, password, role };
  writeJSON(STORAGE_KEYS.users, [...registered, account]);
  return { user: toSession(account) };
}
