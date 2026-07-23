import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { btnSecondarySm } from '../utils/ui';

export default function Navbar({ onMenuClick }) {
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-3 border-b border-slate-200 bg-white px-4 sm:px-5">
      <button
        type="button"
        className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 md:hidden"
        onClick={onMenuClick}
        aria-label="Open menu"
      >
        <svg
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      <div className="ml-auto flex items-center gap-3">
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
      </div>
    </header>
  );
}
