import { Link } from 'react-router-dom';
import clsx from 'clsx';
import PageMeta from '../../components/ui/PageMeta';
import { useCallback, useState } from 'react';
import { useEscapeKey } from '../../hooks/useEscapeKey';
import { onActivate } from '../../lib/a11y';

const GALLERY = [
  {
    src: '/images/graphic-designing-event-promotions-2.jpg',
    title: 'Midnight Rooftop Soirée',
    label: 'Event Flyers',
    desc: 'Bold editorial flyer series for a Sector 26 rooftop lounge launch, featuring neon-lime typography and atmospheric night photography.',
  },
  {
    src: '/images/graphic-designing-event-promotions-3.jpg',
    title: 'Unplugged Sufi & Acoustic Fridays',
    label: 'Live Music',
    desc: 'Warm, atmospheric promotional poster and Instagram story kit for weekly live band performances in Mohali.',
  },
  {
    src: '/images/graphic-designing-event-promotions-4.jpg',
    title: 'Diwali Tasting & Cocktail Gala',
    label: 'Festival Creatives',
    desc: 'Festive yet contemporary dark-luxury campaign visuals for a curated Diwali dinner and craft cocktail menu.',
  },
  {
    src: '/images/graphic-designing-event-promotions-5.jpg',
    title: 'Craft Beer & Tapas Happy Hours',
    label: 'Special Offers',
    desc: 'High-contrast promotional graphics designed for Instagram and table tents to drive early-evening footfall.',
  },
  {
    src: '/images/graphic-designing-event-promotions-6.jpg',
    title: 'Artisanal Coffee & Brunch Menu',
    label: 'Menu Designs',
    desc: 'Tactile, easy-to-scan multi-page menu layout engineered to highlight high-margin specialty brews and signature plates.',
  },
  {
    src: '/images/graphic-designing-event-promotions-7.jpg',
    title: '4K Digital Menu & Promo Loop',
    label: 'TV Creatives',
    desc: 'Widescreen 4K television creatives for QSRs and cafés, showcasing combo deals and chef specials in crisp motion-ready layouts.',
  },
];

