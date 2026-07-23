import { NavLink } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { canEditCampaigns } from '../utils/roles';

const linkCls = ({ isActive }) =>
  `block px-5 py-2.5 text-sm transition-colors ${
    isActive
      ? 'bg-indigo-600 text-white'
      : 'text-slate-300 hover:bg-white/5 hover:text-white'
  }`;

export default function Sidebar({ open, onClose }) {
  const { role } = useAuth();

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-20 bg-black/40 md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-30 flex h-dvh w-56 shrink-0 flex-col bg-slate-900 transition-transform duration-200 md:sticky md:top-0 md:h-screen md:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="border-b border-white/10 px-5 py-4 text-base font-bold text-white">
          AdTech Manager
        </div>
        <nav className="flex flex-col py-3">
          <NavLink to="/dashboard" className={linkCls} onClick={onClose}>
            Dashboard
          </NavLink>
          <NavLink to="/campaigns" end className={linkCls} onClick={onClose}>
            Campaigns
          </NavLink>
          {canEditCampaigns(role) && (
            <NavLink to="/campaigns/new" className={linkCls} onClick={onClose}>
              Create Campaign
            </NavLink>
          )}
        </nav>
      </aside>
    </>
  );
}
