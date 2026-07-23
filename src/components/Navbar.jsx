import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { btnSecondarySm } from '../utils/ui';

export default function Navbar() {
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-10 flex h-14 items-center justify-end gap-4 border-b border-slate-200 bg-white px-5">
      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold text-slate-900" title={user?.email ?? ''}>
          {user?.username}
        </span>
        <span className="inline-block rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-semibold capitalize text-indigo-700">
          {role}
        </span>
      </div>
      <button className={btnSecondarySm} onClick={handleLogout}>
        Logout
      </button>
    </header>
  );
}
