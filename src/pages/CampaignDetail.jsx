import { Link, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { useCampaigns } from '../hooks/useCampaigns';
import { useAuth } from '../hooks/useAuth';
import { canEditCampaigns } from '../utils/roles';
import { bannerById } from '../data/banners';
import { fmtMoney } from '../utils/format';
import { btnPrimary, linkCls, panelCls, statusBadgeCls } from '../utils/ui';

export default function CampaignDetail() {
  const { id } = useParams();
  const { campaigns, toggleStatus } = useCampaigns();
  const { role } = useAuth();

  const campaign = campaigns.find((c) => c.id === id);
  const backLink = (
    <Link to="/campaigns" className={linkCls}>
      ← Back to campaigns
    </Link>
  );

  if (!campaign) {
    return (
      <div className={`${panelCls} py-10 text-center text-sm text-slate-500`}>
        <p className="mb-2">Campaign not found.</p>
        {backLink}
      </div>
    );
  }

  return (
    <>
      <PageHeader
        title={campaign.name}
        subtitle={backLink}
        actions={
          canEditCampaigns(role) && (
            <button className={btnPrimary} onClick={() => toggleStatus(campaign.id)}>
              {campaign.status === 'active' ? 'Pause campaign' : 'Resume campaign'}
            </button>
          )
        }
      />

      <div className={panelCls}>
        <img
          className="mb-4 block w-full max-w-xl rounded-lg border border-slate-200"
          src={bannerById(campaign.bannerImage).url}
          alt={`${campaign.name} banner`}
        />
        <dl className="grid max-w-xl grid-cols-[160px_1fr] gap-x-4 gap-y-2 text-sm">
          <dt className="text-slate-500">Campaign ID</dt>
          <dd className="m-0 font-mono text-slate-700">{campaign.id}</dd>
          <dt className="text-slate-500">Status</dt>
          <dd className="m-0">
            <span className={statusBadgeCls(campaign.status)}>{campaign.status}</span>
          </dd>
          <dt className="text-slate-500">Platform</dt>
          <dd className="m-0 font-semibold">{campaign.platform}</dd>
          <dt className="text-slate-500">Target age group</dt>
          <dd className="m-0 font-semibold">{campaign.targetAgeGroup}</dd>
          <dt className="text-slate-500">Budget</dt>
          <dd className="m-0 font-semibold">{fmtMoney(campaign.budget)}</dd>
          <dt className="text-slate-500">Created</dt>
          <dd className="m-0 font-semibold">
            {new Date(campaign.createdAt).toLocaleDateString()}
          </dd>
        </dl>
      </div>
    </>
  );
}
