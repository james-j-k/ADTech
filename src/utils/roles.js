// Role hierarchy: array order is rank — higher rank inherits all permissions
// of lower ranks.
export const ROLES = ['user', 'admin', 'superadmin'];

export function hasMinRole(role, requiredRole) {
  const rank = ROLES.indexOf(role);
  const required = ROLES.indexOf(requiredRole);
  return rank !== -1 && required !== -1 && rank >= required;
}

// Named capability checks — the one place that says which role unlocks what.
export const canEditCampaigns = (role) => hasMinRole(role, 'admin');
export const canDeleteCampaigns = (role) => hasMinRole(role, 'superadmin');
