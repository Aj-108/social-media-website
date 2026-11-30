import { Link } from 'react-router-dom';
import clsx from 'clsx';
import PageMeta from '../../components/ui/PageMeta';
import { useRef, useState } from 'react';
import { useCafeMenu } from '../../hooks/useCafeMenu';
import { useToast } from '../../hooks/useToast';
import { localToday } from '../../lib/date';

const MENU_ITEMS = [
  {
    category: 'coffee',
    title: 'Cold Brew Tonic',
    desc: 'Single-origin Araku Valley cold brew, artisanal tonic, orange peel',
  },
  {
    category: 'plates',
    title: 'Truffle Mushroom Bruschetta',
    desc: 'Wild forest mushrooms, black truffle oil, whipped ricotta, toasted sourdough',
  },
  {
    category: 'sourdough',
    title: 'Smoked Chicken & Pesto Panini',
    desc: 'Charred chicken breast, house basil pesto, bocconcini, sun-dried tomatoes',
  },
  {
    category: 'coffee',
    title: 'Spiced Golden Milk Latte',
    desc: 'Turmeric, cinnamon, organic honey, velvety oat milk',
  },
  {
    category: 'desserts',
    title: 'Burnt Basque Cheesecake',
    desc: 'Caramelised crust, silky creamy centre, raspberry coulis',
  },
  {
    category: 'mocktails',
    title: 'Smoked Citrus Rosemary Fizz',
    desc: 'Cold-pressed grapefruit, charred rosemary sprig, sparkling water',
  },
];

