import { Link } from 'react-router-dom';
import clsx from 'clsx';
import PageMeta from '../../components/ui/PageMeta';
import { useState } from 'react';

export default function QrOrdering() {
  const [tab, setTab] = useState<'customer' | 'restaurant'>('customer');
  return (
    <>
      <PageMeta
        title="QR Menu & Table Ordering | Grow With US."
        description="Contactless QR menus and table ordering for faster service and bigger orders."
      />
      <div className="flex w-full flex-col">
        <ScanBrowseOrderSection />
        <S5StepOrderingProcessSection />
        <section className="w-full py-space-xl" id="live-preview">
          <div className="mx-auto max-w-7xl px-margin">
            <div className="mb-space-xl flex flex-col justify-between gap-space-lg lg:flex-row lg:items-end">
              <div className="space-y-space-xs">
                <div className="font-label-sm text-label-sm uppercase text-secondary">
                  02 / Interface Previews
                </div>
                <h2 className="font-headline-lg text-headline-lg text-on-surface">
                  {'Built for Guests & Staff'}
                </h2>
              </div>
              <div className="inline-flex rounded-full bg-surface-container p-space-xs">
                <button
                  id="tab-customer"
                  type="button"
                  className={clsx(
                    'rounded-full px-space-lg py-space-xs font-label-lg text-label-lg transition-all',
                    tab === 'customer'
                      ? 'bg-secondary text-on-secondary'
                      : 'text-on-surface-variant hover:text-on-surface',
                  )}
                  onClick={() => setTab('customer')}
                >
                  Customer-Side View
                </button>
                <button
                  id="tab-restaurant"
                  type="button"
                  className={clsx(
                    'rounded-full px-space-lg py-space-xs font-label-lg text-label-lg transition-all',
                    tab === 'restaurant'
                      ? 'bg-secondary text-on-secondary'
                      : 'text-on-surface-variant hover:text-on-surface',
                  )}
                  onClick={() => setTab('restaurant')}
                >
                  Restaurant-Side View
                </button>
              </div>
            </div>
            <div
              id="panel-customer"
              className={clsx(
                'grid grid-cols-1 items-start gap-space-lg lg:grid-cols-12',
                tab === 'customer' ? '' : 'hidden',
              )}
            >
              <div className="space-y-space-md lg:col-span-5">
                <h3 className="font-headline-md text-headline-md text-on-surface">
                  Delightful Guest Experience
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Every detail is engineered to increase average order value while keeping the dining
                  experience effortless.
                </p>
                <div className="grid grid-cols-1 gap-space-sm pt-space-xs sm:grid-cols-2">
                  <div className="space-y-space-xs rounded-lg bg-surface-container p-space-md">
                    <span className="material-symbols-outlined text-secondary">restaurant_menu</span>
                    <div className="font-label-lg text-label-lg text-on-surface">Digital Food Menu</div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Clean, mobile-first layout.
                    </div>
                  </div>
                  <div className="space-y-space-xs rounded-lg bg-surface-container p-space-md">
                    <span className="material-symbols-outlined text-secondary">table_restaurant</span>
                    <div className="font-label-lg text-label-lg text-on-surface">Table-Specific Ordering</div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Auto-detected table number.
                    </div>
                  </div>
                  <div className="space-y-space-xs rounded-lg bg-surface-container p-space-md">
                    <span className="material-symbols-outlined text-secondary">photo_camera</span>
                    <div className="font-label-lg text-label-lg text-on-surface">Food Photographs</div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Appetizing editorial visuals.
                    </div>
                  </div>
                  <div className="space-y-space-xs rounded-lg bg-surface-container p-space-md">
                    <span className="material-symbols-outlined text-secondary">category</span>
                    <div className="font-label-lg text-label-lg text-on-surface">Menu Categories</div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      {'Instant filter pills & search.'}
                    </div>
                  </div>
                  <div className="space-y-space-xs rounded-lg bg-surface-container p-space-md">
                    <span className="material-symbols-outlined text-secondary">shopping_cart</span>
                    <div className="font-label-lg text-label-lg text-on-surface">Shopping Cart</div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      {'Live quantity & subtotal.'}
                    </div>
                  </div>
                  <div className="space-y-space-xs rounded-lg bg-surface-container p-space-md">
                    <span className="material-symbols-outlined text-secondary">edit_note</span>
                    <div className="font-label-lg text-label-lg text-on-surface">Special Instructions</div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      {'Allergy & spice notes per dish.'}
                    </div>
                  </div>
                </div>
              </div>
              <div className="rounded-xl bg-surface-container p-space-lg shadow-xl lg:col-span-7">
                <div className="mb-space-md flex flex-wrap items-center justify-between gap-space-sm">
                  <div className="flex items-center gap-space-xs">
                    <span className="rounded-full bg-secondary px-space-sm py-space-xs font-label-sm text-label-sm text-on-secondary">
                      All
                    </span>
                    <span className="rounded-full bg-surface-container-high px-space-sm py-space-xs font-label-sm text-label-sm text-on-surface-variant">
                      Small Plates
                    </span>
                    <span className="rounded-full bg-surface-container-high px-space-sm py-space-xs font-label-sm text-label-sm text-on-surface-variant">
                      Artisan Coffee
                    </span>
                    <span className="rounded-full bg-surface-container-high px-space-sm py-space-xs font-label-sm text-label-sm text-on-surface-variant">
                      Desserts
                    </span>
                  </div>
                  <span className="font-label-sm text-label-sm text-secondary">Table 07</span>
                </div>
                <div className="mb-space-md grid grid-cols-1 gap-space-md sm:grid-cols-2">
                  <div className="overflow-hidden rounded-lg bg-surface-container-lowest">
                    <img className="h-36 w-full object-cover" src="/images/qr-menu-table-ordering-2.jpg" />
                    <div className="space-y-space-xs p-space-md">
                      <div className="flex items-center justify-between">
                        <span className="font-title-lg text-title-lg text-on-surface">Avocado Sourdough</span>
                        <span className="font-label-lg text-label-lg text-secondary">₹420</span>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Poached egg, chili oil, microgreens
                      </p>
                    </div>
                  </div>
                  <div className="overflow-hidden rounded-lg bg-surface-container-lowest">
                    <img className="h-36 w-full object-cover" src="/images/qr-menu-table-ordering-3.jpg" />
                    <div className="space-y-space-xs p-space-md">
                      <div className="flex items-center justify-between">
                        <span className="font-title-lg text-title-lg text-on-surface">
                          Iced Ceremonial Matcha
                        </span>
                        <span className="font-label-lg text-label-lg text-secondary">₹310</span>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Uji matcha, oat milk, light agave
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col justify-between gap-space-sm rounded-lg bg-surface-container-high p-space-md sm:flex-row sm:items-center">
                  <div className="flex min-w-0 items-center gap-space-sm">
                    <span className="material-symbols-outlined shrink-0 text-secondary">edit_note</span>
                    <span className="truncate font-body-sm text-body-sm text-on-surface-variant">
                      Note: "Extra crispy sourdough, less ice in matcha"
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-space-md">
                    <span className="font-title-lg text-title-lg text-on-surface">₹730</span>
                    <span className="rounded-full bg-secondary px-space-md py-space-xs font-label-lg text-label-lg text-on-secondary">
                      Place Order
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div
              id="panel-restaurant"
              className={clsx(
                'grid grid-cols-1 items-start gap-space-lg lg:grid-cols-12',
                tab === 'restaurant' ? '' : 'hidden',
              )}
            >
              <div className="space-y-space-md lg:col-span-5">
                <h3 className="font-headline-md text-headline-md text-on-surface">
                  Total Operational Control
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  A dedicated web dashboard for your floor and kitchen staff—no complex hardware required.
                </p>
                <div className="space-y-space-sm pt-space-xs">
                  <div className="flex items-start gap-space-md rounded-lg bg-surface-container p-space-md">
                    <span className="material-symbols-outlined text-secondary">inventory_2</span>
                    <div>
                      <div className="font-label-lg text-label-lg text-on-surface">
                        Menu Availability Management
                      </div>
                      <div className="font-body-sm text-body-sm text-on-surface-variant">
                        Toggle dishes in or out of stock instantly when ingredients run low.
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-space-md rounded-lg bg-surface-container p-space-md">
                    <span className="material-symbols-outlined text-secondary">dashboard</span>
                    <div>
                      <div className="font-label-lg text-label-lg text-on-surface">Order Dashboard</div>
                      <div className="font-body-sm text-body-sm text-on-surface-variant">
                        Real-time incoming table tickets with item counts and special notes.
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-space-md rounded-lg bg-surface-container p-space-md">
                    <span className="material-symbols-outlined text-secondary">sync_alt</span>
                    <div>
                      <div className="font-label-lg text-label-lg text-on-surface">
                        Order Status Management
                      </div>
                      <div className="font-body-sm text-body-sm text-on-surface-variant">
                        Move orders from Received → Preparing → Served with one tap.
                      </div>
                    </div>
                  </div>
                </div>
                <p className="pt-space-xs font-body-sm text-body-sm text-on-surface-variant">
                  Note: Standalone web dashboard included. Integration with existing POS systems is only
                  available if explicitly configured and verified.
                </p>
              </div>
              <div className="space-y-space-md rounded-xl bg-surface-container p-space-lg shadow-xl lg:col-span-7">
                <div className="flex items-center justify-between">
                  <div className="font-title-lg text-title-lg text-on-surface">Live Order Dashboard</div>
                  <span className="rounded-full bg-surface-container-high px-space-sm py-space-xs font-label-sm text-label-sm text-secondary">
                    3 Active Tables
                  </span>
                </div>
                <div className="space-y-space-sm">
                  <div className="flex flex-col justify-between gap-space-sm rounded-lg bg-surface-container-lowest p-space-md sm:flex-row sm:items-center">
                    <div>
                      <div className="flex items-center gap-space-xs">
                        <span className="font-label-lg text-label-lg text-secondary">Table 07</span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">
                          • 2 mins ago
                        </span>
                      </div>
                      <div className="font-body-md text-body-md text-on-surface">
                        1x Truffle Mushroom Flatbread, 1x Cold Brew Tonic
                      </div>
                    </div>
                    <span className="self-start rounded-full bg-secondary px-space-sm py-space-xs font-label-sm text-label-sm text-on-secondary sm:self-center">
                      Preparing
                    </span>
                  </div>
                  <div className="flex flex-col justify-between gap-space-sm rounded-lg bg-surface-container-lowest p-space-md sm:flex-row sm:items-center">
                    <div>
                      <div className="flex items-center gap-space-xs">
                        <span className="font-label-lg text-label-lg text-on-surface">Table 12</span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">
                          • 6 mins ago
                        </span>
                      </div>
                      <div className="font-body-md text-body-md text-on-surface">
                        2x Avocado Sourdough, 2x Iced Ceremonial Matcha
                      </div>
                    </div>
                    <span className="self-start rounded-full bg-surface-container-high px-space-sm py-space-xs font-label-sm text-label-sm text-on-surface sm:self-center">
                      Served
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-surface-container-high p-space-md">
                  <div>
                    <div className="font-label-lg text-label-lg text-on-surface">
                      Truffle Mushroom Flatbread
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Menu Availability Status
                    </div>
                  </div>
                  <span className="rounded-full bg-secondary px-space-sm py-space-xs font-label-sm text-label-sm text-on-secondary">
                    In Stock
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <ConventionalMenusVsQrOrderingSection />
        <LaunchYourCustomQrMenuSection />
      </div>
      <script>
        {
          " (function () { const tabCustomer = document.getElementById('tab-customer'); const tabRestaurant = document.getElementById('tab-restaurant'); const panelCustomer = document.getElementById('panel-customer'); const panelRestaurant = document.getElementById('panel-restaurant'); if (tabCustomer && tabRestaurant && panelCustomer && panelRestaurant) { tabCustomer.addEventListener('click', function () { tabCustomer.className = 'px-space-lg py-space-xs rounded-full bg-secondary text-on-secondary font-label-lg text-label-lg transition-all'; tabRestaurant.className = 'px-space-lg py-space-xs rounded-full text-on-surface-variant hover:text-on-surface font-label-lg text-label-lg transition-all'; panelCustomer.classList.remove('hidden'); panelRestaurant.classList.add('hidden'); }); tabRestaurant.addEventListener('click', function () { tabRestaurant.className = 'px-space-lg py-space-xs rounded-full bg-secondary text-on-secondary font-label-lg text-label-lg transition-all'; tabCustomer.className = 'px-space-lg py-space-xs rounded-full text-on-surface-variant hover:text-on-surface font-label-lg text-label-lg transition-all'; panelRestaurant.classList.remove('hidden'); panelCustomer.classList.add('hidden'); }); } })(); "
        }
      </script>
    </>
  );
}

