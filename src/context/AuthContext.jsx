import { createContext, useEffect, useMemo, useReducer } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { encodeToken, decodeToken } from '../utils/token';
import { authenticate, registerUser } from '../data/users';
import { STORAGE_KEYS } from '../utils/storage';

export const AuthContext = createContext(null);

function authReducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return { user: action.user };
    case 'LOGOUT':
      return { user: null };
    default:
      return state;
  }
}

export function AuthProvider({ children }) {
  // The simulated JWT is the source of truth in localStorage; the reducer
  // hydrates from it on mount and re-issues it whenever auth state changes.
  const [token, setToken] = useLocalStorage(STORAGE_KEYS.token, null);

  const [state, dispatch] = useReducer(authReducer, token, (t) => ({
    user: decodeToken(t),
  }));

  // Re-issuing on every user change gives the session a sliding expiry:
  // each app load refreshes the token's exp window.
  useEffect(() => {
    setToken(state.user ? encodeToken(state.user) : null);
  }, [state.user, setToken]);

  const value = useMemo(
    () => ({
      user: state.user,
      role: state.user?.role ?? null,
      isAuthenticated: Boolean(state.user),
      /** Validates email/password against the demo profiles. Returns true on success. */
      login: (email, password) => {
        const user = authenticate(email, password);
        if (!user) return false;
        dispatch({ type: 'LOGIN', user });
        return true;
      },
      /** Creates an account and logs it in. Returns an error string, or null on success. */
      signup: (details) => {
        const result = registerUser(details);
        if (result.error) return result.error;
        dispatch({ type: 'LOGIN', user: result.user });
        return null;
      },
      logout: () => dispatch({ type: 'LOGOUT' }),
    }),
    [state.user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
