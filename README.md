# AdTech Campaign Manager

**Live demo:** https://adtech-campaign-manager-nu.vercel.app

Frontend-only React app for managing simulated ad campaigns. No backend — campaigns
and the session (a simulated base64 JWT) persist in `localStorage`. Built with Vite,
React Router v6, Context API + `useReducer`, custom hooks, Tailwind CSS v4, and Recharts.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
```

`npm run build` produces a production bundle in `dist/`.

On first load, 8 mock campaigns are seeded into `localStorage`
(key `adtech_campaigns`). The session token is stored under `adtech_token`.

## Demo logins

Sign in with email + password. The demo accounts are defined in
[src/data/users.js](src/data/users.js) (not shown in the UI):

| Email              | Password   | Role       | Can do                                                     |
| ------------------ | ---------- | ---------- | ---------------------------------------------------------- |
| `user@adtech.com`  | `user123`  | user       | View dashboard, campaign list, campaign detail (read-only) |
| `admin@adtech.com` | `admin123` | admin      | user + create campaigns, pick banner, pause/resume         |
| `super@adtech.com` | `super123` | superadmin | admin + delete campaigns, reset mock data                  |

To try a different role, log out and sign in with another profile.

You can also create your own account on the **Sign up** page (`/signup`) — pick a
username, email, password, and a role for the RBAC demo. Accounts are saved to
localStorage under `adtech_users`, and duplicate emails are rejected.

## Where each RBAC rule lives

Role hierarchy (`user` < `admin` < `superadmin`) is defined once in
[src/utils/roles.js](src/utils/roles.js) (`hasMinRole`).

| Rule | Implemented in |
| ---- | -------------- |
| Must be logged in for `/dashboard`, `/campaigns`, `/campaigns/:id` | [src/routes/ProtectedRoute.jsx](src/routes/ProtectedRoute.jsx) (redirect to `/login`), applied around `DashboardLayout` in [src/routes/AppRoutes.jsx](src/routes/AppRoutes.jsx) |
| `/campaigns/new` requires admin+ (others redirected to `/dashboard`) | `<ProtectedRoute requiredRole="admin">` in [src/routes/AppRoutes.jsx](src/routes/AppRoutes.jsx) |
| "Create Campaign" sidebar link only for admin+ | [src/components/Sidebar.jsx](src/components/Sidebar.jsx) |
| "Create Campaign" button + status toggle (Pause/Resume) for admin+ | [src/pages/Campaigns.jsx](src/pages/Campaigns.jsx) (`canEdit`) |
| Status toggle on detail page for admin+ | [src/pages/CampaignDetail.jsx](src/pages/CampaignDetail.jsx) |
| Delete campaign + "Reset mock data" for superadmin only | [src/pages/Campaigns.jsx](src/pages/Campaigns.jsx) (`canDelete`) |

All UI checks go through the `useAuth()` hook
([src/hooks/useAuth.js](src/hooks/useAuth.js)), which reads from `AuthContext`.

## Architecture map

```
src/
├── components/    PageHeader, SummaryCard, Navbar, Sidebar (presentational)
├── layouts/       AuthLayout (login shell), DashboardLayout (navbar + sidebar + outlet)
├── pages/         Login, Signup, Dashboard (Recharts), Campaigns, CampaignDetail, CreateCampaign
│                  (all lazy-loaded via React.lazy for route-level code splitting)
├── context/       AuthContext  (useReducer: LOGIN / LOGOUT, token-backed)
│                  CampaignContext (useReducer: ADD / UPDATE_STATUS / DELETE / RESET)
├── hooks/         useLocalStorage (hydrate + sync), useAuth, useCampaigns,
│                  useValidatedForm (shared controlled-form scaffold)
├── routes/        AppRoutes (routing map), ProtectedRoute (auth + min-role guard)
├── data/          users (demo profiles + authenticate + registerUser), seedCampaigns, banners
└── utils/         roles (hierarchy + capability checks), token (base64 JWT),
                   storage (localStorage keys + safe JSON read/write),
                   format (money), ui (shared Tailwind classes)
```

Notes:

- Styling is Tailwind CSS v4 via the `@tailwindcss/vite` plugin — utility classes
  in JSX, with shared button/input/badge class strings in
  [src/utils/ui.js](src/utils/ui.js).
- Login validates email + password against the simulated profiles in
  [src/data/users.js](src/data/users.js); invalid credentials show an inline error.
- The "JWT" is a base64-encoded `{ username, email, role, exp }` payload
  ([src/utils/token.js](src/utils/token.js)) — decoded on refresh to restore the
  session; expired or corrupt tokens fall back to logged-out.
- Banner images are inline SVG data URIs
  ([src/data/banners.js](src/data/banners.js)), so the app works fully offline.
- Campaigns store the banner's id; `bannerById()` resolves it to the image URL.