function ScanBrowseOrderSection() {
  return (
    <section className="relative w-full overflow-hidden pb-space-xl pt-space-xl">
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-primary-container/5 blur-3xl" />
      <div className="relative z-10 mx-auto max-w-7xl px-margin">
        <div className="grid grid-cols-1 items-center gap-space-xl lg:grid-cols-12">
          <div className="space-y-space-lg lg:col-span-6">
            <div className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-sm py-space-xs">
              <span className="h-2 w-2 animate-pulse rounded-full bg-secondary" />
              <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                {'Hospitality Tech • Chandigarh & Mohali'}
              </span>
            </div>
            <div className="space-y-space-sm">
              <h1 className="font-display-xl text-display-xl tracking-tight text-on-surface">
                {'Scan. Browse. '}
                <span className="text-secondary">Order.</span>
              </h1>
              <p className="font-headline-md text-headline-md text-on-surface-variant">
                A Smarter Dining Experience.
              </p>
            </div>
            <p className="max-w-xl font-body-lg text-body-lg text-on-surface-variant">
              Elevate table turnover and guest satisfaction with a bespoke, zero-app digital menu and table
              ordering system crafted for modern restaurants, cafés, and lounges.
            </p>
            <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
              <a
                className="inline-flex items-center gap-space-xs rounded-full bg-secondary px-space-lg py-space-md font-label-lg text-label-lg text-on-secondary shadow-lg transition-all hover:bg-primary-container hover:text-on-primary-container"
                href="#live-preview"
              >
                <span>Try Live Demo</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-lg py-space-md font-label-lg text-label-lg text-on-surface transition-all hover:bg-surface-bright hover:text-secondary"
              >
                <span>Request a Custom Setup</span>
              </Link>
            </div>
            <div className="flex items-center gap-space-lg pt-space-sm font-body-sm text-body-sm text-on-surface-variant">
              <div className="flex items-center gap-space-xs">
                <span className="material-symbols-outlined text-lg text-secondary">bolt</span>
                <span>Instant Browser Load</span>
              </div>
              <div className="flex items-center gap-space-xs">
                <span className="material-symbols-outlined text-lg text-secondary">restaurant_menu</span>
                <span>Table-Specific QR</span>
              </div>
              <div className="flex items-center gap-space-xs">
                <span className="material-symbols-outlined text-lg text-secondary">verified_user</span>
                <span>Zero App Download</span>
              </div>
            </div>
          </div>
          <div className="relative lg:col-span-6">
            <div className="grid grid-cols-1 items-end gap-space-md sm:grid-cols-12">
              <div className="relative z-10 rounded-xl bg-surface-container p-space-md shadow-xl sm:col-span-5">
                <div className="flex flex-col items-center space-y-space-sm rounded-lg bg-surface-container-lowest p-space-md text-center">
                  <div className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
                    Table 07
                  </div>
                  <div className="font-title-lg text-title-lg text-on-surface">Scan to Order</div>
                  <div className="rounded-lg bg-primary p-space-sm">
                    <svg
                      aria-label="Illustrative QR Code"
                      className="h-28 w-28 text-surface"
                      fill="currentColor"
                      viewBox="0 0 100 100"
                    >
                      {' '}
                      <rect height="24" rx="2" width="24" x="8" y="8" />{' '}
                      <rect fill="#ffffff" height="14" width="14" x="13" y="13" />{' '}
                      <rect height="6" width="6" x="17" y="17" />{' '}
                      <rect height="24" rx="2" width="24" x="68" y="8" />{' '}
                      <rect fill="#ffffff" height="14" width="14" x="73" y="13" />{' '}
                      <rect height="6" width="6" x="77" y="17" />{' '}
                      <rect height="24" rx="2" width="24" x="8" y="68" />{' '}
                      <rect fill="#ffffff" height="14" width="14" x="13" y="73" />{' '}
                      <rect height="6" width="6" x="17" y="77" /> <rect height="6" width="6" x="40" y="12" />{' '}
                      <rect height="6" width="6" x="52" y="12" /> <rect height="6" width="12" x="40" y="24" />{' '}
                      <rect height="12" width="6" x="12" y="40" />{' '}
                      <rect height="6" width="12" x="24" y="44" />{' '}
                      <rect height="16" rx="2" width="16" x="42" y="42" />{' '}
                      <rect height="8" width="8" x="64" y="40" /> <rect height="6" width="14" x="78" y="40" />{' '}
                      <rect height="10" width="10" x="68" y="54" />{' '}
                      <rect height="14" width="8" x="84" y="52" /> <rect height="8" width="8" x="42" y="66" />{' '}
                      <rect height="6" width="12" x="56" y="70" />{' '}
                      <rect height="10" width="14" x="42" y="82" />{' '}
                      <rect height="12" width="10" x="64" y="80" />{' '}
                      <rect height="16" width="12" x="80" y="76" />{' '}
                    </svg>
                  </div>
                  <div className="font-label-sm text-label-sm text-on-surface-variant">
                    Illustrative QR Code — For Design Preview
                  </div>
                </div>
                <div className="mt-space-sm flex items-center justify-between px-space-xs">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Acrylic Matte Stand
                  </span>
                  <span className="material-symbols-outlined text-base text-secondary">qr_code_2</span>
                </div>
              </div>
              <div className="relative z-20 rounded-xl bg-surface-container-high p-space-sm shadow-xl sm:col-span-7 sm:-ml-6 sm:-mt-8">
                <div className="overflow-hidden rounded-xl bg-surface-container-lowest">
                  <div className="flex items-center justify-between bg-surface-container px-space-md py-space-sm">
                    <div>
                      <div className="font-label-sm text-label-sm uppercase text-secondary">
                        Table 07 • Dine-In
                      </div>
                      <div className="font-title-lg text-title-lg text-on-surface">The Roastery Kitchen</div>
                    </div>
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary font-label-lg text-label-lg text-on-secondary">
                      2
                    </div>
                  </div>
                  <div className="relative h-36 w-full">
                    <img className="h-full w-full object-cover" src="/images/qr-menu-table-ordering-1.jpg" />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent" />
                    <div className="absolute bottom-space-xs left-space-md right-space-md flex items-end justify-between">
                      <span className="rounded bg-secondary px-space-xs py-1 font-label-sm text-label-sm text-on-secondary">
                        Chef's Pick
                      </span>
                    </div>
                  </div>
                  <div className="space-y-space-sm p-space-md">
                    <div className="flex items-center justify-between rounded-lg bg-surface-container p-space-sm">
                      <div className="min-w-0 pr-space-sm">
                        <div className="truncate font-label-lg text-label-lg text-on-surface">
                          Truffle Mushroom Flatbread
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          ₹540 • Wild mushrooms, aged parmesan
                        </div>
                      </div>
                      <button
                        className="shrink-0 rounded-full bg-secondary px-space-sm py-space-xs font-label-sm text-label-sm text-on-secondary"
                        type="button"
                      >
                        Added
                      </button>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-surface-container p-space-sm">
                      <div className="min-w-0 pr-space-sm">
                        <div className="truncate font-label-lg text-label-lg text-on-surface">
                          Cold Brew Tonic
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          ₹280 • Single-origin, yuzu zest
                        </div>
                      </div>
                      <button
                        className="shrink-0 rounded-full bg-surface-container-high px-space-sm py-space-xs font-label-sm text-label-sm text-on-surface"
                        type="button"
                      >
                        + Add
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function S5StepOrderingProcessSection() {
  return (
    <section className="w-full bg-surface-container-low py-space-xl">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="mb-space-xl flex flex-col justify-between gap-space-md md:flex-row md:items-end">
          <div className="space-y-space-xs">
            <div className="font-label-sm text-label-sm uppercase text-secondary">01 / Workflow</div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">5-Step Ordering Process</h2>
          </div>
          <p className="max-w-md font-body-md text-body-md text-on-surface-variant">
            From the moment a guest sits down to the second the kitchen receives the ticket—frictionless,
            fast, and intuitive.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-space-md md:grid-cols-2 lg:grid-cols-5">
          <div className="flex flex-col justify-between space-y-space-lg rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="flex items-center justify-between">
              <span className="font-headline-md text-headline-md text-secondary">01</span>
              <span className="material-symbols-outlined text-on-surface-variant">qr_code_scanner</span>
            </div>
            <div className="space-y-space-xs">
              <h3 className="font-title-lg text-title-lg text-on-surface">Scan Table-Specific QR</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Guests point their camera at the table stand—no app download or login required.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-between space-y-space-lg rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="flex items-center justify-between">
              <span className="font-headline-md text-headline-md text-secondary">02</span>
              <span className="material-symbols-outlined text-on-surface-variant">menu_book</span>
            </div>
            <div className="space-y-space-xs">
              <h3 className="font-title-lg text-title-lg text-on-surface">Browse Digital Menu</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Explore curated categories, high-res dish photography, and dietary tags.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-between space-y-space-lg rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="flex items-center justify-between">
              <span className="font-headline-md text-headline-md text-secondary">03</span>
              <span className="material-symbols-outlined text-on-surface-variant">shopping_bag</span>
            </div>
            <div className="space-y-space-xs">
              <h3 className="font-title-lg text-title-lg text-on-surface">Add Dishes to Cart</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Customize spice levels, add-ons, or special kitchen instructions in seconds.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-between space-y-space-lg rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="flex items-center justify-between">
              <span className="font-headline-md text-headline-md text-secondary">04</span>
              <span className="material-symbols-outlined text-on-surface-variant">send</span>
            </div>
            <div className="space-y-space-xs">
              <h3 className="font-title-lg text-title-lg text-on-surface">Submit Order</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                One-tap confirmation tags the exact table number automatically.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-between space-y-space-lg rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="flex items-center justify-between">
              <span className="font-headline-md text-headline-md text-secondary">05</span>
              <span className="material-symbols-outlined text-on-surface-variant">skillet</span>
            </div>
            <div className="space-y-space-xs">
              <h3 className="font-title-lg text-title-lg text-on-surface">{'Staff Receives & Processes'}</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Your team views live tickets on the order dashboard and updates status in real time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ConventionalMenusVsQrOrderingSection() {
  return (
    <section className="w-full bg-surface-container-low py-space-xl">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="mb-space-xl space-y-space-xs">
          <div className="font-label-sm text-label-sm uppercase text-secondary">03 / Why Switch</div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">
            Conventional Menus vs. QR Ordering
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-space-lg md:grid-cols-2">
          <div className="space-y-space-md rounded-xl bg-surface-container p-space-lg">
            <div className="flex items-center justify-between">
              <h3 className="font-headline-sm text-headline-sm text-on-surface-variant">
                Conventional Printed Menus
              </h3>
              <span className="material-symbols-outlined text-on-surface-variant">print_disabled</span>
            </div>
            <ul className="space-y-space-sm font-body-md text-body-md text-on-surface-variant">
              <li className="flex items-start gap-space-sm">
                <span className="material-symbols-outlined shrink-0 text-lg text-error">close</span>
                <span>Expensive reprinting every time prices or seasonal dishes change.</span>
              </li>
              <li className="flex items-start gap-space-sm">
                <span className="material-symbols-outlined shrink-0 text-lg text-error">close</span>
                <span>Guests wait for staff to bring menus and take orders during rush hours.</span>
              </li>
              <li className="flex items-start gap-space-sm">
                <span className="material-symbols-outlined shrink-0 text-lg text-error">close</span>
                <span>No way to hide out-of-stock items, leading to awkward table disappointments.</span>
              </li>
              <li className="flex items-start gap-space-sm">
                <span className="material-symbols-outlined shrink-0 text-lg text-error">close</span>
                <span>Limited space for appetizing food photography and dish stories.</span>
              </li>
            </ul>
          </div>
          <div className="space-y-space-md rounded-xl bg-surface-container-high p-space-lg shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">Grow With US. QR Ordering</h3>
              <span className="material-symbols-outlined text-secondary">qr_code_2</span>
            </div>
            <ul className="space-y-space-sm font-body-md text-body-md text-on-surface">
              <li className="flex items-start gap-space-sm">
                <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                  check_circle
                </span>
                <span>Instant price, photo, and menu updates with zero printing costs.</span>
              </li>
              <li className="flex items-start gap-space-sm">
                <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                  check_circle
                </span>
                <span>Guests browse and order at their own pace, boosting table turnover.</span>
              </li>
              <li className="flex items-start gap-space-sm">
                <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                  check_circle
                </span>
                <span>One-tap availability toggles keep your menu 100% accurate in real time.</span>
              </li>
              <li className="flex items-start gap-space-sm">
                <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                  check_circle
                </span>
                <span>Visual-first layout showcases signature dishes to drive higher ticket sizes.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function LaunchYourCustomQrMenuSection() {
  return (
    <section className="w-full py-space-xl">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="relative flex flex-col justify-between gap-space-lg overflow-hidden rounded-xl bg-surface-container p-space-xl lg:flex-row lg:items-center">
          <div className="relative z-10 max-w-2xl space-y-space-sm">
            <div className="font-label-sm text-label-sm uppercase text-secondary">
              Ready to Upgrade Your Tables?
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              Launch Your Custom QR Menu in Days.
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Designed, photographed, and configured for your Chandigarh or Mohali restaurant by Grow With US.
            </p>
          </div>
          <div className="relative z-10 flex shrink-0 flex-wrap items-center gap-space-md">
            <a
              className="rounded-full bg-secondary px-space-lg py-space-md font-label-lg text-label-lg text-on-secondary transition-all hover:bg-primary-container hover:text-on-primary-container"
              href="#live-preview"
            >
              {' Try Live Demo '}
            </a>
            <Link
              to="/contact"
              className="rounded-full bg-surface-container-high px-space-lg py-space-md font-label-lg text-label-lg text-on-surface transition-all hover:bg-surface-bright hover:text-secondary"
            >
              {' Request a Custom Setup '}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
