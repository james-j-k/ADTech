// Shared Tailwind class strings so button/input/badge styling stays consistent
// without repeating long utility lists in every component.

const btnBase =
  'inline-flex items-center justify-center rounded-lg font-semibold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

export const btnPrimary = `${btnBase} bg-indigo-600 text-white hover:bg-indigo-700 px-4 py-2 text-sm`;
export const btnSecondary = `${btnBase} border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 px-4 py-2 text-sm`;

export const btnSecondarySm = `${btnBase} border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 px-2.5 py-1.5 text-xs`;
export const btnDangerSm = `${btnBase} bg-red-600 text-white hover:bg-red-700 px-2.5 py-1.5 text-xs`;

export const inputCls =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200';

export const inputInvalidCls = 'border-red-500';

export const labelCls = 'mb-1 block text-sm font-semibold text-slate-700';
export const fieldErrorCls = 'mt-1 text-xs text-red-600';
export const formErrorCls = 'mb-4 rounded-lg bg-red-50 px-3.5 py-2.5 text-sm text-red-700';

export const linkCls = 'font-medium text-indigo-600 hover:underline';

export const panelCls = 'rounded-xl border border-slate-200 bg-white p-5 shadow-sm';

export const statusBadgeCls = (status) =>
  `inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
    status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
  }`;
