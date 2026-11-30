import clsx from 'clsx';
import type { QrDemo } from '../../../hooks/useQrDemo';

export default function TrackingScreen({ demo }: { demo: QrDemo }) {
  return (
    <div
      id="screen-tracking"
      className={clsx(
        'screen-view flex flex-1 flex-col bg-surface p-4 pb-6',
        demo.screen === 'tracking' ? '' : 'hidden',
      )}
    >
      <div className="flex items-center justify-between rounded-2xl bg-surface-container p-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-secondary">
            Kitchen Live Feed
          </span>
          <h3 className="font-headline-sm text-headline-sm text-sm font-semibold">
            Table #04 • Ticket #UB-0482
          </h3>
          <p className="text-xs text-on-surface-variant">Dispatched 12:42 PM</p>
        </div>
        <div className="text-right">
          <span className="font-mono text-xs font-bold text-secondary">Prep ETA</span>
          <div className="font-mono text-lg font-bold text-on-surface">~14 Min</div>
        </div>
      </div>
      <div className="relative mt-6 flex-1 space-y-6 px-2 before:absolute before:bottom-4 before:left-6 before:top-2 before:w-0.5 before:bg-surface-container-high">
        <div className="relative flex items-start gap-4">
          <div className="z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-on-secondary shadow-sm">
            <span className="material-symbols-outlined text-sm font-bold">check</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-label-lg text-label-lg text-xs font-bold text-on-surface">
                Order Placed via QR
              </h4>
              <span className="font-mono text-[10px] text-on-surface-variant">12:42 PM</span>
            </div>
            <p className="mt-0.5 text-[11px] text-on-surface-variant">Session verified at Table #04.</p>
          </div>
        </div>
        <div className="relative flex items-start gap-4">
          <div className="z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-on-secondary shadow-sm">
            <span className="material-symbols-outlined text-sm font-bold">check</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-label-lg text-label-lg text-xs font-bold text-on-surface">
                Accepted by Kitchen Display
              </h4>
              <span className="font-mono text-[10px] text-on-surface-variant">12:43 PM</span>
            </div>
            <p className="mt-0.5 text-[11px] text-on-surface-variant">Station Chef assigned: Aman S.</p>
          </div>
        </div>
        <div className="relative flex items-start gap-4">
          <div className="z-10 flex h-8 w-8 shrink-0 animate-pulse items-center justify-center rounded-full bg-secondary-container text-on-secondary-container ring-4 ring-secondary/20">
            <span className="material-symbols-outlined text-sm font-bold">local_fire_department</span>
          </div>
          <div className="flex-1 rounded-xl border border-secondary/20 bg-surface-container p-3 shadow-sm">
            <div className="flex items-center justify-between">
              <h4 className="font-label-lg text-label-lg text-xs font-bold text-secondary">
                {'Chef Cooking & Firing'}
              </h4>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-secondary">
                In Progress
              </span>
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-on-surface">
              Truffle Mushroom Pizza is currently baking in the 450°C wood-fired dome. Cold brew tonic is
              being pulled.
            </p>
          </div>
        </div>
        <div className="relative flex items-start gap-4 opacity-40">
          <div className="z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-container-highest text-on-surface-variant">
            <span className="material-symbols-outlined text-sm">room_service</span>
          </div>
          <div>
            <h4 className="font-label-lg text-label-lg text-xs font-semibold text-on-surface">
              {'Plated & Quality Checked'}
            </h4>
            <p className="mt-0.5 text-[11px] text-on-surface-variant">
              Garnished with wild herbs and olive oil.
            </p>
          </div>
        </div>
        <div className="relative flex items-start gap-4 opacity-40">
          <div className="z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-container-highest text-on-surface-variant">
            <span className="material-symbols-outlined text-sm">done_all</span>
          </div>
          <div>
            <h4 className="font-label-lg text-label-lg text-xs font-semibold text-on-surface">
              Served to Table #04
            </h4>
            <p className="mt-0.5 text-[11px] text-on-surface-variant">Enjoy your meal at The Urban Café.</p>
          </div>
        </div>
      </div>
      <div className="mt-4 flex gap-2 border-t border-surface-container pt-3">
        <button
          className="flex flex-1 items-center justify-center gap-1 rounded-full bg-surface-container-high py-2.5 text-xs font-semibold text-on-surface transition-all hover:bg-surface-container-highest"
          id="trackingAddMoreBtn"
          type="button"
          onClick={() => demo.go('menu')}
        >
          <span className="material-symbols-outlined text-sm">add</span>
          <span>Order More</span>
        </button>
        <button
          className="flex items-center gap-1 rounded-full bg-secondary px-4 py-2.5 text-xs font-semibold text-on-secondary transition-all hover:bg-primary-container"
          id="trackingCallServerBtn"
          type="button"
          onClick={demo.callServer}
          disabled={demo.server !== 'idle'}
        >
          <span
            className={clsx(
              'material-symbols-outlined text-sm',
              demo.server === 'alerting' && 'animate-spin',
            )}
          >
            {demo.server === 'idle'
              ? 'notifications'
              : demo.server === 'alerting'
                ? 'progress_activity'
                : 'check'}
          </span>
          <span>
            {demo.server === 'idle'
              ? 'Call Server'
              : demo.server === 'alerting'
                ? 'Alerting Floor...'
                : 'Server Coming!'}
          </span>
        </button>
      </div>
    </div>
  );
}
