import { Link, useLocation } from 'react-router-dom';
import { contact, demos, isSection, mainLinks } from '../../data/navigation';

const heading = 'font-label-lg text-label-lg text-on-surface mb-space-md';

export default function Footer() {
  const demoVariant = isSection(useLocation().pathname, '/demos');
  const quickLinks = [
    ...mainLinks.filter((l) => l.label !== 'Demos'),
    ...(demoVariant ? [{ label: 'Interactive Demos', to: '/demos' }] : []),
    { label: 'Contact', to: '/contact' },
  ];
  const demoLinks = demos.map((d) => ({ label: d.footerTitle, to: d.to }));

  return (
    <footer className="relative w-full overflow-hidden bg-surface-container-low pb-space-lg pt-space-xl">
      <div className="relative z-10 mx-auto max-w-7xl px-margin">
        <div
          className={`grid grid-cols-1 gap-space-lg pb-space-xl md:grid-cols-2 ${demoVariant ? 'lg:grid-cols-4' : 'lg:grid-cols-[1fr_1.3fr_1fr]'}`}
        >
          <div className="space-y-space-sm">
            <div className="font-title-lg text-title-lg text-on-surface">
              Grow With <span className="text-secondary">US.</span>
            </div>
            <div className="font-label-sm text-label-sm uppercase text-secondary">
              Creative • Marketing • Technology
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              A dark-mode digital growth partner for ambitious restaurants, specialty cafés, and hospitality
              brands in Chandigarh & Mohali.
            </p>
          </div>
          <div>
            <h3 className={heading}>Quick Links</h3>
            <ul className="space-y-space-xs font-body-sm text-body-sm">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <Link className="text-on-surface-variant transition-colors hover:text-on-surface" to={l.to}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {demoVariant && (
            <div>
              <h3 className={heading}>Interactive Demos</h3>
              <ul className="space-y-space-xs font-body-sm text-body-sm text-on-surface-variant">
                {demoLinks.map((l) => (
                  <li key={l.label}>
                    <Link className="transition-colors hover:text-on-surface" to={l.to}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div>
            <h3 className={heading}>Get in Touch</h3>
            <ul className="space-y-space-xs font-body-sm text-body-sm text-on-surface-variant">
              <li>{contact.area}</li>
              <li>Instagram: {contact.instagramHandle}</li>
              <li>{contact.email}</li>
              <li>{contact.phone}</li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-space-sm pt-space-lg font-body-sm text-body-sm text-on-surface-variant sm:flex-row">
          <div>© 2026 Grow With US. All rights reserved.</div>
          <div className="flex items-center gap-space-md">
            <Link className="transition-colors hover:text-on-surface" to="/privacy-policy">
              Privacy Policy
            </Link>
            <Link className="transition-colors hover:text-on-surface" to="/terms-and-conditions">
              Terms & Conditions
            </Link>
            <a
              aria-label="Instagram"
              className="inline-flex items-center transition-colors hover:text-on-surface"
              href={contact.instagramUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              <span className="material-symbols-outlined">photo_camera</span>
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-sm py-space-xs font-label-sm text-label-sm text-on-surface transition-colors hover:bg-secondary hover:text-on-secondary"
            >
              <span>Back to Top</span>
              <span className="material-symbols-outlined text-base">arrow_upward</span>
            </button>
          </div>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none mt-space-lg select-none whitespace-nowrap text-center font-display-xl text-display-xl tracking-tighter text-on-surface/5"
      >
        Grow With US.
      </div>
    </footer>
  );
}
