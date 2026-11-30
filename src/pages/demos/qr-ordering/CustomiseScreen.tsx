import clsx from 'clsx';
import type { QrDemo } from '../../../hooks/useQrDemo';

export default function CustomiseScreen({ demo }: { demo: QrDemo }) {
  return (
    <div
      id="screen-customise"
      className={clsx(
        'screen-view flex flex-1 flex-col overflow-y-auto bg-surface',
        demo.screen === 'customise' ? '' : 'hidden',
      )}
    >
      <div className="relative h-52 w-full shrink-0 bg-surface-container-highest">
        <div
          className="h-full w-full bg-cover bg-center"
          style={{ backgroundImage: "url('/images/qr-table-ordering-customer-demo-7.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-black/60" />
        <button
          className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur transition-colors hover:bg-black"
          id="closeCustomiseBtn"
          type="button"
          onClick={() => demo.go('menu')}
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
        </button>
        <div className="absolute bottom-3 left-4 right-4">
          <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-label-sm text-label-sm font-semibold text-emerald-400">
            Vegetarian
          </span>
          <h3 className="mt-1 font-headline-sm text-headline-sm leading-tight text-white">
            Truffle Mushroom Sourdough
          </h3>
          <p className="text-xs text-on-surface-variant">Base price: ₹490</p>
        </div>
      </div>
      <div className="flex-1 space-y-5 p-4">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="font-label-lg text-label-lg font-semibold text-on-surface">
              Choose Your Crust
            </span>
            <span className="text-[11px] font-medium text-secondary">Required (Choose 1)</span>
          </div>
          <div className="space-y-2">
            <label className="flex cursor-pointer items-center justify-between rounded-xl bg-surface-container p-2.5 transition-colors hover:bg-surface-container-high">
              <div className="flex items-center gap-2">
                <input
                  className="accent-secondary"
                  name="crustOption"
                  type="radio"
                  value="0"
                  checked={demo.crust === 0}
                  onChange={() => demo.setCrust(0)}
                />
                <span className="text-xs font-medium text-on-surface">Classic Neapolitan Sourdough</span>
              </div>
              <span className="font-mono text-xs text-on-surface-variant">+₹0</span>
            </label>{' '}
            <label className="flex cursor-pointer items-center justify-between rounded-xl bg-surface-container p-2.5 transition-colors hover:bg-surface-container-high">
              <div className="flex items-center gap-2">
                <input
                  className="accent-secondary"
                  name="crustOption"
                  type="radio"
                  value="50"
                  checked={demo.crust === 50}
                  onChange={() => demo.setCrust(50)}
                />
                <span className="text-xs font-medium text-on-surface">Extra Fermented Crisp Crust</span>
              </div>
              <span className="font-mono text-xs text-secondary">+₹50</span>
            </label>{' '}
            <label className="flex cursor-pointer items-center justify-between rounded-xl bg-surface-container p-2.5 transition-colors hover:bg-surface-container-high">
              <div className="flex items-center gap-2">
                <input
                  className="accent-secondary"
                  name="crustOption"
                  type="radio"
                  value="80"
                  checked={demo.crust === 80}
                  onChange={() => demo.setCrust(80)}
                />
                <span className="text-xs font-medium text-on-surface">Gluten-Friendly Seed Flour Base</span>
              </div>
              <span className="font-mono text-xs text-secondary">+₹80</span>
            </label>
          </div>
        </div>
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="font-label-lg text-label-lg font-semibold text-on-surface">
              {'Cheese & Cream Add-ons'}
            </span>
            <span className="text-[11px] text-on-surface-variant">Optional</span>
          </div>
          <div className="space-y-2">
            <label className="flex cursor-pointer items-center justify-between rounded-xl bg-surface-container p-2.5 transition-colors hover:bg-surface-container-high">
              <div className="flex items-center gap-2">
                <input
                  className="rounded accent-secondary"
                  id="addonStracciatella"
                  type="checkbox"
                  value="90"
                  checked={demo.stracciatella}
                  onChange={() => demo.toggleAddon('stracciatella')}
                />
                <span className="text-xs font-medium text-on-surface">Fresh Stracciatella Core</span>
              </div>
              <span className="font-mono text-xs text-secondary">+₹90</span>
            </label>{' '}
            <label className="flex cursor-pointer items-center justify-between rounded-xl bg-surface-container p-2.5 transition-colors hover:bg-surface-container-high">
              <div className="flex items-center gap-2">
                <input
                  className="rounded accent-secondary"
                  id="addonTruffleOil"
                  type="checkbox"
                  value="60"
                  checked={demo.truffle}
                  onChange={() => demo.toggleAddon('truffle')}
                />
                <span className="text-xs font-medium text-on-surface">Extra Shaved Black Truffle Dip</span>
              </div>
              <span className="font-mono text-xs text-secondary">+₹60</span>
            </label>
          </div>
        </div>
        <div>
          <span className="mb-2 block font-label-lg text-label-lg font-semibold text-on-surface">
            Spice Level
          </span>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              className={clsx(
                'spice-btn rounded-xl py-2 text-xs font-medium transition-all hover:bg-surface-container-highest',
                demo.spice === 0
                  ? 'bg-secondary font-bold text-on-secondary'
                  : 'bg-surface-container-high text-on-surface',
              )}
              onClick={() => demo.setSpice(0)}
            >
              Mild
            </button>
            <button
              type="button"
              className={clsx(
                'spice-btn rounded-xl py-2 text-xs transition-all',
                demo.spice === 1
                  ? 'bg-secondary font-bold text-on-secondary'
                  : 'bg-surface-container-high text-on-surface',
              )}
              onClick={() => demo.setSpice(1)}
            >
              Balanced
            </button>
            <button
              type="button"
              className={clsx(
                'spice-btn rounded-xl py-2 text-xs font-medium transition-all hover:bg-surface-container-highest',
                demo.spice === 2
                  ? 'bg-secondary font-bold text-on-secondary'
                  : 'bg-surface-container-high text-on-surface',
              )}
              onClick={() => demo.setSpice(2)}
            >
              Hot Chili
            </button>
          </div>
        </div>
        <div>
          <label className="mb-1.5 block font-label-sm text-label-sm font-medium text-on-surface-variant">
            Special Kitchen Instructions
          </label>{' '}
          <textarea
            className="w-full resize-none rounded-xl bg-surface-container p-2.5 text-xs text-on-surface outline-none placeholder:text-on-surface-variant focus:ring-1 focus:ring-secondary"
            placeholder="E.g., Well done, less garlic, cut into 6 slices..."
            rows={2}
          />
        </div>
        <div className="flex items-center gap-3 border-t border-surface-container pt-3">
          <div className="flex items-center rounded-full border-none bg-surface-container p-1">
            <button
              className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-container-high text-on-surface hover:bg-surface-container-highest"
              id="stepperMinus"
              type="button"
              onClick={() => demo.step(-1)}
            >
              -
            </button>
            <span className="w-8 text-center text-xs font-bold" id="stepperVal">
              {demo.quantity}
            </span>
            <button
              className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-container-high text-on-surface hover:bg-surface-container-highest"
              id="stepperPlus"
              type="button"
              onClick={() => demo.step(1)}
            >
              +
            </button>
          </div>
          <button
            className="flex flex-1 items-center justify-between rounded-full bg-secondary px-4 py-3 font-label-lg text-label-lg font-bold text-on-secondary transition-all hover:bg-primary-container"
            id="saveCustomisedItemBtn"
            type="button"
            onClick={demo.saveItem}
          >
            <span>Add to Order</span>
            <span className="font-mono font-bold" id="customisedPriceTotal">
              ₹{demo.total}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
