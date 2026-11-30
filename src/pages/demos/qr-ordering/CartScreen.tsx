import clsx from 'clsx';
import type { QrDemo } from '../../../hooks/useQrDemo';

export default function CartScreen({ demo }: { demo: QrDemo }) {
  return (
    <div
      id="screen-cart"
      className={clsx(
        'screen-view flex flex-1 flex-col bg-surface p-4 pb-12',
        demo.screen === 'cart' ? '' : 'hidden',
      )}
    >
      <div className="flex items-center justify-between border-b border-surface-container pb-3">
        <div className="flex items-center gap-2">
          <button
            className="text-on-surface-variant hover:text-on-surface"
            id="backToMenuFromCart"
            type="button"
            onClick={() => demo.go('menu')}
          >
            <span className="material-symbols-outlined text-lg">arrow_back</span>
          </button>
          <div>
            <h3 className="font-headline-sm text-headline-sm text-sm font-semibold">Your Table Order</h3>
            <span className="text-[11px] text-secondary">📍 Table #04 • Dine-in</span>
          </div>
        </div>
        <button className="text-xs text-on-surface-variant hover:text-error" id="clearCartBtn" type="button">
          Clear All
        </button>
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto py-3" id="cartItemsList">
        <div className="flex items-start justify-between gap-2 rounded-xl bg-surface-container p-3 shadow-sm">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <h4 className="font-label-lg text-label-lg text-xs font-semibold text-on-surface">
                Truffle Mushroom Sourdough Pizza
              </h4>
            </div>
            <p className="text-[11px] text-on-surface-variant">
              Crust: Classic Neapolitan • Extra Stracciatella
            </p>
            <div className="text-xs font-bold text-secondary">₹580</div>
          </div>
          <div className="flex items-center rounded-full bg-surface-container-high p-0.5">
            <button className="h-6 w-6 rounded-full text-xs hover:bg-surface-container-highest" type="button">
              -
            </button>
            <span className="w-5 text-center text-xs font-semibold">1</span>
            <button className="h-6 w-6 rounded-full text-xs hover:bg-surface-container-highest" type="button">
              +
            </button>
          </div>
        </div>
        <div className="flex items-start justify-between gap-2 rounded-xl bg-surface-container p-3 shadow-sm">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <h4 className="font-label-lg text-label-lg text-xs font-semibold text-on-surface">
                Cold Brew Citrus Tonic (x2)
              </h4>
            </div>
            <p className="text-[11px] text-on-surface-variant">Standard Ice • Orange Peel Garnish</p>
            <div className="text-xs font-bold text-secondary">₹480</div>
          </div>
          <div className="flex items-center rounded-full bg-surface-container-high p-0.5">
            <button className="h-6 w-6 rounded-full text-xs hover:bg-surface-container-highest" type="button">
              -
            </button>
            <span className="w-5 text-center text-xs font-semibold">2</span>
            <button className="h-6 w-6 rounded-full text-xs hover:bg-surface-container-highest" type="button">
              +
            </button>
          </div>
        </div>
      </div>
      <div className="mt-2 space-y-1.5 rounded-xl bg-surface-container-low p-3">
        <div className="flex items-center gap-1.5 text-xs text-on-surface-variant">
          <span className="material-symbols-outlined text-sm text-secondary">outdoor_grill</span>
          <span className="font-medium">Direct Note to Kitchen Chef</span>
        </div>
        <input
          className="w-full rounded-lg border-none bg-surface-container px-3 py-1.5 text-xs text-on-surface outline-none"
          type="text"
          defaultValue="Please serve pizzas simultaneously with cold brews"
        />
      </div>
      <div className="mt-3 space-y-1.5 rounded-xl bg-surface-container p-3 text-xs">
        <div className="flex justify-between text-on-surface-variant">
          <span>Items Subtotal</span>
          <span className="font-mono text-on-surface">₹1,060</span>
        </div>
        <div className="flex justify-between text-on-surface-variant">
          <span>GST (5% Illustrative)</span>
          <span className="font-mono text-on-surface">₹53</span>
        </div>
        <div className="flex justify-between text-secondary">
          <span>Zero Commission Direct Tech</span>
          <span className="font-mono">₹0.00</span>
        </div>
        <div className="flex justify-between border-t border-surface-container-high pt-2 text-sm font-bold text-on-surface">
          <span>Total Amount</span>
          <span className="font-mono text-secondary">₹1,113</span>
        </div>
      </div>
      <div className="mt-2 px-2 text-center text-[10px] text-on-surface-variant">
        ⚡ Interactive Demo Simulation — No payment or credit card is charged.
      </div>
      <button
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-secondary py-3.5 font-label-lg text-label-lg font-bold text-on-secondary shadow-lg shadow-secondary/15 transition-all hover:bg-primary-container"
        id="confirmOrderBtn"
        type="button"
        onClick={() => demo.go('confirmed')}
      >
        <span>Send Order to Kitchen 🚀</span>
      </button>
    </div>
  );
}
