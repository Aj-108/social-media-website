import clsx from 'clsx';
import PageMeta from '../../components/ui/PageMeta';
import { useState } from 'react';
import { deviceWidths, type DeviceWidthsKey } from '../../data/deviceWidths';

export default function WebsiteDevelopment() {
  const [device, setDevice] = useState<DeviceWidthsKey>('laptop');
  return (
    <>
      <PageMeta
        title="Restaurant Website Development | Grow With US."
        description="Fast, mobile-first restaurant websites that turn browsers into diners."
      />
      <div className="flex w-full flex-col">
        <section className="relative w-full overflow-hidden pb-space-xl pt-space-lg">
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
          <div className="relative z-10 mx-auto max-w-7xl px-margin">
            <div className="grid grid-cols-1 items-center gap-space-lg lg:grid-cols-12">
              <div className="space-y-space-md lg:col-span-6">
                <div className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-sm py-space-xs">
                  <span className="h-2 w-2 rounded-full bg-secondary" />
                  <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                    {'01 / Restaurant Website Development • Chandigarh & Mohali'}
                  </span>
                </div>
                <h1 className="font-display-xl text-display-xl tracking-tight text-on-surface">
                  {'Your Restaurant Deserves '}
                  <span className="text-secondary">More Than Just an Instagram Page.</span>
                </h1>
                <p className="max-w-xl font-body-lg text-body-lg text-on-surface-variant">
                  Turn hungry local searches into seated tables. We craft bespoke, conversion-driven
                  restaurant websites with interactive digital menus, instant WhatsApp bookings, and Google
                  Maps visibility.
                </p>
                <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
                  <a
                    className="inline-flex items-center gap-space-xs rounded-full bg-secondary px-space-lg py-space-sm font-label-lg text-label-lg text-on-secondary shadow-lg transition-all hover:bg-primary-container hover:text-on-primary-container"
                    href="#website-styles"
                  >
                    <span>Explore Website Demo</span>
                    <span className="material-symbols-outlined text-lg">arrow_outward</span>
                  </a>
                  <a
                    className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-lg py-space-sm font-label-lg text-label-lg text-on-surface transition-colors hover:bg-surface-container-highest"
                    href="#core-features"
                  >
                    <span>View Core Features</span>
                  </a>
                </div>
                <div className="grid grid-cols-3 gap-space-md pt-space-md">
                  <div>
                    <div className="font-headline-md text-headline-md text-secondary">99%</div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Mobile Speed Score
                    </div>
                  </div>
                  <div>
                    <div className="font-headline-md text-headline-md text-on-surface">3x</div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Direct Table Enquiries
                    </div>
                  </div>
                  <div>
                    <div className="font-headline-md text-headline-md text-on-surface">0%</div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">Commission Fees</div>
                  </div>
                </div>
              </div>
              <div className="relative lg:col-span-6">
                <div className="rounded-xl bg-surface-container-low p-space-md shadow-2xl">
                  <div className="mb-space-md flex items-center justify-between">
                    <div className="flex items-center gap-space-xs">
                      <span className="h-2.5 w-2.5 rounded-full bg-error" />
                      <span className="h-2.5 w-2.5 rounded-full bg-tertiary-fixed-dim" />
                      <span className="h-2.5 w-2.5 rounded-full bg-secondary" />
                      <span className="ml-space-xs font-label-sm text-label-sm uppercase text-on-surface-variant">
                        Responsive Preview
                      </span>
                    </div>
                    <div
                      className="flex items-center gap-space-xs rounded-full bg-surface-container-high p-1"
                      id="device-switcher"
                    >
                      <button
                        data-device="laptop"
                        type="button"
                        className={clsx(
                          'device-btn rounded-full px-space-sm py-1 font-label-sm text-label-sm transition-all',
                          device === 'laptop' ? 'bg-secondary text-on-secondary' : 'text-on-surface-variant',
                        )}
                        onClick={() => setDevice('laptop')}
                      >
                        Laptop
                      </button>
                      <button
                        data-device="tablet"
                        type="button"
                        className={clsx(
                          'device-btn rounded-full px-space-sm py-1 font-label-sm text-label-sm transition-all hover:text-on-surface',
                          device === 'tablet' ? 'bg-secondary text-on-secondary' : 'text-on-surface-variant',
                        )}
                        onClick={() => setDevice('tablet')}
                      >
                        Tablet
                      </button>
                      <button
                        data-device="mobile"
                        type="button"
                        className={clsx(
                          'device-btn rounded-full px-space-sm py-1 font-label-sm text-label-sm transition-all hover:text-on-surface',
                          device === 'mobile' ? 'bg-secondary text-on-secondary' : 'text-on-surface-variant',
                        )}
                        onClick={() => setDevice('mobile')}
                      >
                        Mobile
                      </button>
                    </div>
                  </div>
                  <div className="relative flex min-h-[380px] items-center justify-center overflow-hidden rounded-lg bg-surface-container-lowest p-space-md">
                    <div
                      className="w-full overflow-hidden rounded-lg bg-surface-container shadow-xl transition-all duration-300"
                      id="device-frame"
                      style={{ maxWidth: deviceWidths[device], marginInline: 'auto' }}
                    >
                      <div className="relative h-52 w-full">
                        <img
                          className="h-full w-full object-cover"
                          src="/images/restaurant-website-development-1.jpg"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-surface-container/40 to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-space-sm">
                          <div>
                            <div className="font-label-sm text-label-sm uppercase text-secondary">
                              Sector 26, Chandigarh
                            </div>
                            <div className="font-headline-sm text-headline-sm text-on-surface">
                              {'Saffron & Ember'}
                            </div>
                          </div>
                          <span className="rounded-full bg-secondary px-space-sm py-1 font-label-sm text-label-sm text-on-secondary">
                            Book Table
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-space-sm bg-surface-container p-space-md">
                        <div className="rounded-lg bg-surface-container-high p-space-xs">
                          <div className="font-label-sm text-label-sm text-secondary">Digital Menu</div>
                          <div className="truncate font-body-sm text-body-sm text-on-surface-variant">
                            {'Tasting & A La Carte'}
                          </div>
                        </div>
                        <div className="rounded-lg bg-surface-container-high p-space-xs">
                          <div className="font-label-sm text-label-sm text-secondary">WhatsApp</div>
                          <div className="truncate font-body-sm text-body-sm text-on-surface-variant">
                            Instant Confirmation
                          </div>
                        </div>
                        <div className="rounded-lg bg-surface-container-high p-space-xs">
                          <div className="font-label-sm text-label-sm text-secondary">Directions</div>
                          <div className="truncate font-body-sm text-body-sm text-on-surface-variant">
                            Google Maps Pin
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <ThreeSignatureVisualStylesTailoredSection />
        <BuiltToConvertBrowsersIntoSection />
        <FromConceptToLiveTablesSection />
        <SeeWhatYourRestaurantWebsiteSection />
      </div>
      <script>
        {
          " (function () { const buttons = document.querySelectorAll('.device-btn'); const frame = document.getElementById('device-frame'); if (!buttons.length || !frame) return; const widths = { laptop: '100%', tablet: '72%', mobile: '46%' }; buttons.forEach((btn) => { btn.addEventListener('click', () => { const device = btn.getAttribute('data-device'); buttons.forEach((b) => { b.classList.remove('bg-secondary', 'text-on-secondary'); b.classList.add('text-on-surface-variant'); }); btn.classList.add('bg-secondary', 'text-on-secondary'); btn.classList.remove('text-on-surface-variant'); frame.style.maxWidth = widths[device] || '100%'; }); }); })(); "
        }
      </script>
    </>
  );
}

