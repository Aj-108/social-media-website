export const goalsData = {
  visibility: {
    title: 'I want more local visibility',
    summary:
      'Dominate local search and map packs across Chandigarh & Mohali so nearby diners find you first.',
    services: [
      { name: 'Google Business Profile Management', tag: 'Marketing' },
      { name: 'Paid Advertising', tag: 'Marketing' },
      { name: 'Social Media Management', tag: 'Creative • Marketing' },
    ],
  },
  content: {
    title: 'I want better social media content',
    summary:
      'Upgrade your feed with editorial food photography, high-retention reels, and cohesive brand visuals.',
    services: [
      { name: 'Professional Content Creation', tag: 'Creative' },
      { name: 'Social Media Management', tag: 'Creative • Marketing' },
      { name: 'Graphic Designing & Promotions', tag: 'Creative' },
    ],
  },
  bookings: {
    title: 'I want more booking enquiries',
    summary: 'Turn local ad clicks and Instagram DMs into confirmed table reservations automatically.',
    services: [
      { name: 'Paid Advertising', tag: 'Marketing' },
      { name: 'WhatsApp & Instagram Automation', tag: 'Technology' },
      { name: 'Restaurant Website Development', tag: 'Technology' },
    ],
  },
  modernise: {
    title: 'I want to modernise my restaurant',
    summary: 'Replace outdated paper menus and manual processes with fast, contactless dining technology.',
    services: [
      { name: 'QR Menu & Table Ordering', tag: 'Technology' },
      { name: 'Restaurant Website Development', tag: 'Technology' },
      { name: 'WhatsApp & Instagram Automation', tag: 'Technology' },
    ],
  },
  'new-launch': {
    title: 'I am opening a new restaurant',
    summary:
      'A complete launchpad covering brand visuals, pre-launch hype, local maps setup, and dining tech.',
    services: [
      { name: 'Professional Content Creation', tag: 'Creative' },
      { name: 'Graphic Designing & Promotions', tag: 'Creative' },
      { name: 'Google Business Profile Management', tag: 'Marketing' },
      { name: 'Restaurant Website Development', tag: 'Technology' },
    ],
  },
} as const;

export type GoalsDataKey = keyof typeof goalsData;
