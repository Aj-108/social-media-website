import clsx from 'clsx';
import type { QrDemo } from '../../../hooks/useQrDemo';

export default function WelcomeScreen({ demo }: { demo: QrDemo }) {
  return (
    <div
      id="screen-welcome"
      className={clsx(
        'screen-view flex flex-1 flex-col bg-gradient-to-b from-surface-container-low to-surface p-5',
        demo.screen === 'welcome' ? '' : 'hidden',
      )}
    >
      <div className="relative mt-2 overflow-hidden rounded-2xl shadow-md">
        <div
          className="h-44 w-full bg-cover bg-center"
          style={{ backgroundImage: "url('/images/qr-table-ordering-customer-demo-1.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/60 to-transparent" />
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-secondary">
              {'Specialty Roastery & Kitchen'}
            </span>
            <h2 className="font-headline-sm text-headline-sm text-on-surface">The Urban Café</h2>
          </div>
          <span className="rounded-lg bg-surface-container-highest/90 px-2 py-1 text-xs font-semibold text-secondary backdrop-blur">
            ★ 4.9 (840+)
          </span>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between rounded-xl bg-surface-container p-3 shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-container-high text-secondary">
            <span className="material-symbols-outlined text-lg">table_restaurant</span>
          </div>
          <div>
            <div className="font-label-lg text-label-lg font-semibold text-on-surface">Table #04</div>
            <div className="text-[12px] text-on-surface-variant">Indoor Dining • Zone B Ground</div>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-surface-container-highest px-2 py-0.5 text-[11px] font-medium text-secondary">
          <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
          {' Active Session'}
        </span>
      </div>
      <div className="mt-5 space-y-1">
        <h3 className="font-title-lg text-title-lg text-on-surface">Welcome, Diners</h3>
        <p className="font-body-sm text-body-sm leading-relaxed text-on-surface-variant">
          Order directly from your table. Customize sauces, spice preferences, and pay digitally or at
          checkout. Zero waiting for paper menus.
        </p>
      </div>
      <div className="mt-5">
        <label className="mb-2 block font-label-sm text-label-sm font-medium text-on-surface-variant">
          How many guests dining today?
        </label>
        <div className="grid grid-cols-4 gap-2" id="guestCountSelector">
          <button
            data-guests="1"
            type="button"
            className={clsx(
              'guest-btn rounded-xl py-2 text-center font-label-lg text-label-lg transition-all hover:text-on-surface',
              demo.guests === '1'
                ? 'bg-secondary font-bold text-on-secondary'
                : 'bg-surface-container-high text-on-surface-variant',
            )}
            onClick={() => demo.setGuests('1')}
          >
            1
          </button>
          <button
            data-guests="2"
            type="button"
            className={clsx(
              'guest-btn rounded-xl py-2 text-center font-label-lg text-label-lg transition-all',
              demo.guests === '2'
                ? 'bg-secondary font-bold text-on-secondary'
                : 'bg-surface-container-high text-on-surface-variant',
            )}
            onClick={() => demo.setGuests('2')}
          >
            2
          </button>
          <button
            data-guests="4"
            type="button"
            className={clsx(
              'guest-btn rounded-xl py-2 text-center font-label-lg text-label-lg transition-all hover:text-on-surface',
              demo.guests === '4'
                ? 'bg-secondary font-bold text-on-secondary'
                : 'bg-surface-container-high text-on-surface-variant',
            )}
            onClick={() => demo.setGuests('4')}
          >
            4
          </button>
          <button
            data-guests="6"
            type="button"
            className={clsx(
              'guest-btn rounded-xl py-2 text-center font-label-lg text-label-lg transition-all hover:text-on-surface',
              demo.guests === '6'
                ? 'bg-secondary font-bold text-on-secondary'
                : 'bg-surface-container-high text-on-surface-variant',
            )}
            onClick={() => demo.setGuests('6')}
          >
            6+
          </button>
        </div>
      </div>
      <div className="mt-6 space-y-2">
        <div className="flex items-center gap-2 text-xs text-on-surface-variant">
          <span className="material-symbols-outlined text-sm text-secondary">check_circle</span>
          <span>Direct live push to Kitchen Display Station</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-on-surface-variant">
          <span className="material-symbols-outlined text-sm text-secondary">check_circle</span>
          <span>Split bills or pay via UPI / Cards anytime</span>
        </div>
      </div>
      <div className="mt-auto pb-2 pt-6">
        <button
          className="flex w-full items-center justify-center gap-2 rounded-full bg-secondary py-3.5 font-label-lg text-label-lg font-bold text-on-secondary shadow-lg shadow-secondary/10 transition-all hover:bg-primary-container"
          id="startOrderingBtn"
          type="button"
          onClick={() => demo.go('menu')}
        >
          <span>Browse Digital Menu</span>
          <span className="material-symbols-outlined text-lg">arrow_forward</span>
        </button>
      </div>
    </div>
  );
}
