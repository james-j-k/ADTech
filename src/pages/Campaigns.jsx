import { Link, useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { useCampaigns } from '../hooks/useCampaigns';
import { useAuth } from '../hooks/useAuth';
import { canEditCampaigns, canDeleteCampaigns } from '../utils/roles';
import { bannerById } from '../data/banners';
import { fmtMoney } from '../utils/format';
import {
  btnPrimary,
  btnSecondary,
  btnSecondarySm,
  btnDangerSm,
  linkCls,
  panelCls,
  statusBadgeCls,
} from '../utils/ui';

const HEADERS = ['Banner', 'Name', 'Status', 'Platform', 'Audience', 'Budget', 'Actions'];
const thCls =
  'border-b border-slate-200 px-3 py-2.5 text-xs font-semibold uppercase tracking-wide text-slate-500';
const tdCls = 'border-b border-slate-200 px-3 py-2.5';

export default function Campaigns() {
  const { campaigns, toggleStatus, deleteCampaign, resetCampaigns } = useCampaigns();
  const { role } = useAuth();
  const navigate = useNavigate();

  const canEdit = canEditCampaigns(role);
  const canDelete = canDeleteCampaigns(role);

  const handleDelete = (campaign) => {
    if (window.confirm(`Delete campaign "${campaign.name}"?`)) {
      deleteCampaign(campaign.id);
    }
  };

  const handleReset = () => {
    if (window.confirm('Reset all campaigns back to the original mock data?')) {
      resetCampaigns();
    }
  };

  return (
    <>
      <PageHeader
        title="Campaigns"
        subtitle={`${campaigns.length} total`}
        actions={
          <>
            {canDelete && (
              <button className={btnSecondary} onClick={handleReset}>
                Reset mock data
              </button>
            )}
            {canEdit && (
              <button className={btnPrimary} onClick={() => navigate('/campaigns/new')}>
                + Create Campaign
              </button>
            )}
          </>
        }
      />

      <div className={`${panelCls} overflow-x-auto`}>
        {campaigns.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">
            No campaigns. Create one or reset the mock data.
          </p>
        ) : (
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                {HEADERS.map((h) => (
                  <th
                    key={h}
                    className={`${thCls} ${h === 'Budget' ? 'text-right' : 'text-left'}`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {campaigns.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50">
                  <td className={tdCls}>
                    <img
                      className="block h-11 w-[90px] rounded border border-slate-200 object-cover"
                      src={bannerById(c.bannerImage).url}
                      alt={`${c.name} banner`}
                    />
                  </td>
                  <td className={`${tdCls} whitespace-nowrap`}>
                    <Link to={`/campaigns/${c.id}`} className={linkCls}>
                      {c.name}
                    </Link>
                    <div className="mt-0.5 font-mono text-xs text-slate-400">{c.id}</div>
                  </td>
                  <td className={tdCls}>
                    <span className={statusBadgeCls(c.status)}>{c.status}</span>
                  </td>
                  <td className={`${tdCls} whitespace-nowrap`}>{c.platform}</td>
                  <td className={`${tdCls} whitespace-nowrap`}>{c.targetAgeGroup}</td>
                  <td className={`${tdCls} whitespace-nowrap text-right tabular-nums`}>
                    {fmtMoney(c.budget)}
                  </td>
                  <td className={tdCls}>
                    <div className="flex gap-2">
                      {canEdit && (
                        <button
                          className={`${btnSecondarySm} w-20`}
                          onClick={() => toggleStatus(c.id)}
                        >
                          {c.status === 'active' ? 'Pause' : 'Resume'}
                        </button>
                      )}
                      {canDelete && (
                        <button className={btnDangerSm} onClick={() => handleDelete(c)}>
                          Delete
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
