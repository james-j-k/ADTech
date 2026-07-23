// Pre-selected banner images as inline SVG data URIs — no network needed.

function makeBanner(label, from, to) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="300">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${from}"/>
      <stop offset="1" stop-color="${to}"/>
    </linearGradient>
  </defs>
  <rect width="600" height="300" fill="url(#g)"/>
  <circle cx="510" cy="60" r="90" fill="rgba(255,255,255,0.15)"/>
  <circle cx="80" cy="250" r="60" fill="rgba(255,255,255,0.1)"/>
  <text x="300" y="160" font-family="Segoe UI, sans-serif" font-size="40" font-weight="bold" fill="#fff" text-anchor="middle">${label}</text>
</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const BANNER_OPTIONS = [
  { id: 'sunset', label: 'Sunset', url: makeBanner('Sunset', '#ff7e5f', '#feb47b') },
  { id: 'ocean', label: 'Ocean', url: makeBanner('Ocean', '#2193b0', '#6dd5ed') },
  { id: 'berry', label: 'Berry', url: makeBanner('Berry', '#7b4397', '#dc2430') },
  { id: 'forest', label: 'Forest', url: makeBanner('Forest', '#134e5e', '#71b280') },
  { id: 'gold', label: 'Gold', url: makeBanner('Gold', '#b8860b', '#ffd700') },
  { id: 'midnight', label: 'Midnight', url: makeBanner('Midnight', '#232526', '#414345') },
];

export function bannerById(id) {
  return BANNER_OPTIONS.find((b) => b.id === id) ?? BANNER_OPTIONS[0];
}
