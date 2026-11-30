import { Link } from 'react-router-dom';
import clsx from 'clsx';
import PageMeta from '../../components/ui/PageMeta';
import { useState } from 'react';
import Toast from '../../components/ui/Toast';
import { useToast } from '../../hooks/useToast';
import { useTimeouts } from '../../hooks/useTimeouts';

export default function DemoHub() {
  const [category, setCategory] = useState('all');
  const [spinning, setSpinning] = useState(false);
  const { toast, showToast } = useToast(4000);
  const later = useTimeouts();
  const resetDemos = () => {
    setSpinning(true);
    later(() => {
      setSpinning(false);
      setCategory('all');
      showToast(
        'Simulated demo state, cart session, and order queues have been restored to initial defaults.',
      );
    }, 500);
  };
  return (
    <>
      <PageMeta
        title="Interactive Demos | Grow With US."
        description="Try our restaurant website, QR ordering and automation demos."
      />
      <div className="flex w-full flex-col">
        <div className="relative mx-auto w-full max-w-7xl px-margin pb-space-xl pt-space-lg">
          <div className="pointer-events-none absolute left-1/2 top-12 -z-10 h-[340px] w-[680px] -translate-x-1/2 rounded-full bg-secondary/10 blur-[130px]" />
          <div className="mx-auto flex max-w-4xl flex-col items-center space-y-space-md text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-surface-container-high px-4 py-1.5 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary" />
              </span>
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface">
                01 / Interactive Technology Suite
              </span>
            </div>
            <h1 className="font-display-xl text-display-xl tracking-tight text-on-surface">
              <span className="text-secondary">Experience</span>
              {' What We Can Build for You.'}
            </h1>
            <p className="max-w-2xl font-body-lg text-body-lg leading-relaxed text-on-surface-variant">
              {
                'Test-drive our hospitality-first technology stack built specifically for Chandigarh & Mohali restaurants and cafés. All demos run live in simulated mode — no real orders, payments, or third-party connections.'
              }
            </p>
          </div>
          <div className="mt-space-lg w-full rounded-xl bg-surface-container-low p-space-sm shadow-md">
            <div className="flex flex-col items-center justify-between gap-space-sm lg:flex-row">
              <div className="flex flex-wrap items-center justify-center gap-space-sm sm:justify-start">
                <div className="flex items-center gap-2 rounded-full bg-surface-container px-3 py-1.5">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-secondary" />
                  <span className="font-label-sm text-label-sm font-semibold uppercase tracking-wider text-on-surface">
                    Demo Environment Active
                  </span>
                </div>
                <span className="flex items-center gap-1.5 rounded-full bg-surface-container-high/60 px-3 py-1 font-body-sm text-body-sm text-secondary">
                  <span className="material-symbols-outlined text-sm">bolt</span>
                  <span>Simulated Data Only — Zero Real-World Transaction Risk</span>
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <div
                  className="flex items-center rounded-full bg-surface-container p-1 font-label-sm text-label-sm text-on-surface-variant"
                  id="demo-filters"
                >
                  <button
                    data-category="all"
                    type="button"
                    className={clsx(
                      'filter-btn rounded-full px-3 py-1 transition-all',
                      category === 'all'
                        ? 'bg-secondary font-semibold text-on-secondary'
                        : 'text-on-surface-variant',
                    )}
                    onClick={() => setCategory('all')}
                  >
                    All Demos
                  </button>
                  <button
                    data-category="website"
                    type="button"
                    className={clsx(
                      'filter-btn rounded-full px-3 py-1 transition-all hover:text-on-surface',
                      category === 'website'
                        ? 'bg-secondary font-semibold text-on-secondary'
                        : 'text-on-surface-variant',
                    )}
                    onClick={() => setCategory('website')}
                  >
                    Website
                  </button>
                  <button
                    data-category="qr"
                    type="button"
                    className={clsx(
                      'filter-btn rounded-full px-3 py-1 transition-all hover:text-on-surface',
                      category === 'qr'
                        ? 'bg-secondary font-semibold text-on-secondary'
                        : 'text-on-surface-variant',
                    )}
                    onClick={() => setCategory('qr')}
                  >
                    QR Order
                  </button>
                  <button
                    data-category="automation"
                    type="button"
                    className={clsx(
                      'filter-btn rounded-full px-3 py-1 transition-all hover:text-on-surface',
                      category === 'automation'
                        ? 'bg-secondary font-semibold text-on-secondary'
                        : 'text-on-surface-variant',
                    )}
                    onClick={() => setCategory('automation')}
                  >
                    Automation
                  </button>
                </div>
                <button
                  className="inline-flex items-center gap-1.5 rounded-full bg-surface-container-high px-3 py-1.5 font-label-sm text-label-sm text-on-surface transition-all hover:bg-surface-variant"
                  id="reset-state-btn"
                  type="button"
                  onClick={resetDemos}
                >
                  <span
                    id="reset-icon"
                    className={clsx('material-symbols-outlined text-sm', spinning ? 'animate-spin' : '')}
                  >
                    refresh
                  </span>
                  <span>Reset Demo State</span>
                </button>
              </div>
            </div>
          </div>
          <div
            className="mt-space-lg grid grid-cols-1 gap-space-lg md:grid-cols-2 lg:grid-cols-3"
            id="showcase-grid"
          >
            <div
              data-category="website"
              className={clsx(
                'demo-card flex flex-col justify-between rounded-xl bg-surface-container p-space-lg shadow-md transition-all duration-300 hover:shadow-xl',
                category === 'all' || category === 'website' ? '' : 'hidden',
              )}
            >
              <div className="space-y-space-md">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-surface-container-highest px-3 py-1 font-label-sm text-label-sm font-semibold uppercase tracking-wider text-secondary">
                    Front-of-House Digital
                  </span>
                  <div className="flex items-center gap-1.5 font-label-sm text-label-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-sm text-secondary">desktop_windows</span>
                    <span>Web Experience</span>
                  </div>
                </div>
                <div>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">
                    The Urban Café — Bespoke Restaurant Website
                  </h2>
                  <p className="mt-space-xs font-body-md text-body-md leading-relaxed text-on-surface-variant">
                    A complete, brand-tailored, responsive dining website featuring interactive digital food
                    menus, table reservation inquiries, ambience photography gallery, and floating WhatsApp
                    inquiry.
                  </p>
                </div>
                <div className="overflow-hidden rounded-lg bg-surface-container-lowest shadow-inner">
                  <div className="flex items-center justify-between bg-surface-container-high px-4 py-2">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-surface-variant" />
                      <span className="h-2.5 w-2.5 rounded-full bg-surface-variant" />
                      <span className="h-2.5 w-2.5 rounded-full bg-surface-variant" />
                    </div>
                    <div className="rounded bg-surface-container-low px-3 py-0.5 font-mono text-[11px] tracking-tight text-on-surface-variant">
                      theurbancafe.chandigarh.live
                    </div>
                    <span className="material-symbols-outlined text-xs text-on-surface-variant">lock</span>
                  </div>
                  <div className="relative bg-gradient-to-b from-surface-container-lowest via-surface-container-low to-surface-container-lowest p-space-md">
                    <div className="relative h-44 overflow-hidden rounded-lg shadow-md">
                      <img className="h-full w-full object-cover" src="/images/interactive-demo-hub-1.jpg" />
                      <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/40 to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                        <div>
                          <span className="rounded bg-secondary px-2 py-0.5 font-label-sm text-[10px] font-bold text-on-secondary">
                            SECTOR 8-C
                          </span>
                          <h3 className="mt-1 font-title-lg text-title-lg text-on-surface">
                            {'The Urban Café & Roastery'}
                          </h3>
                          <p className="font-mono text-[12px] text-on-surface-variant">
                            Artisan Coffee • European Small Plates
                          </p>
                        </div>
                        <div className="rounded bg-surface-container-high/90 px-2 py-1 text-right backdrop-blur-md">
                          <span className="text-xs font-bold text-secondary">4.9 ★</span>
                          <p className="text-[10px] text-on-surface-variant">420+ Reviews</p>
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between px-2 text-[11px] text-on-surface-variant">
                      <div className="flex gap-3">
                        <span className="font-semibold text-secondary">Specialty Roasts</span>
                        <span>Woodfired Flatbreads</span>
                        <span>Brunch Bar</span>
                      </div>
                      <span className="rounded-full bg-secondary/20 px-2 py-0.5 font-mono text-[10px] text-secondary">
                        RESERVE TABLE
                      </span>
                    </div>
                  </div>
                </div>
                <div className="space-y-2 pt-space-xs">
                  <div className="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-base text-secondary">check_circle</span>
                    <span>Bespoke aesthetic café branding matching local Tricity palette</span>
                  </div>
                  <div className="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-base text-secondary">check_circle</span>
                    <span>Mobile-first responsive layout with fast media rendering</span>
                  </div>
                  <div className="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-base text-secondary">check_circle</span>
                    <span>Interactive table booking inquiry flow with party-size selector</span>
                  </div>
                  <div className="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-base text-secondary">check_circle</span>
                    <span>Direct WhatsApp and Google Maps 1-tap route integrations</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-space-sm pt-space-md">
                <Link
                  to="/demos/restaurant-website"
                  className="inline-flex items-center gap-2 rounded-full bg-secondary px-space-md py-space-xs font-label-lg text-label-lg text-on-secondary transition-all hover:bg-primary-container"
                >
                  <span>Launch Website Demo</span>
                  <span className="material-symbols-outlined text-base">open_in_new</span>
                </Link>
                <button
                  className="inline-flex items-center gap-1.5 rounded-full bg-surface-container-high px-space-sm py-space-xs font-label-lg text-label-lg text-on-surface transition-all hover:bg-surface-container-highest"
                  type="button"
                  onClick={() => showToast('Simulated Mobile Preview activated for The Urban Café.')}
                >
                  <span className="material-symbols-outlined text-base">smartphone</span>
                  <span>Preview Mobile</span>
                </button>
              </div>
            </div>
            <div
              data-category="qr"
              className={clsx(
                'demo-card flex flex-col justify-between rounded-xl bg-surface-container p-space-lg shadow-md transition-all duration-300 hover:shadow-xl',
                category === 'all' || category === 'qr' ? '' : 'hidden',
              )}
            >
              <div className="space-y-space-md">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-surface-container-highest px-3 py-1 font-label-sm text-label-sm font-semibold uppercase tracking-wider text-secondary">
                    Dine-In Experience
                  </span>
                  <div className="flex items-center gap-1.5 font-label-sm text-label-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-sm text-secondary">qr_code_scanner</span>
                    <span>Zero-App Tech</span>
                  </div>
                </div>
                <div>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">
                    {'Contactless QR Menu & Table Ordering'}
                  </h2>
                  <p className="mt-space-xs font-body-md text-body-md leading-relaxed text-on-surface-variant">
                    App-free table ordering interface. Diners scan a table QR code, browse rich visual
                    categories with veg/non-veg tags, customise items, and send simulated orders directly to
                    the kitchen.
                  </p>
                </div>
                <div className="flex justify-center overflow-hidden rounded-lg bg-surface-container-lowest p-3 shadow-inner">
                  <div className="w-full max-w-xs rounded-xl bg-surface-container-low p-3 shadow-md">
                    <div className="mb-2 flex items-center justify-between text-[11px] text-on-surface-variant">
                      <span>9:41</span>
                      <span className="font-mono font-semibold text-secondary">TABLE #04 (Sector 26)</span>
                      <span className="material-symbols-outlined text-xs">wifi</span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between rounded-lg bg-surface-container p-2">
                        <div>
                          <span className="font-mono text-[10px] tracking-wide text-secondary">
                            ACTIVE SESSION
                          </span>
                          <div className="font-title-lg text-xs text-on-surface">
                            Artisan Truffle Mushroom Toast
                          </div>
                          <span className="text-[11px] text-on-surface-variant">
                            Extra Shaved Parmesan • Less Spice
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-bold text-secondary">₹380</span>{' '}
                          <span className="block text-[10px] text-on-surface-variant">Qty: 1</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between rounded-lg bg-surface-container p-2">
                        <div>
                          <div className="font-title-lg text-xs text-on-surface">
                            Iced Caramel Nitro Cold Brew
                          </div>
                          <span className="text-[11px] text-on-surface-variant">Oat Milk • Single Shot</span>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-bold text-secondary">₹290</span>{' '}
                          <span className="block text-[10px] text-on-surface-variant">Qty: 1</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between rounded bg-surface-container-high px-2 py-1.5 text-xs">
                        <span className="text-on-surface-variant">Simulated Subtotal (2 items)</span>
                        <span className="font-mono font-bold text-secondary">₹670.00</span>
                      </div>
                      <div className="flex w-full items-center justify-center gap-1 rounded bg-secondary py-1.5 text-center text-xs font-semibold text-on-secondary">
                        <span className="material-symbols-outlined text-xs">dinner_dining</span>
                        <span>Simulated Fire to Kitchen</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-2 pt-space-xs">
                  <div className="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-base text-secondary">check_circle</span>
                    <span>Instant zero-download browser access across iOS and Android</span>
                  </div>
                  <div className="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-base text-secondary">check_circle</span>
                    <span>Table-specific dynamic session locking (Table #01 to #32)</span>
                  </div>
                  <div className="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-base text-secondary">check_circle</span>
                    <span>Custom modifier and dietary preferences note simulator</span>
                  </div>
                  <div className="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-base text-secondary">check_circle</span>
                    <span>Live simulated order status timeline (Kitchen Received → Served)</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-space-sm pt-space-md">
                <Link
                  to="/demos/qr-ordering"
                  className="inline-flex items-center gap-2 rounded-full bg-secondary px-space-md py-space-xs font-label-lg text-label-lg text-on-secondary transition-all hover:bg-primary-container"
                >
                  <span>Launch QR Ordering Demo</span>
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </Link>
                <button
                  className="inline-flex items-center gap-1.5 rounded-full bg-surface-container-high px-space-sm py-space-xs font-label-lg text-label-lg text-on-surface transition-all hover:bg-surface-container-highest"
                  type="button"
                  onClick={() => showToast('QR Scan simulated for Table #04 at Chandigarh Sector 26.')}
                >
                  <span className="material-symbols-outlined text-base">qr_code</span>
                  <span>Simulate Table #04 Scan</span>
                </button>
              </div>
            </div>
            <div
              data-category="automation"
              className={clsx(
                'demo-card flex flex-col justify-between rounded-xl bg-surface-container p-space-lg shadow-md transition-all duration-300 hover:shadow-xl',
                category === 'all' || category === 'automation' ? '' : 'hidden',
              )}
            >
              <div className="space-y-space-md">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-surface-container-highest px-3 py-1 font-label-sm text-label-sm font-semibold uppercase tracking-wider text-secondary">
                    Conversational Commerce
                  </span>
                  <div className="flex items-center gap-1.5 font-label-sm text-label-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-sm text-secondary">chat</span>
                    <span>24/7 Messaging Assistant</span>
                  </div>
                </div>
                <div>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">
                    {'WhatsApp & Instagram DM Marketing Automation'}
                  </h2>
                  <p className="mt-space-xs font-body-md text-body-md leading-relaxed text-on-surface-variant">
                    Automated 24/7 hospitality messaging assistant. Simulates Instagram DM comment-to-DM
                    triggers (e.g. typing "MENU"), instant table booking enquiry flows, automated digital menu
                    dispatch, and FAQ handling.
                  </p>
                </div>
                <div className="overflow-hidden rounded-lg bg-surface-container-lowest p-3 shadow-inner">
                  <div className="grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
                    <div className="space-y-2 rounded-lg bg-surface-container-low p-2.5">
                      <div className="flex items-center gap-2 rounded bg-surface-container px-2 py-1 pb-1.5">
                        <span className="h-2 w-2 rounded-full bg-secondary" />
                        <span className="text-[11px] font-bold text-on-surface">The Urban WhatsApp Bot</span>
                      </div>
                      <div className="flex justify-end">
                        <div className="max-w-[85%] rounded-lg rounded-tr-none bg-surface-container-high px-2.5 py-1.5 text-[11px] text-on-surface">
                          Can I reserve a table for 4 guests tonight at 8 PM?
                        </div>
                      </div>
                      <div className="flex justify-start">
                        <div className="max-w-[90%] rounded-lg rounded-tl-none bg-secondary/10 px-2.5 py-1.5 text-[11px] leading-tight text-secondary">
                          ✨ Table hold initiated! We have Sector 8 outdoor lounge available at 8:00 PM. Tap
                          below to confirm.
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2 rounded-lg bg-surface-container-low p-2.5">
                      <div className="flex items-center gap-2 rounded bg-surface-container px-2 py-1 pb-1.5">
                        <span className="material-symbols-outlined text-xs text-secondary">photo_camera</span>
                        <span className="text-[11px] font-bold text-on-surface">IG Trigger: "MENU"</span>
                      </div>
                      <div className="flex justify-end">
                        <div className="rounded-lg rounded-tr-none bg-surface-container-high px-2.5 py-1.5 text-[11px] text-on-surface">
                          MENU 🍕
                        </div>
                      </div>
                      <div className="flex justify-start">
                        <div className="max-w-[90%] rounded-lg rounded-tl-none bg-surface-container px-2.5 py-1.5 text-[11px] leading-tight text-on-surface">
                          {'Hey Kabir! Here is our current Seasonal Spring Menu & Happy Hour Specials: '}
                          <span className="mt-1 block font-mono text-[10px] text-secondary underline">
                            theurbancafe.chandigarh.live/menu
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-2 pt-space-xs">
                  <div className="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-base text-secondary">check_circle</span>
                    <span>{'Dual platform simulator for WhatsApp Business API & Meta Instagram DM'}</span>
                  </div>
                  <div className="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-base text-secondary">check_circle</span>
                    <span>Instant keyword trigger simulation ('MENU', 'BOOK', 'HOURS')</span>
                  </div>
                  <div className="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-base text-secondary">check_circle</span>
                    <span>Interactive multi-step simulated booking bot conversation</span>
                  </div>
                  <div className="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-base text-secondary">check_circle</span>
                    <span>Visual conversation logic flow diagram inspection mode</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-space-sm pt-space-md">
                <Link
                  to="/services/automation#automation-demo"
                  className="inline-flex items-center gap-2 rounded-full bg-secondary px-space-md py-space-xs font-label-lg text-label-lg text-on-secondary transition-all hover:bg-primary-container"
                >
                  <span>Launch Automation Demo</span>
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </Link>
                <button
                  className="inline-flex items-center gap-1.5 rounded-full bg-surface-container-high px-space-sm py-space-xs font-label-lg text-label-lg text-on-surface transition-all hover:bg-surface-container-highest"
                  type="button"
                  onClick={() => showToast("Simulated Trigger: 'MENU' triggered automated catalog payload.")}
                >
                  <span className="material-symbols-outlined text-base">send</span>
                  <span>Test Trigger "MENU"</span>
                </button>
              </div>
            </div>
          </div>
          <div className="mt-space-xl pt-space-lg">
            <div className="mx-auto mb-space-lg max-w-2xl space-y-space-xs text-center">
              <span className="font-label-sm text-label-sm font-semibold uppercase tracking-widest text-secondary">
                Risk-Free Evaluation
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Why Demo Before You Build?
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                We believe in transparent engineering. Experience our frictionless user flows before
                committing a single rupee.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-space-md md:grid-cols-3">
              <div className="flex flex-col justify-between rounded-xl bg-surface-container p-space-lg shadow-sm transition-all hover:shadow-md">
                <div className="space-y-space-sm">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-container-high text-secondary">
                    <span className="material-symbols-outlined">touch_app</span>
                  </div>
                  <h3 className="font-title-lg text-title-lg text-on-surface">Test Real Floor Dynamics</h3>
                  <p className="font-body-sm text-body-sm leading-relaxed text-on-surface-variant">
                    Evaluate how your guests, servers, and kitchen dispatch teams interact without paper
                    chaos, misheard orders, or awkward bill waits during peak Friday and Saturday service.
                  </p>
                </div>
                <div className="mt-space-md pt-space-xs font-mono text-[11px] text-secondary">
                  01 // OPERATIONAL CLARITY
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-xl bg-surface-container p-space-lg shadow-sm transition-all hover:shadow-md">
                <div className="space-y-space-sm">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-container-high text-secondary">
                    <span className="material-symbols-outlined">speed</span>
                  </div>
                  <h3 className="font-title-lg text-title-lg text-on-surface">Experience Hospitality UX</h3>
                  <p className="font-body-sm text-body-sm leading-relaxed text-on-surface-variant">
                    Feel the lightning-fast speed of zero-app QR ordering and instant automated WhatsApp table
                    confirmations. Zero downloads, zero friction, maximum table turnover.
                  </p>
                </div>
                <div className="mt-space-md pt-space-xs font-mono text-[11px] text-secondary">
                  02 // FRICTIONLESS SPEED
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-xl bg-surface-container p-space-lg shadow-sm transition-all hover:shadow-md">
                <div className="space-y-space-sm">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-container-high text-secondary">
                    <span className="material-symbols-outlined">local_dining</span>
                  </div>
                  <h3 className="font-title-lg text-title-lg text-on-surface">
                    Customised for Tricity Dining
                  </h3>
                  <p className="font-body-sm text-body-sm leading-relaxed text-on-surface-variant">
                    {
                      'Every workflow is tailored for Chandigarh, Panchkula & Mohali dining habits — from Sector 8 & 26 high-volume café vibes to Zirakpur & Mohali family lounges.'
                    }
                  </p>
                </div>
                <div className="mt-space-md pt-space-xs font-mono text-[11px] text-secondary">
                  03 // LOCALIZED ARCHITECTURE
                </div>
              </div>
            </div>
          </div>
          <div className="relative mt-space-xl overflow-hidden rounded-xl bg-gradient-to-r from-surface-container-high via-surface-container to-surface-container-high p-space-lg shadow-xl md:p-space-xl">
            <div className="pointer-events-none absolute -bottom-16 -right-16 h-80 w-80 rounded-full bg-secondary/10 blur-3xl" />
            <div className="relative z-10 flex flex-col items-center justify-between gap-space-lg lg:flex-row">
              <div className="max-w-2xl space-y-space-xs text-center lg:text-left">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-surface-container-lowest px-3 py-1 font-label-sm text-label-sm font-semibold uppercase tracking-wider text-secondary">
                  <span className="material-symbols-outlined text-xs">tune</span>
                  <span>Bespoke Digital Growth</span>
                </div>
                <h2 className="font-headline-lg text-headline-lg tracking-tight text-on-surface">
                  Need a Custom Tech Stack for Your Outlet?
                </h2>
                <p className="font-body-md text-body-md leading-relaxed text-on-surface-variant">
                  We design, build, and deploy unified websites, QR ordering systems, and marketing
                  automations under one roof. No bloated generic templates.
                </p>
              </div>
              <div className="flex w-full flex-col items-center gap-space-sm sm:flex-row lg:w-auto">
                <Link
                  to="/contact"
                  className="w-full rounded-full bg-secondary px-space-lg py-space-sm text-center font-label-lg text-label-lg font-bold text-on-secondary shadow-md transition-all hover:bg-primary-container sm:w-auto"
                >
                  {' Book a Tech Consultation '}
                </Link>
                <Link
                  to="/pricing"
                  className="w-full rounded-full bg-surface-container-lowest px-space-lg py-space-sm text-center font-label-lg text-label-lg text-on-surface shadow-sm transition-all hover:text-secondary sm:w-auto"
                >
                  {' Explore Pricing Packages '}
                </Link>
              </div>
            </div>
          </div>
        </div>
        <script>
          {
            " (function initDemoHub() { // Category switcher const filterBtns = document.querySelectorAll('#demo-filters .filter-btn'); const cards = document.querySelectorAll('#showcase-grid .demo-card'); filterBtns.forEach(btn => { btn.addEventListener('click', () => { // Remove active styles from all buttons filterBtns.forEach(b => { b.classList.remove('bg-secondary', 'text-on-secondary', 'font-semibold'); b.classList.add('text-on-surface-variant'); }); // Set active styles btn.classList.add('bg-secondary', 'text-on-secondary', 'font-semibold'); btn.classList.remove('text-on-surface-variant'); const category = btn.getAttribute('data-category'); cards.forEach(card => { if (category === 'all' || card.getAttribute('data-category') === category) { card.style.display = 'flex'; } else { card.style.display = 'none'; } }); }); }); // Reset button interaction with feedback const resetBtn = document.getElementById('reset-state-btn'); const resetIcon = document.getElementById('reset-icon'); if (resetBtn && resetIcon) { resetBtn.addEventListener('click', () => { resetIcon.classList.add('animate-spin'); setTimeout(() => { resetIcon.classList.remove('animate-spin'); // Reset to All Demos const allBtn = document.querySelector('#demo-filters [data-category=\"all\"]'); if (allBtn) allBtn.click(); alert('Simulated demo state, cart session, and order queues have been restored to initial defaults.'); }, 500); }); } })(); "
          }
        </script>
      </div>
      <Toast message={toast} />
    </>
  );
}
