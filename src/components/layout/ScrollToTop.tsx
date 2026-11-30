import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Scroll to the top on navigation, or to the #anchor when the URL has one. */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) {
      const header = 80;
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - header });
    } else if (!hash) {
      window.scrollTo({ top: 0 });
    }
  }, [pathname, hash]);
  return null;
}