export default function GraphicDesign() {
  const [filter, setFilter] = useState('all');
  const [lightbox, setLightbox] = useState<number | null>(null);
  const item = lightbox === null ? null : GALLERY[lightbox];
  const close = useCallback(() => setLightbox(null), []);
  useEscapeKey(close, lightbox !== null);
  return (
    <>
      <PageMeta
        title="Graphic Designing & Event Promotions | Grow With US."
        description="Event flyers, menu designs, festival creatives and TV visuals that get noticed."
      />
      <div className="flex w-full flex-col">
        <DesignsThatMakeYourBrandSection />
        <BuiltForEveryTouchpointSection />
        <section className="py-space-xl lg:py-24" id="design-gallery">
          <div className="mx-auto max-w-7xl px-margin">
            <div className="mb-space-lg flex flex-col justify-between gap-space-md lg:flex-row lg:items-end">
              <div className="space-y-space-xs">
                <div className="font-label-sm text-label-sm uppercase text-secondary">Selected Works</div>
                <h2 className="font-headline-lg text-headline-lg text-on-surface">Creative Showcase</h2>
              </div>
              <div className="flex flex-wrap gap-space-xs" id="gallery-filters">
                <button
                  data-filter="all"
                  type="button"
                  className={clsx(
                    'filter-btn rounded-full px-space-md py-space-xs font-label-sm text-label-sm transition-all',
                    filter === 'all'
                      ? 'bg-secondary text-on-secondary'
                      : 'bg-surface-container-high text-on-surface-variant',
                  )}
                  onClick={() => setFilter('all')}
                >
                  All
                </button>
                <button
                  data-filter="event-flyers"
                  type="button"
                  className={clsx(
                    'filter-btn rounded-full px-space-md py-space-xs font-label-sm text-label-sm transition-all hover:text-on-surface',
                    filter === 'event-flyers'
                      ? 'bg-secondary text-on-secondary'
                      : 'bg-surface-container-high text-on-surface-variant',
                  )}
                  onClick={() => setFilter('event-flyers')}
                >
                  Event Flyers
                </button>
                <button
                  data-filter="live-music"
                  type="button"
                  className={clsx(
                    'filter-btn rounded-full px-space-md py-space-xs font-label-sm text-label-sm transition-all hover:text-on-surface',
                    filter === 'live-music'
                      ? 'bg-secondary text-on-secondary'
                      : 'bg-surface-container-high text-on-surface-variant',
                  )}
                  onClick={() => setFilter('live-music')}
                >
                  Live Music
                </button>
                <button
                  data-filter="festival-creatives"
                  type="button"
                  className={clsx(
                    'filter-btn rounded-full px-space-md py-space-xs font-label-sm text-label-sm transition-all hover:text-on-surface',
                    filter === 'festival-creatives'
                      ? 'bg-secondary text-on-secondary'
                      : 'bg-surface-container-high text-on-surface-variant',
                  )}
                  onClick={() => setFilter('festival-creatives')}
                >
                  Festival Creatives
                </button>
                <button
                  data-filter="special-offers"
                  type="button"
                  className={clsx(
                    'filter-btn rounded-full px-space-md py-space-xs font-label-sm text-label-sm transition-all hover:text-on-surface',
                    filter === 'special-offers'
                      ? 'bg-secondary text-on-secondary'
                      : 'bg-surface-container-high text-on-surface-variant',
                  )}
                  onClick={() => setFilter('special-offers')}
                >
                  Special Offers
                </button>
                <button
                  data-filter="menu-designs"
                  type="button"
                  className={clsx(
                    'filter-btn rounded-full px-space-md py-space-xs font-label-sm text-label-sm transition-all hover:text-on-surface',
                    filter === 'menu-designs'
                      ? 'bg-secondary text-on-secondary'
                      : 'bg-surface-container-high text-on-surface-variant',
                  )}
                  onClick={() => setFilter('menu-designs')}
                >
                  Menu Designs
                </button>
                <button
                  data-filter="tv-creatives"
                  type="button"
                  className={clsx(
                    'filter-btn rounded-full px-space-md py-space-xs font-label-sm text-label-sm transition-all hover:text-on-surface',
                    filter === 'tv-creatives'
                      ? 'bg-secondary text-on-secondary'
                      : 'bg-surface-container-high text-on-surface-variant',
                  )}
                  onClick={() => setFilter('tv-creatives')}
                >
                  TV Creatives
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-space-lg md:grid-cols-2 lg:grid-cols-3" id="gallery-grid">
              <div
                data-category="event-flyers"
                data-desc="Bold editorial flyer series for a Sector 26 rooftop lounge launch, featuring neon-lime typography and atmospheric night photography."
                data-label="Event Flyers"
                data-title="Midnight Rooftop Soirée"
                className={clsx(
                  'gallery-item group relative cursor-pointer overflow-hidden rounded-xl bg-surface-container shadow-md',
                  filter === 'all' || filter === 'event-flyers' ? '' : 'hidden',
                )}
                onClick={() => setLightbox(0)}
                onKeyDown={onActivate(() => setLightbox(0))}
                role={'button'}
                tabIndex={0}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src="/images/graphic-designing-event-promotions-2.jpg"
                  />
                </div>
                <div className="flex items-center justify-between p-space-md">
                  <div className="min-w-0">
                    <div className="font-label-sm text-label-sm uppercase text-secondary">Event Flyers</div>
                    <h3 className="truncate font-title-lg text-title-lg text-on-surface">
                      Midnight Rooftop Soirée
                    </h3>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant transition-colors group-hover:text-secondary">
                    open_in_full
                  </span>
                </div>
              </div>
              <div
                data-category="live-music"
                data-desc="Warm, atmospheric promotional poster and Instagram story kit for weekly live band performances in Mohali."
                data-label="Live Music"
                data-title={'Unplugged Sufi & Acoustic Fridays'}
                className={clsx(
                  'gallery-item group relative cursor-pointer overflow-hidden rounded-xl bg-surface-container shadow-md',
                  filter === 'all' || filter === 'live-music' ? '' : 'hidden',
                )}
                onClick={() => setLightbox(1)}
                onKeyDown={onActivate(() => setLightbox(1))}
                role={'button'}
                tabIndex={0}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src="/images/graphic-designing-event-promotions-3.jpg"
                  />
                </div>
                <div className="flex items-center justify-between p-space-md">
                  <div className="min-w-0">
                    <div className="font-label-sm text-label-sm uppercase text-secondary">Live Music</div>
                    <h3 className="truncate font-title-lg text-title-lg text-on-surface">
                      Unplugged Sufi Fridays
                    </h3>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant transition-colors group-hover:text-secondary">
                    open_in_full
                  </span>
                </div>
              </div>
              <div
                data-category="festival-creatives"
                data-desc="Festive yet contemporary dark-luxury campaign visuals for a curated Diwali dinner and craft cocktail menu."
                data-label="Festival Creatives"
                data-title={'Diwali Tasting & Cocktail Gala'}
                className={clsx(
                  'gallery-item group relative cursor-pointer overflow-hidden rounded-xl bg-surface-container shadow-md',
                  filter === 'all' || filter === 'festival-creatives' ? '' : 'hidden',
                )}
                onClick={() => setLightbox(2)}
                onKeyDown={onActivate(() => setLightbox(2))}
                role={'button'}
                tabIndex={0}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src="/images/graphic-designing-event-promotions-4.jpg"
                  />
                </div>
                <div className="flex items-center justify-between p-space-md">
                  <div className="min-w-0">
                    <div className="font-label-sm text-label-sm uppercase text-secondary">
                      Festival Creatives
                    </div>
                    <h3 className="truncate font-title-lg text-title-lg text-on-surface">
                      Diwali Cocktail Gala
                    </h3>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant transition-colors group-hover:text-secondary">
                    open_in_full
                  </span>
                </div>
              </div>
              <div
                data-category="special-offers"
                data-desc="High-contrast promotional graphics designed for Instagram and table tents to drive early-evening footfall."
                data-label="Special Offers"
                data-title={'Craft Beer & Tapas Happy Hours'}
                className={clsx(
                  'gallery-item group relative cursor-pointer overflow-hidden rounded-xl bg-surface-container shadow-md',
                  filter === 'all' || filter === 'special-offers' ? '' : 'hidden',
                )}
                onClick={() => setLightbox(3)}
                onKeyDown={onActivate(() => setLightbox(3))}
                role={'button'}
                tabIndex={0}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src="/images/graphic-designing-event-promotions-5.jpg"
                  />
                </div>
                <div className="flex items-center justify-between p-space-md">
                  <div className="min-w-0">
                    <div className="font-label-sm text-label-sm uppercase text-secondary">Special Offers</div>
                    <h3 className="truncate font-title-lg text-title-lg text-on-surface">
                      Craft Beer Happy Hours
                    </h3>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant transition-colors group-hover:text-secondary">
                    open_in_full
                  </span>
                </div>
              </div>
              <div
                data-category="menu-designs"
                data-desc="Tactile, easy-to-scan multi-page menu layout engineered to highlight high-margin specialty brews and signature plates."
                data-label="Menu Designs"
                data-title={'Artisanal Coffee & Brunch Menu'}
                className={clsx(
                  'gallery-item group relative cursor-pointer overflow-hidden rounded-xl bg-surface-container shadow-md',
                  filter === 'all' || filter === 'menu-designs' ? '' : 'hidden',
                )}
                onClick={() => setLightbox(4)}
                onKeyDown={onActivate(() => setLightbox(4))}
                role={'button'}
                tabIndex={0}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src="/images/graphic-designing-event-promotions-6.jpg"
                  />
                </div>
                <div className="flex items-center justify-between p-space-md">
                  <div className="min-w-0">
                    <div className="font-label-sm text-label-sm uppercase text-secondary">Menu Designs</div>
                    <h3 className="truncate font-title-lg text-title-lg text-on-surface">
                      Artisanal Brunch Menu
                    </h3>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant transition-colors group-hover:text-secondary">
                    open_in_full
                  </span>
                </div>
              </div>
              <div
                data-category="tv-creatives"
                data-desc="Widescreen 4K television creatives for QSRs and cafés, showcasing combo deals and chef specials in crisp motion-ready layouts."
                data-label="TV Creatives"
                data-title={'4K Digital Menu & Promo Loop'}
                className={clsx(
                  'gallery-item group relative cursor-pointer overflow-hidden rounded-xl bg-surface-container shadow-md',
                  filter === 'all' || filter === 'tv-creatives' ? '' : 'hidden',
                )}
                onClick={() => setLightbox(5)}
                onKeyDown={onActivate(() => setLightbox(5))}
                role={'button'}
                tabIndex={0}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src="/images/graphic-designing-event-promotions-7.jpg"
                  />
                </div>
                <div className="flex items-center justify-between p-space-md">
                  <div className="min-w-0">
                    <div className="font-label-sm text-label-sm uppercase text-secondary">TV Creatives</div>
                    <h3 className="truncate font-title-lg text-title-lg text-on-surface">
                      4K Digital Menu Board
                    </h3>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant transition-colors group-hover:text-secondary">
                    open_in_full
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <FromPocketScreensToWallSection />
        <OurCreativeProcessSection />
        <ReadyToMakeYourBrandSection />
        <div
          aria-modal="true"
          id="lightbox-modal"
          role="dialog"
          className={clsx(
            'fixed inset-0 z-50 items-center justify-center bg-surface-container-lowest/90 p-space-md backdrop-blur-md',
            item ? 'flex' : 'hidden',
          )}
          onClick={(e: React.MouseEvent) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="relative w-full max-w-3xl overflow-hidden rounded-xl bg-surface-container shadow-xl">
            <button
              aria-label="Close preview"
              className="absolute right-space-md top-space-md z-10 flex h-10 w-10 items-center justify-center rounded-full bg-surface-container-high/90 text-on-surface transition-colors hover:bg-secondary hover:text-on-secondary"
              id="lightbox-close"
              type="button"
              onClick={close}
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            <div className="bg-surface-container-lowest">
              <img
                className="max-h-[65vh] w-full object-cover"
                id="lightbox-img"
                src={item?.src}
                alt={item?.title ?? 'Design preview'}
              />
            </div>
            <div className="space-y-space-xs p-space-lg">
              <div className="font-label-sm text-label-sm uppercase text-secondary" id="lightbox-label">
                {item?.label}
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface" id="lightbox-title">
                {item?.title}
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant" id="lightbox-desc">
                {item?.desc}
              </p>
            </div>
          </div>
        </div>
      </div>
      <script>
        {
          " (function () { const filterButtons = document.querySelectorAll('.filter-btn'); const galleryItems = document.querySelectorAll('.gallery-item'); filterButtons.forEach((btn) => { btn.addEventListener('click', () => { const filter = btn.getAttribute('data-filter'); filterButtons.forEach((b) => { b.classList.remove('bg-secondary', 'text-on-secondary'); b.classList.add('bg-surface-container-high', 'text-on-surface-variant'); }); btn.classList.remove('bg-surface-container-high', 'text-on-surface-variant'); btn.classList.add('bg-secondary', 'text-on-secondary'); galleryItems.forEach((item) => { const category = item.getAttribute('data-category'); if (filter === 'all' || category === filter) { item.classList.remove('hidden'); } else { item.classList.add('hidden'); } }); }); }); const modal = document.getElementById('lightbox-modal'); const modalImg = document.getElementById('lightbox-img'); const modalLabel = document.getElementById('lightbox-label'); const modalTitle = document.getElementById('lightbox-title'); const modalDesc = document.getElementById('lightbox-desc'); const closeBtn = document.getElementById('lightbox-close'); galleryItems.forEach((item) => { item.addEventListener('click', () => { const img = item.querySelector('img'); modalImg.src = img.src; modalImg.alt = item.getAttribute('data-title') || 'Design preview'; modalLabel.textContent = item.getAttribute('data-label') || ''; modalTitle.textContent = item.getAttribute('data-title') || ''; modalDesc.textContent = item.getAttribute('data-desc') || ''; modal.classList.remove('hidden'); modal.classList.add('flex'); }); }); function closeLightbox() { modal.classList.add('hidden'); modal.classList.remove('flex'); } closeBtn.addEventListener('click', closeLightbox); modal.addEventListener('click', (e) => { if (e.target === modal) closeLightbox(); }); document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.classList.contains('hidden')) { closeLightbox(); } }); })(); "
        }
      </script>
    </>
  );
}

function DesignsThatMakeYourBrandSection() {
  return (
    <section className="relative overflow-hidden py-space-xl lg:py-24">
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-primary-container/5 blur-3xl" />
      <div className="relative z-10 mx-auto max-w-7xl px-margin">
        <div className="grid grid-cols-1 items-center gap-space-lg lg:grid-cols-12">
          <div className="space-y-space-md lg:col-span-7">
            <div className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-sm py-space-xs font-label-sm text-label-sm uppercase text-secondary">
              <span className="h-2 w-2 rounded-full bg-secondary" />
              <span>{'Graphic Designing & Event Promotions'}</span>
            </div>
            <h1 className="font-display-xl text-display-xl tracking-tight text-on-surface">
              {'Designs That Make Your Brand '}
              <span className="text-secondary">Impossible to Ignore.</span>
            </h1>
            <p className="max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
              From packed live-music nights in Sector 26 to signature tasting menus in Mohali, we craft
              high-impact visual identities, event flyers, and digital-first hospitality creatives that turn
              passersby into regulars.
            </p>
            <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
              <a
                className="inline-flex items-center gap-space-xs rounded-full bg-secondary px-space-lg py-space-sm font-label-lg text-label-lg text-on-secondary shadow-md transition-all hover:bg-primary-container hover:text-on-primary-container"
                href="#enquiry-cta"
              >
                <span>Start a Design Project</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </a>
              <a
                className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-lg py-space-sm font-label-lg text-label-lg text-on-surface transition-all hover:bg-surface-bright"
                href="#design-gallery"
              >
                <span>Explore Gallery</span>
                <span className="material-symbols-outlined text-lg">grid_view</span>
              </a>
            </div>
          </div>
          <div className="relative lg:col-span-5">
            <div className="relative overflow-hidden rounded-xl bg-surface-container shadow-xl">
              <img
                className="h-[440px] w-full object-cover"
                src="/images/graphic-designing-event-promotions-1.jpg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/90 via-transparent to-transparent" />
              <div className="absolute bottom-space-md left-space-md right-space-md flex items-center justify-between">
                <div>
                  <div className="font-label-sm text-label-sm uppercase text-secondary">
                    {'Chandigarh & Mohali'}
                  </div>
                  <div className="font-title-lg text-title-lg text-on-surface">Hospitality Visuals</div>
                </div>
                <div className="rounded-full bg-surface-container-high/90 px-space-sm py-space-xs font-label-sm text-label-sm text-on-surface backdrop-blur-md">
                  Print • Social • 4K TV
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BuiltForEveryTouchpointSection() {
  return (
    <section className="bg-surface-container-low py-space-xl">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="mb-space-lg flex flex-col justify-between gap-space-md md:flex-row md:items-end">
          <div className="space-y-space-xs">
            <div className="font-label-sm text-label-sm uppercase text-secondary">Full-Spectrum Visuals</div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">Built for Every Touchpoint</h2>
          </div>
          <p className="max-w-md font-body-md text-body-md text-on-surface-variant">
            Whether it is a weekend DJ lineup, a seasonal festival menu, or an in-venue 4K screen loop, every
            pixel is engineered for appetite and footfall.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-space-md sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl bg-surface-container p-space-lg shadow-sm transition-colors hover:bg-surface-container-high">
            <span className="material-symbols-outlined mb-space-sm block text-3xl text-secondary">
              confirmation_number
            </span>
            <h3 className="mb-space-xs font-title-lg text-title-lg text-on-surface">Event Flyers</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              High-energy digital and print flyers for club nights, brunches, and pop-ups.
            </p>
          </div>
          <div className="rounded-xl bg-surface-container p-space-lg shadow-sm transition-colors hover:bg-surface-container-high">
            <span className="material-symbols-outlined mb-space-sm block text-3xl text-secondary">
              music_note
            </span>
            <h3 className="mb-space-xs font-title-lg text-title-lg text-on-surface">Live Music Promotions</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Artist spotlights, acoustic night posters, and Sufi evening countdowns.
            </p>
          </div>
          <div className="rounded-xl bg-surface-container p-space-lg shadow-sm transition-colors hover:bg-surface-container-high">
            <span className="material-symbols-outlined mb-space-sm block text-3xl text-secondary">
              celebration
            </span>
            <h3 className="mb-space-xs font-title-lg text-title-lg text-on-surface">Festival Creatives</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Bespoke Diwali, Holi, New Year's Eve, and Christmas hospitality campaigns.
            </p>
          </div>
          <div className="rounded-xl bg-surface-container p-space-lg shadow-sm transition-colors hover:bg-surface-container-high">
            <span className="material-symbols-outlined mb-space-sm block text-3xl text-secondary">
              local_offer
            </span>
            <h3 className="mb-space-xs font-title-lg text-title-lg text-on-surface">Special Offer Designs</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Happy hour promos, combo deals, and weekday lunch specials that convert.
            </p>
          </div>
          <div className="rounded-xl bg-surface-container p-space-lg shadow-sm transition-colors hover:bg-surface-container-high">
            <span className="material-symbols-outlined mb-space-sm block text-3xl text-secondary">
              campaign
            </span>
            <h3 className="mb-space-xs font-title-lg text-title-lg text-on-surface">Promotional Posters</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Standees, window decals, and table-tent posters for in-store visibility.
            </p>
          </div>
          <div className="rounded-xl bg-surface-container p-space-lg shadow-sm transition-colors hover:bg-surface-container-high">
            <span className="material-symbols-outlined mb-space-sm block text-3xl text-secondary">
              restaurant_menu
            </span>
            <h3 className="mb-space-xs font-title-lg text-title-lg text-on-surface">Food Menu Designs</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Strategic menu engineering with appetizing layouts that boost average order value.
            </p>
          </div>
          <div className="rounded-xl bg-surface-container p-space-lg shadow-sm transition-colors hover:bg-surface-container-high">
            <span className="material-symbols-outlined mb-space-sm block text-3xl text-secondary">
              photo_library
            </span>
            <h3 className="mb-space-xs font-title-lg text-title-lg text-on-surface">Instagram Graphics</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Scroll-stopping carousels, story templates, and grid-cohesive launch visuals.
            </p>
          </div>
          <div className="rounded-xl bg-surface-container p-space-lg shadow-sm transition-colors hover:bg-surface-container-high">
            <span className="material-symbols-outlined mb-space-sm block text-3xl text-secondary">tv</span>
            <h3 className="mb-space-xs font-title-lg text-title-lg text-on-surface">
              Restaurant TV Creatives
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Crisp 4K digital menu boards and animated promo loops for venue screens.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function FromPocketScreensToWallSection() {
  return (
    <section className="bg-surface-container-low py-space-xl">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="grid grid-cols-1 items-center gap-space-lg lg:grid-cols-12">
          <div className="space-y-space-md lg:col-span-5">
            <div className="font-label-sm text-label-sm uppercase text-secondary">Multi-Format Precision</div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              From Pocket Screens to Wall-Sized Displays
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Your brand shouldn't lose its edge when moving from an Instagram Story to a printed table tent
              or a 55-inch restaurant TV. We deliver print-ready CMYK files and pixel-perfect RGB assets
              tailored for every surface.
            </p>
            <div className="grid grid-cols-2 gap-space-sm pt-space-xs">
              <div className="rounded-xl bg-surface-container p-space-md">
                <div className="font-headline-sm text-headline-sm text-secondary">Print</div>
                <div className="font-body-sm text-body-sm text-on-surface-variant">
                  Menus, Flyers, Standees
                </div>
              </div>
              <div className="rounded-xl bg-surface-container p-space-md">
                <div className="font-headline-sm text-headline-sm text-secondary">Digital</div>
                <div className="font-body-sm text-body-sm text-on-surface-variant">
                  IG Grids, Stories, 4K TVs
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-space-md sm:grid-cols-2 lg:col-span-7">
            <div className="overflow-hidden rounded-xl bg-surface-container shadow-md">
              <img
                className="h-64 w-full object-cover"
                src="/images/graphic-designing-event-promotions-8.jpg"
                loading="lazy"
              />
              <div className="p-space-md">
                <div className="font-title-lg text-title-lg text-on-surface">
                  {'Instagram Grid & Story Kits'}
                </div>
                <div className="font-body-sm text-body-sm text-on-surface-variant">
                  {'Cohesive templates for daily specials & event countdowns.'}
                </div>
              </div>
            </div>
            <div className="overflow-hidden rounded-xl bg-surface-container shadow-md">
              <img
                className="h-64 w-full object-cover"
                src="/images/graphic-designing-event-promotions-9.jpg"
                loading="lazy"
              />
              <div className="p-space-md">
                <div className="font-title-lg text-title-lg text-on-surface">
                  {'In-Venue Print & Table Tents'}
                </div>
                <div className="font-body-sm text-body-sm text-on-surface-variant">
                  {'Tactile print collateral that upsells desserts & cocktails.'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function OurCreativeProcessSection() {
  return (
    <section className="py-space-xl lg:py-24">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="mx-auto mb-space-xl max-w-2xl space-y-space-xs text-center">
          <div className="font-label-sm text-label-sm uppercase text-secondary">How We Work</div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">Our Creative Process</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            A streamlined, four-stage workflow built for fast-moving hospitality brands.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-space-md md:grid-cols-2 lg:grid-cols-4">
          <div className="relative rounded-xl bg-surface-container p-space-lg">
            <div className="mb-space-sm font-label-sm text-label-sm text-secondary">01 / DISCOVER</div>
            <h3 className="mb-space-xs font-title-lg text-title-lg text-on-surface">
              {'Brand & Vibe Audit'}
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {"We study your venue's ambience, target crowd, and campaign goals across Chandigarh & Mohali."}
            </p>
          </div>
          <div className="relative rounded-xl bg-surface-container p-space-lg">
            <div className="mb-space-sm font-label-sm text-label-sm text-secondary">02 / CONCEPT</div>
            <h3 className="mb-space-xs font-title-lg text-title-lg text-on-surface">Visual Direction</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Moodboards, typography pairings, and layout hooks crafted to make your offer stand out.
            </p>
          </div>
          <div className="relative rounded-xl bg-surface-container p-space-lg">
            <div className="mb-space-sm font-label-sm text-label-sm text-secondary">03 / DESIGN</div>
            <h3 className="mb-space-xs font-title-lg text-title-lg text-on-surface">High-Impact Craft</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Pixel-perfect execution across event flyers, menus, social graphics, and 4K TV creatives.
            </p>
          </div>
          <div className="relative rounded-xl bg-surface-container p-space-lg">
            <div className="mb-space-sm font-label-sm text-label-sm text-secondary">04 / DELIVER</div>
            <h3 className="mb-space-xs font-title-lg text-title-lg text-on-surface">Ready to Launch</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Print-ready files and social-optimized exports delivered on time for your next big night.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ReadyToMakeYourBrandSection() {
  return (
    <section className="pb-space-xl lg:pb-24" id="enquiry-cta">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="relative overflow-hidden rounded-xl bg-surface-container-high p-space-xl shadow-xl">
          <div className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-secondary/15 blur-3xl" />
          <div className="relative z-10 flex flex-col justify-between gap-space-lg lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-space-xs">
              <div className="font-label-sm text-label-sm uppercase text-secondary">
                Let's Create Together
              </div>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Ready to Make Your Brand Impossible to Ignore?
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {
                  'Book a quick discovery call with our Chandigarh & Mohali design team for event flyers, menu redesigns, or ongoing promotional creatives.'
                }
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-space-sm">
              <Link
                to="/contact"
                className="inline-flex items-center gap-space-xs rounded-full bg-secondary px-space-lg py-space-sm font-label-lg text-label-lg text-on-secondary transition-all hover:bg-primary-container hover:text-on-primary-container"
              >
                <span>Enquire Now</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </Link>
              <Link
                to="/pricing"
                className="inline-flex items-center gap-space-xs rounded-full bg-surface-container px-space-lg py-space-sm font-label-lg text-label-lg text-on-surface transition-all hover:bg-surface-bright"
              >
                <span>View Pricing</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
