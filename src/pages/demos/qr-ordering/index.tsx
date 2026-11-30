import { Link } from 'react-router-dom';
import clsx from 'clsx';
import PageMeta from '../../../components/ui/PageMeta';
import { useQrDemo } from '../../../hooks/useQrDemo';
import WelcomeScreen from './WelcomeScreen';
import MenuScreen from './MenuScreen';
import CustomiseScreen from './CustomiseScreen';
import CartScreen from './CartScreen';
import ConfirmedScreen from './ConfirmedScreen';
import TrackingScreen from './TrackingScreen';

export default function QrOrderingDemo() {
  const demo = useQrDemo();
  return (
    <>
      <PageMeta
        title="QR Table Ordering Demo | Grow With US."
        description="Walk through a contactless QR table ordering flow, from scan to live tracking."
      />
      <div className="flex w-full flex-col">
        <section className="mx-auto w-full max-w-7xl px-margin pb-space-md pt-space-lg">
          <div className="flex flex-col justify-between gap-space-md border-none md:flex-row md:items-end">
            <div className="max-w-3xl space-y-space-xs">
              <div className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-sm py-1 font-label-sm text-label-sm uppercase tracking-wider text-secondary">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-secondary" />
                {' 02 / Hospitality Technology Suite'}
              </div>
              <h1 className="font-headline-lg text-headline-lg tracking-tight text-on-surface">
                {'Zero-App '}
                <span className="text-secondary">Contactless QR</span>
                {' Table Ordering'}
              </h1>
              <p className="font-body-lg text-body-lg leading-relaxed text-on-surface-variant">
                Experience the exact guest journey from scanning Table #04 to browsing rich dish modifiers,
                checkout, and live kitchen order tracking. 100% web-based with zero app download required.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-space-sm">
              <div className="flex items-center gap-2 rounded-full bg-surface-container-high px-space-md py-space-xs font-label-sm text-label-sm text-on-surface-variant">
                <span className="material-symbols-outlined text-sm text-secondary">bolt</span>
                <span>{'Latency: <140ms'}</span>
              </div>
              <button
                className="inline-flex items-center gap-2 rounded-full bg-surface-container-highest px-space-md py-space-xs font-label-lg text-label-lg text-on-surface shadow-sm transition-all hover:bg-secondary hover:text-on-secondary"
                id="globalResetBtn"
                type="button"
                onClick={demo.reset}
              >
                <span className="material-symbols-outlined text-base">restart_alt</span>
                <span>Reset Order Demo</span>
              </button>
            </div>
          </div>
          <div className="no-scrollbar mt-space-lg flex items-center gap-2 overflow-x-auto rounded-2xl bg-surface-container-low p-space-xs shadow-sm">
            <button
              data-screen-target="screen-welcome"
              type="button"
              className={clsx(
                'screen-tab-btn flex min-w-[140px] flex-1 items-center justify-center gap-2 rounded-xl px-space-sm py-space-xs text-center font-label-sm text-label-sm transition-all',
                demo.screen === 'welcome'
                  ? 'bg-secondary font-semibold text-on-secondary shadow-sm'
                  : 'text-on-surface-variant hover:bg-surface-container',
              )}
              onClick={() => demo.go('welcome')}
            >
              <span className="h-2 w-2 rounded-full bg-on-secondary" />
              <span>A: Welcome</span>
            </button>
            <button
              data-screen-target="screen-menu"
              type="button"
              className={clsx(
                'screen-tab-btn flex min-w-[140px] flex-1 items-center justify-center gap-2 rounded-xl px-space-sm py-space-xs text-center font-label-sm text-label-sm transition-all hover:text-on-surface',
                demo.screen === 'menu'
                  ? 'bg-secondary font-semibold text-on-secondary shadow-sm'
                  : 'text-on-surface-variant hover:bg-surface-container',
              )}
              onClick={() => demo.go('menu')}
            >
              <span>B: Menu Browse</span>
            </button>
            <button
              data-screen-target="screen-customise"
              type="button"
              className={clsx(
                'screen-tab-btn flex min-w-[140px] flex-1 items-center justify-center gap-2 rounded-xl px-space-sm py-space-xs text-center font-label-sm text-label-sm transition-all hover:text-on-surface',
                demo.screen === 'customise'
                  ? 'bg-secondary font-semibold text-on-secondary shadow-sm'
                  : 'text-on-surface-variant hover:bg-surface-container',
              )}
              onClick={() => demo.go('customise')}
            >
              <span>C: Modifiers</span>
            </button>
            <button
              data-screen-target="screen-cart"
              type="button"
              className={clsx(
                'screen-tab-btn flex min-w-[140px] flex-1 items-center justify-center gap-2 rounded-xl px-space-sm py-space-xs text-center font-label-sm text-label-sm transition-all hover:text-on-surface',
                demo.screen === 'cart'
                  ? 'bg-secondary font-semibold text-on-secondary shadow-sm'
                  : 'text-on-surface-variant hover:bg-surface-container',
              )}
              onClick={() => demo.go('cart')}
            >
              <span
                id="navCartBadge"
                className={clsx(
                  'py-0.2 rounded-full bg-secondary px-1.5 text-[10px] font-bold text-on-secondary',
                  demo.cartBadge ? '' : 'hidden',
                )}
              >
                2
              </span>
              <span>D: Cart</span>
            </button>
            <button
              data-screen-target="screen-confirmed"
              type="button"
              className={clsx(
                'screen-tab-btn flex min-w-[140px] flex-1 items-center justify-center gap-2 rounded-xl px-space-sm py-space-xs text-center font-label-sm text-label-sm transition-all hover:text-on-surface',
                demo.screen === 'confirmed'
                  ? 'bg-secondary font-semibold text-on-secondary shadow-sm'
                  : 'text-on-surface-variant hover:bg-surface-container',
              )}
              onClick={() => demo.go('confirmed')}
            >
              <span>E: Confirmed</span>
            </button>
            <button
              data-screen-target="screen-tracking"
              type="button"
              className={clsx(
                'screen-tab-btn flex min-w-[140px] flex-1 items-center justify-center gap-2 rounded-xl px-space-sm py-space-xs text-center font-label-sm text-label-sm transition-all hover:text-on-surface',
                demo.screen === 'tracking'
                  ? 'bg-secondary font-semibold text-on-secondary shadow-sm'
                  : 'text-on-surface-variant hover:bg-surface-container',
              )}
              onClick={() => demo.go('tracking')}
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-secondary-container" />
              <span>F: Live Track</span>
            </button>
          </div>
        </section>
        <section className="mx-auto w-full max-w-7xl px-margin py-space-md">
          <div className="grid grid-cols-1 items-start gap-space-lg lg:grid-cols-12">
            <div className="relative flex flex-col items-center justify-center lg:col-span-7">
              <div className="pointer-events-none absolute -inset-4 -z-10 rounded-full bg-gradient-to-tr from-secondary/10 via-transparent to-primary-container/10 blur-3xl" />
              <div className="relative w-full max-w-[420px] rounded-[48px] bg-surface-container-lowest p-3 shadow-2xl shadow-black/80 ring-1 ring-surface-variant/30">
                <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[40px] bg-surface-container-lowest shadow-inner">
                  <div className="z-40 flex w-full select-none items-center justify-between bg-surface-container-lowest px-6 pb-2 pt-3 text-xs text-on-surface-variant">
                    <span className="font-semibold text-on-surface">12:44</span>
                    <div className="mx-auto flex h-4 w-24 items-center justify-end space-x-1 rounded-full bg-black px-2 shadow-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-surface-container-highest" />
                    </div>
                    <div className="flex items-center gap-1.5 text-on-surface">
                      <span className="material-symbols-outlined text-[14px]">signal_cellular_alt</span>
                      <span className="material-symbols-outlined text-[14px]">wifi</span>
                      <span className="material-symbols-outlined text-[14px]">battery_5_bar</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-b border-surface-container bg-surface-container-low px-4 py-1.5 text-[11px] text-on-surface-variant">
                    <div className="flex items-center gap-1.5 truncate">
                      <span className="material-symbols-outlined text-[13px] text-secondary">lock</span>
                      <span className="truncate font-mono">order.theurbancafe.in/t/04</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-secondary">PWA Live</span>
                      <span className="material-symbols-outlined text-[14px]">more_vert</span>
                    </div>
                  </div>
                  <div
                    className="relative flex h-[680px] w-full flex-col overflow-y-auto scroll-smooth bg-surface text-sm text-on-surface"
                    id="phoneViewport"
                    ref={demo.viewportRef}
                  >
                    <WelcomeScreen demo={demo} />
                    <MenuScreen demo={demo} />
                    <CustomiseScreen demo={demo} />
                    <CartScreen demo={demo} />
                    <ConfirmedScreen demo={demo} />
                    <TrackingScreen demo={demo} />
                  </div>
                  <div className="flex w-full justify-center bg-surface-container-lowest pb-2 pt-1">
                    <div className="h-1 w-32 rounded-full bg-surface-container-highest" />
                  </div>
                </div>
              </div>
              <p className="mt-4 text-center text-xs text-on-surface-variant">
                💡 Click any screen button or top tab to switch between ordering milestones.
              </p>
            </div>
            <div className="flex flex-col space-y-space-md lg:col-span-5">
              <div className="rounded-2xl bg-surface-container-low p-space-md shadow-sm">
                <div className="mb-space-xs flex items-center justify-between">
                  <span className="font-label-sm font-mono text-label-sm uppercase tracking-widest text-secondary">
                    Live Architecture
                  </span>
                  <span className="rounded-full bg-surface-container-high px-2 py-0.5 text-[11px] text-on-surface-variant">
                    PWA v4.2
                  </span>
                </div>
                <h2 className="mb-space-xs font-headline-sm text-headline-sm text-on-surface">
                  {'Why Top Chandigarh & Mohali Venues Switch from Paper to Digital'}
                </h2>
                <p className="font-body-sm text-body-sm leading-relaxed text-on-surface-variant">
                  Grow With US engineered this proprietary dine-in stack specifically for high-volume urban
                  cafés, taprooms, and boutique restaurants who want total control over customer experience
                  and profit margins.
                </p>
              </div>
              <div className="rounded-2xl bg-surface-container p-space-md shadow-sm transition-all hover:bg-surface-container-high">
                <div className="flex items-start gap-space-sm">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                    <span className="material-symbols-outlined text-xl">savings</span>
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-title-lg text-title-lg font-semibold text-on-surface">
                      Zero Commission on Dine-in Orders
                    </h3>
                    <p className="font-body-sm text-body-sm leading-relaxed text-on-surface-variant">
                      Third-party delivery aggregators charge up to 28-32% commission even when diners sit in
                      your own brick-and-mortar restaurant. Our direct QR tech eliminates commission fees
                      entirely. You retain 100% of dish revenue.
                    </p>
                    <div className="flex items-center gap-2 pt-2 font-mono text-xs text-secondary">
                      <span className="material-symbols-outlined text-sm">trending_up</span>
                      <span>Avg. Monthly Savings: ₹84,000–₹1.8L per outlet</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl bg-surface-container p-space-md shadow-sm transition-all hover:bg-surface-container-high">
                <div className="flex items-start gap-space-sm">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                    <span className="material-symbols-outlined text-xl">insights</span>
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-title-lg text-title-lg font-semibold text-on-surface">
                      {'Faster Table Turns & +22% Order Value'}
                    </h3>
                    <p className="font-body-sm text-body-sm leading-relaxed text-on-surface-variant">
                      Visual appetizing photography and frictionless customisation prompts (extra dip, craft
                      cheeses, double shots) systematically boost average ticket size. Diners don't wait for
                      busy servers to re-order drinks or dessert.
                    </p>
                    <div className="flex items-center gap-2 pt-2 font-mono text-xs text-secondary">
                      <span className="material-symbols-outlined text-sm">speed</span>
                      <span>Table turnover time reduced by 14 minutes</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between gap-4 rounded-2xl bg-surface-container-low p-space-md shadow-sm">
                <div className="space-y-1">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-secondary">
                    Physical Collateral Included
                  </span>
                  <div className="font-title-lg text-title-lg font-semibold text-on-surface">
                    Bespoke Matte Acrylic QR Stands
                  </div>
                  <p className="text-xs text-on-surface-variant">
                    Precision laser-engraved table markers crafted to match your café's interior palette.
                  </p>
                </div>
                <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-xl bg-surface-container-high p-2 text-center">
                  <svg
                    className="h-12 w-12 text-secondary"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    {' '}
                    <rect height="7" width="7" x="3" y="3" /> <rect height="7" width="7" x="14" y="3" />{' '}
                    <rect height="7" width="7" x="14" y="14" /> <rect height="7" width="7" x="3" y="14" />{' '}
                    <line x1="7" x2="7.01" y1="7" y2="7" /> <line x1="17" x2="17.01" y1="7" y2="7" />{' '}
                    <line x1="7" x2="7.01" y1="17" y2="17" /> <line x1="17" x2="17.01" y1="17" y2="17" />{' '}
                  </svg>
                  <span className="mt-1 font-mono text-[9px] text-on-surface-variant">Illustrative</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <ReadyToUpgradeYourRestaurantSection />
        <script>
          {
            " (function initQrOrderingDemo() { const screens = { 'screen-welcome': document.getElementById('screen-welcome'), 'screen-menu': document.getElementById('screen-menu'), 'screen-customise': document.getElementById('screen-customise'), 'screen-cart': document.getElementById('screen-cart'), 'screen-confirmed': document.getElementById('screen-confirmed'), 'screen-tracking': document.getElementById('screen-tracking') }; const tabs = document.querySelectorAll('.screen-tab-btn'); const phoneViewport = document.getElementById('phoneViewport'); function switchScreen(screenKey) { Object.keys(screens).forEach(key => { if (screens[key]) { if (key === screenKey) { screens[key].classList.remove('hidden'); } else { screens[key].classList.add('hidden'); } } }); // Update tabs styling tabs.forEach(tab => { const target = tab.getAttribute('data-screen-target'); if (target === screenKey) { tab.classList.remove('text-on-surface-variant', 'bg-transparent', 'hover:bg-surface-container'); tab.classList.add('bg-secondary', 'text-on-secondary', 'font-semibold', 'shadow-sm'); } else { tab.classList.remove('bg-secondary', 'text-on-secondary', 'font-semibold', 'shadow-sm'); tab.classList.add('text-on-surface-variant', 'hover:bg-surface-container'); } }); // Scroll mobile viewport to top on screen transition if (phoneViewport) { phoneViewport.scrollTo({ top: 0, behavior: 'smooth' }); } } // Tab bar click listener tabs.forEach(tab => { tab.addEventListener('click', () => { const target = tab.getAttribute('data-screen-target'); if (target) switchScreen(target); }); }); // Flow Navigation Triggers const startOrderingBtn = document.getElementById('startOrderingBtn'); if (startOrderingBtn) { startOrderingBtn.addEventListener('click', () => switchScreen('screen-menu')); } const openCustomiseCard = document.getElementById('openCustomiseCard'); if (openCustomiseCard) { openCustomiseCard.addEventListener('click', () => switchScreen('screen-customise')); } const closeCustomiseBtn = document.getElementById('closeCustomiseBtn'); if (closeCustomiseBtn) { closeCustomiseBtn.addEventListener('click', () => switchScreen('screen-menu')); } const saveCustomisedItemBtn = document.getElementById('saveCustomisedItemBtn'); if (saveCustomisedItemBtn) { saveCustomisedItemBtn.addEventListener('click', () => { switchScreen('screen-cart'); const navCartBadge = document.getElementById('navCartBadge'); if (navCartBadge) navCartBadge.classList.remove('hidden'); }); } const goToCartFromBar = document.getElementById('goToCartFromBar'); if (goToCartFromBar) { goToCartFromBar.addEventListener('click', () => switchScreen('screen-cart')); } const backToMenuFromCart = document.getElementById('backToMenuFromCart'); if (backToMenuFromCart) { backToMenuFromCart.addEventListener('click', () => switchScreen('screen-menu')); } const confirmOrderBtn = document.getElementById('confirmOrderBtn'); if (confirmOrderBtn) { confirmOrderBtn.addEventListener('click', () => switchScreen('screen-confirmed')); } const goToTrackingBtn = document.getElementById('goToTrackingBtn'); if (goToTrackingBtn) { goToTrackingBtn.addEventListener('click', () => switchScreen('screen-tracking')); } const backToMenuFromConfirmed = document.getElementById('backToMenuFromConfirmed'); if (backToMenuFromConfirmed) { backToMenuFromConfirmed.addEventListener('click', () => switchScreen('screen-menu')); } const trackingAddMoreBtn = document.getElementById('trackingAddMoreBtn'); if (trackingAddMoreBtn) { trackingAddMoreBtn.addEventListener('click', () => switchScreen('screen-menu')); } const trackingCallServerBtn = document.getElementById('trackingCallServerBtn'); if (trackingCallServerBtn) { trackingCallServerBtn.addEventListener('click', () => { const originalText = trackingCallServerBtn.innerHTML; trackingCallServerBtn.innerHTML = '<span class=\"material-symbols-outlined text-sm animate-spin\">progress_activity</span><span>Alerting Floor...</span>'; setTimeout(() => { trackingCallServerBtn.innerHTML = '<span class=\"material-symbols-outlined text-sm\">check</span><span>Server Coming!</span>'; setTimeout(() => { trackingCallServerBtn.innerHTML = originalText; }, 3000); }, 1000); }); } // Guest Count Selector const guestBtns = document.querySelectorAll('.guest-btn'); guestBtns.forEach(btn => { btn.addEventListener('click', () => { guestBtns.forEach(b => { b.classList.remove('bg-secondary', 'text-on-secondary', 'font-bold'); b.classList.add('bg-surface-container-high', 'text-on-surface-variant'); }); btn.classList.remove('bg-surface-container-high', 'text-on-surface-variant'); btn.classList.add('bg-secondary', 'text-on-secondary', 'font-bold'); }); }); // Spice Selector const spiceBtns = document.querySelectorAll('.spice-btn'); spiceBtns.forEach(btn => { btn.addEventListener('click', () => { spiceBtns.forEach(b => { b.classList.remove('bg-secondary', 'text-on-secondary', 'font-bold'); b.classList.add('bg-surface-container-high', 'text-on-surface'); }); btn.classList.remove('bg-surface-container-high', 'text-on-surface'); btn.classList.add('bg-secondary', 'text-on-secondary', 'font-bold'); }); }); // Stepper Logic let quantity = 1; const stepperVal = document.getElementById('stepperVal'); const stepperMinus = document.getElementById('stepperMinus'); const stepperPlus = document.getElementById('stepperPlus'); const customisedPriceTotal = document.getElementById('customisedPriceTotal'); function calculateModifierTotal() { let base = 490; const crust = document.querySelector('input[name=\"crustOption\"]:checked'); if (crust) base += parseInt(crust.value || '0', 10); const stracc = document.getElementById('addonStracciatella'); if (stracc && stracc.checked) base += 90; const truffle = document.getElementById('addonTruffleOil'); if (truffle && truffle.checked) base += 60; const total = base * quantity; if (customisedPriceTotal) customisedPriceTotal.textContent = '₹' + total; } if (stepperPlus) { stepperPlus.addEventListener('click', () => { quantity++; if (stepperVal) stepperVal.textContent = quantity; calculateModifierTotal(); }); } if (stepperMinus) { stepperMinus.addEventListener('click', () => { if (quantity > 1) { quantity--; if (stepperVal) stepperVal.textContent = quantity; calculateModifierTotal(); } }); } document.querySelectorAll('input[name=\"crustOption\"], #addonStracciatella, #addonTruffleOil').forEach(input => { input.addEventListener('change', calculateModifierTotal); }); // Live Instant Search Filter const searchInput = document.getElementById('dishSearchInput'); const clearSearchBtn = document.getElementById('clearSearchBtn'); const menuCards = document.querySelectorAll('.menu-item-card'); if (searchInput) { searchInput.addEventListener('input', (e) => { const val = e.target.value.toLowerCase().trim(); if (clearSearchBtn) { if (val.length > 0) clearSearchBtn.classList.remove('hidden'); else clearSearchBtn.classList.add('hidden'); } menuCards.forEach(card => { const name = (card.getAttribute('data-name') || '').toLowerCase(); if (name.includes(val)) { card.classList.remove('hidden'); } else { card.classList.add('hidden'); } }); }); } if (clearSearchBtn) { clearSearchBtn.addEventListener('click', () => { searchInput.value = ''; clearSearchBtn.classList.add('hidden'); menuCards.forEach(card => card.classList.remove('hidden')); }); } // Dietary Filter Chips const filterChips = document.querySelectorAll('.filter-chip'); filterChips.forEach(chip => { chip.addEventListener('click', () => { filterChips.forEach(c => { c.classList.remove('bg-secondary', 'text-on-secondary', 'font-semibold'); c.classList.add('bg-surface-container-high', 'text-on-surface-variant'); }); chip.classList.remove('bg-surface-container-high', 'text-on-surface-variant'); chip.classList.add('bg-secondary', 'text-on-secondary', 'font-semibold'); const category = chip.getAttribute('data-filter'); menuCards.forEach(card => { const diet = card.getAttribute('data-diet'); const cardCat = card.getAttribute('data-category'); if (category === 'all') { card.classList.remove('hidden'); } else if (category === 'veg' && diet === 'veg') { card.classList.remove('hidden'); } else if (category === 'non-veg' && diet === 'non-veg') { card.classList.remove('hidden'); } else if (category === 'special' && cardCat === 'special') { card.classList.remove('hidden'); } else { card.classList.add('hidden'); } }); }); }); // Quick Add Button Feedback const quickAddBtns = document.querySelectorAll('.quick-add-btn'); quickAddBtns.forEach(btn => { btn.addEventListener('click', (e) => { e.stopPropagation(); const origText = btn.innerHTML; btn.innerHTML = '<span class=\"material-symbols-outlined text-[12px]\">check</span> Added'; btn.classList.add('bg-secondary', 'text-on-secondary'); setTimeout(() => { btn.innerHTML = origText; btn.classList.remove('bg-secondary', 'text-on-secondary'); }, 1500); }); }); // Global Reset Demo const globalResetBtn = document.getElementById('globalResetBtn'); if (globalResetBtn) { globalResetBtn.addEventListener('click', () => { quantity = 1; if (stepperVal) stepperVal.textContent = '1'; if (searchInput) { searchInput.value = ''; if (clearSearchBtn) clearSearchBtn.classList.add('hidden'); } menuCards.forEach(c => c.classList.remove('hidden')); switchScreen('screen-welcome'); }); } })(); "
          }
        </script>
      </div>
    </>
  );
}

function ReadyToUpgradeYourRestaurantSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-margin py-space-xl">
      <div className="flex flex-col items-center justify-between gap-space-lg rounded-3xl bg-surface-container-low p-space-lg shadow-sm md:flex-row md:p-space-xl">
        <div className="max-w-2xl space-y-space-xs">
          <span className="font-label-sm font-mono text-label-sm uppercase tracking-widest text-secondary">
            Custom Deployment for Your Outlet
          </span>
          <h2 className="font-headline-md text-headline-md text-on-surface">
            Ready to upgrade your restaurant tables?
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            We configure your digital catalog, train floor staff, and deliver branded contactless hardware
            across the Tricity in less than 5 days.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-space-sm">
          <Link
            to="/contact"
            className="rounded-full bg-secondary px-space-md py-space-sm font-label-lg text-label-lg font-bold text-on-secondary shadow-md transition-all hover:bg-primary-container"
          >
            {' Request Venue On-Site Demo '}
          </Link>
          <Link
            to="/demos"
            className="rounded-full bg-surface-container-high px-space-md py-space-sm font-label-lg text-label-lg text-on-surface transition-all hover:bg-surface-container-highest"
          >
            {' Explore All Demos '}
          </Link>
        </div>
      </div>
    </section>
  );
}
