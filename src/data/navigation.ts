export const services = [
  {
    title: 'Professional Content Creation',
    blurb: 'Editorial food photography & reels',
    to: '/services/content-creation',
  },
  {
    title: 'Social Media Management',
    blurb: 'Daily storytelling & community growth',
    to: '/services/social-media-management',
  },
  {
    title: 'Graphic Designing & Promotions',
    blurb: 'Menus, packaging & campaign visuals',
    to: '/services/graphic-design',
  },
  { title: 'Paid Advertising', blurb: 'High-ROAS Meta & Google local ads', to: '/services/paid-advertising' },
  {
    title: 'QR Menu & Table Ordering',
    blurb: 'Seamless contactless dining tech',
    to: '/services/qr-ordering',
  },
  {
    title: 'WhatsApp & Instagram Automation',
    blurb: '24/7 bookings & loyalty flows',
    to: '/services/automation',
  },
  {
    title: 'Restaurant Website Development',
    blurb: 'Fast, conversion-driven web experiences',
    to: '/services/website-development',
  },
  {
    title: 'Google Business Profile Management',
    blurb: 'Dominate local Chandigarh & Mohali maps',
    to: '/services/google-business-profile',
  },
];

export const demos = [
  {
    title: 'Interactive Demo Hub',
    footerTitle: 'Demo Suite Hub',
    blurb: 'Explore all live hospitality tech',
    to: '/demos',
  },
  {
    title: 'The Urban Café Demo',
    footerTitle: 'The Urban Café Website',
    blurb: 'Bespoke culinary aesthetic website',
    to: '/demos/restaurant-website',
  },
  {
    title: 'QR Ordering Customer Flow',
    footerTitle: 'QR Table Ordering Flow',
    blurb: 'Contactless browse & checkout',
    to: '/demos/qr-ordering',
  },
  {
    title: 'Order Management Dashboard',
    footerTitle: 'Order Management Kanban',
    blurb: 'Live kitchen Kanban & table ops',
    to: '/demos/order-management',
  },
  {
    title: 'Automations Simulator',
    footerTitle: 'WhatsApp & Instagram Bot',
    blurb: 'WhatsApp & Instagram booking flows',
    to: '/services/automation#automation-demo',
  },
];

export const mainLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Our Work', to: '/our-work' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Demos', to: '/demos' },
];

export const contact = {
  area: 'Chandigarh & Mohali',
  instagramHandle: '@growwithus.ltd',
  instagramUrl: 'https://instagram.com/growwithus.ltd',
  email: 'hello@growwithus.ltd',
  phone: '+91 98765 43210',
};

export const isSection = (pathname: string, to: string) =>
  to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`);
