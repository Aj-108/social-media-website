export const kpiData = {
  '7d': { reach: '48,200', clicks: '1,420', enquiries: '86', spend: '₹12,000' },
  '30d': { reach: '194,500', clicks: '5,890', enquiries: '342', spend: '₹45,000' },
} as const;

export type KpiDataKey = keyof typeof kpiData;
