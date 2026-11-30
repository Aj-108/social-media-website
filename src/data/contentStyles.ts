export const styleData = {
  editorial: {
    tag: 'Editorial Impact',
    stat1: '+42%',
    label1: 'Table Reservation Clicks',
    stat2: '3.2x',
    label2: 'Higher Menu Engagement',
  },
  kinetic: {
    tag: 'Kinetic Reels Impact',
    stat1: '4.8x',
    label1: 'Local Discovery Reach',
    stat2: '+65%',
    label2: 'Profile Visits & Saves',
  },
  lifestyle: {
    tag: 'Lifestyle & Ambience Impact',
    stat1: '+51%',
    label1: 'Weekend Group Bookings',
    stat2: '2.9x',
    label2: 'Story Shares & Tags',
  },
} as const;

export type StyleDataKey = keyof typeof styleData;
