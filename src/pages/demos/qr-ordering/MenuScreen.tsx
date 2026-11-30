import clsx from 'clsx';
import type { QrDemo } from '../../../hooks/useQrDemo';

export default function MenuScreen({ demo }: { demo: QrDemo }) {
  return (
    <div
      id="screen-menu"
      className={clsx(
        'screen-view flex flex-1 flex-col bg-surface p-4 pb-24',
        demo.screen === 'menu' ? '' : 'hidden',
      )}
    >
      <div className="sticky top-0 z-20 space-y-2 bg-surface/95 pb-3 pt-1 backdrop-blur-md">
        <div className="relative">
          <span className="material-symbols-outlined absolute left-3 top-2.5 text-lg text-on-surface-variant">
            search
          </span>{' '}
          <input
            className="w-full rounded-xl bg-surface-container py-2 pl-9 pr-8 text-xs text-on-surface outline-none transition-all placeholder:text-on-surface-variant focus:ring-1 focus:ring-secondary"
            id="dishSearchInput"
            placeholder="Search dishes, coffees, spice..."
            type="text"
            value={demo.menu.query}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => demo.search(e.target.value)}
          />{' '}
          <button
            id="clearSearchBtn"
            type="button"
            className={clsx(
              'absolute right-2.5 top-2.5 text-on-surface-variant hover:text-on-surface',
              demo.menu.query.trim().length > 0 ? '' : 'hidden',
            )}
            onClick={() => demo.search('')}
          >
            <span className="material-symbols-outlined text-sm">close</span>
          </button>
        </div>
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto py-0.5" id="dietaryFilters">
          <button
            data-filter="all"
            type="button"
            className={clsx(
              'filter-chip shrink-0 rounded-full px-3 py-1 font-label-sm text-label-sm',
              demo.menu.chip === 'all'
                ? 'bg-secondary font-semibold text-on-secondary'
                : 'bg-surface-container-high text-on-surface-variant',
            )}
            onClick={() => demo.filter('all')}
          >
            All
          </button>
          <button
            data-filter="veg"
            type="button"
            className={clsx(
              'filter-chip flex shrink-0 items-center gap-1 rounded-full px-3 py-1 font-label-sm text-label-sm',
              demo.menu.chip === 'veg'
                ? 'bg-secondary font-semibold text-on-secondary'
                : 'bg-surface-container-high text-on-surface-variant',
            )}
            onClick={() => demo.filter('veg')}
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {' Veg Only'}
          </button>
          <button
            data-filter="non-veg"
            type="button"
            className={clsx(
              'filter-chip flex shrink-0 items-center gap-1 rounded-full px-3 py-1 font-label-sm text-label-sm',
              demo.menu.chip === 'non-veg'
                ? 'bg-secondary font-semibold text-on-secondary'
                : 'bg-surface-container-high text-on-surface-variant',
            )}
            onClick={() => demo.filter('non-veg')}
          >
            <span className="h-2 w-2 rounded-full bg-rose-400" />
            {' Non-Veg'}
          </button>
          <button
            data-filter="special"
            type="button"
            className={clsx(
              'filter-chip shrink-0 rounded-full px-3 py-1 font-label-sm text-label-sm',
              demo.menu.chip === 'special'
                ? 'bg-secondary font-semibold text-on-secondary'
                : 'bg-surface-container-high text-on-surface-variant',
            )}
            onClick={() => demo.filter('special')}
          >
            Chef's Special
          </button>
        </div>
        <div className="no-scrollbar flex items-center gap-3 overflow-x-auto border-b border-surface-container pb-1 text-xs font-medium text-on-surface-variant">
          <button
            className="shrink-0 border-b-2 border-secondary pb-1 font-semibold text-secondary"
            type="button"
          >
            Signature Pizzas
          </button>
          <button className="shrink-0 hover:text-on-surface" type="button">
            Small Plates
          </button>
          <button className="shrink-0 hover:text-on-surface" type="button">
            Artisanal Brews
          </button>
          <button className="shrink-0 hover:text-on-surface" type="button">
            Handmade Pasta
          </button>
        </div>
      </div>
      <div className="mt-1 space-y-3" id="menuCardsContainer">
        <div
          data-category="special"
          data-diet="veg"
          data-name="Truffle Mushroom Sourdough Pizza"
          id="openCustomiseCard"
          className={clsx(
            'menu-item-card group flex cursor-pointer gap-3 rounded-2xl bg-surface-container p-3 transition-colors hover:bg-surface-container-high',
            demo.isVisible({ name: 'Truffle Mushroom Sourdough Pizza', diet: 'veg', category: 'special' })
              ? ''
              : 'hidden',
          )}
          onClick={() => demo.go('customise')}
        >
          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-surface-container-highest">
            <div
              className="h-full w-full bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
              style={{ backgroundImage: "url('/images/qr-table-ordering-customer-demo-2.jpg')" }}
            />
            <span className="absolute left-1 top-1 flex items-center gap-1 rounded bg-surface-container-lowest/80 px-1.5 py-0.5 text-[10px] font-bold text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {' VEG'}
            </span>
          </div>
          <div className="flex flex-1 flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-1">
                <h4 className="font-title-lg text-sm text-title-lg font-semibold leading-snug text-on-surface">
                  Truffle Mushroom Sourdough Pizza
                </h4>
                <span className="text-xs font-bold text-secondary">★ 4.9</span>
              </div>
              <p className="mt-1 line-clamp-2 text-[11px] text-on-surface-variant">
                {'Wild porcini, 48-hr fermented sourdough base, stracciatella & shaved black truffle oil.'}
              </p>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="font-headline-sm text-headline-sm text-sm text-secondary">₹490</span>
              <button
                className="flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-on-secondary transition-all hover:bg-primary-container"
                type="button"
              >
                <span>Customise</span>
                <span className="material-symbols-outlined text-[13px]">tune</span>
              </button>
            </div>
          </div>
        </div>
        <div
          data-category="special"
          data-diet="non-veg"
          data-name="Smoked Chicken Pepper Pizza"
          className={clsx(
            'menu-item-card flex gap-3 rounded-2xl bg-surface-container p-3 transition-colors hover:bg-surface-container-high',
            demo.isVisible({ name: 'Smoked Chicken Pepper Pizza', diet: 'non-veg', category: 'special' })
              ? ''
              : 'hidden',
          )}
        >
          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-surface-container-highest">
            <div
              className="h-full w-full bg-cover bg-center"
              style={{ backgroundImage: "url('/images/qr-table-ordering-customer-demo-3.jpg')" }}
            />
            <span className="absolute left-1 top-1 flex items-center gap-1 rounded bg-surface-container-lowest/80 px-1.5 py-0.5 text-[10px] font-bold text-rose-400">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
              {' NON-VEG'}
            </span>
          </div>
          <div className="flex flex-1 flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-1">
                <h4 className="font-title-lg text-sm text-title-lg font-semibold leading-snug text-on-surface">
                  Smoked Chicken Pepper Pizza
                </h4>
                <span className="text-xs text-on-surface-variant">★ 4.8</span>
              </div>
              <p className="mt-1 line-clamp-2 text-[11px] text-on-surface-variant">
                Slow-smoked shredded chicken, charred bell peppers, san marzano tomato reduction.
              </p>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="font-headline-sm text-headline-sm text-sm text-secondary">₹520</span>
              <button
                data-id="p2"
                data-name="Smoked Chicken Pepper Pizza"
                data-price="520"
                type="button"
                className={clsx(
                  'quick-add-btn rounded-full bg-surface-container-highest px-3 py-1 text-xs font-semibold text-on-surface transition-all hover:bg-secondary hover:text-on-secondary',
                  demo.added.includes('p2') ? 'bg-secondary text-on-secondary' : '',
                )}
                onClick={(e: React.MouseEvent) => {
                  e.stopPropagation();
                  demo.quickAdd('p2');
                }}
              >
                {demo.added.includes('p2') ? (
                  <>
                    <span className="material-symbols-outlined text-[12px]">check</span> Added
                  </>
                ) : (
                  '+ Add'
                )}
              </button>
            </div>
          </div>
        </div>
        <div
          data-category="sides"
          data-diet="veg"
          data-name="Truffle Parmesan Hand-Cut Fries"
          className={clsx(
            'menu-item-card flex gap-3 rounded-2xl bg-surface-container p-3 transition-colors hover:bg-surface-container-high',
            demo.isVisible({ name: 'Truffle Parmesan Hand-Cut Fries', diet: 'veg', category: 'sides' })
              ? ''
              : 'hidden',
          )}
        >
          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-surface-container-highest">
            <div
              className="h-full w-full bg-cover bg-center"
              style={{ backgroundImage: "url('/images/qr-table-ordering-customer-demo-4.jpg')" }}
            />
            <span className="absolute left-1 top-1 flex items-center gap-1 rounded bg-surface-container-lowest/80 px-1.5 py-0.5 text-[10px] font-bold text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {' VEG'}
            </span>
          </div>
          <div className="flex flex-1 flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-1">
                <h4 className="font-title-lg text-sm text-title-lg font-semibold leading-snug text-on-surface">
                  Truffle Parmesan Fries
                </h4>
                <span className="text-xs text-on-surface-variant">★ 4.9</span>
              </div>
              <p className="mt-1 line-clamp-2 text-[11px] text-on-surface-variant">
                Double-fried russet potatoes with 24-month aged parmesan and garlic aioli dip.
              </p>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="font-headline-sm text-headline-sm text-sm text-secondary">₹280</span>
              <button
                data-id="p3"
                data-name="Truffle Parmesan Fries"
                data-price="280"
                type="button"
                className={clsx(
                  'quick-add-btn rounded-full bg-surface-container-highest px-3 py-1 text-xs font-semibold text-on-surface transition-all hover:bg-secondary hover:text-on-secondary',
                  demo.added.includes('p3') ? 'bg-secondary text-on-secondary' : '',
                )}
                onClick={(e: React.MouseEvent) => {
                  e.stopPropagation();
                  demo.quickAdd('p3');
                }}
              >
                {demo.added.includes('p3') ? (
                  <>
                    <span className="material-symbols-outlined text-[12px]">check</span> Added
                  </>
                ) : (
                  '+ Add'
                )}
              </button>
            </div>
          </div>
        </div>
        <div
          data-category="drinks"
          data-diet="veg"
          data-name="Cortado Double Shot"
          className={clsx(
            'menu-item-card flex gap-3 rounded-2xl bg-surface-container p-3 transition-colors hover:bg-surface-container-high',
            demo.isVisible({ name: 'Cortado Double Shot', diet: 'veg', category: 'drinks' }) ? '' : 'hidden',
          )}
        >
          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-surface-container-highest">
            <div
              className="h-full w-full bg-cover bg-center"
              style={{ backgroundImage: "url('/images/qr-table-ordering-customer-demo-5.jpg')" }}
            />
            <span className="absolute left-1 top-1 flex items-center gap-1 rounded bg-surface-container-lowest/80 px-1.5 py-0.5 text-[10px] font-bold text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {' VEG'}
            </span>
          </div>
          <div className="flex flex-1 flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-1">
                <h4 className="font-title-lg text-sm text-title-lg font-semibold leading-snug text-on-surface">
                  Cortado Double Shot
                </h4>
                <span className="text-xs text-on-surface-variant">★ 4.7</span>
              </div>
              <p className="mt-1 line-clamp-2 text-[11px] text-on-surface-variant">
                Single-origin Chikmagalur estate espresso cut with velvety steamed whole milk 1:1.
              </p>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="font-headline-sm text-headline-sm text-sm text-secondary">₹210</span>
              <button
                data-id="p4"
                data-name="Cortado Double Shot"
                data-price="210"
                type="button"
                className={clsx(
                  'quick-add-btn rounded-full bg-surface-container-highest px-3 py-1 text-xs font-semibold text-on-surface transition-all hover:bg-secondary hover:text-on-secondary',
                  demo.added.includes('p4') ? 'bg-secondary text-on-secondary' : '',
                )}
                onClick={(e: React.MouseEvent) => {
                  e.stopPropagation();
                  demo.quickAdd('p4');
                }}
              >
                {demo.added.includes('p4') ? (
                  <>
                    <span className="material-symbols-outlined text-[12px]">check</span> Added
                  </>
                ) : (
                  '+ Add'
                )}
              </button>
            </div>
          </div>
        </div>
        <div
          data-category="drinks"
          data-diet="veg"
          data-name="Cold Brew Citrus Tonic"
          className={clsx(
            'menu-item-card flex gap-3 rounded-2xl bg-surface-container p-3 transition-colors hover:bg-surface-container-high',
            demo.isVisible({ name: 'Cold Brew Citrus Tonic', diet: 'veg', category: 'drinks' })
              ? ''
              : 'hidden',
          )}
        >
          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-surface-container-highest">
            <div
              className="h-full w-full bg-cover bg-center"
              style={{ backgroundImage: "url('/images/qr-table-ordering-customer-demo-6.jpg')" }}
            />
            <span className="absolute left-1 top-1 flex items-center gap-1 rounded bg-surface-container-lowest/80 px-1.5 py-0.5 text-[10px] font-bold text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {' VEG'}
            </span>
          </div>
          <div className="flex flex-1 flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-1">
                <h4 className="font-title-lg text-sm text-title-lg font-semibold leading-snug text-on-surface">
                  Cold Brew Citrus Tonic
                </h4>
                <span className="text-xs font-bold text-secondary">★ 4.9</span>
              </div>
              <p className="mt-1 line-clamp-2 text-[11px] text-on-surface-variant">
                18-hour cold steeped Arabica poured over crisp tonic water and blood orange essence.
              </p>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="font-headline-sm text-headline-sm text-sm text-secondary">₹240</span>
              <button
                data-id="p5"
                data-name="Cold Brew Citrus Tonic"
                data-price="240"
                type="button"
                className={clsx(
                  'quick-add-btn rounded-full bg-surface-container-highest px-3 py-1 text-xs font-semibold text-on-surface transition-all hover:bg-secondary hover:text-on-secondary',
                  demo.added.includes('p5') ? 'bg-secondary text-on-secondary' : '',
                )}
                onClick={(e: React.MouseEvent) => {
                  e.stopPropagation();
                  demo.quickAdd('p5');
                }}
              >
                {demo.added.includes('p5') ? (
                  <>
                    <span className="material-symbols-outlined text-[12px]">check</span> Added
                  </>
                ) : (
                  '+ Add'
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="sticky bottom-2 z-30 mt-4" id="stickyCartBar">
        <div
          className="flex cursor-pointer items-center justify-between rounded-2xl bg-secondary p-3 text-on-secondary shadow-xl transition-all hover:bg-primary-container"
          id="goToCartFromBar"
          onClick={() => demo.go('cart')}
        >
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-full bg-on-secondary text-xs font-bold text-secondary"
              id="cartItemCountDisplay"
            >
              3
            </span>
            <div>
              <div className="font-label-lg text-label-lg text-xs font-bold" id="cartBarTitle">
                3 Items Added
              </div>
              <div className="text-[11px] opacity-80" id="cartBarPrice">
                Subtotal: ₹1,060
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1 text-xs font-bold uppercase tracking-wide">
            <span>View Cart</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </div>
        </div>
      </div>
    </div>
  );
}
