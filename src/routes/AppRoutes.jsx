import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AuthLayout from '../layouts/AuthLayout';
import DashboardLayout from '../layouts/DashboardLayout';
import ProtectedRoute from './ProtectedRoute';

// Route-level code splitting: pages (and their dependencies, notably
// Recharts on the dashboard) load on demand instead of in the login bundle.
const Login = lazy(() => import('../pages/Login'));
const Signup = lazy(() => import('../pages/Signup'));
const Dashboard = lazy(() => import('../pages/Dashboard'));
const Campaigns = lazy(() => import('../pages/Campaigns'));
const CampaignDetail = lazy(() => import('../pages/CampaignDetail'));
const CreateCampaign = lazy(() => import('../pages/CreateCampaign'));

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Suspense
        fallback={<div className="p-6 text-sm text-slate-500">Loading…</div>}
      >
        <Routes>
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Route>

          <Route
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/campaigns" element={<Campaigns />} />
            <Route
              path="/campaigns/new"
              element={
                <ProtectedRoute requiredRole="admin">
                  <CreateCampaign />
                </ProtectedRoute>
              }
            />
            <Route path="/campaigns/:id" element={<CampaignDetail />} />
          </Route>

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
