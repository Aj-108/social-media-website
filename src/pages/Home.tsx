import { Link } from 'react-router-dom';
import clsx from 'clsx';
import PageMeta from '../components/ui/PageMeta';
import { useState } from 'react';

export default function Home() {
  const [activeStep, setActiveStep] = useState(0);
  return (
    <>
      <PageMeta
        title="Grow With US. | Creative • Marketing • Technology"
        description="Creative, marketing and technology for restaurants and cafés in Chandigarh & Mohali."
      />
      <div className="flex w-full flex-col">
        <YouServeGreatFoodWeSection />
        <MoreThanAMarketingAgencySection />
        <EverythingYourRestaurantNeedsUnderSection />
        <section className="w-full bg-surface py-24">
          <div className="mx-auto max-w-7xl px-margin">
            <div className="mx-auto mb-space-xl max-w-3xl space-y-space-xs text-center">
              <div className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
                03 / CUSTOMER JOURNEY
              </div>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                From the First Impression to the Last Order.
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Every touchpoint is engineered to turn casual scrollers into loyal regulars.
              </p>
            </div>
            <div className="relative">
              <div className="absolute left-0 right-0 top-10 hidden h-0.5 bg-surface-container-highest lg:block">
                <div
                  className="h-full bg-secondary transition-all duration-500"
                  id="journey-progress"
                  style={{ width: activeStep === 0 ? '16.66%' : `${((activeStep + 1) / 6) * 100}%` }}
                />
              </div>
              <div
                className="relative z-10 grid grid-cols-2 gap-space-md md:grid-cols-3 lg:grid-cols-6"
                id="journey-steps"
              >
                <button
                  data-step="0"
                  type="button"
                  className={clsx(
                    'journey-step flex flex-col gap-space-sm rounded-xl p-space-md text-left transition-all duration-300',
                    activeStep === 0 ? 'bg-surface-container-high' : 'bg-surface-container',
                  )}
                  onClick={() => setActiveStep(0)}
                >
                  <div
                    className={clsx(
                      'flex h-10 w-10 items-center justify-center rounded-full font-label-lg text-label-lg',
                      activeStep === 0
                        ? 'bg-secondary text-on-secondary'
                        : 'bg-surface-container-highest text-on-surface',
                    )}
                  >
                    01
                  </div>
                  <div className="font-title-lg text-title-lg text-on-surface">Discover</div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {'Reels, local ads & Google Maps visibility.'}
                  </p>
                </button>
                <button
                  data-step="1"
                  type="button"
                  className={clsx(
                    'journey-step flex flex-col gap-space-sm rounded-xl p-space-md text-left transition-all duration-300 hover:bg-surface-container-high',
                    activeStep === 1 ? 'bg-surface-container-high' : 'bg-surface-container',
                  )}
                  onClick={() => setActiveStep(1)}
                >
                  <div
                    className={clsx(
                      'flex h-10 w-10 items-center justify-center rounded-full font-label-lg text-label-lg',
                      activeStep === 1
                        ? 'bg-secondary text-on-secondary'
                        : 'bg-surface-container-highest text-on-surface',
                    )}
                  >
                    02
                  </div>
                  <div className="font-title-lg text-title-lg text-on-surface">Engage</div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {'Mouth-watering visuals & brand storytelling.'}
                  </p>
                </button>
                <button
                  data-step="2"
                  type="button"
                  className={clsx(
                    'journey-step flex flex-col gap-space-sm rounded-xl p-space-md text-left transition-all duration-300 hover:bg-surface-container-high',
                    activeStep === 2 ? 'bg-surface-container-high' : 'bg-surface-container',
                  )}
                  onClick={() => setActiveStep(2)}
                >
                  <div
                    className={clsx(
                      'flex h-10 w-10 items-center justify-center rounded-full font-label-lg text-label-lg',
                      activeStep === 2
                        ? 'bg-secondary text-on-secondary'
                        : 'bg-surface-container-highest text-on-surface',
                    )}
                  >
                    03
                  </div>
                  <div className="font-title-lg text-title-lg text-on-surface">Enquire</div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {'Instant WhatsApp & Instagram DM replies.'}
                  </p>
                </button>
                <button
                  data-step="3"
                  type="button"
                  className={clsx(
                    'journey-step flex flex-col gap-space-sm rounded-xl p-space-md text-left transition-all duration-300 hover:bg-surface-container-high',
                    activeStep === 3 ? 'bg-surface-container-high' : 'bg-surface-container',
                  )}
                  onClick={() => setActiveStep(3)}
                >
                  <div
                    className={clsx(
                      'flex h-10 w-10 items-center justify-center rounded-full font-label-lg text-label-lg',
                      activeStep === 3
                        ? 'bg-secondary text-on-secondary'
                        : 'bg-surface-container-highest text-on-surface',
                    )}
                  >
                    04
                  </div>
                  <div className="font-title-lg text-title-lg text-on-surface">Visit</div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {'Seamless table booking & directions.'}
                  </p>
                </button>
                <button
                  data-step="4"
                  type="button"
                  className={clsx(
                    'journey-step flex flex-col gap-space-sm rounded-xl p-space-md text-left transition-all duration-300 hover:bg-surface-container-high',
                    activeStep === 4 ? 'bg-surface-container-high' : 'bg-surface-container',
                  )}
                  onClick={() => setActiveStep(4)}
                >
                  <div
                    className={clsx(
                      'flex h-10 w-10 items-center justify-center rounded-full font-label-lg text-label-lg',
                      activeStep === 4
                        ? 'bg-secondary text-on-secondary'
                        : 'bg-surface-container-highest text-on-surface',
                    )}
                  >
                    05
                  </div>
                  <div className="font-title-lg text-title-lg text-on-surface">Order</div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {'Fast QR menu & table-side ordering.'}
                  </p>
                </button>
                <button
                  data-step="5"
                  type="button"
                  className={clsx(
                    'journey-step flex flex-col gap-space-sm rounded-xl p-space-md text-left transition-all duration-300 hover:bg-surface-container-high',
                    activeStep === 5 ? 'bg-surface-container-high' : 'bg-surface-container',
                  )}
                  onClick={() => setActiveStep(5)}
                >
                  <div
                    className={clsx(
                      'flex h-10 w-10 items-center justify-center rounded-full font-label-lg text-label-lg',
                      activeStep === 5
                        ? 'bg-secondary text-on-secondary'
                        : 'bg-surface-container-highest text-on-surface',
                    )}
                  >
                    06
                  </div>
                  <div className="font-title-lg text-title-lg text-on-surface">Return</div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {'Automated offers & review collection.'}
                  </p>
                </button>
              </div>
            </div>
          </div>
        </section>
        <CreativityYouCanSeeSection />
        <DontJustImagineItExperienceSection />
        <BuiltForRestaurantsDesignedForSection />
        <AClear4StageProcessSection />
        <TransparentMonthlyPackagesSection />
        <IsYourRestaurantReachingItsSection />
        <ReadyToGrowWithUsSection />
      </div>
      <script>
        {
          " (function () { const steps = document.querySelectorAll('.journey-step'); const progress = document.getElementById('journey-progress'); if (!steps.length || !progress) return; steps.forEach((step, idx) => { step.addEventListener('click', () => { steps.forEach((s) => { s.classList.remove('bg-surface-container-high'); s.classList.add('bg-surface-container'); const badge = s.querySelector('div'); if (badge) { badge.classList.remove('bg-secondary', 'text-on-secondary'); badge.classList.add('bg-surface-container-highest', 'text-on-surface'); } }); step.classList.remove('bg-surface-container'); step.classList.add('bg-surface-container-high'); const activeBadge = step.querySelector('div'); if (activeBadge) { activeBadge.classList.remove('bg-surface-container-highest', 'text-on-surface'); activeBadge.classList.add('bg-secondary', 'text-on-secondary'); } progress.style.width = ((idx + 1) / steps.length) * 100 + '%'; }); }); })(); "
        }
      </script>
    </>
  );
}

