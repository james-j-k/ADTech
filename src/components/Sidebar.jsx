import { NavLink } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { hasMinRole } from '../utils/roles';

const linkCls = ({ isActive }) =>
  `block px-5 py-2.5 text-sm transition-colors ${
    isActive
      ? 'bg-indigo-600 text-white'
      : 'text-slate-300 hover:bg-white/5 hover:text-white'
  }`;

export default function Sidebar() {
  const { role } = useAuth();

  return (
    <aside className="sticky top-0 flex h-screen w-56 shrink-0 flex-col bg-slate-900">
      <div className="border-b border-white/10 px-5 py-4 text-base font-bold text-white">
        AdTech Manager
      </div>
      <nav className="flex flex-col py-3">
        <NavLink to="/dashboard" className={linkCls}>
          Dashboard
        </NavLink>
        <NavLink to="/campaigns" end className={linkCls}>
          Campaigns
        </NavLink>
        {hasMinRole(role, 'admin') && (
          <NavLink to="/campaigns/new" className={linkCls}>
            Create Campaign
          </NavLink>
        )}
      </nav>
    </aside>
  );
}
