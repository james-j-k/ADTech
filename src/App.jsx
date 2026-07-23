import { AuthProvider } from './context/AuthContext';
import { CampaignProvider } from './context/CampaignContext';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <AuthProvider>
      <CampaignProvider>
        <AppRoutes />
      </CampaignProvider>
    </AuthProvider>
  );
}
