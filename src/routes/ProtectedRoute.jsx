import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { hasMinRole } from '../utils/roles';

/**
 * <ProtectedRoute requiredRole?>
 * - Redirects to /login when unauthenticated (remembers where the user was going).
 * - When requiredRole is set, gates by minimum role (user < admin < superadmin)
 *   and bounces under-privileged users back to /dashboard.
 */
export default function ProtectedRoute({ requiredRole, children }) {
  const { isAuthenticated, role } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (requiredRole && !hasMinRole(role, requiredRole)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
