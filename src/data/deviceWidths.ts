export const deviceWidths = {
  laptop: '100%',
  tablet: '72%',
  mobile: '46%',
} as const;

export type DeviceWidthsKey = keyof typeof deviceWidths;
