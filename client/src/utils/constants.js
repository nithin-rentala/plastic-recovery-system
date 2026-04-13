export const PLASTIC_TYPES = [
  { value: 'PET', label: 'PET (Type 1)', description: 'Water bottles, food containers' },
  { value: 'HDPE', label: 'HDPE (Type 2)', description: 'Milk jugs, detergent bottles' },
  { value: 'PVC', label: 'PVC (Type 3)', description: 'Pipes, window frames' },
  { value: 'LDPE', label: 'LDPE (Type 4)', description: 'Plastic bags, squeeze bottles' },
  { value: 'PP', label: 'PP (Type 5)', description: 'Yogurt containers, bottle caps' },
  { value: 'PS', label: 'PS (Type 6)', description: 'Styrofoam, disposable cups' },
  { value: 'Other', label: 'Other (Type 7)', description: 'Mixed or unidentified plastic' }
];

export const TIER_CONFIG = {
  Bronze: { min: 0, max: 499, color: '#CD7F32', gradient: 'from-amber-700 to-amber-900' },
  Silver: { min: 500, max: 1499, color: '#C0C0C0', gradient: 'from-gray-300 to-gray-500' },
  Gold: { min: 1500, max: 3999, color: '#FFD700', gradient: 'from-yellow-400 to-amber-500' },
  Platinum: { min: 4000, max: Infinity, color: '#E5E4E2', gradient: 'from-gray-200 to-gray-400' }
};

export const STATUS_CONFIG = {
  pending: { color: 'text-amber-400', bg: 'bg-amber-400/10', border: 'border-amber-400/30', label: 'Pending' },
  approved: { color: 'text-emerald-400', bg: 'bg-emerald-400/10', border: 'border-emerald-400/30', label: 'Approved' },
  rejected: { color: 'text-red-400', bg: 'bg-red-400/10', border: 'border-red-400/30', label: 'Rejected' }
};

export const CHART_COLORS = [
  'rgba(16, 185, 129, 0.8)',   // emerald
  'rgba(59, 130, 246, 0.8)',   // blue
  'rgba(139, 92, 246, 0.8)',   // purple
  'rgba(236, 72, 153, 0.8)',   // pink
  'rgba(245, 158, 11, 0.8)',   // amber
  'rgba(239, 68, 68, 0.8)',    // red
  'rgba(20, 184, 166, 0.8)',   // teal
];

export const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
];
