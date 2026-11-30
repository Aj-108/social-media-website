import clsx from 'clsx';
import type { QrDemo } from '../../../hooks/useQrDemo';

export default function ConfirmedScreen({ demo }: { demo: QrDemo }) {
  return (
    <div
      id="screen-confirmed"
      className={clsx(
        'screen-view flex flex-1 flex-col items-center justify-center bg-gradient-to-b from-surface via-surface-container-low to-surface p-6 text-center',
        demo.screen === 'confirmed' ? '' : 'hidden',
      )}
    >
      <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-secondary/15 ring-8 ring-secondary/5">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-on-secondary shadow-lg">
          <span className="material-symbols-outlined text-3xl font-bold">check</span>
        </div>
      </div>
      <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-surface-container px-3 py-1 text-xs font-semibold text-secondary">
        <span className="h-2 w-2 animate-ping rounded-full bg-secondary" />
        {' KDS Connected (Station 02)'}
      </div>
      <h3 className="font-headline-sm text-headline-sm text-on-surface">Order Received by Kitchen!</h3>
      <p className="mt-1.5 max-w-xs font-body-sm text-body-sm text-on-surface-variant">
        Your ticket has been dispatched instantly to the head chef wood-fired station.
      </p>
      <div className="mt-6 w-full space-y-2.5 rounded-2xl bg-surface-container p-4 text-left shadow-sm">
        <div className="flex items-center justify-between border-b border-surface-container-high pb-2">
          <span className="text-xs text-on-surface-variant">Order Ticket</span>
          <span className="font-mono text-xs font-bold text-secondary">#UB-0482</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-on-surface-variant">Dine-in Location</span>
          <span className="font-semibold text-on-surface">Table #04 (Ground)</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-on-surface-variant">Estimated Prep Time</span>
          <span className="font-semibold text-secondary">~18-22 Mins</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-on-surface-variant">Items Ordered</span>
          <span className="text-on-surface">3 Items (1x Pizza, 2x Brews)</span>
        </div>
      </div>
      <div className="mt-8 w-full space-y-2">
        <button
          className="flex w-full items-center justify-center gap-2 rounded-full bg-secondary py-3.5 font-label-lg text-label-lg font-bold text-on-secondary shadow-md transition-all hover:bg-primary-container"
          id="goToTrackingBtn"
          type="button"
          onClick={() => demo.go('tracking')}
        >
          <span>Track Order Status Live</span>
          <span className="material-symbols-outlined text-sm">timeline</span>
        </button>{' '}
        <button
          className="w-full py-2.5 text-xs text-on-surface-variant hover:text-on-surface"
          id="backToMenuFromConfirmed"
          type="button"
          onClick={() => demo.go('menu')}
        >
          Order Additional Drinks or Dessert
        </button>
      </div>
    </div>
  );
}
