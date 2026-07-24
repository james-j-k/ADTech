import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { useCampaigns } from '../hooks/useCampaigns';
import { useValidatedForm } from '../hooks/useValidatedForm';
import { BANNER_OPTIONS } from '../data/banners';
import {
  btnPrimary,
  btnSecondary,
  labelCls,
  fieldErrorCls,
  formErrorCls,
  inputCls,
  panelCls,
} from '../utils/ui';

const PLATFORMS = ['Google Search', 'Facebook', 'Instagram'];
const AGE_GROUPS = ['18-24', '25-34', '35+'];
const MAX_BUDGET = 1000000;

const INITIAL_FORM = {
  name: '',
  platform: '',
  targetAgeGroup: '',
  budget: '',
  status: 'active',
  bannerImage: '',
};

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Campaign name is required.';
  if (!form.platform) errors.platform = 'Select a platform.';
  if (!form.targetAgeGroup) errors.targetAgeGroup = 'Select a target age group.';
  if (form.budget === '') {
    errors.budget = 'Budget is required.';
  } else if (Number.isNaN(Number(form.budget)) || Number(form.budget) <= 0) {
    errors.budget = 'Budget must be a number greater than 0.';
  } else if (Number(form.budget) > MAX_BUDGET) {
    errors.budget = `Budget cannot exceed $${MAX_BUDGET.toLocaleString()}.`;
  }
  if (!form.bannerImage) errors.bannerImage = 'Pick a banner image before submitting.';
  return errors;
}

export default function CreateCampaign() {
  const { addCampaign } = useCampaigns();
  const navigate = useNavigate();

  const { form, errors, isValid, submitted, setField, showError, fieldCls, submit } =
    useValidatedForm(INITIAL_FORM, validate);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!submit()) return;

    addCampaign({
      name: form.name.trim(),
      platform: form.platform,
      targetAgeGroup: form.targetAgeGroup,
      budget: Number(form.budget),
      status: form.status,
      bannerImage: form.bannerImage,
    });
    navigate('/campaigns');
  };

  return (
    <>
      <PageHeader title="Create Campaign" subtitle="All fields are required" />

      <form className={`${panelCls} max-w-2xl`} onSubmit={handleSubmit} noValidate>
        {submitted && !isValid && (
          <div className={formErrorCls}>
            Please fix the errors below before submitting.
          </div>
        )}

        <div className="mb-4">
          <label htmlFor="name" className={labelCls}>
            Campaign name
          </label>
          <input
            id="name"
            className={fieldCls('name')}
            value={form.name}
            onChange={(e) => setField('name', e.target.value)}
            placeholder="e.g. Holiday Push 2026"
          />
          {showError('name') && <div className={fieldErrorCls}>{errors.name}</div>}
        </div>

        <div className="mb-4">
          <label htmlFor="platform" className={labelCls}>
            Platform
          </label>
          <select
            id="platform"
            className={fieldCls('platform')}
            value={form.platform}
            onChange={(e) => setField('platform', e.target.value)}
          >
            <option value="">— Select platform —</option>
            {PLATFORMS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          {showError('platform') && <div className={fieldErrorCls}>{errors.platform}</div>}
        </div>

        <div className="mb-4">
          <label htmlFor="targetAgeGroup" className={labelCls}>
            Target age group
          </label>
          <select
            id="targetAgeGroup"
            className={fieldCls('targetAgeGroup')}
            value={form.targetAgeGroup}
            onChange={(e) => setField('targetAgeGroup', e.target.value)}
          >
            <option value="">— Select age group —</option>
            {AGE_GROUPS.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
          {showError('targetAgeGroup') && (
            <div className={fieldErrorCls}>{errors.targetAgeGroup}</div>
          )}
        </div>

        <div className="mb-4">
          <label htmlFor="budget" className={labelCls}>
            Budget (USD)
          </label>
          <input
            id="budget"
            type="number"
            min="1"
            max={MAX_BUDGET}
            className={fieldCls('budget')}
            value={form.budget}
            onChange={(e) => setField('budget', e.target.value)}
            placeholder="e.g. 10000"
          />
          {showError('budget') ? (
            <div className={fieldErrorCls}>{errors.budget}</div>
          ) : (
            <div className="mt-1 text-xs text-slate-400">
              Maximum ${MAX_BUDGET.toLocaleString()}
            </div>
          )}
        </div>

        <div className="mb-4">
          <label htmlFor="status" className={labelCls}>
            Initial status
          </label>
          <select
            id="status"
            className={inputCls}
            value={form.status}
            onChange={(e) => setField('status', e.target.value)}
          >
            <option value="active">active</option>
            <option value="paused">paused</option>
          </select>
        </div>

        <div className="mb-5">
          <span className={labelCls}>Banner image</span>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {BANNER_OPTIONS.map((b) => (
              <button
                key={b.id}
                type="button"
                className={`overflow-hidden rounded-lg border-2 leading-none transition-all cursor-pointer ${
                  form.bannerImage === b.id
                    ? 'border-indigo-600 ring-2 ring-indigo-300'
                    : 'border-slate-200 hover:border-slate-400'
                }`}
                onClick={() => setField('bannerImage', b.id)}
                aria-pressed={form.bannerImage === b.id}
                title={b.label}
              >
                <img src={b.url} alt={b.label} className="h-[70px] w-full object-cover" />
              </button>
            ))}
          </div>
          {showError('bannerImage') && (
            <div className={fieldErrorCls}>{errors.bannerImage}</div>
          )}
        </div>

        <div className="flex gap-2">
          <button type="submit" className={btnPrimary} disabled={submitted && !isValid}>
            Create campaign
          </button>
          <button
            type="button"
            className={btnSecondary}
            onClick={() => navigate('/campaigns')}
          >
            Cancel
          </button>
        </div>
      </form>
    </>
  );
}
