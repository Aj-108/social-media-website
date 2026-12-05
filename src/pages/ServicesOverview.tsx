import { Link } from 'react-router-dom';
import clsx from 'clsx';
import PageMeta from '../components/ui/PageMeta';
import { useState } from 'react';
import { goalsData, type GoalsDataKey } from '../data/services';

export default function ServicesOverview() {
  const [filter, setFilter] = useState('all');
  const [goal, setGoal] = useState<GoalsDataKey>('visibility');
  const selected = goalsData[goal];
  return (
    <>
      <PageMeta
        title="Services | Grow With US."
        description="Content, social media, design, ads, QR ordering, automation, websites and Google Business Profile."
      />
      <div className="flex w-full flex-col">
        <OneAgencyCompleteDigitalSolutionsSection />
        <section className="w-full bg-surface-container-low py-space-xl" id="service-catalogue">
          <div className="mx-auto max-w-7xl px-margin">
            <div className="mb-space-lg flex flex-col justify-between gap-space-md md:flex-row md:items-end">
              <div>
                <div className="mb-space-xs font-label-sm text-label-sm uppercase text-secondary">
                  02 / Service Catalogue
                </div>
                <h2 className="font-headline-lg text-headline-lg text-on-surface">
                  Everything Your Brand Needs to Scale
                </h2>
              </div>
              <div
                aria-label="Service Categories"
                className="flex flex-wrap items-center gap-space-xs"
                id="filter-tabs"
                role="tablist"
              >
                <button
                  data-filter="all"
                  type="button"
                  className={clsx(
                    'filter-tab rounded-full px-space-md py-space-xs font-label-lg text-label-lg transition-all',
                    filter === 'all'
                      ? 'bg-secondary text-on-secondary'
                      : 'bg-surface-container-high text-on-surface-variant',
                  )}
                  onClick={() => setFilter('all')}
                >
                  All Services
                </button>
                <button
                  data-filter="creative"
                  type="button"
                  className={clsx(
                    'filter-tab rounded-full px-space-md py-space-xs font-label-lg text-label-lg transition-all hover:text-on-surface',
                    filter === 'creative'
                      ? 'bg-secondary text-on-secondary'
                      : 'bg-surface-container-high text-on-surface-variant',
                  )}
                  onClick={() => setFilter('creative')}
                >
                  Creative
                </button>
                <button
                  data-filter="marketing"
                  type="button"
                  className={clsx(
                    'filter-tab rounded-full px-space-md py-space-xs font-label-lg text-label-lg transition-all hover:text-on-surface',
                    filter === 'marketing'
                      ? 'bg-secondary text-on-secondary'
                      : 'bg-surface-container-high text-on-surface-variant',
                  )}
                  onClick={() => setFilter('marketing')}
                >
                  Marketing
                </button>
                <button
                  data-filter="technology"
                  type="button"
                  className={clsx(
                    'filter-tab rounded-full px-space-md py-space-xs font-label-lg text-label-lg transition-all hover:text-on-surface',
                    filter === 'technology'
                      ? 'bg-secondary text-on-secondary'
                      : 'bg-surface-container-high text-on-surface-variant',
                  )}
                  onClick={() => setFilter('technology')}
                >
                  Technology
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-space-lg md:grid-cols-2 lg:grid-cols-3" id="services-grid">
              <article
                data-category="creative"
                data-service-id="content-creation"
                className={clsx(
                  'service-card flex flex-col overflow-hidden rounded-xl bg-surface-container shadow-xl transition-transform duration-300 hover:-translate-y-1',
                  filter === 'all' || ['creative'].includes(filter) ? '' : 'hidden',
                )}
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <img className="h-full w-full object-cover" src="/images/services-overview-2.jpg" />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent" />
                  <span className="absolute left-space-sm top-space-sm rounded-full bg-surface/90 px-space-sm py-space-xs font-label-sm text-label-sm uppercase text-secondary backdrop-blur-md">
                    Creative
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between gap-space-md p-space-lg">
                  <div className="space-y-space-sm">
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">
                      Professional Content Creation
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Editorial food photography, cinematic reels, and atmospheric interior shoots that make
                      diners crave your menu before they visit.
                    </p>
                    <ul className="space-y-space-xs pt-space-xs font-body-sm text-body-sm text-on-surface">
                      <li className="flex items-center gap-space-xs">
                        <span className="material-symbols-outlined text-base text-secondary">
                          check_circle
                        </span>
                        <span>{'4K vertical reels & slow-motion pours'}</span>
                      </li>
                      <li className="flex items-center gap-space-xs">
                        <span className="material-symbols-outlined text-base text-secondary">
                          check_circle
                        </span>
                        <span>{'Styled menu & cocktail photography'}</span>
                      </li>
                      <li className="flex items-center gap-space-xs">
                        <span className="material-symbols-outlined text-base text-secondary">
                          check_circle
                        </span>
                        <span>Monthly on-site production days</span>
                      </li>
                    </ul>
                  </div>
                  <Link
                    to="/services/content-creation"
                    className="inline-flex w-full items-center justify-between rounded-full bg-surface-container-highest px-space-md py-space-sm font-label-lg text-label-lg text-on-surface transition-colors hover:bg-secondary hover:text-on-secondary"
                  >
                    <span>Explore Service</span>
                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </Link>
                </div>
              </article>
              <article
                data-category="creative marketing"
                data-service-id="social-media"
                className={clsx(
                  'service-card flex flex-col overflow-hidden rounded-xl bg-surface-container shadow-xl transition-transform duration-300 hover:-translate-y-1',
                  filter === 'all' || ['creative', 'marketing'].includes(filter) ? '' : 'hidden',
                )}
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <img className="h-full w-full object-cover" src="/images/services-overview-3.jpg" />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent" />
                  <span className="absolute left-space-sm top-space-sm rounded-full bg-surface/90 px-space-sm py-space-xs font-label-sm text-label-sm uppercase text-secondary backdrop-blur-md">
                    Creative • Marketing
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between gap-space-md p-space-lg">
                  <div className="space-y-space-sm">
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">
                      Social Media Management
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      End-to-end Instagram storytelling, calendar planning, community engagement, and
                      trend-jacking tailored for local foodies.
                    </p>
                    <ul className="space-y-space-xs pt-space-xs font-body-sm text-body-sm text-on-surface">
                      <li className="flex items-center gap-space-xs">
                        <span className="material-symbols-outlined text-base text-secondary">
                          check_circle
                        </span>
                        <span>{'Consistent daily stories & reels'}</span>
                      </li>
                      <li className="flex items-center gap-space-xs">
                        <span className="material-symbols-outlined text-base text-secondary">
                          check_circle
                        </span>
                        <span>{'Local influencer & creator collabs'}</span>
                      </li>
                      <li className="flex items-center gap-space-xs">
                        <span className="material-symbols-outlined text-base text-secondary">
                          check_circle
                        </span>
                        <span>{'Monthly growth & reach analytics'}</span>
                      </li>
                    </ul>
                  </div>
                  <Link
                    to="/services/social-media-management"
                    className="inline-flex w-full items-center justify-between rounded-full bg-surface-container-highest px-space-md py-space-sm font-label-lg text-label-lg text-on-surface transition-colors hover:bg-secondary hover:text-on-secondary"
                  >
                    <span>Explore Service</span>
                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </Link>
                </div>
              </article>
              <article
                data-category="creative"
                data-service-id="graphic-design"
                className={clsx(
                  'service-card flex flex-col overflow-hidden rounded-xl bg-surface-container shadow-xl transition-transform duration-300 hover:-translate-y-1',
                  filter === 'all' || ['creative'].includes(filter) ? '' : 'hidden',
                )}
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <img className="h-full w-full object-cover" src="/images/services-overview-4.jpg" />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent" />
                  <span className="absolute left-space-sm top-space-sm rounded-full bg-surface/90 px-space-sm py-space-xs font-label-sm text-label-sm uppercase text-secondary backdrop-blur-md">
                    Creative
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between gap-space-md p-space-lg">
                  <div className="space-y-space-sm">
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">
                      {'Graphic Designing & Promotions'}
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      High-converting print and digital collateral—from physical menus and takeaway packaging
                      to seasonal event posters.
                    </p>
                    <ul className="space-y-space-xs pt-space-xs font-body-sm text-body-sm text-on-surface">
                      <li className="flex items-center gap-space-xs">
                        <span className="material-symbols-outlined text-base text-secondary">
                          check_circle
                        </span>
                        <span>{'Print-ready menus & table tents'}</span>
                      </li>
                      <li className="flex items-center gap-space-xs">
                        <span className="material-symbols-outlined text-base text-secondary">
                          check_circle
                        </span>
                        <span>{'Custom packaging & cup sleeves'}</span>
                      </li>
                      <li className="flex items-center gap-space-xs">
                        <span className="material-symbols-outlined text-base text-secondary">
                          check_circle
                        </span>
                        <span>{'Campaign banners & launch visuals'}</span>
                      </li>
                    </ul>
                  </div>
                  <Link
                    to="/services/graphic-design"
                    className="inline-flex w-full items-center justify-between rounded-full bg-surface-container-highest px-space-md py-space-sm font-label-lg text-label-lg text-on-surface transition-colors hover:bg-secondary hover:text-on-secondary"
                  >
                    <span>Explore Service</span>
                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </Link>
                </div>
              </article>
              <article
                data-category="marketing"
                data-service-id="paid-ads"
                className={clsx(
                  'service-card flex flex-col overflow-hidden rounded-xl bg-surface-container shadow-xl transition-transform duration-300 hover:-translate-y-1',
                  filter === 'all' || ['marketing'].includes(filter) ? '' : 'hidden',
                )}
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <img className="h-full w-full object-cover" src="/images/services-overview-5.jpg" />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent" />
                  <span className="absolute left-space-sm top-space-sm rounded-full bg-surface/90 px-space-sm py-space-xs font-label-sm text-label-sm uppercase text-secondary backdrop-blur-md">
                    Marketing
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between gap-space-md p-space-lg">
                  <div className="space-y-space-sm">
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">Paid Advertising</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {
                        'Hyper-local Meta & Google ad campaigns engineered to fill empty weekday tables and drive direct weekend reservations.'
                      }
                    </p>
                    <ul className="space-y-space-xs pt-space-xs font-body-sm text-body-sm text-on-surface">
                      <li className="flex items-center gap-space-xs">
                        <span className="material-symbols-outlined text-base text-secondary">
                          check_circle
                        </span>
                        <span>{'Geo-fenced Chandigarh & Mohali ads'}</span>
                      </li>
                      <li className="flex items-center gap-space-xs">
                        <span className="material-symbols-outlined text-base text-secondary">
                          check_circle
                        </span>
                        <span>Retargeting for table bookings</span>
                      </li>
                      <li className="flex items-center gap-space-xs">
                        <span className="material-symbols-outlined text-base text-secondary">
                          check_circle
                        </span>
                        <span>Transparent cost-per-booking tracking</span>
                      </li>
                    </ul>
                  </div>
                  <Link
                    to="/services/paid-advertising"
                    className="inline-flex w-full items-center justify-between rounded-full bg-surface-container-highest px-space-md py-space-sm font-label-lg text-label-lg text-on-surface transition-colors hover:bg-secondary hover:text-on-secondary"
                  >
                    <span>Explore Service</span>
                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </Link>
                </div>
              </article>
              <article
                data-category="technology"
                data-service-id="qr-menu"
                className={clsx(
                  'service-card flex flex-col overflow-hidden rounded-xl bg-surface-container shadow-xl transition-transform duration-300 hover:-translate-y-1',
                  filter === 'all' || ['technology'].includes(filter) ? '' : 'hidden',
                )}
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <img className="h-full w-full object-cover" src="/images/services-overview-6.jpg" />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent" />
                  <span className="absolute left-space-sm top-space-sm rounded-full bg-surface/90 px-space-sm py-space-xs font-label-sm text-label-sm uppercase text-secondary backdrop-blur-md">
                    Technology
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between gap-space-md p-space-lg">
                  <div className="space-y-space-sm">
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">
                      {'QR Menu & Table Ordering'}
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Fast, app-free contactless menus with rich dish visuals, instant upsells, and direct
                      kitchen-to-table ordering.
                    </p>
                    <ul className="space-y-space-xs pt-space-xs font-body-sm text-body-sm text-on-surface">
                      <li className="flex items-center gap-space-xs">
                        <span className="material-symbols-outlined text-base text-secondary">
                          check_circle
                        </span>
                        <span>Zero commission on dine-in orders</span>
                      </li>
                      <li className="flex items-center gap-space-xs">
                        <span className="material-symbols-outlined text-base text-secondary">
                          check_circle
                        </span>
                        <span>{'Instant price & availability edits'}</span>
                      </li>
                      <li className="flex items-center gap-space-xs">
                        <span className="material-symbols-outlined text-base text-secondary">
                          check_circle
                        </span>
                        <span>{'Smart add-on & combo prompts'}</span>
                      </li>
                    </ul>
                  </div>
                  <Link
                    to="/services/qr-ordering"
                    className="inline-flex w-full items-center justify-between rounded-full bg-surface-container-highest px-space-md py-space-sm font-label-lg text-label-lg text-on-surface transition-colors hover:bg-secondary hover:text-on-secondary"
                  >
                    <span>Explore Service</span>
                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </Link>
                </div>
              </article>
              <article
                data-category="technology"
                data-service-id="automation"
                className={clsx(
                  'service-card flex flex-col overflow-hidden rounded-xl bg-surface-container shadow-xl transition-transform duration-300 hover:-translate-y-1',
                  filter === 'all' || ['technology'].includes(filter) ? '' : 'hidden',
                )}
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <img className="h-full w-full object-cover" src="/images/services-overview-7.jpg" />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent" />
                  <span className="absolute left-space-sm top-space-sm rounded-full bg-surface/90 px-space-sm py-space-xs font-label-sm text-label-sm uppercase text-secondary backdrop-blur-md">
                    Technology
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between gap-space-md p-space-lg">
                  <div className="space-y-space-sm">
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">
                      {'WhatsApp & Instagram Automation'}
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      24/7 automated replies that capture table enquiries, send digital menus, and nurture
                      repeat guests without manual effort.
                    </p>
                    <ul className="space-y-space-xs pt-space-xs font-body-sm text-body-sm text-on-surface">
                      <li className="flex items-center gap-space-xs">
                        <span className="material-symbols-outlined text-base text-secondary">
                          check_circle
                        </span>
                        <span>Instant DM-to-booking workflows</span>
                      </li>
                      <li className="flex items-center gap-space-xs">
                        <span className="material-symbols-outlined text-base text-secondary">
                          check_circle
                        </span>
                        <span>Automated WhatsApp loyalty broadcasts</span>
                      </li>
                      <li className="flex items-center gap-space-xs">
                        <span className="material-symbols-outlined text-base text-secondary">
                          check_circle
                        </span>
                        <span>Zero missed late-night enquiries</span>
                      </li>
                    </ul>
                  </div>
                  <Link
                    to="/services/automation"
                    className="inline-flex w-full items-center justify-between rounded-full bg-surface-container-highest px-space-md py-space-sm font-label-lg text-label-lg text-on-surface transition-colors hover:bg-secondary hover:text-on-secondary"
                  >
                    <span>Explore Service</span>
                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </Link>
                </div>
              </article>
              <article
                data-category="technology"
                data-service-id="website-dev"
                className={clsx(
                  'service-card flex flex-col overflow-hidden rounded-xl bg-surface-container shadow-xl transition-transform duration-300 hover:-translate-y-1',
                  filter === 'all' || ['technology'].includes(filter) ? '' : 'hidden',
                )}
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <img className="h-full w-full object-cover" src="/images/services-overview-8.jpg" />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent" />
                  <span className="absolute left-space-sm top-space-sm rounded-full bg-surface/90 px-space-sm py-space-xs font-label-sm text-label-sm uppercase text-secondary backdrop-blur-md">
                    Technology
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between gap-space-md p-space-lg">
                  <div className="space-y-space-sm">
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">
                      Restaurant Website Development
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Lightning-fast, mobile-first websites designed to showcase your ambiance, rank on
                      Google, and convert visitors into bookings.
                    </p>
                    <ul className="space-y-space-xs pt-space-xs font-body-sm text-body-sm text-on-surface">
                      <li className="flex items-center gap-space-xs">
                        <span className="material-symbols-outlined text-base text-secondary">
                          check_circle
                        </span>
                        <span>Custom dark-mode editorial design</span>
                      </li>
                      <li className="flex items-center gap-space-xs">
                        <span className="material-symbols-outlined text-base text-secondary">
                          check_circle
                        </span>
                        <span>{'Direct table reservation & menu links'}</span>
                      </li>
                      <li className="flex items-center gap-space-xs">
                        <span className="material-symbols-outlined text-base text-secondary">
                          check_circle
                        </span>
                        <span>Local SEO architecture built-in</span>
                      </li>
                    </ul>
                  </div>
                  <Link
                    to="/services/website-development"
                    className="inline-flex w-full items-center justify-between rounded-full bg-surface-container-highest px-space-md py-space-sm font-label-lg text-label-lg text-on-surface transition-colors hover:bg-secondary hover:text-on-secondary"
                  >
                    <span>Explore Service</span>
                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </Link>
                </div>
              </article>
              <article
                data-category="marketing"
                data-service-id="gbp-management"
                className={clsx(
                  'service-card flex flex-col overflow-hidden rounded-xl bg-surface-container shadow-xl transition-transform duration-300 hover:-translate-y-1',
                  filter === 'all' || ['marketing'].includes(filter) ? '' : 'hidden',
                )}
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <img className="h-full w-full object-cover" src="/images/services-overview-9.jpg" />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent" />
                  <span className="absolute left-space-sm top-space-sm rounded-full bg-surface/90 px-space-sm py-space-xs font-label-sm text-label-sm uppercase text-secondary backdrop-blur-md">
                    Marketing
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between gap-space-md p-space-lg">
                  <div className="space-y-space-sm">
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">
                      Google Business Profile Management
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {
                        'Dominate “best café near me” searches across Chandigarh & Mohali with optimized profiles, photo updates, and review velocity.'
                      }
                    </p>
                    <ul className="space-y-space-xs pt-space-xs font-body-sm text-body-sm text-on-surface">
                      <li className="flex items-center gap-space-xs">
                        <span className="material-symbols-outlined text-base text-secondary">
                          check_circle
                        </span>
                        <span>Top-3 Google Maps pack ranking</span>
                      </li>
                      <li className="flex items-center gap-space-xs">
                        <span className="material-symbols-outlined text-base text-secondary">
                          check_circle
                        </span>
                        <span>{'Weekly menu & offer posts'}</span>
                      </li>
                      <li className="flex items-center gap-space-xs">
                        <span className="material-symbols-outlined text-base text-secondary">
                          check_circle
                        </span>
                        <span>{'Reputation & review response system'}</span>
                      </li>
                    </ul>
                  </div>
                  <Link
                    to="/services/google-business-profile"
                    className="inline-flex w-full items-center justify-between rounded-full bg-surface-container-highest px-space-md py-space-sm font-label-lg text-label-lg text-on-surface transition-colors hover:bg-secondary hover:text-on-secondary"
                  >
                    <span>Explore Service</span>
                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>
        <HowCreativeMarketingAndTechnologySection />
        <section className="w-full bg-surface-container-low py-space-xl" id="goal-selector">
          <div className="mx-auto max-w-7xl px-margin">
            <div className="grid grid-cols-1 items-start gap-space-lg lg:grid-cols-12">
              <div className="space-y-space-md lg:col-span-5">
                <div className="font-label-sm text-label-sm uppercase text-secondary">
                  04 / Interactive Goal Selector
                </div>
                <h2 className="font-headline-lg text-headline-lg text-on-surface">
                  What’s Your Primary Goal Right Now?
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Select your business objective below to see the exact combination of services we recommend.
                </p>
                <div className="flex flex-col gap-space-xs pt-space-xs" id="goal-buttons">
                  <button
                    data-goal="visibility"
                    type="button"
                    className={clsx(
                      'goal-btn flex items-center justify-between rounded-xl px-space-md py-space-sm text-left font-label-lg text-label-lg transition-all',
                      goal === 'visibility'
                        ? 'bg-secondary text-on-secondary'
                        : 'bg-surface-container text-on-surface',
                    )}
                    onClick={() => setGoal('visibility')}
                  >
                    <span>I want more local visibility</span>
                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </button>
                  <button
                    data-goal="content"
                    type="button"
                    className={clsx(
                      'goal-btn flex items-center justify-between rounded-xl px-space-md py-space-sm text-left font-label-lg text-label-lg transition-all hover:bg-surface-container-high',
                      goal === 'content'
                        ? 'bg-secondary text-on-secondary'
                        : 'bg-surface-container text-on-surface',
                    )}
                    onClick={() => setGoal('content')}
                  >
                    <span>I want better social media content</span>
                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </button>
                  <button
                    data-goal="bookings"
                    type="button"
                    className={clsx(
                      'goal-btn flex items-center justify-between rounded-xl px-space-md py-space-sm text-left font-label-lg text-label-lg transition-all hover:bg-surface-container-high',
                      goal === 'bookings'
                        ? 'bg-secondary text-on-secondary'
                        : 'bg-surface-container text-on-surface',
                    )}
                    onClick={() => setGoal('bookings')}
                  >
                    <span>I want more booking enquiries</span>
                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </button>
                  <button
                    data-goal="modernise"
                    type="button"
                    className={clsx(
                      'goal-btn flex items-center justify-between rounded-xl px-space-md py-space-sm text-left font-label-lg text-label-lg transition-all hover:bg-surface-container-high',
                      goal === 'modernise'
                        ? 'bg-secondary text-on-secondary'
                        : 'bg-surface-container text-on-surface',
                    )}
                    onClick={() => setGoal('modernise')}
                  >
                    <span>I want to modernise my restaurant</span>
                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </button>
                  <button
                    data-goal="new-launch"
                    type="button"
                    className={clsx(
                      'goal-btn flex items-center justify-between rounded-xl px-space-md py-space-sm text-left font-label-lg text-label-lg transition-all hover:bg-surface-container-high',
                      goal === 'new-launch'
                        ? 'bg-secondary text-on-secondary'
                        : 'bg-surface-container text-on-surface',
                    )}
                    onClick={() => setGoal('new-launch')}
                  >
                    <span>I am opening a new restaurant</span>
                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </button>
                </div>
              </div>
              <div className="space-y-space-md rounded-xl bg-surface-container p-space-lg shadow-xl lg:col-span-7">
                <div className="flex items-center justify-between gap-space-sm">
                  <div>
                    <div className="font-label-sm text-label-sm uppercase text-secondary">
                      Recommended Stack
                    </div>
                    <h3 className="font-headline-md text-headline-md text-on-surface" id="goal-title">
                      {selected.title}
                    </h3>
                  </div>
                  <span className="material-symbols-outlined text-3xl text-secondary">auto_awesome</span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant" id="goal-summary">
                  {selected.summary}
                </p>
                <div className="grid grid-cols-1 gap-space-sm sm:grid-cols-2" id="goal-services-list">
                  {selected.services.map((service) => (
                    <div
                      key={service.name}
                      className="flex flex-col justify-between gap-space-xs rounded-lg bg-surface-container-high p-space-md"
                    >
                      <span className="font-label-sm text-label-sm uppercase text-secondary">
                        {service.tag}
                      </span>
                      <div className="font-title-lg text-title-lg text-on-surface">{service.name}</div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-space-sm pt-space-sm">
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Ready to build this stack for your brand?
                  </span>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-space-xs rounded-full bg-secondary px-space-lg py-space-sm font-label-lg text-label-lg text-on-secondary transition-all hover:bg-primary-container hover:text-on-primary-container"
                  >
                    <span>Book a Strategy Call</span>
                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        <script>
          {
            " (function () { var filterTabs = document.querySelectorAll('.filter-tab'); var serviceCards = document.querySelectorAll('.service-card'); filterTabs.forEach(function (tab) { tab.addEventListener('click', function () { var selected = tab.getAttribute('data-filter'); filterTabs.forEach(function (t) { t.classList.remove('bg-secondary', 'text-on-secondary'); t.classList.add('bg-surface-container-high', 'text-on-surface-variant'); }); tab.classList.remove('bg-surface-container-high', 'text-on-surface-variant'); tab.classList.add('bg-secondary', 'text-on-secondary'); serviceCards.forEach(function (card) { var categories = card.getAttribute('data-category').split(' '); if (selected === 'all' || categories.indexOf(selected) !== -1) { card.classList.remove('hidden'); } else { card.classList.add('hidden'); } }); }); }); var goalsData = { visibility: { title: 'I want more local visibility', summary: 'Dominate local search and map packs across Chandigarh & Mohali so nearby diners find you first.', services: [ { name: 'Google Business Profile Management', tag: 'Marketing' }, { name: 'Paid Advertising', tag: 'Marketing' }, { name: 'Social Media Management', tag: 'Creative • Marketing' } ] }, content: { title: 'I want better social media content', summary: 'Upgrade your feed with editorial food photography, high-retention reels, and cohesive brand visuals.', services: [ { name: 'Professional Content Creation', tag: 'Creative' }, { name: 'Social Media Management', tag: 'Creative • Marketing' }, { name: 'Graphic Designing & Promotions', tag: 'Creative' } ] }, bookings: { title: 'I want more booking enquiries', summary: 'Turn local ad clicks and Instagram DMs into confirmed table reservations automatically.', services: [ { name: 'Paid Advertising', tag: 'Marketing' }, { name: 'WhatsApp & Instagram Automation', tag: 'Technology' }, { name: 'Restaurant Website Development', tag: 'Technology' } ] }, modernise: { title: 'I want to modernise my restaurant', summary: 'Replace outdated paper menus and manual processes with fast, contactless dining technology.', services: [ { name: 'QR Menu & Table Ordering', tag: 'Technology' }, { name: 'Restaurant Website Development', tag: 'Technology' }, { name: 'WhatsApp & Instagram Automation', tag: 'Technology' } ] }, 'new-launch': { title: 'I am opening a new restaurant', summary: 'A complete launchpad covering brand visuals, pre-launch hype, local maps setup, and dining tech.', services: [ { name: 'Professional Content Creation', tag: 'Creative' }, { name: 'Graphic Designing & Promotions', tag: 'Creative' }, { name: 'Google Business Profile Management', tag: 'Marketing' }, { name: 'Restaurant Website Development', tag: 'Technology' } ] } }; var goalButtons = document.querySelectorAll('.goal-btn'); var goalTitle = document.getElementById('goal-title'); var goalSummary = document.getElementById('goal-summary'); var goalServicesList = document.getElementById('goal-services-list'); function renderGoal(goalKey) { var data = goalsData[goalKey]; if (!data) return; goalTitle.textContent = data.title; goalSummary.textContent = data.summary; goalServicesList.innerHTML = ''; data.services.forEach(function (srv) { var item = document.createElement('div'); item.className = 'bg-surface-container-high rounded-lg p-space-md flex flex-col justify-between gap-space-xs'; item.innerHTML = '<span class=\"font-label-sm text-label-sm uppercase text-secondary\">' + srv.tag + '</span>' + '<div class=\"font-title-lg text-title-lg text-on-surface\">' + srv.name + '</div>'; goalServicesList.appendChild(item); }); } goalButtons.forEach(function (btn) { btn.addEventListener('click', function () { var goalKey = btn.getAttribute('data-goal'); goalButtons.forEach(function (b) { b.classList.remove('bg-secondary', 'text-on-secondary'); b.classList.add('bg-surface-container', 'text-on-surface'); }); btn.classList.remove('bg-surface-container', 'text-on-surface'); btn.classList.add('bg-secondary', 'text-on-secondary'); renderGoal(goalKey); }); }); renderGoal('visibility'); })(); "
          }
        </script>
      </div>
    </>
  );
}

function OneAgencyCompleteDigitalSolutionsSection() {
  return (
    <section className="relative w-full overflow-hidden py-space-xl">
      <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
      <div className="relative z-10 mx-auto max-w-7xl px-margin">
        <div className="grid grid-cols-1 items-center gap-space-lg lg:grid-cols-12">
          <div className="flex gap-space-md lg:col-span-7">
            <div className="hidden flex-col items-center justify-between py-space-xs sm:flex">
              <span className="rotate-180 font-label-sm text-label-sm uppercase tracking-widest text-secondary [writing-mode:vertical-rl]">
                01 / SERVICES
              </span>
              <div className="h-24 w-px bg-surface-container-highest" />
            </div>
            <div className="space-y-space-md">
              <div className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-sm py-space-xs font-label-sm text-label-sm uppercase text-secondary">
                <span className="material-symbols-outlined text-base">bolt</span>
                <span>Creative • Marketing • Technology</span>
              </div>
              <h1 className="font-display-xl text-display-xl text-on-surface">
                {'One Agency. '}
                <span className="text-secondary">Complete Digital</span>
                {' Solutions.'}
              </h1>
              <p className="max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
                {
                  'Built exclusively for ambitious restaurants, specialty cafés, and hospitality brands in Chandigarh & Mohali. We combine editorial storytelling, performance marketing, and custom dining tech under one roof.'
                }
              </p>
              <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
                <a
                  className="inline-flex items-center gap-space-xs rounded-full bg-secondary px-space-lg py-space-sm font-label-lg text-label-lg text-on-secondary shadow-md transition-all hover:bg-primary-container hover:text-on-primary-container"
                  href="#service-catalogue"
                >
                  <span>Explore 8 Services</span>
                  <span className="material-symbols-outlined text-lg">arrow_downward</span>
                </a>
                <a
                  className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-lg py-space-sm font-label-lg text-label-lg text-on-surface transition-all hover:bg-surface-container-highest"
                  href="#goal-selector"
                >
                  <span>Find Your Goal</span>
                  <span className="material-symbols-outlined text-lg">ads_click</span>
                </a>
              </div>
            </div>
          </div>
          <div className="relative lg:col-span-5">
            <div className="relative overflow-hidden rounded-xl bg-surface-container shadow-xl">
              <img className="h-96 w-full object-cover" src="/images/services-overview-1.jpg" />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-space-sm p-space-md">
                <div>
                  <div className="font-label-sm text-label-sm uppercase text-secondary">
                    Hospitality Growth
                  </div>
                  <div className="font-headline-sm text-headline-sm text-on-surface">
                    Full-Stack Execution
                  </div>
                </div>
                <div className="flex items-center gap-space-sm rounded-lg bg-surface/90 p-space-sm shadow-lg backdrop-blur-md">
                  <svg
                    className="h-8 w-16 text-secondary"
                    fill="none"
                    viewBox="0 0 64 32"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {' '}
                    <path
                      d="M2 28L14 20L24 23L38 10L48 14L62 3"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                    />{' '}
                  </svg>
                  <div>
                    <div className="font-title-lg text-title-lg text-secondary">+3.4x</div>
                    <div className="font-label-sm text-label-sm text-on-surface-variant">Avg. ROAS</div>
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

function HowCreativeMarketingAndTechnologySection() {
  return (
    <section className="w-full py-space-xl">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="mb-space-lg max-w-3xl">
          <div className="mb-space-xs font-label-sm text-label-sm uppercase text-secondary">
            03 / The Growth Flywheel
          </div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">
            {'How Creative, Marketing & Technology Work Together'}
          </h2>
          <p className="mt-space-sm font-body-md text-body-md text-on-surface-variant">
            Isolated tactics burn budget. When your visuals, traffic, and booking tech operate as one
            connected system, every rupee compounds.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-space-lg lg:grid-cols-3">
          <div className="flex flex-col justify-between gap-space-md rounded-xl bg-surface-container p-space-lg shadow-lg">
            <div className="space-y-space-sm">
              <div className="flex items-center justify-between">
                <span className="font-label-sm text-label-sm uppercase text-secondary">01. Creative</span>
                <span className="material-symbols-outlined text-secondary">photo_camera</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">Captures Attention</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Mouth-watering reels, editorial photography, and sharp graphic design stop the scroll and
                build instant desire for your food and ambiance.
              </p>
            </div>
            <div className="rounded-lg bg-surface-container-high p-space-sm font-label-sm text-label-sm text-on-surface-variant">
              {'Feeds high-performing creatives into your ad campaigns & website.'}
            </div>
          </div>
          <div className="flex flex-col justify-between gap-space-md rounded-xl bg-surface-container p-space-lg shadow-lg">
            <div className="space-y-space-sm">
              <div className="flex items-center justify-between">
                <span className="font-label-sm text-label-sm uppercase text-secondary">02. Marketing</span>
                <span className="material-symbols-outlined text-secondary">trending_up</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">Drives Local Traffic</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {
                  'Targeted Meta & Google ads plus Google Business Profile optimization put your best visuals in front of hungry diners within 5 km.'
                }
              </p>
            </div>
            <div className="rounded-lg bg-surface-container-high p-space-sm font-label-sm text-label-sm text-on-surface-variant">
              {'Sends qualified local diners straight to your DMs, Maps, & site.'}
            </div>
          </div>
          <div className="flex flex-col justify-between gap-space-md rounded-xl bg-surface-container p-space-lg shadow-lg">
            <div className="space-y-space-sm">
              <div className="flex items-center justify-between">
                <span className="font-label-sm text-label-sm uppercase text-secondary">03. Technology</span>
                <span className="material-symbols-outlined text-secondary">devices</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">{'Converts & Retains'}</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {
                  'Automated WhatsApp & Instagram flows, fast websites, and QR table ordering turn clicks into confirmed bookings and higher average bills.'
                }
              </p>
            </div>
            <div className="rounded-lg bg-surface-container-high p-space-sm font-label-sm text-label-sm text-on-surface-variant">
              {'Captures guest data for repeat visits & loyalty campaigns.'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
