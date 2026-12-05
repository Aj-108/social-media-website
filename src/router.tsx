import { lazy, type ComponentType } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import RouteError from './components/ui/RouteError';
import Placeholder from './pages/Placeholder';

const page = (load: () => Promise<{ default: ComponentType }>) => {
  const Page = lazy(load);
  return <Page />;
};

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <RouteError />,
    children: [
      { path: '/', element: page(() => import('./pages/Home')) },
      { path: '/about', element: page(() => import('./pages/About')) },
      { path: '/services', element: page(() => import('./pages/ServicesOverview')) },
      { path: '/services/content-creation', element: page(() => import('./pages/services/ContentCreation')) },
      {
        path: '/services/social-media-management',
        element: page(() => import('./pages/services/SocialMediaManagement')),
      },
      { path: '/services/graphic-design', element: page(() => import('./pages/services/GraphicDesign')) },
      { path: '/services/paid-advertising', element: page(() => import('./pages/services/PaidAdvertising')) },
      { path: '/services/qr-ordering', element: page(() => import('./pages/services/QrOrdering')) },
      { path: '/services/automation', element: page(() => import('./pages/services/Automation')) },
      // Same page, reached from the Demos menu so the header and footer stay in the Demos section.
      { path: '/demos/automation', element: page(() => import('./pages/services/Automation')) },
      {
        path: '/services/website-development',
        element: page(() => import('./pages/services/WebsiteDevelopment')),
      },
      {
        path: '/services/google-business-profile',
        element: page(() => import('./pages/services/GoogleBusinessProfile')),
      },
      { path: '/pricing', element: page(() => import('./pages/Pricing')) },
      { path: '/contact', element: page(() => import('./pages/Contact')) },
      { path: '/demos', element: page(() => import('./pages/demos/DemoHub')) },
      {
        path: '/demos/restaurant-website',
        element: page(() => import('./pages/demos/RestaurantWebsiteDemo')),
      },
      { path: '/demos/qr-ordering', element: page(() => import('./pages/demos/qr-ordering')) },
      {
        path: '*',
        element: (
          <Placeholder
            title="404"
            heading="Page not found."
            message="The page you are looking for does not exist."
          />
        ),
      },
    ],
  },
]);