function YouServeGreatFoodWeSection() {
  return (
    <section className="relative -mt-20 flex min-h-[92vh] w-full items-end overflow-hidden pb-space-xl pt-32">
      <div
        className="absolute inset-0 scale-105 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/home-1.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/80 to-surface/40" />
      <div className="absolute inset-0 bg-gradient-to-r from-surface/90 via-surface/50 to-transparent" />
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-end gap-space-lg px-margin lg:grid-cols-12">
        <div className="space-y-space-md lg:col-span-8">
          <div className="inline-flex items-center gap-space-sm rounded-full bg-surface-container-high/90 px-space-sm py-space-xs backdrop-blur-md">
            <span className="h-2 w-2 animate-pulse rounded-full bg-secondary" />
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
              {'RESTAURANT MARKETING & DIGITAL SOLUTIONS'}
            </span>
          </div>
          <h1 className="font-display-xl text-display-xl tracking-tight text-on-surface">
            You Serve Great Food.
            <br />
            {'We Help You '}
            <span className="text-secondary">Grow.</span>
          </h1>
          <p className="max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
            We combine creativity, marketing and technology to help restaurants and cafés build stronger
            brands, attract more customers and deliver smarter dining experiences.
          </p>
          <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
            <Link
              to="/contact"
              className="inline-flex items-center gap-space-xs rounded-full bg-secondary px-space-lg py-space-sm font-label-lg text-label-lg text-on-secondary shadow-[0_0_24px_rgba(204,255,101,0.2)] transition-all duration-300 hover:bg-primary-container hover:text-on-primary-container"
            >
              <span>Grow Your Restaurant</span>
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </Link>
            <Link
              to="/our-work"
              className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high/80 px-space-lg py-space-sm font-label-lg text-label-lg text-on-surface backdrop-blur-md transition-all duration-300 hover:bg-surface-container-highest hover:text-secondary"
            >
              <span>Explore Our Work</span>
            </Link>
          </div>
        </div>
        <div className="flex items-start justify-between gap-space-md lg:col-span-4 lg:flex-col lg:items-end">
          <div className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-low/90 px-space-md py-space-xs font-label-sm text-label-sm text-on-surface-variant backdrop-blur-md">
            <span className="material-symbols-outlined text-base text-secondary">location_on</span>
            <span>{'Serving Chandigarh & Mohali'}</span>
          </div>
          <div className="hidden items-center gap-space-sm font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant lg:flex">
            <span>Scroll to Explore</span>{' '}
            <span className="flex h-8 w-8 animate-bounce items-center justify-center rounded-full bg-surface-container-high text-secondary">
              <span className="material-symbols-outlined text-base">south</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function MoreThanAMarketingAgencySection() {
  return (
    <section className="w-full bg-surface py-24">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="mb-space-xl grid grid-cols-1 items-end gap-space-lg lg:grid-cols-12">
          <div className="space-y-space-xs lg:col-span-7">
            <div className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
              01 / BRAND POSITIONING
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              More Than a Marketing Agency. Your Complete Digital Partner.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-body-md text-body-md text-on-surface-variant">
              Most agencies only post photos. We unify culinary storytelling, performance-driven local
              acquisition, and custom dining technology into one cohesive growth engine.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-space-lg md:grid-cols-3">
          <div className="group flex flex-col justify-between gap-space-lg rounded-xl bg-surface-container p-space-lg transition-colors duration-300 hover:bg-surface-container-high">
            <div className="space-y-space-md">
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-container-highest text-secondary transition-colors group-hover:bg-secondary group-hover:text-on-secondary">
                  <span className="material-symbols-outlined">photo_camera</span>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant">PILLAR 01</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">Creative</h3>
              <ul className="space-y-space-xs font-body-sm text-body-sm text-on-surface-variant">
                <li className="flex items-center gap-space-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                  Professional shoots
                </li>
                <li className="flex items-center gap-space-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                  Reels and photography
                </li>
                <li className="flex items-center gap-space-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                  Social media content
                </li>
                <li className="flex items-center gap-space-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                  Graphic designs
                </li>
                <li className="flex items-center gap-space-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                  Event flyers
                </li>
              </ul>
            </div>
            <div className="h-1 w-full overflow-hidden rounded-full bg-surface-container-highest">
              <div className="h-full w-1/3 rounded-full bg-secondary transition-all duration-500 group-hover:w-full" />
            </div>
          </div>
          <div className="group flex flex-col justify-between gap-space-lg rounded-xl bg-surface-container p-space-lg transition-colors duration-300 hover:bg-surface-container-high">
            <div className="space-y-space-md">
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-container-highest text-secondary transition-colors group-hover:bg-secondary group-hover:text-on-secondary">
                  <span className="material-symbols-outlined">campaign</span>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant">PILLAR 02</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">Marketing</h3>
              <ul className="space-y-space-xs font-body-sm text-body-sm text-on-surface-variant">
                <li className="flex items-center gap-space-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                  Social media management
                </li>
                <li className="flex items-center gap-space-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                  Targeted paid advertising
                </li>
                <li className="flex items-center gap-space-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                  Local customer acquisition
                </li>
                <li className="flex items-center gap-space-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                  Promotional campaigns
                </li>
              </ul>
            </div>
            <div className="h-1 w-full overflow-hidden rounded-full bg-surface-container-highest">
              <div className="h-full w-1/3 rounded-full bg-secondary transition-all duration-500 group-hover:w-full" />
            </div>
          </div>
          <div className="group flex flex-col justify-between gap-space-lg rounded-xl bg-surface-container p-space-lg transition-colors duration-300 hover:bg-surface-container-high">
            <div className="space-y-space-md">
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-container-highest text-secondary transition-colors group-hover:bg-secondary group-hover:text-on-secondary">
                  <span className="material-symbols-outlined">devices</span>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant">PILLAR 03</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">Technology</h3>
              <ul className="space-y-space-xs font-body-sm text-body-sm text-on-surface-variant">
                <li className="flex items-center gap-space-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                  Restaurant websites
                </li>
                <li className="flex items-center gap-space-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                  QR table ordering
                </li>
                <li className="flex items-center gap-space-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                  Business automation
                </li>
                <li className="flex items-center gap-space-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                  Google Business Profile management
                </li>
              </ul>
            </div>
            <div className="h-1 w-full overflow-hidden rounded-full bg-surface-container-highest">
              <div className="h-full w-1/3 rounded-full bg-secondary transition-all duration-500 group-hover:w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function EverythingYourRestaurantNeedsUnderSection() {
  return (
    <section className="w-full bg-surface-container-low py-20">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="mb-space-xl flex flex-col justify-between gap-space-md md:flex-row md:items-end">
          <div className="max-w-2xl space-y-space-xs">
            <div className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
              02 / SERVICES OVERVIEW
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              Everything Your Restaurant Needs. Under One Roof.
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-space-xs font-label-lg text-label-lg text-secondary transition-colors hover:text-primary-container"
          >
            <span>View All Services</span>
            <span className="material-symbols-outlined text-lg">arrow_forward</span>
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-space-md sm:grid-cols-2 lg:grid-cols-4">
          <div className="group flex flex-col justify-between overflow-hidden rounded-xl bg-surface-container transition-colors hover:bg-surface-container-high">
            <div>
              <div className="relative h-36 w-full overflow-hidden">
                <img
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  src="/images/home-2.jpg"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container to-transparent" />
                <div className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg bg-surface/80 text-secondary backdrop-blur-md">
                  <span className="material-symbols-outlined text-lg">videocam</span>
                </div>
              </div>
              <div className="space-y-space-xs p-space-md">
                <h3 className="font-title-lg text-title-lg text-on-surface">Professional Content Creation</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Editorial food photography, cinematic reels, and behind-the-scenes kitchen stories.
                </p>
              </div>
            </div>
            <div className="px-space-md pb-space-md">
              <Link
                to="/services/content-creation"
                className="inline-flex items-center gap-space-xs font-label-sm text-label-sm text-secondary transition-transform group-hover:translate-x-1"
              >
                <span>Learn More</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          </div>
          <div className="group flex flex-col justify-between overflow-hidden rounded-xl bg-surface-container transition-colors hover:bg-surface-container-high">
            <div>
              <div className="relative h-36 w-full overflow-hidden">
                <img
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  src="/images/home-3.jpg"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container to-transparent" />
                <div className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg bg-surface/80 text-secondary backdrop-blur-md">
                  <span className="material-symbols-outlined text-lg">share</span>
                </div>
              </div>
              <div className="space-y-space-xs p-space-md">
                <h3 className="font-title-lg text-title-lg text-on-surface">Social Media Management</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Consistent daily storytelling, community engagement, and local trend execution.
                </p>
              </div>
            </div>
            <div className="px-space-md pb-space-md">
              <Link
                to="/services/social-media-management"
                className="inline-flex items-center gap-space-xs font-label-sm text-label-sm text-secondary transition-transform group-hover:translate-x-1"
              >
                <span>Learn More</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          </div>
          <div className="group flex flex-col justify-between overflow-hidden rounded-xl bg-surface-container transition-colors hover:bg-surface-container-high">
            <div>
              <div className="relative h-36 w-full overflow-hidden">
                <img
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  src="/images/home-4.jpg"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container to-transparent" />
                <div className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg bg-surface/80 text-secondary backdrop-blur-md">
                  <span className="material-symbols-outlined text-lg">palette</span>
                </div>
              </div>
              <div className="space-y-space-xs p-space-md">
                <h3 className="font-title-lg text-title-lg text-on-surface">
                  {'Graphic Designing & Promotions'}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Custom menus, packaging, table tents, and high-impact event flyers.
                </p>
              </div>
            </div>
            <div className="px-space-md pb-space-md">
              <Link
                to="/services/graphic-design"
                className="inline-flex items-center gap-space-xs font-label-sm text-label-sm text-secondary transition-transform group-hover:translate-x-1"
              >
                <span>Learn More</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          </div>
          <div className="group flex flex-col justify-between overflow-hidden rounded-xl bg-surface-container transition-colors hover:bg-surface-container-high">
            <div>
              <div className="relative h-36 w-full overflow-hidden">
                <img
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  src="/images/home-5.jpg"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container to-transparent" />
                <div className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg bg-surface/80 text-secondary backdrop-blur-md">
                  <span className="material-symbols-outlined text-lg">ads_click</span>
                </div>
              </div>
              <div className="space-y-space-xs p-space-md">
                <h3 className="font-title-lg text-title-lg text-on-surface">Paid Advertising</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Hyper-local Meta and Google ad campaigns built to drive footfall and table bookings.
                </p>
              </div>
            </div>
            <div className="px-space-md pb-space-md">
              <Link
                to="/services/paid-advertising"
                className="inline-flex items-center gap-space-xs font-label-sm text-label-sm text-secondary transition-transform group-hover:translate-x-1"
              >
                <span>Learn More</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          </div>
          <div className="group flex flex-col justify-between overflow-hidden rounded-xl bg-surface-container transition-colors hover:bg-surface-container-high">
            <div>
              <div className="relative h-36 w-full overflow-hidden">
                <img
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  src="/images/home-6.jpg"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container to-transparent" />
                <div className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg bg-surface/80 text-secondary backdrop-blur-md">
                  <span className="material-symbols-outlined text-lg">qr_code_2</span>
                </div>
              </div>
              <div className="space-y-space-xs p-space-md">
                <h3 className="font-title-lg text-title-lg text-on-surface">{'QR Menu & Table Ordering'}</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Instant contactless browsing and table-side ordering that boosts average order value.
                </p>
              </div>
            </div>
            <div className="px-space-md pb-space-md">
              <Link
                to="/services/qr-ordering"
                className="inline-flex items-center gap-space-xs font-label-sm text-label-sm text-secondary transition-transform group-hover:translate-x-1"
              >
                <span>Learn More</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          </div>
          <div className="group flex flex-col justify-between overflow-hidden rounded-xl bg-surface-container transition-colors hover:bg-surface-container-high">
            <div>
              <div className="relative h-36 w-full overflow-hidden">
                <img
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  src="/images/home-7.jpg"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container to-transparent" />
                <div className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg bg-surface/80 text-secondary backdrop-blur-md">
                  <span className="material-symbols-outlined text-lg">smart_toy</span>
                </div>
              </div>
              <div className="space-y-space-xs p-space-md">
                <h3 className="font-title-lg text-title-lg text-on-surface">
                  {'WhatsApp & Instagram Automation'}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  24/7 automated DM replies, table reservations, and repeat-visit loyalty flows.
                </p>
              </div>
            </div>
            <div className="px-space-md pb-space-md">
              <Link
                to="/services/automation"
                className="inline-flex items-center gap-space-xs font-label-sm text-label-sm text-secondary transition-transform group-hover:translate-x-1"
              >
                <span>Learn More</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          </div>
          <div className="group flex flex-col justify-between overflow-hidden rounded-xl bg-surface-container transition-colors hover:bg-surface-container-high">
            <div>
              <div className="relative h-36 w-full overflow-hidden">
                <img
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  src="/images/home-8.jpg"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container to-transparent" />
                <div className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg bg-surface/80 text-secondary backdrop-blur-md">
                  <span className="material-symbols-outlined text-lg">web</span>
                </div>
              </div>
              <div className="space-y-space-xs p-space-md">
                <h3 className="font-title-lg text-title-lg text-on-surface">
                  Restaurant Website Development
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Fast, mobile-first websites designed to convert local searches into reservations.
                </p>
              </div>
            </div>
            <div className="px-space-md pb-space-md">
              <Link
                to="/services/website-development"
                className="inline-flex items-center gap-space-xs font-label-sm text-label-sm text-secondary transition-transform group-hover:translate-x-1"
              >
                <span>Learn More</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          </div>
          <div className="group flex flex-col justify-between overflow-hidden rounded-xl bg-surface-container transition-colors hover:bg-surface-container-high">
            <div>
              <div className="relative h-36 w-full overflow-hidden">
                <img
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  src="/images/home-9.jpg"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container to-transparent" />
                <div className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg bg-surface/80 text-secondary backdrop-blur-md">
                  <span className="material-symbols-outlined text-lg">pin_drop</span>
                </div>
              </div>
              <div className="space-y-space-xs p-space-md">
                <h3 className="font-title-lg text-title-lg text-on-surface">
                  Google Business Profile Management
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {'Rank higher on Chandigarh & Mohali maps with optimised listings and review systems.'}
                </p>
              </div>
            </div>
            <div className="px-space-md pb-space-md">
              <Link
                to="/services/google-business-profile"
                className="inline-flex items-center gap-space-xs font-label-sm text-label-sm text-secondary transition-transform group-hover:translate-x-1"
              >
                <span>Learn More</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CreativityYouCanSeeSection() {
  return (
    <section className="w-full bg-surface-container-low py-20">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="mb-space-xl flex flex-col justify-between gap-space-md md:flex-row md:items-end">
          <div className="space-y-space-xs">
            <div className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
              04 / FEATURED PORTFOLIO
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">Creativity You Can See.</h2>
          </div>
          <Link
            to="/our-work"
            className="inline-flex items-center gap-space-xs rounded-full bg-secondary px-space-lg py-space-sm font-label-lg text-label-lg text-on-secondary transition-all hover:bg-primary-container hover:text-on-primary-container"
          >
            <span>Explore Our Portfolio</span>
            <span className="material-symbols-outlined text-lg">arrow_forward</span>
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-space-md md:grid-cols-12">
          <div className="group relative flex min-h-[340px] items-end overflow-hidden rounded-xl bg-surface-container md:col-span-7">
            <img
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              src="/images/home-10.jpg"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/50 to-transparent" />
            <div className="relative z-10 flex w-full items-end justify-between gap-space-md p-space-lg">
              <div className="space-y-space-xs">
                <span className="inline-block rounded-full bg-surface-container-high/90 px-space-sm py-space-xs font-label-sm text-label-sm text-secondary">
                  Concept Project
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  {'Cinematic Food Content & Reels'}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  High-contrast culinary storytelling designed to stop the scroll.
                </p>
              </div>
            </div>
          </div>
          <div className="group relative flex min-h-[340px] items-end overflow-hidden rounded-xl bg-surface-container md:col-span-5">
            <img
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              src="/images/home-11.jpg"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/50 to-transparent" />
            <div className="relative z-10 w-full space-y-space-xs p-space-lg">
              <span className="inline-block rounded-full bg-surface-container-high/90 px-space-sm py-space-xs font-label-sm text-label-sm text-secondary">
                Concept Project
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                {'Restaurant Branding & Identity'}
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Cohesive visual systems from signage to takeaway packaging.
              </p>
            </div>
          </div>
          <div className="group relative flex min-h-[280px] items-end overflow-hidden rounded-xl bg-surface-container md:col-span-4">
            <img
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              src="/images/home-12.jpg"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/60 to-transparent" />
            <div className="relative z-10 w-full space-y-space-xs p-space-md">
              <span className="inline-block rounded-full bg-surface-container-high/90 px-space-sm py-space-xs font-label-sm text-label-sm text-secondary">
                Concept Project
              </span>
              <h3 className="font-title-lg text-title-lg text-on-surface">
                {'Social Designs & Event Flyers'}
              </h3>
            </div>
          </div>
          <div className="group relative flex min-h-[280px] items-end overflow-hidden rounded-xl bg-surface-container md:col-span-4">
            <img
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              src="/images/home-13.jpg"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/60 to-transparent" />
            <div className="relative z-10 w-full space-y-space-xs p-space-md">
              <span className="inline-block rounded-full bg-surface-container-high/90 px-space-sm py-space-xs font-label-sm text-label-sm text-secondary">
                Demo Project
              </span>
              <h3 className="font-title-lg text-title-lg text-on-surface">Website Concepts</h3>
            </div>
          </div>
          <div className="group relative flex min-h-[280px] items-end overflow-hidden rounded-xl bg-surface-container md:col-span-4">
            <img
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              src="/images/home-14.jpg"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/60 to-transparent" />
            <div className="relative z-10 w-full space-y-space-xs p-space-md">
              <span className="inline-block rounded-full bg-surface-container-high/90 px-space-sm py-space-xs font-label-sm text-label-sm text-secondary">
                Demo Project
              </span>
              <h3 className="font-title-lg text-title-lg text-on-surface">QR Ordering Systems</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DontJustImagineItExperienceSection() {
  return (
    <section className="w-full bg-surface py-24">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="mx-auto mb-space-xl max-w-3xl space-y-space-xs text-center">
          <div className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
            05 / INTERACTIVE TECHNOLOGY
          </div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">
            Don’t Just Imagine It. Experience It.
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            {'Test our live hospitality tech demos built specifically for Chandigarh & Mohali restaurants.'}
          </p>
        </div>
        <div className="grid grid-cols-1 gap-space-lg lg:grid-cols-3">
          <div className="group flex flex-col justify-between gap-space-lg rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="space-y-space-md">
              <div className="relative flex h-48 items-center justify-center overflow-hidden rounded-xl bg-surface-container-lowest p-space-md">
                <div className="flex h-44 w-32 flex-col justify-between rounded-xl bg-surface-container-high p-space-xs shadow-xl transition-transform group-hover:-translate-y-1">
                  <div className="flex items-center justify-between">
                    <span className="h-2 w-2 rounded-full bg-secondary" />
                    <span className="font-label-sm text-label-sm text-on-surface-variant">TABLE 04</span>
                  </div>
                  <div className="space-y-1">
                    <div className="h-2 w-3/4 rounded bg-surface-container-highest" />
                    <div className="h-2 w-1/2 rounded bg-surface-container-highest" />
                  </div>
                  <div className="w-full rounded bg-secondary py-1 text-center font-label-sm text-label-sm text-on-secondary">
                    Order Now
                  </div>
                </div>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">Try QR Table Ordering</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Browse an interactive digital menu, customise dishes, and place a simulated table order in
                seconds.
              </p>
            </div>
            <Link
              to="/demos"
              className="inline-flex w-full items-center justify-center gap-space-xs rounded-full bg-surface-container-highest py-space-sm font-label-lg text-label-lg text-on-surface transition-colors group-hover:bg-secondary group-hover:text-on-secondary"
            >
              <span>Launch QR Demo</span>
              <span className="material-symbols-outlined text-lg">qr_code_scanner</span>
            </Link>
          </div>
          <div className="group flex flex-col justify-between gap-space-lg rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="space-y-space-md">
              <div className="relative flex h-48 items-center justify-center overflow-hidden rounded-xl bg-surface-container-lowest p-space-md">
                <div className="w-full max-w-[220px] space-y-space-xs transition-transform group-hover:-translate-y-1">
                  <div className="rounded-lg bg-surface-container-high p-space-xs font-body-sm text-body-sm text-on-surface-variant">
                    Hi! Table for 4 tonight at 8 PM?
                  </div>
                  <div className="ml-4 rounded-lg bg-secondary/20 p-space-xs font-body-sm text-body-sm text-secondary">
                    Confirmed! See you at 8:00 PM.
                  </div>
                </div>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Experience Business Automation
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {
                  'See how WhatsApp & Instagram bots handle bookings, menu requests, and feedback automatically.'
                }
              </p>
            </div>
            <Link
              to="/demos"
              className="inline-flex w-full items-center justify-center gap-space-xs rounded-full bg-surface-container-highest py-space-sm font-label-lg text-label-lg text-on-surface transition-colors group-hover:bg-secondary group-hover:text-on-secondary"
            >
              <span>Try Automation</span>
              <span className="material-symbols-outlined text-lg">smart_toy</span>
            </Link>
          </div>
          <div className="group flex flex-col justify-between gap-space-lg rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="space-y-space-md">
              <div className="relative flex h-48 items-center justify-center overflow-hidden rounded-xl bg-surface-container-lowest p-space-md">
                <div className="flex h-36 w-56 flex-col justify-between rounded-lg bg-surface-container-high p-space-sm shadow-xl transition-transform group-hover:-translate-y-1">
                  <div className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-error" />
                    <span className="h-2 w-2 rounded-full bg-secondary" />
                  </div>
                  <div className="space-y-1">
                    <div className="h-3 w-2/3 rounded bg-on-surface/20" />
                    <div className="h-2 w-full rounded bg-surface-container-highest" />
                  </div>
                  <div className="w-24 rounded-full bg-secondary py-1 text-center font-label-sm text-label-sm text-on-secondary">
                    Book Table
                  </div>
                </div>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Explore a Restaurant Website
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Walk through a high-converting restaurant website with integrated menus and table
                reservations.
              </p>
            </div>
            <Link
              to="/demos"
              className="inline-flex w-full items-center justify-center gap-space-xs rounded-full bg-surface-container-highest py-space-sm font-label-lg text-label-lg text-on-surface transition-colors group-hover:bg-secondary group-hover:text-on-secondary"
            >
              <span>View Website Demo</span>
              <span className="material-symbols-outlined text-lg">open_in_new</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function BuiltForRestaurantsDesignedForSection() {
  return (
    <section className="w-full bg-surface-container-low py-20">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="mb-space-xl max-w-2xl space-y-space-xs">
          <div className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
            06 / WHY CHOOSE US
          </div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">
            Built for Restaurants. Designed for Growth.
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-space-md md:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-space-sm rounded-xl bg-surface-container p-space-lg">
            <span className="material-symbols-outlined text-2xl text-secondary">restaurant</span>
            <h3 className="font-title-lg text-title-lg text-on-surface">Hospitality-First Focus</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              We exclusively serve restaurants, cafés, and food brands—no generic templates.
            </p>
          </div>
          <div className="space-y-space-sm rounded-xl bg-surface-container p-space-lg">
            <span className="material-symbols-outlined text-2xl text-secondary">hub</span>
            <h3 className="font-title-lg text-title-lg text-on-surface">Creative + Tech Under One Roof</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Seamless alignment between your visual shoots, ad campaigns, and ordering systems.
            </p>
          </div>
          <div className="space-y-space-sm rounded-xl bg-surface-container p-space-lg">
            <span className="material-symbols-outlined text-2xl text-secondary">location_city</span>
            <h3 className="font-title-lg text-title-lg text-on-surface">{'Chandigarh & Mohali Expertise'}</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Deep understanding of Tricity dining culture, peak hours, and local audience behaviour.
            </p>
          </div>
          <div className="space-y-space-sm rounded-xl bg-surface-container p-space-lg">
            <span className="material-symbols-outlined text-2xl text-secondary">trending_up</span>
            <h3 className="font-title-lg text-title-lg text-on-surface">Conversion-Driven Systems</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Every reel, ad, and webpage is built to drive real table bookings and orders.
            </p>
          </div>
          <div className="space-y-space-sm rounded-xl bg-surface-container p-space-lg">
            <span className="material-symbols-outlined text-2xl text-secondary">bolt</span>
            <h3 className="font-title-lg text-title-lg text-on-surface">Fast, Reliable Execution</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Structured monthly content calendars and rapid campaign turnarounds.
            </p>
          </div>
          <div className="space-y-space-sm rounded-xl bg-surface-container p-space-lg">
            <span className="material-symbols-outlined text-2xl text-secondary">handshake</span>
            <h3 className="font-title-lg text-title-lg text-on-surface">Transparent Partnership</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Clear deliverables, honest reporting, and zero hidden retainers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function AClear4StageProcessSection() {
  return (
    <section className="w-full bg-surface py-24">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="mb-space-xl flex flex-col justify-between gap-space-md md:flex-row md:items-end">
          <div className="space-y-space-xs">
            <div className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
              07 / HOW WE WORK
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">A Clear 4-Stage Process.</h2>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-space-md sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-space-md rounded-xl bg-surface-container p-space-lg">
            <div className="font-display-xl text-display-xl leading-none text-secondary/20">01</div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface">Discover</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              We audit your brand, menu, local competitors, and current digital footprint.
            </p>
          </div>
          <div className="space-y-space-md rounded-xl bg-surface-container p-space-lg">
            <div className="font-display-xl text-display-xl leading-none text-secondary/20">02</div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface">Strategise</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              We map out your content pillars, ad funnels, and hospitality tech stack.
            </p>
          </div>
          <div className="space-y-space-md rounded-xl bg-surface-container p-space-lg">
            <div className="font-display-xl text-display-xl leading-none text-secondary/20">03</div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface">Execute</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              We shoot, design, launch campaigns, and deploy your QR or web systems.
            </p>
          </div>
          <div className="space-y-space-md rounded-xl bg-surface-container p-space-lg">
            <div className="font-display-xl text-display-xl leading-none text-secondary/20">04</div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface">Optimise</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              We track performance weekly and refine creatives and targeting for growth.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function TransparentMonthlyPackagesSection() {
  return (
    <section className="w-full bg-surface-container-low py-20">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="mx-auto mb-space-xl max-w-2xl space-y-space-xs text-center">
          <div className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
            08 / PRICING PREVIEW
          </div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">Transparent Monthly Packages.</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Choose the growth tier that fits your restaurant’s current stage.
          </p>
        </div>
        <div className="grid grid-cols-1 items-stretch gap-space-lg lg:grid-cols-3">
          <div className="flex flex-col justify-between gap-space-lg rounded-xl bg-surface-container p-space-lg">
            <div className="space-y-space-md">
              <div className="font-label-sm text-label-sm uppercase text-on-surface-variant">STARTER</div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">Digital Presence</h3>
              <div className="flex items-baseline gap-1">
                <span className="font-headline-md text-headline-md text-on-surface">₹14,999</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">/month</span>
              </div>
              <ul className="space-y-space-xs pt-space-sm font-body-sm text-body-sm text-on-surface-variant">
                <li className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-base text-secondary">check</span>
                  Social media management
                </li>
                <li className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-base text-secondary">check</span>
                  Monthly content shoot
                </li>
                <li className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-base text-secondary">check</span>
                  Google Business Profile setup
                </li>
              </ul>
            </div>
            <Link
              to="/pricing"
              className="w-full rounded-full bg-surface-container-highest py-space-sm text-center font-label-lg text-label-lg text-on-surface transition-colors hover:bg-secondary hover:text-on-secondary"
            >
              Get Started
            </Link>
          </div>
          <div className="flex flex-col justify-between gap-space-lg rounded-xl bg-surface-container-high p-space-lg shadow-[0_0_32px_rgba(204,255,101,0.08)]">
            <div className="space-y-space-md">
              <div className="flex items-center justify-between">
                <span className="font-label-sm text-label-sm uppercase text-secondary">MOST POPULAR</span>
                <span className="rounded-full bg-secondary px-space-sm py-space-xs font-label-sm text-label-sm text-on-secondary">
                  Recommended
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">Restaurant Growth</h3>
              <div className="flex items-baseline gap-1">
                <span className="font-headline-md text-headline-md text-secondary">₹24,999</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">/month</span>
              </div>
              <ul className="space-y-space-xs pt-space-sm font-body-sm text-body-sm text-on-surface-variant">
                <li className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-base text-secondary">check</span>
                  Everything in Digital Presence
                </li>
                <li className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-base text-secondary">check</span>
                  {'Targeted Meta & Google Ads'}
                </li>
                <li className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-base text-secondary">check</span>
                  {'QR Menu & Table Ordering'}
                </li>
                <li className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-base text-secondary">check</span>
                  Promotional graphic designs
                </li>
              </ul>
            </div>
            <Link
              to="/pricing"
              className="w-full rounded-full bg-secondary py-space-sm text-center font-label-lg text-label-lg text-on-secondary transition-colors hover:bg-primary-container hover:text-on-primary-container"
            >
              Choose Growth
            </Link>
          </div>
          <div className="flex flex-col justify-between gap-space-lg rounded-xl bg-surface-container p-space-lg">
            <div className="space-y-space-md">
              <div className="font-label-sm text-label-sm uppercase text-on-surface-variant">FULL SUITE</div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">Complete Digital Partner</h3>
              <div className="flex items-baseline gap-1">
                <span className="font-headline-md text-headline-md text-on-surface">₹34,999</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">/month</span>
              </div>
              <ul className="space-y-space-xs pt-space-sm font-body-sm text-body-sm text-on-surface-variant">
                <li className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-base text-secondary">check</span>
                  Everything in Restaurant Growth
                </li>
                <li className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-base text-secondary">check</span>
                  Custom Restaurant Website
                </li>
                <li className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-base text-secondary">check</span>
                  {'WhatsApp & IG Automation'}
                </li>
              </ul>
            </div>
            <Link
              to="/pricing"
              className="w-full rounded-full bg-surface-container-highest py-space-sm text-center font-label-lg text-label-lg text-on-surface transition-colors hover:bg-secondary hover:text-on-secondary"
            >
              Go Complete
            </Link>
          </div>
        </div>
        <div className="mt-space-xl text-center">
          <Link
            to="/pricing"
            className="inline-flex items-center gap-space-xs font-label-lg text-label-lg text-secondary transition-colors hover:text-primary-container"
          >
            <span>View All Packages</span>
            <span className="material-symbols-outlined text-lg">arrow_forward</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

function IsYourRestaurantReachingItsSection() {
  return (
    <section className="w-full bg-surface py-20">
      <div className="mx-auto max-w-5xl px-margin">
        <div className="flex flex-col items-center justify-between gap-space-lg rounded-xl bg-surface-container p-space-xl md:flex-row">
          <div className="max-w-xl space-y-space-xs">
            <div className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
              FREE DIGITAL AUDIT
            </div>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              Is Your Restaurant Reaching Its Full Potential?
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Get a personalised review of your Instagram, Google Business Profile, and website with
              actionable growth steps.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-space-xs rounded-full bg-secondary px-space-lg py-space-sm font-label-lg text-label-lg text-on-secondary transition-all hover:bg-primary-container hover:text-on-primary-container"
          >
            <span>Get Your Free Audit</span>
            <span className="material-symbols-outlined text-lg">arrow_forward</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

function ReadyToGrowWithUsSection() {
  return (
    <section className="relative w-full overflow-hidden py-28">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/home-15.jpg')" }}
      />
      <div className="absolute inset-0 bg-surface/85 backdrop-blur-sm" />
      <div className="relative z-10 mx-auto max-w-4xl space-y-space-md px-margin text-center">
        <div className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-md py-space-xs font-label-sm text-label-sm text-secondary">
          <span className="material-symbols-outlined text-base">location_on</span>
          <span>{'Chandigarh & Mohali'}</span>
        </div>
        <h2 className="font-display-xl text-display-xl text-on-surface">
          {'Ready to Grow With '}
          <span className="text-secondary">US?</span>
        </h2>
        <p className="mx-auto max-w-xl font-body-lg text-body-lg text-on-surface-variant">
          Let’s build a stronger brand, attract more diners, and modernise your guest experience.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-space-md pt-space-sm">
          <Link
            to="/contact"
            className="inline-flex items-center gap-space-xs rounded-full bg-secondary px-space-lg py-space-sm font-label-lg text-label-lg text-on-secondary transition-all hover:bg-primary-container hover:text-on-primary-container"
          >
            <span>Book a Free Consultation</span>
            <span className="material-symbols-outlined text-lg">calendar_month</span>
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-lg py-space-sm font-label-lg text-label-lg text-on-surface transition-all hover:bg-surface-container-highest hover:text-secondary"
          >
            <span>Get in Touch</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
