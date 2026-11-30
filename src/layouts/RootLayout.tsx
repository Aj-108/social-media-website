import { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Footer from '../components/layout/Footer';
import Header from '../components/layout/Header';
import ScrollToTop from '../components/layout/ScrollToTop';

export default function RootLayout() {
  const { pathname } = useLocation();
  return (
    <>
      <Header />
      <main className="w-full bg-surface pt-20">
        {/* Suspense wraps ScrollToTop so anchors are looked up after the page chunk has loaded */}
        <Suspense key={pathname} fallback={<div className="min-h-screen" aria-busy="true" />}>
          <Outlet />
          <ScrollToTop />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
