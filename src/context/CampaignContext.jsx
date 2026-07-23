import { createContext, useEffect, useMemo, useReducer } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { seedCampaigns } from '../data/seedCampaigns';
import { STORAGE_KEYS } from '../utils/storage';

export const CampaignContext = createContext(null);

function campaignReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return [
        {
          ...action.campaign,
          id: `c-${Date.now()}`,
          createdAt: new Date().toISOString(),
        },
        ...state,
      ];
    case 'UPDATE_STATUS':
      return state.map((c) =>
        c.id === action.id
          ? { ...c, status: c.status === 'active' ? 'paused' : 'active' }
          : c
      );
    case 'DELETE':
      return state.filter((c) => c.id !== action.id);
    case 'RESET':
      return seedCampaigns();
    default:
      return state;
  }
}

export function CampaignProvider({ children }) {
  // Seeds mock campaigns on first load (localStorage empty) and keeps
  // localStorage in sync with every reducer change.
  const [stored, setStored] = useLocalStorage(STORAGE_KEYS.campaigns, seedCampaigns);
  const [campaigns, dispatch] = useReducer(campaignReducer, stored);

  useEffect(() => {
    setStored(campaigns);
  }, [campaigns, setStored]);

  const value = useMemo(
    () => ({
      campaigns,
      addCampaign: (campaign) => dispatch({ type: 'ADD', campaign }),
      toggleStatus: (id) => dispatch({ type: 'UPDATE_STATUS', id }),
      deleteCampaign: (id) => dispatch({ type: 'DELETE', id }),
      resetCampaigns: () => dispatch({ type: 'RESET' }),
    }),
    [campaigns]
  );

  return <CampaignContext.Provider value={value}>{children}</CampaignContext.Provider>;
}