function ThreeSignatureVisualStylesTailoredSection() {
  return (
    <section className="w-full bg-surface-container-low py-space-xl" id="website-styles">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="mb-space-xl flex flex-col justify-between gap-space-md md:flex-row md:items-end">
          <div className="max-w-2xl space-y-space-xs">
            <div className="font-label-sm text-label-sm uppercase text-secondary">
              02 / Website Gallery • One Unified Service
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              Three Signature Visual Styles. Tailored to Your Vibe.
            </h2>
          </div>
          <p className="max-w-md font-body-md text-body-md text-on-surface-variant">
            Every restaurant website we build includes the complete suite of features. Choose the visual
            direction that matches your culinary identity.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-space-lg lg:grid-cols-3">
          <article className="group flex flex-col overflow-hidden rounded-xl bg-surface-container shadow-lg transition-all duration-300 hover:shadow-2xl">
            <div className="relative h-64 overflow-hidden">
              <img
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                src="/images/restaurant-website-development-2.jpg"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-surface/90 px-space-sm py-1 font-label-sm text-label-sm uppercase text-secondary backdrop-blur-md">
                Style 01
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-between space-y-space-md p-space-lg">
              <div className="space-y-space-xs">
                <h3 className="font-headline-sm text-headline-sm text-on-surface">Luxury Fine Dining</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Dramatic dark-mode storytelling, chef tasting menu showcases, private dining room enquiries,
                  and sommelier-style pairing highlights.
                </p>
              </div>
              <div className="flex items-center justify-between pt-space-sm">
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  {'Best for: Fine Dining & Lounges'}
                </span>
                <a
                  className="inline-flex items-center gap-1 font-label-lg text-label-lg text-secondary transition-transform group-hover:translate-x-1"
                  href="#contact-cta"
                >
                  <span>Explore Website Demo</span>
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </a>
              </div>
            </div>
          </article>
          <article className="group flex flex-col overflow-hidden rounded-xl bg-surface-container shadow-lg transition-all duration-300 hover:shadow-2xl">
            <div className="relative h-64 overflow-hidden">
              <img
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                src="/images/restaurant-website-development-3.jpg"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-surface/90 px-space-sm py-1 font-label-sm text-label-sm uppercase text-secondary backdrop-blur-md">
                Style 02
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-between space-y-space-md p-space-lg">
              <div className="space-y-space-xs">
                <h3 className="font-headline-sm text-headline-sm text-on-surface">Modern Aesthetic Café</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {
                    'Clean editorial layouts, seasonal brew & bakery menus, Instagram-ready gallery grids, and quick Wi-Fi & workspace hour details.'
                  }
                </p>
              </div>
              <div className="flex items-center justify-between pt-space-sm">
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  {'Best for: Specialty Cafés & Bakeries'}
                </span>
                <a
                  className="inline-flex items-center gap-1 font-label-lg text-label-lg text-secondary transition-transform group-hover:translate-x-1"
                  href="#contact-cta"
                >
                  <span>Explore Website Demo</span>
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </a>
              </div>
            </div>
          </article>
          <article className="group flex flex-col overflow-hidden rounded-xl bg-surface-container shadow-lg transition-all duration-300 hover:shadow-2xl">
            <div className="relative h-64 overflow-hidden">
              <img
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                src="/images/restaurant-website-development-4.jpg"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-surface/90 px-space-sm py-1 font-label-sm text-label-sm uppercase text-secondary backdrop-blur-md">
                Style 03
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-between space-y-space-md p-space-lg">
              <div className="space-y-space-xs">
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Contemporary Casual Dining
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  High-energy layouts built for groups and weekend crowds—featuring live event banners, happy
                  hour promos, and 1-tap table reservations.
                </p>
              </div>
              <div className="flex items-center justify-between pt-space-sm">
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  {'Best for: Bistros, Pubs & Kitchens'}
                </span>
                <a
                  className="inline-flex items-center gap-1 font-label-lg text-label-lg text-secondary transition-transform group-hover:translate-x-1"
                  href="#contact-cta"
                >
                  <span>Explore Website Demo</span>
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function BuiltToConvertBrowsersIntoSection() {
  return (
    <section className="w-full py-space-xl" id="core-features">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="mb-space-xl max-w-2xl space-y-space-xs">
          <div className="font-label-sm text-label-sm uppercase text-secondary">03 / Everything Included</div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">
            Built to Convert Browsers Into Diners.
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-space-md md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-space-sm rounded-xl bg-surface-container p-space-lg">
            <span className="material-symbols-outlined text-3xl text-secondary">palette</span>
            <h3 className="font-title-lg text-title-lg text-on-surface">Custom Restaurant Branding</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Typography, color palette, and visual rhythm tailored to your restaurant's unique atmosphere.
            </p>
          </div>
          <div className="space-y-space-sm rounded-xl bg-surface-container p-space-lg">
            <span className="material-symbols-outlined text-3xl text-secondary">devices</span>
            <h3 className="font-title-lg text-title-lg text-on-surface">Mobile-Responsive Design</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Pixel-perfect layouts across smartphones, tablets, and desktops where 80%+ of diners search.
            </p>
          </div>
          <div className="space-y-space-sm rounded-xl bg-surface-container p-space-lg">
            <span className="material-symbols-outlined text-3xl text-secondary">restaurant_menu</span>
            <h3 className="font-title-lg text-title-lg text-on-surface">Digital Menu</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Clean, searchable, and fast-loading menus with dietary tags, chef specials, and zero PDF
              pinching.
            </p>
          </div>
          <div className="space-y-space-sm rounded-xl bg-surface-container p-space-lg">
            <span className="material-symbols-outlined text-3xl text-secondary">photo_library</span>
            <h3 className="font-title-lg text-title-lg text-on-surface">Restaurant Gallery</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              High-resolution showcases of your signature dishes, cocktails, and dining room ambience.
            </p>
          </div>
          <div className="flex flex-col justify-between space-y-space-md rounded-xl bg-surface-container-high p-space-lg md:col-span-2">
            <div className="flex items-start justify-between gap-space-sm">
              <div className="space-y-space-xs">
                <span className="material-symbols-outlined text-3xl text-secondary">chat</span>
                <h3 className="font-title-lg text-title-lg text-on-surface">WhatsApp Integration UI</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Direct 1-tap WhatsApp enquiry buttons for instant table bookings, takeaway orders, and party
                  enquiries.
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-secondary px-space-sm py-1 font-label-sm text-label-sm text-on-secondary">
                Instant Reply
              </span>
            </div>
            <div className="flex items-center justify-between gap-space-sm rounded-lg bg-surface-container-lowest p-space-sm">
              <div className="truncate font-body-sm text-body-sm text-on-surface-variant">
                "Hi! I'd like to book a table for 4 tonight at 8:30 PM."
              </div>
              <span className="shrink-0 rounded-full bg-surface-container-high px-space-sm py-1 font-label-sm text-label-sm text-secondary">
                Send on WhatsApp
              </span>
            </div>
          </div>
          <div className="flex flex-col justify-between space-y-space-md rounded-xl bg-surface-container-high p-space-lg md:col-span-2">
            <div className="flex items-start justify-between gap-space-sm">
              <div className="space-y-space-xs">
                <span className="material-symbols-outlined text-3xl text-secondary">location_on</span>
                <h3 className="font-title-lg text-title-lg text-on-surface">Google Maps Integration UI</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {
                    'Interactive location pin for Chandigarh & Mohali diners to get turn-by-turn directions in one tap.'
                  }
                </p>
              </div>
            </div>
            <div
              className="h-28 w-full rounded-lg bg-cover bg-center"
              data-location="Sector 26, Chandigarh"
              style={{ backgroundImage: "url('/images/restaurant-website-development-5.png')" }}
            />
          </div>
          <div className="space-y-space-sm rounded-xl bg-surface-container p-space-lg">
            <span className="material-symbols-outlined text-3xl text-secondary">event_seat</span>
            <h3 className="font-title-lg text-title-lg text-on-surface">Booking Enquiries</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Streamlined table reservation forms capturing date, party size, and special occasions.
            </p>
          </div>
          <div className="space-y-space-sm rounded-xl bg-surface-container p-space-lg">
            <span className="material-symbols-outlined text-3xl text-secondary">celebration</span>
            <h3 className="font-title-lg text-title-lg text-on-surface">{'Events & Promotions'}</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Dedicated sections for live music nights, weekend brunches, and festive tasting menus.
            </p>
          </div>
          <div className="space-y-space-sm rounded-xl bg-surface-container p-space-lg">
            <span className="material-symbols-outlined text-3xl text-secondary">call</span>
            <h3 className="font-title-lg text-title-lg text-on-surface">Contact Information</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Clear opening hours, click-to-call phone numbers, parking details, and social links.
            </p>
          </div>
          <div className="flex items-center justify-between gap-space-sm rounded-xl bg-surface-container p-space-lg">
            <div className="space-y-space-xs">
              <h3 className="font-title-lg text-title-lg text-on-surface">{'Fast & Accessible'}</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {'Sub-second load times & WCAG-friendly contrast.'}
              </p>
            </div>
            <svg className="h-16 w-16 shrink-0 text-secondary" fill="none" viewBox="0 0 64 64">
              {' '}
              <circle cx="32" cy="32" r="26" stroke="currentColor" strokeOpacity="0.2" strokeWidth="5" />{' '}
              <circle
                cx="32"
                cy="32"
                r="26"
                stroke="currentColor"
                strokeDasharray="163"
                strokeDashoffset="8"
                strokeLinecap="round"
                strokeWidth="5"
                transform="rotate(-90 32 32)"
              />{' '}
              <text
                fill="currentColor"
                fontFamily="Space Grotesk, sans-serif"
                fontSize="16"
                fontWeight="700"
                textAnchor="middle"
                x="32"
                y="37"
              >
                99
              </text>{' '}
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

function FromConceptToLiveTablesSection() {
  return (
    <section className="w-full bg-surface-container-low py-space-xl">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="mb-space-xl max-w-2xl space-y-space-xs">
          <div className="font-label-sm text-label-sm uppercase text-secondary">04 / How We Build</div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">
            From Concept to Live Tables in 4 Steps.
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-space-lg md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-space-sm rounded-xl bg-surface-container p-space-lg">
            <div className="font-headline-md text-headline-md text-secondary">01</div>
            <h3 className="font-title-lg text-title-lg text-on-surface">{'Discovery & Brand Audit'}</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {
                'We study your cuisine, target diners in Chandigarh & Mohali, and select the ideal visual style.'
              }
            </p>
          </div>
          <div className="space-y-space-sm rounded-xl bg-surface-container p-space-lg">
            <div className="font-headline-md text-headline-md text-secondary">02</div>
            <h3 className="font-title-lg text-title-lg text-on-surface">{'Menu & Visual Design'}</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              We structure your digital menu, gallery, and booking flows for effortless mobile browsing.
            </p>
          </div>
          <div className="space-y-space-sm rounded-xl bg-surface-container p-space-lg">
            <div className="font-headline-md text-headline-md text-secondary">03</div>
            <h3 className="font-title-lg text-title-lg text-on-surface">
              {'Responsive Build & Integrations'}
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              We wire up WhatsApp booking buttons, Google Maps pins, and test across laptop, tablet, and
              phone.
            </p>
          </div>
          <div className="space-y-space-sm rounded-xl bg-surface-container p-space-lg">
            <div className="font-headline-md text-headline-md text-secondary">04</div>
            <h3 className="font-title-lg text-title-lg text-on-surface">{'Launch & Local SEO'}</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Your site goes live with fast hosting, Google Business Profile linking, and analytics tracking.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function SeeWhatYourRestaurantWebsiteSection() {
  return (
    <section className="w-full py-space-xl" id="contact-cta">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="relative flex flex-col items-start justify-between gap-space-lg overflow-hidden rounded-xl bg-surface-container-high p-space-xl lg:flex-row lg:items-center">
          <div className="relative z-10 max-w-2xl space-y-space-sm">
            <div className="font-label-sm text-label-sm uppercase text-secondary">
              Ready to Upgrade Your Digital Presence?
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              See What Your Restaurant Website Could Look Like.
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Explore our interactive demos for Luxury Fine Dining, Modern Aesthetic Cafés, and Contemporary
              Casual Dining.
            </p>
          </div>
          <div className="relative z-10 flex shrink-0 flex-wrap items-center gap-space-sm">
            <a
              className="inline-flex items-center gap-space-xs rounded-full bg-secondary px-space-lg py-space-sm font-label-lg text-label-lg text-on-secondary shadow-lg transition-all hover:bg-primary-container hover:text-on-primary-container"
              href="#website-styles"
            >
              <span>Explore Website Demo</span>
              <span className="material-symbols-outlined text-lg">arrow_outward</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
