import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from 'recharts';
import PageHeader from '../components/PageHeader';
import SummaryCard from '../components/SummaryCard';
import { useCampaigns } from '../hooks/useCampaigns';
import { fmtMoney } from '../utils/format';
import { panelCls } from '../utils/ui';

export default function Dashboard() {
  const { campaigns } = useCampaigns();

  const active = campaigns.filter((c) => c.status === 'active');
  const totalBudget = campaigns.reduce((sum, c) => sum + c.budget, 0);

  const top5 = [...active]
    .sort((a, b) => b.budget - a.budget)
    .slice(0, 5)
    .map((c) => ({ name: c.name, budget: c.budget }));

  return (
    <>
      <PageHeader title="Analytics Dashboard" subtitle="Overview of all campaigns" />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryCard label="Total Campaigns" value={campaigns.length} />
        <SummaryCard label="Active Campaigns" value={active.length} hint="currently running" />
        <SummaryCard
          label="Total Budget Allocated"
          value={fmtMoney(totalBudget)}
          hint="across all campaigns"
        />
      </div>

      <div className={panelCls}>
        <h3 className="mb-3 text-base font-semibold">Top 5 Active Campaigns by Budget</h3>
        {top5.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">No active campaigns yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <div className="min-w-[480px]">
              <ResponsiveContainer width="100%" height={320}>
            <BarChart
              data={top5}
              layout="vertical"
              margin={{ top: 8, right: 90, bottom: 8, left: 8 }}
            >
              <CartesianGrid horizontal={false} stroke="#e2e8f0" strokeDasharray="0" />
              <XAxis
                type="number"
                tickFormatter={fmtMoney}
                tick={{ fill: '#64748b', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                type="category"
                dataKey="name"
                width={170}
                tick={{ fill: '#1e293b', fontSize: 13 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                formatter={(value) => [fmtMoney(value), 'Budget']}
                cursor={{ fill: 'rgba(79, 70, 229, 0.06)' }}
              />
              <Bar dataKey="budget" fill="#4f46e5" barSize={26} radius={[0, 4, 4, 0]}>
                <LabelList
                  dataKey="budget"
                  position="right"
                  formatter={fmtMoney}
                  style={{ fill: '#64748b', fontSize: 12 }}
                />
              </Bar>
            </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
