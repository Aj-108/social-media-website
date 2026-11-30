import clsx from 'clsx';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { demos, isSection, mainLinks, services } from '../../data/navigation';

export default function MobileNav({ onClose }: { onClose: () => void }) {
  const { pathname } = useLocation();
  const [expanded, setExpanded] = useState('');
  const ref = useRef<HTMLDialogElement>(null);
  const groups: Record<string, { title: string; to: string }[]> = { Services: services, Demos: demos };

  // A modal <dialog> gives focus trapping and Esc-to-close for free.
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      dialog?.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      id="mobile-nav"
      aria-label="Menu"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-y-auto bg-surface p-0 text-on-surface lg:hidden"
    >
      <div className="flex h-20 items-center justify-between px-margin">
        <span className="font-title-lg text-title-lg tracking-tight">
          Grow With <span className="text-secondary">US.</span>
        </span>
        <button
          type="button"
          aria-label="Close Menu"
          onClick={onClose}
          className="rounded-lg p-space-xs text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>

      <nav className="flex flex-col gap-space-xs px-margin pb-space-lg">
        {mainLinks.map(({ label, to }) => (
          <div key={to}>
            <div className="flex items-center gap-space-xs">
              <Link
                to={to}
                onClick={onClose}
                className={clsx(
                  'flex-1 rounded-full px-space-md py-space-sm font-title-lg text-title-lg transition-colors',
                  isSection(pathname, to)
                    ? 'bg-primary-container text-on-primary-container'
                    : 'text-on-surface-variant hover:text-on-surface',
                )}
              >
                {label}
              </Link>
              {groups[label] && (
                <button
                  type="button"
                  aria-label={`Show ${label} links`}
                  aria-expanded={expanded === label}
                  onClick={() => setExpanded(expanded === label ? '' : label)}
                  className="rounded-full bg-surface-container-high p-space-xs"
                >
                  <span
                    className={clsx(
                      'material-symbols-outlined transition-transform',
                      expanded === label && 'rotate-180',
                    )}
                  >
                    expand_more
                  </span>
                </button>
              )}
            </div>
            {groups[label] && expanded === label && (
              <ul className="mt-space-xs rounded-xl bg-surface-container-high p-space-sm">
                {groups[label].map((child) => (
                  <li key={child.to}>
                    <Link
                      to={child.to}
                      onClick={onClose}
                      className="block rounded-lg p-space-sm font-label-lg text-label-lg hover:bg-surface-container-highest"
                    >
                      {child.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
        <Link
          to="/contact"
          onClick={onClose}
          className="mt-space-md rounded-full bg-secondary px-space-lg py-space-sm text-center font-label-lg text-label-lg text-on-secondary"
        >
          Let's Talk
        </Link>
      </nav>
    </dialog>
  );
}