export default function RestaurantWebsiteDemo() {
  const today = localToday();
  const [view, setView] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const menu = useCafeMenu(MENU_ITEMS);
  const { toast, lastToast, showToast } = useToast();
  const [guests, setGuests] = useState('1-2 Guests');
  const [date, setDate] = useState(today);
  const [booking, setBooking] = useState<{ id: string; name: string; guests: string; slot: string } | null>(
    null,
  );
  const formRef = useRef<HTMLFormElement>(null);
  const modalRef = useRef<HTMLDialogElement>(null);

  const reserve = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const field = (id: string) => e.currentTarget.querySelector<HTMLInputElement>(`#${id}`)?.value ?? '';
    setBooking({
      id: `TUC-${Math.floor(1000 + Math.random() * 9000)}`,
      name: field('guest-name') || 'Guest',
      guests,
      slot: `${date}, ${field('reservation-slot')}`,
    });
    modalRef.current?.showModal();
  };

  const resetDemo = () => {
    setView('desktop');
    menu.clear();
    formRef.current?.reset();
    setDate(today);
    setGuests('1-2 Guests');
  };
  return (
    <>
      <PageMeta
        title="The Urban Café — Website Demo | Grow With US."
        description="A live demo of a restaurant website with menu search and table reservations."
      />
      <div className="relative flex w-full flex-col">
        <aside
          aria-label="Demo Controls"
          className="sticky top-0 z-40 flex w-full flex-wrap items-center justify-between gap-space-sm bg-surface-container-lowest/95 px-margin py-space-xs shadow-md backdrop-blur-md"
        >
          <div className="flex min-w-0 items-center gap-space-sm">
            <div className="flex items-center gap-space-xs">
              <span aria-hidden="true" className="h-2.5 w-2.5 animate-pulse rounded-full bg-secondary" />
              <span className="truncate font-label-lg text-label-lg text-on-surface">
                {'Grow With '}
                <span className="text-secondary">US.</span>
                {' Tech Showcase'}
              </span>
            </div>
            <span className="inline-flex items-center rounded-full bg-secondary/15 px-space-xs py-0.5 font-label-sm text-label-sm font-semibold uppercase tracking-wider text-secondary">
              DEMO MODE — The Urban Café
            </span>
          </div>
          <div
            aria-label="Device Viewport Switcher"
            className="flex items-center gap-1 rounded-full bg-surface-container p-1"
            role="radiogroup"
          >
            <button
              id="btn-view-desktop"
              role="radio"
              type="button"
              className={clsx(
                'flex items-center gap-1 rounded-full px-space-sm py-1 font-label-sm text-label-sm transition-all',
                view === 'desktop'
                  ? 'bg-secondary font-semibold text-on-secondary'
                  : 'text-on-surface-variant',
              )}
              onClick={() => setView('desktop')}
              aria-checked={view === 'desktop'}
            >
              <span className="material-symbols-outlined text-sm">desktop_windows</span>
              <span>Desktop</span>
            </button>
            <button
              id="btn-view-tablet"
              role="radio"
              type="button"
              className={clsx(
                'flex items-center gap-1 rounded-full px-space-sm py-1 font-label-sm text-label-sm transition-all hover:text-on-surface',
                view === 'tablet'
                  ? 'bg-secondary font-semibold text-on-secondary'
                  : 'text-on-surface-variant',
              )}
              onClick={() => setView('tablet')}
              aria-checked={view === 'tablet'}
            >
              <span className="material-symbols-outlined text-sm">tablet_mac</span>
              <span>Tablet</span>
            </button>
            <button
              id="btn-view-mobile"
              role="radio"
              type="button"
              className={clsx(
                'flex items-center gap-1 rounded-full px-space-sm py-1 font-label-sm text-label-sm transition-all hover:text-on-surface',
                view === 'mobile'
                  ? 'bg-secondary font-semibold text-on-secondary'
                  : 'text-on-surface-variant',
              )}
              onClick={() => setView('mobile')}
              aria-checked={view === 'mobile'}
            >
              <span className="material-symbols-outlined text-sm">smartphone</span>
              <span>Mobile</span>
            </button>
          </div>
          <div className="flex items-center gap-space-xs sm:gap-space-sm">
            <Link
              to="/demos"
              className="hidden items-center gap-1 font-label-sm text-label-sm text-on-surface-variant transition-colors hover:text-secondary md:inline-flex"
            >
              {' '}
              <span className="material-symbols-outlined text-base">arrow_back</span>{' '}
              <span>Back to Agency Demos</span>{' '}
            </Link>
            <button
              className="inline-flex items-center gap-1 rounded-full bg-surface-container-high px-space-sm py-1 font-label-sm text-label-sm text-on-surface transition-colors hover:bg-surface-container-highest"
              title={'Reset all demo filters & booking inputs'}
              type="button"
              onClick={resetDemo}
            >
              <span className="material-symbols-outlined text-base">restart_alt</span>
              <span className="hidden sm:inline">Reset</span>
            </button>
            <Link
              to="/demos/qr-ordering"
              className="inline-flex items-center gap-1 rounded-full bg-secondary px-space-sm py-1 font-label-sm text-label-sm font-semibold text-on-secondary transition-all hover:bg-primary-container"
            >
              <span>Launch QR Ordering</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
          </div>
        </aside>
        <div
          id="demo-viewport-shell"
          className={
            view === 'desktop'
              ? 'mx-auto flex w-full flex-col items-center transition-all duration-300'
              : 'flex w-full flex-col items-center bg-surface-container-lowest py-6 transition-all duration-300'
          }
        >
          <div
            id="cafe-root"
            className={clsx(
              'w-full bg-surface text-on-surface transition-all duration-300',
              view === 'tablet' && 'overflow-hidden rounded-2xl shadow-2xl',
              view === 'mobile' && 'overflow-hidden rounded-3xl shadow-2xl',
            )}
            style={{ maxWidth: view === 'desktop' ? '100%' : view === 'tablet' ? '768px' : '414px' }}
          >
            <nav className="sticky top-10 z-30 w-full bg-surface-container-lowest/90 shadow-lg shadow-black/40 backdrop-blur-xl">
              <div className="mx-auto flex max-w-7xl items-center justify-between px-margin py-space-sm">
                <div className="flex flex-col">
                  <a className="flex items-baseline gap-2" href="#hero">
                    <span className="font-headline-sm text-headline-sm font-bold tracking-tight text-primary">
                      THE URBAN CAFÉ
                    </span>
                    <span className="h-2 w-2 rounded-full bg-secondary" />
                  </a>
                  <span className="hidden font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant sm:block">
                    {' Artisanal Coffee & Contemporary Dining • Sector 26, Chandigarh '}
                  </span>
                </div>
                <div className="hidden items-center gap-space-md font-label-lg text-label-lg lg:flex">
                  <a className="text-on-surface-variant transition-colors hover:text-secondary" href="#story">
                    Story
                  </a>{' '}
                  <a
                    className="text-on-surface-variant transition-colors hover:text-secondary"
                    href="#menu-section"
                  >
                    Menu
                  </a>{' '}
                  <a
                    className="text-on-surface-variant transition-colors hover:text-secondary"
                    href="#ambience"
                  >
                    Ambience
                  </a>{' '}
                  <a
                    className="text-on-surface-variant transition-colors hover:text-secondary"
                    href="#events"
                  >
                    {'Events & Offers'}
                  </a>{' '}
                  <a
                    className="text-on-surface-variant transition-colors hover:text-secondary"
                    href="#location"
                  >
                    Location
                  </a>
                </div>
                <div className="flex items-center gap-space-sm">
                  <a
                    className="inline-flex items-center gap-2 rounded-full bg-secondary px-space-md py-2.5 font-label-lg text-label-lg font-bold text-on-secondary transition-all hover:bg-primary-container hover:shadow-lg"
                    href="#booking-section"
                  >
                    <span className="material-symbols-outlined text-base">table_restaurant</span>
                    <span>Reserve Table</span>
                  </a>
                </div>
              </div>
            </nav>
            <header className="relative w-full overflow-hidden bg-surface-container-lowest" id="hero">
              <div
                className="absolute inset-0 scale-105 bg-cover bg-center opacity-40 mix-blend-luminosity"
                style={{ backgroundImage: "url('/images/restaurant-website-demo-1.jpg')" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/75 to-surface-container-lowest/80" />
              <div className="pointer-events-none absolute -top-32 right-1/4 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
              <div className="relative mx-auto flex min-h-[580px] max-w-7xl flex-col justify-center px-margin pb-24 pt-space-xl">
                <div className="flex max-w-3xl flex-col items-start space-y-space-md">
                  <div className="inline-flex items-center gap-2 rounded-full bg-surface-container-high px-space-sm py-1 font-label-sm text-label-sm font-semibold uppercase tracking-wider text-secondary">
                    <span className="material-symbols-outlined text-sm">local_cafe</span>
                    <span>{'Artisanal Roasts & Chef-Driven Dining'}</span>
                  </div>
                  <h1 className="font-display-xl text-display-xl font-bold tracking-tight text-primary">
                    {'Where Culinary Passion Meets '}
                    <span className="text-secondary">Modern Warmth.</span>
                  </h1>
                  <p className="max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
                    Experience slow-crafted pour-overs, artisanal sourdough creations, and an electric evening
                    dining atmosphere in the heart of Chandigarh.
                  </p>
                  <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
                    <a
                      className="flex items-center gap-2 rounded-full bg-secondary px-space-lg py-3 font-label-lg text-label-lg font-bold text-on-secondary shadow-lg transition-all hover:bg-primary-container"
                      href="#menu-section"
                    >
                      <span>Explore Digital Menu</span>
                      <span className="material-symbols-outlined text-base">restaurant_menu</span>
                    </a>
                    <a
                      className="flex items-center gap-2 rounded-full bg-surface-container-high px-space-lg py-3 font-label-lg text-label-lg font-medium text-on-surface transition-all hover:bg-surface-container-highest"
                      href="#booking-section"
                    >
                      <span>Book an Evening Table</span>
                      <span className="material-symbols-outlined text-base">calendar_month</span>
                    </a>
                  </div>
                  <div className="flex flex-wrap items-center gap-space-xs pt-space-md">
                    <div className="flex items-center gap-1.5 rounded-full bg-surface-container px-space-sm py-1 font-label-sm text-label-sm text-on-surface">
                      <span
                        className="material-symbols-outlined text-base text-secondary"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                      <span className="font-semibold text-primary">4.8</span>
                      <span className="text-on-surface-variant">(850+ Google Reviews)</span>
                    </div>
                    <div className="flex items-center gap-1.5 rounded-full bg-surface-container px-space-sm py-1 font-label-sm text-label-sm text-on-surface">
                      <span className="material-symbols-outlined text-base text-secondary">schedule</span>
                      <span>Open Daily: 8:00 AM – 11:30 PM</span>
                    </div>
                    <div className="flex items-center gap-1.5 rounded-full bg-surface-container px-space-sm py-1 font-label-sm text-label-sm text-on-surface">
                      <span className="material-symbols-outlined text-base text-secondary">location_on</span>
                      <span>Sector 26, Chandigarh</span>
                    </div>
                  </div>
                </div>
              </div>
            </header>
            <section className="w-full bg-surface-container-low py-space-xl" id="story">
              <div className="mx-auto max-w-7xl px-margin">
                <div className="grid grid-cols-1 items-center gap-space-lg lg:grid-cols-12">
                  <div className="flex flex-col space-y-space-md lg:col-span-5">
                    <div className="font-label-sm text-label-sm font-semibold uppercase tracking-widest text-secondary">
                      {'Our Philosophy & Roots'}
                    </div>
                    <h2 className="font-headline-lg text-headline-lg font-bold tracking-tight text-primary">
                      Crafted for Connoisseurs of Good Taste.
                    </h2>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Born in Chandigarh’s design district, The Urban Café was founded on a singular
                      conviction: exceptional coffee and sincere, chef-driven cooking create a community’s
                      heart.
                    </p>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      We roast ethically traded, single-origin Arabica beans sourced directly from shaded
                      hills of Araku Valley and Chikmagalur. Every sourdough loaf is naturally fermented for
                      36 hours, baked freshly at dawn by our resident bakers.
                    </p>
                    <div className="grid grid-cols-3 gap-space-xs pt-space-xs">
                      <div className="rounded-xl bg-surface-container p-space-sm">
                        <div className="font-headline-sm text-headline-sm font-bold text-secondary">36h</div>
                        <div className="font-label-sm text-label-sm text-on-surface-variant">
                          Wild Sourdough Fermentation
                        </div>
                      </div>
                      <div className="rounded-xl bg-surface-container p-space-sm">
                        <div className="font-headline-sm text-headline-sm font-bold text-secondary">100%</div>
                        <div className="font-label-sm text-label-sm text-on-surface-variant">
                          Single-Origin Indian Arabica
                        </div>
                      </div>
                      <div className="rounded-xl bg-surface-container p-space-sm">
                        <div className="font-headline-sm text-headline-sm font-bold text-secondary">4.8★</div>
                        <div className="font-label-sm text-label-sm text-on-surface-variant">
                          Rated in Tricity
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="relative grid grid-cols-2 gap-space-sm lg:col-span-7" id="ambience">
                    <div className="space-y-space-sm">
                      <div className="group relative h-60 overflow-hidden rounded-xl bg-surface-container shadow-md">
                        <img
                          alt="Artisanal Latte Art"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          src="/images/restaurant-website-demo-2.jpg"
                        />
                        <div className="absolute bottom-2 left-2 rounded-md bg-surface-container-lowest/80 px-space-xs py-0.5 font-label-sm text-label-sm text-on-surface backdrop-blur-sm">
                          Single-Origin Araku Roast
                        </div>
                      </div>
                      <div className="group relative h-44 overflow-hidden rounded-xl bg-surface-container shadow-md">
                        <img
                          alt="Rustic Sourdough Tartine"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          src="/images/restaurant-website-demo-3.jpg"
                        />
                        <div className="absolute bottom-2 left-2 rounded-md bg-surface-container-lowest/80 px-space-xs py-0.5 font-label-sm text-label-sm text-on-surface backdrop-blur-sm">
                          Naturally Leavened Sourdough
                        </div>
                      </div>
                    </div>
                    <div className="group relative h-[432px] overflow-hidden rounded-xl bg-surface-container shadow-md">
                      <img
                        alt="Candlelit Evening Patio"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        src="/images/restaurant-website-demo-4.jpg"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4 rounded-lg bg-surface-container-lowest/85 p-space-sm backdrop-blur-md">
                        <div className="font-title-lg text-title-lg font-bold text-primary">
                          The Verandah Courtyard
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          {'Evening candlelit seating with heated outdoor tables & acoustic lounge music.'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section className="w-full bg-surface py-space-xl" id="menu-section">
              <div className="mx-auto flex max-w-7xl flex-col space-y-space-lg px-margin">
                <div className="flex flex-col justify-between gap-space-md md:flex-row md:items-end">
                  <div>
                    <div className="font-label-sm text-label-sm font-semibold uppercase tracking-widest text-secondary">
                      Culinary Portfolio
                    </div>
                    <h2 className="font-headline-lg text-headline-lg font-bold tracking-tight text-primary">
                      The Curated Menu
                    </h2>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Crafted daily with uncompromised seasonal integrity and wild local spices.
                    </p>
                  </div>
                  <div className="relative w-full md:w-80">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-lg text-on-surface-variant">
                      search
                    </span>{' '}
                    <input
                      className="w-full rounded-full bg-surface-container py-2.5 pl-10 pr-4 font-body-sm text-body-sm text-on-surface transition-all placeholder:text-on-surface-variant/70 focus:outline-none focus:ring-2 focus:ring-secondary"
                      id="menu-search-input"
                      placeholder="Search dishes or ingredients..."
                      type="text"
                      value={menu.query}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => menu.search(e.target.value)}
                    />
                  </div>
                </div>
                <div
                  className="scrollbar-none flex items-center gap-space-xs overflow-x-auto pb-2"
                  id="category-tabs"
                  role="tablist"
                >
                  <button
                    data-category="all"
                    role="tab"
                    type="button"
                    className={clsx(
                      'menu-tab-btn whitespace-nowrap rounded-full px-space-md py-2 font-label-lg text-label-lg transition-all',
                      menu.category === 'all'
                        ? 'bg-secondary font-bold text-on-secondary'
                        : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface',
                    )}
                    onClick={() => menu.filter('all')}
                    aria-selected={menu.category === 'all'}
                  >
                    All Items
                  </button>
                  <button
                    data-category="coffee"
                    role="tab"
                    type="button"
                    className={clsx(
                      'menu-tab-btn whitespace-nowrap rounded-full px-space-md py-2 font-label-lg text-label-lg transition-all',
                      menu.category === 'coffee'
                        ? 'bg-secondary font-bold text-on-secondary'
                        : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface',
                    )}
                    onClick={() => menu.filter('coffee')}
                    aria-selected={menu.category === 'coffee'}
                  >
                    Artisanal Coffee
                  </button>
                  <button
                    data-category="plates"
                    role="tab"
                    type="button"
                    className={clsx(
                      'menu-tab-btn whitespace-nowrap rounded-full px-space-md py-2 font-label-lg text-label-lg transition-all',
                      menu.category === 'plates'
                        ? 'bg-secondary font-bold text-on-secondary'
                        : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface',
                    )}
                    onClick={() => menu.filter('plates')}
                    aria-selected={menu.category === 'plates'}
                  >
                    Small Plates
                  </button>
                  <button
                    data-category="sourdough"
                    role="tab"
                    type="button"
                    className={clsx(
                      'menu-tab-btn whitespace-nowrap rounded-full px-space-md py-2 font-label-lg text-label-lg transition-all',
                      menu.category === 'sourdough'
                        ? 'bg-secondary font-bold text-on-secondary'
                        : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface',
                    )}
                    onClick={() => menu.filter('sourdough')}
                    aria-selected={menu.category === 'sourdough'}
                  >
                    {'Sourdough & Mains'}
                  </button>
                  <button
                    data-category="desserts"
                    role="tab"
                    type="button"
                    className={clsx(
                      'menu-tab-btn whitespace-nowrap rounded-full px-space-md py-2 font-label-lg text-label-lg transition-all',
                      menu.category === 'desserts'
                        ? 'bg-secondary font-bold text-on-secondary'
                        : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface',
                    )}
                    onClick={() => menu.filter('desserts')}
                    aria-selected={menu.category === 'desserts'}
                  >
                    Artisan Desserts
                  </button>
                  <button
                    data-category="mocktails"
                    role="tab"
                    type="button"
                    className={clsx(
                      'menu-tab-btn whitespace-nowrap rounded-full px-space-md py-2 font-label-lg text-label-lg transition-all',
                      menu.category === 'mocktails'
                        ? 'bg-secondary font-bold text-on-secondary'
                        : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface',
                    )}
                    onClick={() => menu.filter('mocktails')}
                    aria-selected={menu.category === 'mocktails'}
                  >
                    Handcrafted Mocktails
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-space-md md:grid-cols-2 lg:grid-cols-3" id="menu-grid">
                  <article
                    data-category="coffee"
                    data-desc="Single-origin Araku Valley cold brew, artisanal tonic, orange peel"
                    data-title="Cold Brew Tonic"
                    className={clsx(
                      'menu-item-card group flex flex-col overflow-hidden rounded-2xl bg-surface-container transition-all duration-300 hover:shadow-xl',
                      menu.isVisible('Cold Brew Tonic') ? '' : 'hidden',
                    )}
                  >
                    <div className="relative h-48 w-full overflow-hidden bg-surface-container-high">
                      <img
                        alt="Cold Brew Tonic"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        src="/images/restaurant-website-demo-5.jpg"
                      />
                      <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-surface-container-lowest/90 px-2.5 py-1 backdrop-blur-sm">
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />
                        <span className="font-label-sm text-label-sm font-medium text-on-surface">VEG</span>
                      </div>
                      <div className="absolute bottom-3 right-3 rounded-full bg-secondary px-3 py-1 font-label-lg text-label-lg font-bold text-on-secondary">
                        ₹240
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col justify-between space-y-space-sm p-space-md">
                      <div>
                        <h3 className="font-title-lg text-title-lg font-bold text-primary">
                          Cold Brew Tonic
                        </h3>
                        <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
                          Single-origin Araku Valley cold brew, artisanal tonic water, expressed Valencia
                          orange peel.
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-space-xs">
                        <span className="font-label-sm text-label-sm text-secondary">Slow Steeped 18h</span>
                        <button
                          className="inline-flex items-center gap-1.5 rounded-full bg-surface-container-high px-space-sm py-1.5 font-label-sm text-label-sm text-on-surface transition-colors hover:bg-secondary hover:text-on-secondary"
                          type="button"
                          onClick={() => showToast('Added "Cold Brew Tonic" (₹240) to simulated bill!', 2600)}
                        >
                          <span className="material-symbols-outlined text-base">add_circle</span>
                          <span>Add to Order</span>
                        </button>
                      </div>
                    </div>
                  </article>
                  <article
                    data-category="plates"
                    data-desc="Wild forest mushrooms, black truffle oil, whipped ricotta, toasted sourdough"
                    data-title="Truffle Mushroom Bruschetta"
                    className={clsx(
                      'menu-item-card group flex flex-col overflow-hidden rounded-2xl bg-surface-container transition-all duration-300 hover:shadow-xl',
                      menu.isVisible('Truffle Mushroom Bruschetta') ? '' : 'hidden',
                    )}
                  >
                    <div className="relative h-48 w-full overflow-hidden bg-surface-container-high">
                      <img
                        alt="Truffle Mushroom Bruschetta"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        src="/images/restaurant-website-demo-6.jpg"
                      />
                      <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-surface-container-lowest/90 px-2.5 py-1 backdrop-blur-sm">
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />
                        <span className="font-label-sm text-label-sm font-medium text-on-surface">VEG</span>
                      </div>
                      <div className="absolute bottom-3 right-3 rounded-full bg-secondary px-3 py-1 font-label-lg text-label-lg font-bold text-on-secondary">
                        ₹380
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col justify-between space-y-space-sm p-space-md">
                      <div>
                        <h3 className="font-title-lg text-title-lg font-bold text-primary">
                          Truffle Mushroom Bruschetta
                        </h3>
                        <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
                          Wild forest mushrooms, Umbrian black truffle oil, house whipped ricotta, garlic
                          rubbed sourdough.
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-space-xs">
                        <span className="font-label-sm text-label-sm text-secondary">Chef Recommends</span>
                        <button
                          className="inline-flex items-center gap-1.5 rounded-full bg-surface-container-high px-space-sm py-1.5 font-label-sm text-label-sm text-on-surface transition-colors hover:bg-secondary hover:text-on-secondary"
                          type="button"
                          onClick={() =>
                            showToast('Added "Truffle Mushroom Bruschetta" (₹380) to simulated bill!', 2600)
                          }
                        >
                          <span className="material-symbols-outlined text-base">add_circle</span>
                          <span>Add to Order</span>
                        </button>
                      </div>
                    </div>
                  </article>
                  <article
                    data-category="sourdough"
                    data-desc="Charred chicken breast, house basil pesto, bocconcini, sun-dried tomatoes"
                    data-title={'Smoked Chicken & Pesto Panini'}
                    className={clsx(
                      'menu-item-card group flex flex-col overflow-hidden rounded-2xl bg-surface-container transition-all duration-300 hover:shadow-xl',
                      menu.isVisible('Smoked Chicken & Pesto Panini') ? '' : 'hidden',
                    )}
                  >
                    <div className="relative h-48 w-full overflow-hidden bg-surface-container-high">
                      <img
                        alt={'Smoked Chicken & Pesto Panini'}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        src="/images/restaurant-website-demo-7.jpg"
                      />
                      <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-surface-container-lowest/90 px-2.5 py-1 backdrop-blur-sm">
                        <span className="h-2 w-2 rounded-full bg-red-400" />
                        <span className="font-label-sm text-label-sm font-medium text-on-surface">
                          NON-VEG
                        </span>
                      </div>
                      <div className="absolute bottom-3 right-3 rounded-full bg-secondary px-3 py-1 font-label-lg text-label-lg font-bold text-on-secondary">
                        ₹420
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col justify-between space-y-space-sm p-space-md">
                      <div>
                        <h3 className="font-title-lg text-title-lg font-bold text-primary">
                          {'Smoked Chicken & Pesto Panini'}
                        </h3>
                        <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
                          Charred chicken breast, pine-nut basil pesto, molten bocconcini, sun-dried tomatoes
                          on crusty ciabatta.
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-space-xs">
                        <span className="font-label-sm text-label-sm text-secondary">Woodfire Grilled</span>
                        <button
                          className="inline-flex items-center gap-1.5 rounded-full bg-surface-container-high px-space-sm py-1.5 font-label-sm text-label-sm text-on-surface transition-colors hover:bg-secondary hover:text-on-secondary"
                          type="button"
                          onClick={() =>
                            showToast('Added "Smoked Chicken & Pesto Panini" (₹420) to simulated bill!', 2600)
                          }
                        >
                          <span className="material-symbols-outlined text-base">add_circle</span>
                          <span>Add to Order</span>
                        </button>
                      </div>
                    </div>
                  </article>
                  <article
                    data-category="coffee"
                    data-desc="Turmeric, cinnamon, organic honey, velvety oat milk"
                    data-title="Spiced Golden Milk Latte"
                    className={clsx(
                      'menu-item-card group flex flex-col overflow-hidden rounded-2xl bg-surface-container transition-all duration-300 hover:shadow-xl',
                      menu.isVisible('Spiced Golden Milk Latte') ? '' : 'hidden',
                    )}
                  >
                    <div className="relative h-48 w-full overflow-hidden bg-surface-container-high">
                      <img
                        alt="Spiced Golden Milk Latte"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        src="/images/restaurant-website-demo-8.jpg"
                      />
                      <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-surface-container-lowest/90 px-2.5 py-1 backdrop-blur-sm">
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />
                        <span className="font-label-sm text-label-sm font-medium text-on-surface">VEG</span>
                      </div>
                      <div className="absolute bottom-3 right-3 rounded-full bg-secondary px-3 py-1 font-label-lg text-label-lg font-bold text-on-secondary">
                        ₹220
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col justify-between space-y-space-sm p-space-md">
                      <div>
                        <h3 className="font-title-lg text-title-lg font-bold text-primary">
                          Spiced Golden Milk Latte
                        </h3>
                        <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
                          Lakadong turmeric, Ceylon cinnamon, organic wild honey, and velvety steamed oat
                          milk.
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-space-xs">
                        <span className="font-label-sm text-label-sm text-secondary">Caffeine Free</span>
                        <button
                          className="inline-flex items-center gap-1.5 rounded-full bg-surface-container-high px-space-sm py-1.5 font-label-sm text-label-sm text-on-surface transition-colors hover:bg-secondary hover:text-on-secondary"
                          type="button"
                          onClick={() =>
                            showToast('Added "Spiced Golden Milk Latte" (₹220) to simulated bill!', 2600)
                          }
                        >
                          <span className="material-symbols-outlined text-base">add_circle</span>
                          <span>Add to Order</span>
                        </button>
                      </div>
                    </div>
                  </article>
                  <article
                    data-category="desserts"
                    data-desc="Caramelised crust, silky creamy centre, raspberry coulis"
                    data-title="Burnt Basque Cheesecake"
                    className={clsx(
                      'menu-item-card group flex flex-col overflow-hidden rounded-2xl bg-surface-container transition-all duration-300 hover:shadow-xl',
                      menu.isVisible('Burnt Basque Cheesecake') ? '' : 'hidden',
                    )}
                  >
                    <div className="relative h-48 w-full overflow-hidden bg-surface-container-high">
                      <img
                        alt="Burnt Basque Cheesecake"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        src="/images/restaurant-website-demo-9.jpg"
                      />
                      <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-surface-container-lowest/90 px-2.5 py-1 backdrop-blur-sm">
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />
                        <span className="font-label-sm text-label-sm font-medium text-on-surface">VEG</span>
                      </div>
                      <div className="absolute bottom-3 right-3 rounded-full bg-secondary px-3 py-1 font-label-lg text-label-lg font-bold text-on-secondary">
                        ₹340
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col justify-between space-y-space-sm p-space-md">
                      <div>
                        <h3 className="font-title-lg text-title-lg font-bold text-primary">
                          Burnt Basque Cheesecake
                        </h3>
                        <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
                          Caramelised dark crust with an ultra-silky runny centre, tart wild raspberry coulis.
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-space-xs">
                        <span className="font-label-sm text-label-sm text-secondary">House Signature</span>
                        <button
                          className="inline-flex items-center gap-1.5 rounded-full bg-surface-container-high px-space-sm py-1.5 font-label-sm text-label-sm text-on-surface transition-colors hover:bg-secondary hover:text-on-secondary"
                          type="button"
                          onClick={() =>
                            showToast('Added "Burnt Basque Cheesecake" (₹340) to simulated bill!', 2600)
                          }
                        >
                          <span className="material-symbols-outlined text-base">add_circle</span>
                          <span>Add to Order</span>
                        </button>
                      </div>
                    </div>
                  </article>
                  <article
                    data-category="mocktails"
                    data-desc="Cold-pressed grapefruit, charred rosemary sprig, sparkling water"
                    data-title="Smoked Citrus Rosemary Fizz"
                    className={clsx(
                      'menu-item-card group flex flex-col overflow-hidden rounded-2xl bg-surface-container transition-all duration-300 hover:shadow-xl',
                      menu.isVisible('Smoked Citrus Rosemary Fizz') ? '' : 'hidden',
                    )}
                  >
                    <div className="relative h-48 w-full overflow-hidden bg-surface-container-high">
                      <img
                        alt="Smoked Citrus Rosemary Fizz"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        src="/images/restaurant-website-demo-10.jpg"
                      />
                      <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-surface-container-lowest/90 px-2.5 py-1 backdrop-blur-sm">
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />
                        <span className="font-label-sm text-label-sm font-medium text-on-surface">VEG</span>
                      </div>
                      <div className="absolute bottom-3 right-3 rounded-full bg-secondary px-3 py-1 font-label-lg text-label-lg font-bold text-on-secondary">
                        ₹260
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col justify-between space-y-space-sm p-space-md">
                      <div>
                        <h3 className="font-title-lg text-title-lg font-bold text-primary">
                          Smoked Citrus Rosemary Fizz
                        </h3>
                        <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
                          Cold-pressed pink grapefruit, torch-charred rosemary, Himalayan pink salt edge,
                          sparkling spring water.
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-space-xs">
                        <span className="font-label-sm text-label-sm text-secondary">Aromatic Mocktail</span>
                        <button
                          className="inline-flex items-center gap-1.5 rounded-full bg-surface-container-high px-space-sm py-1.5 font-label-sm text-label-sm text-on-surface transition-colors hover:bg-secondary hover:text-on-secondary"
                          type="button"
                          onClick={() =>
                            showToast('Added "Smoked Citrus Rosemary Fizz" (₹260) to simulated bill!', 2600)
                          }
                        >
                          <span className="material-symbols-outlined text-base">add_circle</span>
                          <span>Add to Order</span>
                        </button>
                      </div>
                    </div>
                  </article>
                </div>
                <div
                  id="no-search-results"
                  className={clsx(
                    'flex-col items-center justify-center space-y-space-xs py-space-xl text-center',
                    menu.visibleCount === 0 ? 'flex' : 'hidden',
                  )}
                >
                  <span className="material-symbols-outlined text-4xl text-on-surface-variant">
                    search_off
                  </span>
                  <div className="font-title-lg text-title-lg text-on-surface">
                    No matching menu items found
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Try searching for coffee, cheesecake, bruschetta, or truffle.
                  </p>
                  <button
                    className="mt-2 rounded-full bg-surface-container-high px-space-md py-1.5 font-label-sm text-label-sm text-on-surface transition-colors hover:bg-secondary hover:text-on-secondary"
                    type="button"
                    onClick={menu.clear}
                  >
                    Clear Search Filter
                  </button>
                </div>
                <div
                  id="demo-order-toast"
                  className={clsx(
                    'fixed bottom-24 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-secondary px-space-md py-2.5 font-label-lg text-label-lg font-bold text-on-secondary shadow-2xl transition-all duration-300',
                    toast ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0',
                  )}
                  role={'status'}
                >
                  <span className="material-symbols-outlined text-base">check_circle</span>
                  <span id="toast-message">{lastToast || 'Item added to simulated table order'}</span>
                </div>
              </div>
            </section>
            <section className="w-full bg-surface-container-low py-space-xl" id="events">
              <div className="mx-auto max-w-7xl space-y-space-lg px-margin">
                <div className="flex flex-col justify-between gap-space-sm md:flex-row md:items-end">
                  <div>
                    <div className="font-label-sm text-label-sm font-semibold uppercase tracking-widest text-secondary">
                      {'Culture & Gatherings'}
                    </div>
                    <h2 className="font-headline-lg text-headline-lg font-bold tracking-tight text-primary">
                      Weekly Experiences
                    </h2>
                  </div>
                  <p className="max-w-md font-body-sm text-body-sm text-on-surface-variant">
                    Beyond food, we curate acoustic sessions and barista masterclasses designed for
                    Chandigarh’s creative community.
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-space-lg md:grid-cols-2">
                  <div className="group relative flex flex-col justify-between space-y-space-md overflow-hidden rounded-2xl bg-surface-container p-space-lg">
                    <div className="pointer-events-none absolute -bottom-8 -right-8 h-40 w-40 rounded-full bg-secondary/10 blur-2xl transition-all group-hover:bg-secondary/20" />
                    <div className="relative z-10 space-y-space-xs">
                      <div className="flex items-center justify-between">
                        <span className="rounded bg-surface-container-high px-space-xs py-0.5 font-label-sm text-label-sm font-semibold uppercase tracking-wider text-secondary">
                          {' Every Friday Night '}
                        </span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          8:00 PM Onwards
                        </span>
                      </div>
                      <h3 className="pt-1 font-headline-sm text-headline-sm font-bold text-primary">
                        Acoustic Jazz Fridays
                      </h3>
                      <p className="font-body-md text-body-md text-on-surface-variant">
                        Slow saxophone rhythms, warm candlelight, and handcrafted espresso martinis. Featuring
                        live sets from premier local independent jazz duos.
                      </p>
                    </div>
                    <div className="relative z-10 flex items-center justify-between pt-space-xs">
                      <span className="font-label-sm text-label-sm text-on-surface">
                        Entry: Complimentary for dining patrons
                      </span>
                      <a
                        className="inline-flex items-center gap-1 font-label-lg text-label-lg text-secondary hover:underline"
                        href="#booking-section"
                      >
                        <span>Reserve Friday Table</span>
                        <span className="material-symbols-outlined text-base">arrow_forward</span>
                      </a>
                    </div>
                  </div>
                  <div className="group relative flex flex-col justify-between space-y-space-md overflow-hidden rounded-2xl bg-surface-container p-space-lg">
                    <div className="pointer-events-none absolute -bottom-8 -right-8 h-40 w-40 rounded-full bg-secondary/10 blur-2xl transition-all group-hover:bg-secondary/20" />
                    <div className="relative z-10 space-y-space-xs">
                      <div className="flex items-center justify-between">
                        <span className="rounded bg-surface-container-high px-space-xs py-0.5 font-label-sm text-label-sm font-semibold uppercase tracking-wider text-secondary">
                          {' Every Sunday Morning '}
                        </span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          10:30 AM – 12:00 PM
                        </span>
                      </div>
                      <h3 className="pt-1 font-headline-sm text-headline-sm font-bold text-primary">
                        Sunday Pour-over Tasting Sessions
                      </h3>
                      <p className="font-body-md text-body-md text-on-surface-variant">
                        Explore altitude cupping, origin notes, and pour-over physics. Guided directly by Head
                        Roaster Raghav with curated single-estate beans.
                      </p>
                    </div>
                    <div className="relative z-10 flex items-center justify-between pt-space-xs">
                      <span className="font-label-sm text-label-sm text-on-surface">
                        Small Batch (Max 12 seats)
                      </span>
                      <a
                        className="inline-flex items-center gap-1 font-label-lg text-label-lg text-secondary hover:underline"
                        href="#booking-section"
                      >
                        <span>Book Workshop Seat</span>
                        <span className="material-symbols-outlined text-base">arrow_forward</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section className="relative w-full overflow-hidden bg-surface py-space-xl" id="booking-section">
              <div className="mx-auto max-w-4xl px-margin">
                <div className="relative rounded-3xl bg-surface-container p-space-lg shadow-2xl sm:p-space-xl">
                  <div className="mx-auto mb-space-lg max-w-xl space-y-space-xs text-center">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-surface-container-high px-3 py-1 font-label-sm text-label-sm font-semibold uppercase tracking-wider text-secondary">
                      <span className="material-symbols-outlined text-sm">event_seat</span>
                      <span>Interactive Booking Demo</span>
                    </div>
                    <h2 className="font-headline-lg text-headline-lg font-bold tracking-tight text-primary">
                      Reserve Your Experience
                    </h2>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Whether an intimate pour-over morning or a lively Friday dinner, we ensure your table is
                      prepared with care.
                    </p>
                  </div>
                  <form className="space-y-space-md" id="reservation-form" ref={formRef} onSubmit={reserve}>
                    <div className="grid grid-cols-1 gap-space-md sm:grid-cols-2">
                      <div className="space-y-1">
                        <label
                          className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface"
                          htmlFor="guest-name"
                        >
                          Full Name *
                        </label>{' '}
                        <input
                          className="w-full rounded-xl bg-surface-container-high px-4 py-3 font-body-md text-body-md text-on-surface transition-all placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-secondary"
                          id="guest-name"
                          placeholder="e.g. Kabir Mehra"
                          required
                          type="text"
                        />
                      </div>
                      <div className="space-y-1">
                        <label
                          className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface"
                          htmlFor="guest-phone"
                        >
                          Phone Number *
                        </label>
                        <div className="flex items-center">
                          <span className="rounded-l-xl border-r border-surface-container bg-surface-container-highest px-3 py-3 font-label-sm text-label-sm text-on-surface">
                            {' +91 '}
                          </span>
                          <input
                            className="w-full rounded-r-xl bg-surface-container-high px-4 py-3 font-body-md text-body-md text-on-surface transition-all placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-secondary"
                            id="guest-phone"
                            pattern="[0-9]{10}"
                            placeholder="98765 43210"
                            required
                            type="tel"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface">
                        Number of Guests
                      </label>
                      <div className="grid grid-cols-4 gap-space-xs" role="radiogroup">
                        <button
                          type="button"
                          className={clsx(
                            'guest-pill-btn font-label-md text-label-md rounded-xl py-2.5 text-center transition-all',
                            guests === '1-2 Guests'
                              ? 'bg-secondary font-bold text-on-secondary'
                              : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface',
                          )}
                          onClick={() => setGuests('1-2 Guests')}
                        >
                          1–2
                        </button>
                        <button
                          type="button"
                          className={clsx(
                            'guest-pill-btn font-label-md text-label-md rounded-xl py-2.5 text-center transition-all',
                            guests === '3-4 Guests'
                              ? 'bg-secondary font-bold text-on-secondary'
                              : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface',
                          )}
                          onClick={() => setGuests('3-4 Guests')}
                        >
                          3–4
                        </button>
                        <button
                          type="button"
                          className={clsx(
                            'guest-pill-btn font-label-md text-label-md rounded-xl py-2.5 text-center transition-all',
                            guests === '5-8 Guests'
                              ? 'bg-secondary font-bold text-on-secondary'
                              : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface',
                          )}
                          onClick={() => setGuests('5-8 Guests')}
                        >
                          5–8
                        </button>
                        <button
                          type="button"
                          className={clsx(
                            'guest-pill-btn font-label-md text-label-md rounded-xl py-2.5 text-center transition-all',
                            guests === '8+ Large Party'
                              ? 'bg-secondary font-bold text-on-secondary'
                              : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface',
                          )}
                          onClick={() => setGuests('8+ Large Party')}
                        >
                          8+ Party
                        </button>
                      </div>
                      <input id="selected-guests-input" type="hidden" value={guests} readOnly={true} />
                    </div>
                    <div className="grid grid-cols-1 gap-space-md sm:grid-cols-2">
                      <div className="space-y-1">
                        <label
                          className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface"
                          htmlFor="reservation-date"
                        >
                          Reservation Date *
                        </label>{' '}
                        <input
                          className="w-full rounded-xl bg-surface-container-high px-4 py-3 font-body-md text-body-md text-on-surface transition-all focus:outline-none focus:ring-2 focus:ring-secondary"
                          id="reservation-date"
                          required
                          type="date"
                          value={date}
                          min={today}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDate(e.target.value)}
                        />
                      </div>
                      <div className="space-y-1">
                        <label
                          className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface"
                          htmlFor="reservation-slot"
                        >
                          Preferred Time Slot *
                        </label>
                        <select
                          className="w-full rounded-xl bg-surface-container-high px-4 py-3 font-body-md text-body-md text-on-surface transition-all focus:outline-none focus:ring-2 focus:ring-secondary"
                          id="reservation-slot"
                          required
                          defaultValue="Evening Dining (7:30 PM)"
                        >
                          <option value="Morning Coffee (9:30 AM)">Morning Coffee (9:30 AM)</option>
                          <option value="Lunch Service (1:00 PM)">Lunch Service (1:00 PM)</option>
                          <option value="Sunset Pour-Over (5:30 PM)">Sunset Pour-Over (5:30 PM)</option>
                          <option value="Evening Dining (7:30 PM)">Evening Dining (7:30 PM)</option>
                          <option value="Late Dinner (9:00 PM)">Late Dinner (9:00 PM)</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label
                        className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface"
                        htmlFor="reservation-notes"
                      >
                        Special Requests / Seating Preference
                      </label>{' '}
                      <textarea
                        className="w-full resize-none rounded-xl bg-surface-container-high px-4 py-3 font-body-md text-body-md text-on-surface transition-all placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-secondary"
                        id="reservation-notes"
                        placeholder="e.g. Quiet corner table for anniversary, outdoor patio preference, high chair needed..."
                        rows={2}
                      />
                    </div>
                    <div className="pt-space-xs">
                      <button
                        className="flex w-full items-center justify-center gap-2 rounded-full bg-secondary py-4 font-label-lg text-label-lg font-bold text-on-secondary shadow-xl transition-all hover:bg-primary-container"
                        type="submit"
                      >
                        <span className="material-symbols-outlined text-lg">check_circle</span>
                        <span>Request Table Reservation</span>
                      </button>
                      <p className="mt-2 text-center font-label-sm text-label-sm text-on-surface-variant">
                        ⚡ Client Showcase Demo: Instantly triggers a simulated booking workflow confirmation.
                      </p>
                    </div>
                  </form>
                </div>
              </div>
            </section>
            <footer className="w-full bg-surface-container-lowest py-space-xl" id="location">
              <div className="mx-auto max-w-7xl space-y-space-lg px-margin">
                <div className="grid grid-cols-1 gap-space-lg md:grid-cols-3">
                  <div className="space-y-space-xs">
                    <div className="font-title-lg text-title-lg font-bold text-primary">THE URBAN CAFÉ</div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {
                        "An artisan roastery & modern dining sanctuary nestled in Chandigarh's premier culinary avenue."
                      }
                    </p>
                    <div className="flex items-center gap-space-xs pt-space-xs">
                      <span className="rounded-full bg-surface-container px-space-xs py-0.5 font-label-sm text-label-sm text-on-surface">
                        Valet Available
                      </span>
                      <span className="rounded-full bg-surface-container px-space-xs py-0.5 font-label-sm text-label-sm text-on-surface">
                        Pet Friendly Patio
                      </span>
                      <span className="rounded-full bg-surface-container px-space-xs py-0.5 font-label-sm text-label-sm text-on-surface">
                        High-Speed Wi-Fi
                      </span>
                    </div>
                  </div>
                  <div className="space-y-space-xs">
                    <div className="font-label-lg text-label-lg font-semibold text-primary">
                      {'Address & Hours'}
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      SCO 42–43, Inner Market, Sector 26,
                      <br />
                      Madhya Marg, Chandigarh, 160019
                    </p>
                    <p className="pt-1 font-body-sm text-body-sm text-secondary">
                      Mon – Sun: 8:00 AM – 11:30 PM
                      <br />
                      Kitchen Closes: 11:00 PM
                    </p>
                  </div>
                  <div className="space-y-space-xs">
                    <div className="font-label-lg text-label-lg font-semibold text-primary">
                      Direct Enquiries
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Direct Line: +91 172 498 7654
                      <br />
                      Host Desk WhatsApp: +91 98765 43210
                      <br />
                      reservations@theurbancafechd.demo
                    </p>
                    <div className="pt-2">
                      <a
                        className="inline-flex items-center gap-1 font-label-sm text-label-sm text-secondary hover:underline"
                        href="#menu-section"
                      >
                        <span>View All 28 Menu Specialities</span>
                        <span className="material-symbols-outlined text-sm">arrow_forward</span>
                      </a>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-center justify-between gap-space-sm pt-space-md font-label-sm text-label-sm text-on-surface-variant sm:flex-row">
                  <div>
                    {'Designed & Engineered by '}
                    <Link to="/" className="font-bold text-secondary hover:underline">
                      Grow With US.
                    </Link>
                    {' — Digital Partner for Ambitious Hospitality Brands.'}
                  </div>
                  <div className="flex items-center gap-space-md">
                    <Link to="/services" className="transition-colors hover:text-on-surface">
                      Restaurant Web Tech
                    </Link>
                    <Link to="/demos/qr-ordering" className="transition-colors hover:text-on-surface">
                      QR Table Tech
                    </Link>
                    <Link to="/contact" className="transition-colors hover:text-on-surface">
                      Build My Site
                    </Link>
                  </div>
                </div>
              </div>
            </footer>
            <aside aria-label="Quick Chat" className="fixed bottom-6 right-6 z-40">
              <button
                className="flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 font-label-lg text-label-lg font-bold text-black shadow-2xl transition-all hover:scale-105 active:scale-95"
                type="button"
                onClick={() => showToast('Simulated WhatsApp Host desk opened (+91 98765 43210)', 3000)}
              >
                <span className="material-symbols-outlined text-xl">chat</span>
                <span className="hidden sm:inline">WhatsApp Concierge</span>
              </button>
            </aside>
          </div>
        </div>
        <dialog
          className="fixed inset-0 z-50 m-auto bg-transparent p-0 backdrop:bg-black/80 backdrop:backdrop-blur-sm"
          id="reservation-modal"
          ref={modalRef}
        >
          <div className="mx-4 w-full max-w-md rounded-3xl border-none bg-surface-container p-space-lg text-on-surface shadow-2xl">
            <div className="flex items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/15 text-secondary">
                <span className="material-symbols-outlined text-3xl">task_alt</span>
              </div>
              <button
                className="rounded-full p-1 text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-on-surface"
                type="button"
                onClick={() => modalRef.current?.close()}
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="mt-space-md space-y-space-xs">
              <span className="font-label-sm text-label-sm font-semibold uppercase text-secondary">
                Table Reservation Confirmed
              </span>
              <h3 className="font-headline-sm text-headline-sm font-bold text-primary">
                We Look Forward to Welcoming You!
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Your booking request has been successfully processed in our simulated host management
                register.
              </p>
            </div>
            <div className="mt-space-md space-y-2 rounded-xl bg-surface-container-high p-space-sm font-body-sm text-body-sm">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Booking ID:</span>
                <span className="font-mono font-bold text-primary" id="modal-booking-id">
                  {booking?.id}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Guest Name:</span>
                <span className="font-semibold text-on-surface" id="modal-guest-name">
                  {booking?.name}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Party Size:</span>
                <span className="font-semibold text-on-surface" id="modal-guest-count">
                  {booking?.guests}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">{'Date & Slot:'}</span>
                <span className="font-semibold text-secondary" id="modal-slot">
                  {booking?.slot}
                </span>
              </div>
            </div>
            <div className="mt-space-sm rounded-lg bg-surface-container-lowest p-space-xs text-center">
              <p className="font-label-sm text-label-sm text-on-surface-variant">
                {'⚡ '}
                <strong>Simulated Demo Feedback:</strong>
                {
                  ' No actual reservation sent. Grow With US. builds customized WhatsApp & SMS confirmation engines for live restaurants.'
                }
              </p>
            </div>
            <div className="mt-space-md flex gap-space-xs">
              <button
                className="w-full rounded-full bg-secondary py-3 font-label-lg text-label-lg font-bold text-on-secondary transition-all hover:bg-primary-container"
                type="button"
                onClick={() => modalRef.current?.close()}
              >
                Awesome, Got It
              </button>
            </div>
          </div>
        </dialog>
        <script>
          {
            " // Set default date to today for convenience (function initDate() { const dateInput = document.getElementById('reservation-date'); if (dateInput) { const today = new Date().toISOString().split('T')[0]; dateInput.value = today; dateInput.min = today; } })(); // Device Viewport Simulation Switcher function setDeviceView(mode) { const shell = document.getElementById('demo-viewport-shell'); const cafe = document.getElementById('cafe-root'); const btnDesktop = document.getElementById('btn-view-desktop'); const btnTablet = document.getElementById('btn-view-tablet'); const btnMobile = document.getElementById('btn-view-mobile'); // Reset button styles [btnDesktop, btnTablet, btnMobile].forEach(btn => { btn.classList.remove('bg-secondary', 'text-on-secondary', 'font-semibold'); btn.classList.add('text-on-surface-variant'); btn.setAttribute('aria-checked', 'false'); }); if (mode === 'desktop') { shell.className = 'w-full transition-all duration-300 mx-auto flex flex-col items-center'; cafe.style.maxWidth = '100%'; btnDesktop.classList.add('bg-secondary', 'text-on-secondary', 'font-semibold'); btnDesktop.classList.remove('text-on-surface-variant'); btnDesktop.setAttribute('aria-checked', 'true'); } else if (mode === 'tablet') { shell.className = 'w-full transition-all duration-300 py-6 bg-surface-container-lowest flex flex-col items-center'; cafe.style.maxWidth = '768px'; cafe.classList.add('shadow-2xl', 'rounded-2xl', 'overflow-hidden'); btnTablet.classList.add('bg-secondary', 'text-on-secondary', 'font-semibold'); btnTablet.classList.remove('text-on-surface-variant'); btnTablet.setAttribute('aria-checked', 'true'); } else if (mode === 'mobile') { shell.className = 'w-full transition-all duration-300 py-6 bg-surface-container-lowest flex flex-col items-center'; cafe.style.maxWidth = '414px'; cafe.classList.add('shadow-2xl', 'rounded-3xl', 'overflow-hidden'); btnMobile.classList.add('bg-secondary', 'text-on-secondary', 'font-semibold'); btnMobile.classList.remove('text-on-surface-variant'); btnMobile.setAttribute('aria-checked', 'true'); } } // Category Filter Handler function filterMenu(category) { const buttons = document.querySelectorAll('.menu-tab-btn'); buttons.forEach(btn => { if (btn.getAttribute('data-category') === category) { btn.className = 'menu-tab-btn px-space-md py-2 rounded-full font-label-lg text-label-lg transition-all bg-secondary text-on-secondary font-bold whitespace-nowrap'; btn.setAttribute('aria-selected', 'true'); } else { btn.className = 'menu-tab-btn px-space-md py-2 rounded-full font-label-lg text-label-lg transition-all bg-surface-container text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high whitespace-nowrap'; btn.setAttribute('aria-selected', 'false'); } }); const cards = document.querySelectorAll('.menu-item-card'); let visibleCount = 0; cards.forEach(card => { const itemCat = card.getAttribute('data-category'); if (category === 'all' || itemCat === category) { card.classList.remove('hidden'); visibleCount++; } else { card.classList.add('hidden'); } }); const noResults = document.getElementById('no-search-results'); if (visibleCount === 0) { noResults.classList.remove('hidden'); noResults.classList.add('flex'); } else { noResults.classList.add('hidden'); noResults.classList.remove('flex'); } } // Search filter across titles & descriptions function handleMenuSearch() { const query = document.getElementById('menu-search-input').value.toLowerCase().trim(); const cards = document.querySelectorAll('.menu-item-card'); let visibleCount = 0; cards.forEach(card => { const title = (card.getAttribute('data-title') || '').toLowerCase(); const desc = (card.getAttribute('data-desc') || '').toLowerCase(); if (title.includes(query) || desc.includes(query)) { card.classList.remove('hidden'); visibleCount++; } else { card.classList.add('hidden'); } }); const noResults = document.getElementById('no-search-results'); if (visibleCount === 0) { noResults.classList.remove('hidden'); noResults.classList.add('flex'); } else { noResults.classList.add('hidden'); noResults.classList.remove('flex'); } } function clearMenuSearch() { document.getElementById('menu-search-input').value = ''; filterMenu('all'); } // Add to Simulated Order Toast Feedback function addToSimulatedOrder(itemName, price) { const toast = document.getElementById('demo-order-toast'); const msg = document.getElementById('toast-message'); msg.textContent = `Added \"${itemName}\" (₹${price}) to simulated bill!`; toast.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none'); toast.classList.add('opacity-100', 'translate-y-0'); setTimeout(() => { toast.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none'); toast.classList.remove('opacity-100', 'translate-y-0'); }, 2600); } // Guest Count Selector in Reservation Form function selectGuests(btn, val) { document.querySelectorAll('.guest-pill-btn').forEach(b => { b.className = 'guest-pill-btn py-2.5 rounded-xl font-label-md text-label-md bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-all text-center'; }); btn.className = 'guest-pill-btn py-2.5 rounded-xl font-label-md text-label-md bg-secondary text-on-secondary font-bold transition-all text-center'; document.getElementById('selected-guests-input').value = val; } // Handle Reservation Form Submission & Display Modal function handleReservationSubmit(e) { e.preventDefault(); const name = document.getElementById('guest-name').value || 'Guest'; const guests = document.getElementById('selected-guests-input').value; const date = document.getElementById('reservation-date').value; const slot = document.getElementById('reservation-slot').value; const randomID = 'TUC-' + Math.floor(1000 + Math.random() * 9000); document.getElementById('modal-booking-id').textContent = randomID; document.getElementById('modal-guest-name').textContent = name; document.getElementById('modal-guest-count').textContent = guests; document.getElementById('modal-slot').textContent = `${date}, ${slot}`; const modal = document.getElementById('reservation-modal'); modal.showModal(); } function closeReservationModal() { const modal = document.getElementById('reservation-modal'); modal.close(); } // Floating WhatsApp Concierge trigger function triggerSimulatedWhatsApp() { const toast = document.getElementById('demo-order-toast'); const msg = document.getElementById('toast-message'); msg.textContent = 'Simulated WhatsApp Host desk opened (+91 98765 43210)'; toast.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none'); toast.classList.add('opacity-100', 'translate-y-0'); setTimeout(() => { toast.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none'); toast.classList.remove('opacity-100', 'translate-y-0'); }, 3000); } // Reset Demo State function resetDemoState() { setDeviceView('desktop'); clearMenuSearch(); const form = document.getElementById('reservation-form'); if (form) form.reset(); const dateInput = document.getElementById('reservation-date'); if (dateInput) { dateInput.value = new Date().toISOString().split('T')[0]; } selectGuests(document.querySelector('.guest-pill-btn'), '1-2 Guests'); } "
          }
        </script>
      </div>
    </>
  );
}
