// Mock campaigns seeded into localStorage on first load (or after a reset).

export function seedCampaigns() {
  const day = 24 * 60 * 60 * 1000;
  const now = Date.now();

  const rows = [
    ['Summer Splash Sale', 'Google Search', '18-24', 12000, 'active', 'sunset', 40],
    ['B2B Lead Gen Q3', 'Facebook', '25-34', 25000, 'active', 'ocean', 32],
    ['Gen-Z Snack Drop', 'Instagram', '18-24', 8000, 'paused', 'berry', 28],
    ['Eco Home Retargeting', 'Facebook', '35+', 15500, 'active', 'forest', 21],
    ['Luxury Watch Launch', 'Google Search', '35+', 30000, 'active', 'gold', 14],
    ['Night Owl Gaming', 'Instagram', '18-24', 6500, 'paused', 'midnight', 10],
    ['Fitness App Installs', 'Facebook', '25-34', 18000, 'active', 'ocean', 6],
    ['Retirement Planning', 'Google Search', '35+', 9500, 'active', 'forest', 2],
  ];

  return rows.map(([name, platform, targetAgeGroup, budget, status, bannerImage, daysAgo], i) => ({
    id: `seed-${i + 1}`,
    name,
    platform,
    targetAgeGroup,
    budget,
    status,
    bannerImage,
    createdAt: new Date(now - daysAgo * day).toISOString(),
  }));
}
