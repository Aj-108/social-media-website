import clsx from 'clsx';
import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { demos, isSection, mainLinks, services } from '../../data/navigation';
import MobileNav from './MobileNav';

const link = 'px-space-sm py-space-xs transition-colors';
const idle = 'font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface';
const active = 'bg-primary-container text-on-primary-container font-bold rounded-full';
const dropdown =
  'absolute left-1/2 -translate-x-1/2 top-full pt-space-xs opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:pointer-events-auto transition-all duration-200';
const item =
  'p-space-sm rounded-lg hover:bg-surface-container-highest hover:text-on-surface text-on-surface-variant transition-colors';

/** Close a hover/focus dropdown after one of its links has been followed. */
const blur = () => (document.activeElement as HTMLElement | null)?.blur();

function DropdownLink({ to, title, blurb }: { to: string; title: string; blurb: string }) {
  return (
    <Link to={to} onClick={blur} className={item}>
      <div className="font-label-lg text-label-lg text-on-surface">{title}</div>
      <div className="font-body-sm text-body-sm text-on-surface-variant">{blurb}</div>
    </Link>
  );
}

export default function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  useEffect(close, [pathname, close]);
  const inDemos = isSection(pathname, '/demos');

  return (
    <>
      <header className="fixed top-0 z-50 w-full bg-surface/80 shadow-[0_1px_8px_rgba(0,0,0,0.04)] backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-margin">
          <Link to="/" className="font-title-lg text-title-lg tracking-tight text-on-surface">
            Grow With <span className="text-secondary">US.</span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-space-md lg:flex">
            {mainLinks.map(({ label, to }) => {
              const current = isSection(pathname, to);
              const anchor = (
                <Link
                  key={to}
                  to={to}
                  onClick={blur}
                  aria-current={current ? 'page' : undefined}
                  className={clsx(link, label === 'Services' && 'inline-block', current ? active : idle)}
                >
                  {label}
                </Link>
              );
              if (label === 'Services') {
                return (
                  <div key={to} className="group relative">
                    {anchor}
                    <div className={clsx(dropdown, 'w-[640px]')}>
                      <div className="grid grid-cols-2 gap-space-sm rounded-xl bg-surface-container-high p-space-lg shadow-[0_16px_40px_rgba(0,0,0,0.5)]">
                        {services.map((s) => (
                          <DropdownLink key={s.to} {...s} />
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }
              if (label === 'Demos' && inDemos) {
                return (
                  <div key={to} className="group relative">
                    {anchor}
                    <div className={clsx(dropdown, 'w-80')}>
                      <div className="flex flex-col gap-space-xs rounded-xl bg-surface-container-high p-space-sm shadow-[0_16px_40px_rgba(0,0,0,0.5)]">
                        {demos.map((d) => (
                          <DropdownLink key={d.to} {...d} />
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }
              return anchor;
            })}
          </nav>

          <div className="flex items-center gap-space-sm">
            <Link
              to="/contact"
              className="hidden items-center rounded-full bg-secondary px-space-md py-space-xs font-label-lg text-label-lg text-on-secondary transition-all hover:bg-primary-container hover:text-on-primary-container sm:inline-flex"
            >
              Let's Talk
            </Link>
            <img alt="Profile" className="h-8 w-8 rounded-full object-cover" src="/images/avatar.svg" />
            <button
              type="button"
              aria-label="Open Menu"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen(true)}
              className="rounded-lg p-space-xs text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-on-surface lg:hidden"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
          </div>
        </div>
      </header>
      {/* outside <header>: its backdrop-filter would otherwise trap a fixed child */}
      {open && <MobileNav onClose={close} />}
    </>
  );
}
