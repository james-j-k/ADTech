import { useContext } from 'react';
import { CampaignContext } from '../context/CampaignContext';

/**
 * useCampaigns() → { campaigns, addCampaign, toggleStatus, deleteCampaign, resetCampaigns }
 */
export function useCampaigns() {
  const ctx = useContext(CampaignContext);
  if (!ctx) throw new Error('useCampaigns must be used inside <CampaignProvider>');
  return ctx;
}
