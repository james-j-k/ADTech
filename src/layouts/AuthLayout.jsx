import { Outlet } from 'react-router-dom';

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 to-indigo-950 p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-2xl">
        <div className="mb-5 text-center">
          <h1 className="text-2xl font-bold text-slate-900">AdTech Campaign Manager</h1>
        </div>
        <Outlet />
      </div>
    </div>
  );
}
