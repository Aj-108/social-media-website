import { Link } from 'react-router-dom';
import clsx from 'clsx';
import PageMeta from '../../components/ui/PageMeta';
import { useState } from 'react';
import { styleData, type StyleDataKey } from '../../data/contentStyles';

export default function ContentCreation() {
  const [playing, setPlaying] = useState<Record<number, boolean>>({});
  const [style, setStyle] = useState<StyleDataKey>('editorial');
  const togglePlay = (id: number) => setPlaying((prev) => ({ ...prev, [id]: !prev[id] }));
  return (
    <>
      <PageMeta
        title="Professional Content Creation | Grow With US."
        description="Cinematic food photography, reels and video production for restaurants and cafés."
      />
      <div className="flex w-full flex-col">
        <ContentThatMakesCustomersCraveSection />
        <FullSpectrumCulinaryProductionSection />
        <section className="w-full bg-surface-container-low py-space-xl" id="video-showcase">
          <div className="mx-auto max-w-7xl px-margin">
            <div className="mb-space-lg flex flex-col justify-between gap-space-md md:flex-row md:items-end">
              <div className="space-y-space-xs">
                <div className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-sm py-space-xs">
                  <span className="material-symbols-outlined text-sm text-secondary">info</span>
                  <span className="font-label-sm text-label-sm uppercase text-secondary">
                    Demonstration Content • Simulated Reel Previews
                  </span>
                </div>
                <h2 className="font-headline-lg text-headline-lg text-on-surface">
                  Motion That Drives Appetite
                </h2>
              </div>
              <p className="max-w-sm font-body-sm text-body-sm text-on-surface-variant">
                {
                  'Click any preview below to simulate playback. All reels are delivered in 4K vertical & widescreen formats.'
                }
              </p>
            </div>
            <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
              <div className="demo-video-card group relative overflow-hidden rounded-xl bg-surface-container shadow-xl">
                <div className="relative aspect-[9/14] w-full overflow-hidden">
                  <img
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src="/images/professional-content-creation-2.jpg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/20 to-transparent" />
                  <div className="absolute left-space-md right-space-md top-space-md flex items-center justify-between">
                    <span className="rounded-full bg-surface-container-lowest/80 px-space-sm py-space-xs font-label-sm text-label-sm text-secondary backdrop-blur-md">
                      DEMO REEL 01
                    </span>
                    <span className="rounded-full bg-surface-container-lowest/80 px-space-sm py-space-xs font-label-sm text-label-sm text-on-surface backdrop-blur-md">
                      00:24
                    </span>
                  </div>
                  <button
                    aria-label="Play Demo Reel 01"
                    className="demo-play-btn absolute inset-0 m-auto flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-on-secondary shadow-xl transition-transform hover:scale-110"
                    type="button"
                    onClick={() => togglePlay(0)}
                  >
                    <span
                      className="material-symbols-outlined text-3xl"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      {playing[0] ? 'pause' : 'play_arrow'}
                    </span>
                  </button>
                  <div className="absolute bottom-0 left-0 right-0 space-y-space-sm p-space-md">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-title-lg text-title-lg text-on-surface">
                          {'Artisan Pour & Roast'}
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          Specialty Café • 120FPS Slow-Mo
                        </div>
                      </div>
                      <span
                        className={clsx(
                          'demo-status font-label-sm text-label-sm',
                          playing[0] ? 'text-secondary' : 'text-on-surface-variant',
                        )}
                      >
                        {playing[0] === undefined ? 'Paused' : playing[0] ? 'Playing Demo...' : 'Paused'}
                      </span>
                    </div>
                    <div className="h-1 w-full overflow-hidden rounded-full bg-surface-container-highest">
                      <div
                        className="demo-progress h-full w-0 bg-secondary transition-all duration-500"
                        style={{ width: playing[0] === undefined ? undefined : playing[0] ? '78%' : '0%' }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="demo-video-card group relative overflow-hidden rounded-xl bg-surface-container shadow-xl">
                <div className="relative aspect-[9/14] w-full overflow-hidden">
                  <img
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src="/images/professional-content-creation-3.jpg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/20 to-transparent" />
                  <div className="absolute left-space-md right-space-md top-space-md flex items-center justify-between">
                    <span className="rounded-full bg-surface-container-lowest/80 px-space-sm py-space-xs font-label-sm text-label-sm text-secondary backdrop-blur-md">
                      DEMO REEL 02
                    </span>
                    <span className="rounded-full bg-surface-container-lowest/80 px-space-sm py-space-xs font-label-sm text-label-sm text-on-surface backdrop-blur-md">
                      00:18
                    </span>
                  </div>
                  <button
                    aria-label="Play Demo Reel 02"
                    className="demo-play-btn absolute inset-0 m-auto flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-on-secondary shadow-xl transition-transform hover:scale-110"
                    type="button"
                    onClick={() => togglePlay(1)}
                  >
                    <span
                      className="material-symbols-outlined text-3xl"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      {playing[1] ? 'pause' : 'play_arrow'}
                    </span>
                  </button>
                  <div className="absolute bottom-0 left-0 right-0 space-y-space-sm p-space-md">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-title-lg text-title-lg text-on-surface">
                          {'Fire & Wok Kinetic Cut'}
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          Kitchen Action • Sound Design
                        </div>
                      </div>
                      <span
                        className={clsx(
                          'demo-status font-label-sm text-label-sm',
                          playing[1] ? 'text-secondary' : 'text-on-surface-variant',
                        )}
                      >
                        {playing[1] === undefined ? 'Paused' : playing[1] ? 'Playing Demo...' : 'Paused'}
                      </span>
                    </div>
                    <div className="h-1 w-full overflow-hidden rounded-full bg-surface-container-highest">
                      <div
                        className="demo-progress h-full w-0 bg-secondary transition-all duration-500"
                        style={{ width: playing[1] === undefined ? undefined : playing[1] ? '78%' : '0%' }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="demo-video-card group relative overflow-hidden rounded-xl bg-surface-container shadow-xl">
                <div className="relative aspect-[9/14] w-full overflow-hidden">
                  <img
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src="/images/professional-content-creation-4.jpg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/20 to-transparent" />
                  <div className="absolute left-space-md right-space-md top-space-md flex items-center justify-between">
                    <span className="rounded-full bg-surface-container-lowest/80 px-space-sm py-space-xs font-label-sm text-label-sm text-secondary backdrop-blur-md">
                      DEMO REEL 03
                    </span>
                    <span className="rounded-full bg-surface-container-lowest/80 px-space-sm py-space-xs font-label-sm text-label-sm text-on-surface backdrop-blur-md">
                      00:30
                    </span>
                  </div>
                  <button
                    aria-label="Play Demo Reel 03"
                    className="demo-play-btn absolute inset-0 m-auto flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-on-secondary shadow-xl transition-transform hover:scale-110"
                    type="button"
                    onClick={() => togglePlay(2)}
                  >
                    <span
                      className="material-symbols-outlined text-3xl"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      {playing[2] ? 'pause' : 'play_arrow'}
                    </span>
                  </button>
                  <div className="absolute bottom-0 left-0 right-0 space-y-space-sm p-space-md">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-title-lg text-title-lg text-on-surface">
                          {'Evening Lounge & Mixology'}
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          Ambience • Low-Light Cinema
                        </div>
                      </div>
                      <span
                        className={clsx(
                          'demo-status font-label-sm text-label-sm',
                          playing[2] ? 'text-secondary' : 'text-on-surface-variant',
                        )}
                      >
                        {playing[2] === undefined ? 'Paused' : playing[2] ? 'Playing Demo...' : 'Paused'}
                      </span>
                    </div>
                    <div className="h-1 w-full overflow-hidden rounded-full bg-surface-container-highest">
                      <div
                        className="demo-progress h-full w-0 bg-secondary transition-all duration-500"
                        style={{ width: playing[2] === undefined ? undefined : playing[2] ? '78%' : '0%' }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <StillsBuiltForMenusAndSection />
        <FromConceptToCravingInSection />
        <section className="w-full bg-surface py-space-xl">
          <div className="mx-auto max-w-7xl px-margin">
            <div className="grid grid-cols-1 items-center gap-space-xl lg:grid-cols-12">
              <div className="space-y-space-lg lg:col-span-6">
                <div className="space-y-space-xs">
                  <div className="font-label-sm text-label-sm uppercase text-secondary">
                    {'05 / Styles & Impact'}
                  </div>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface">
                    Tailored Aesthetics, Measurable ROI
                  </h2>
                </div>
                <div className="space-y-space-sm" id="style-tabs">
                  <button
                    data-style="editorial"
                    type="button"
                    className={clsx(
                      'style-tab flex w-full items-center justify-between rounded-xl p-space-md text-left transition-all',
                      style === 'editorial'
                        ? 'bg-surface-container-high text-on-surface'
                        : 'bg-surface-container-low text-on-surface-variant',
                    )}
                    onClick={() => setStyle('editorial')}
                  >
                    <div>
                      <div className="font-title-lg text-title-lg">{'Dark & Moody Editorial'}</div>
                      <div className="font-body-sm text-body-sm text-on-surface-variant">
                        {'Ideal for fine dining, cocktail bars & specialty roasters.'}
                      </div>
                    </div>
                    <span
                      className={clsx(
                        'material-symbols-outlined',
                        style === 'editorial' ? 'text-secondary' : '',
                      )}
                    >
                      arrow_forward
                    </span>
                  </button>{' '}
                  <button
                    data-style="kinetic"
                    type="button"
                    className={clsx(
                      'style-tab flex w-full items-center justify-between rounded-xl p-space-md text-left transition-all hover:bg-surface-container',
                      style === 'kinetic'
                        ? 'bg-surface-container-high text-on-surface'
                        : 'bg-surface-container-low text-on-surface-variant',
                    )}
                    onClick={() => setStyle('kinetic')}
                  >
                    <div>
                      <div className="font-title-lg text-title-lg text-on-surface">
                        High-Energy Kinetic Reels
                      </div>
                      <div className="font-body-sm text-body-sm text-on-surface-variant">
                        {'Fast-paced kitchen action & trending audio hooks.'}
                      </div>
                    </div>
                    <span
                      className={clsx(
                        'material-symbols-outlined',
                        style === 'kinetic' ? 'text-secondary' : '',
                      )}
                    >
                      arrow_forward
                    </span>
                  </button>{' '}
                  <button
                    data-style="lifestyle"
                    type="button"
                    className={clsx(
                      'style-tab flex w-full items-center justify-between rounded-xl p-space-md text-left transition-all hover:bg-surface-container',
                      style === 'lifestyle'
                        ? 'bg-surface-container-high text-on-surface'
                        : 'bg-surface-container-low text-on-surface-variant',
                    )}
                    onClick={() => setStyle('lifestyle')}
                  >
                    <div>
                      <div className="font-title-lg text-title-lg text-on-surface">
                        {'Warm Lifestyle & Ambience'}
                      </div>
                      <div className="font-body-sm text-body-sm text-on-surface-variant">
                        {'Guest reactions, brunch tables & community warmth.'}
                      </div>
                    </div>
                    <span
                      className={clsx(
                        'material-symbols-outlined',
                        style === 'lifestyle' ? 'text-secondary' : '',
                      )}
                    >
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
              <div className="lg:col-span-6">
                <div className="space-y-space-lg rounded-xl bg-surface-container p-space-xl shadow-xl">
                  <div className="flex items-center justify-between">
                    <span className="font-label-sm text-label-sm uppercase text-secondary" id="benefit-tag">
                      {styleData[style].tag}
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      {'Chandigarh & Mohali Benchmarks'}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-space-md">
                    <div className="rounded-xl bg-surface-container-low p-space-md">
                      <div className="font-headline-lg text-headline-lg text-secondary" id="benefit-stat-1">
                        {styleData[style].stat1}
                      </div>
                      <div className="font-body-sm text-body-sm text-on-surface-variant" id="benefit-label-1">
                        {styleData[style].label1}
                      </div>
                    </div>
                    <div className="rounded-xl bg-surface-container-low p-space-md">
                      <div className="font-headline-lg text-headline-lg text-on-surface" id="benefit-stat-2">
                        {styleData[style].stat2}
                      </div>
                      <div className="font-body-sm text-body-sm text-on-surface-variant" id="benefit-label-2">
                        {styleData[style].label2}
                      </div>
                    </div>
                  </div>
                  <div className="space-y-space-xs rounded-xl bg-surface-container-low p-space-md">
                    <div className="flex items-center justify-between">
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        90-Day Organic Reach Trajectory
                      </span>
                      <span className="font-label-sm text-label-sm text-secondary">+185% Avg.</span>
                    </div>
                    <svg
                      className="h-16 w-full overflow-visible text-secondary"
                      fill="none"
                      viewBox="0 0 320 72"
                    >
                      {' '}
                      <path
                        d="M0 64 C40 60, 70 48, 110 44 C150 40, 180 24, 220 18 C260 12, 290 8, 320 4"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeWidth="3"
                      />{' '}
                      <circle cx="320" cy="4" fill="currentColor" r="5" />{' '}
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <LetsMakeYourMenuUnforgettableSection />
        <script>
          {
            " (function () { const videoCards = document.querySelectorAll('.demo-video-card'); videoCards.forEach((card) => { const btn = card.querySelector('.demo-play-btn'); const icon = btn.querySelector('.material-symbols-outlined'); const status = card.querySelector('.demo-status'); const progress = card.querySelector('.demo-progress'); let playing = false; btn.addEventListener('click', () => { playing = !playing; if (playing) { icon.textContent = 'pause'; status.textContent = 'Playing Demo...'; status.classList.remove('text-on-surface-variant'); status.classList.add('text-secondary'); progress.style.width = '78%'; } else { icon.textContent = 'play_arrow'; status.textContent = 'Paused'; status.classList.remove('text-secondary'); status.classList.add('text-on-surface-variant'); progress.style.width = '0%'; } }); }); const styleData = { editorial: { tag: 'Editorial Impact', stat1: '+42%', label1: 'Table Reservation Clicks', stat2: '3.2x', label2: 'Higher Menu Engagement' }, kinetic: { tag: 'Kinetic Reels Impact', stat1: '4.8x', label1: 'Local Discovery Reach', stat2: '+65%', label2: 'Profile Visits & Saves' }, lifestyle: { tag: 'Lifestyle & Ambience Impact', stat1: '+51%', label1: 'Weekend Group Bookings', stat2: '2.9x', label2: 'Story Shares & Tags' } }; const tabs = document.querySelectorAll('.style-tab'); tabs.forEach((tab) => { tab.addEventListener('click', () => { tabs.forEach((t) => { t.classList.remove('bg-surface-container-high', 'text-on-surface'); t.classList.add('bg-surface-container-low', 'text-on-surface-variant'); t.querySelector('.material-symbols-outlined').classList.remove('text-secondary'); }); tab.classList.remove('bg-surface-container-low', 'text-on-surface-variant'); tab.classList.add('bg-surface-container-high', 'text-on-surface'); tab.querySelector('.material-symbols-outlined').classList.add('text-secondary'); const data = styleData[tab.dataset.style]; document.getElementById('benefit-tag').textContent = data.tag; document.getElementById('benefit-stat-1').textContent = data.stat1; document.getElementById('benefit-label-1').textContent = data.label1; document.getElementById('benefit-stat-2').textContent = data.stat2; document.getElementById('benefit-label-2').textContent = data.label2; }); }); })(); "
          }
        </script>
      </div>
    </>
  );
}

function ContentThatMakesCustomersCraveSection() {
  return (
    <section className="relative -mt-20 w-full overflow-hidden bg-surface-container-lowest pb-space-xl pt-36">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-55"
        style={{ backgroundImage: "url('/images/professional-content-creation-1.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/85 to-surface/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
      <div className="relative z-10 mx-auto max-w-7xl px-margin">
        <div className="grid grid-cols-1 items-end gap-space-lg lg:grid-cols-12">
          <div className="space-y-space-md lg:col-span-8">
            <div className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high/90 px-space-sm py-space-xs backdrop-blur-md">
              <span className="h-2 w-2 animate-pulse rounded-full bg-secondary" />
              <span className="font-label-sm text-label-sm uppercase text-secondary">
                01 / Professional Content Creation
              </span>
            </div>
            <h1 className="font-display-xl text-display-xl text-on-surface">
              {'Content That Makes Customers '}
              <span className="text-secondary">Crave More.</span>
            </h1>
            <p className="max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
              {
                'Editorial food photography, high-retention cinematic reels, and atmospheric brand storytelling crafted for ambitious restaurants, specialty cafés, and bars across Chandigarh & Mohali.'
              }
            </p>
            <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
              <Link
                to="/contact"
                className="inline-flex items-center gap-space-xs rounded-full bg-secondary px-space-lg py-space-sm font-label-lg text-label-lg text-on-secondary shadow-lg transition-all hover:bg-primary-container hover:text-on-primary-container"
              >
                <span>Book a Consultation</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </Link>
              <a
                className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high/80 px-space-lg py-space-sm font-label-lg text-label-lg text-on-surface backdrop-blur-md transition-all hover:bg-surface-container-highest"
                href="#video-showcase"
              >
                <span className="material-symbols-outlined text-lg text-secondary">play_circle</span>
                <span>Watch Demo Reels</span>
              </a>
            </div>
          </div>
          <div className="flex lg:col-span-4 lg:justify-end">
            <div className="w-full max-w-sm space-y-space-sm rounded-xl bg-surface-container/90 p-space-md shadow-xl backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                  Production Spec
                </span>
                <span className="font-label-sm text-label-sm text-secondary">CHANDIGARH STUDIO</span>
              </div>
              <div className="grid grid-cols-3 gap-space-sm pt-space-xs">
                <div className="rounded-lg bg-surface-container-low p-space-xs text-center">
                  <div className="font-title-lg text-title-lg text-on-surface">4K</div>
                  <div className="font-label-sm text-label-sm text-on-surface-variant">120FPS</div>
                </div>
                <div className="rounded-lg bg-surface-container-low p-space-xs text-center">
                  <div className="font-title-lg text-title-lg text-secondary">RAW</div>
                  <div className="font-label-sm text-label-sm text-on-surface-variant">Editorial</div>
                </div>
                <div className="rounded-lg bg-surface-container-low p-space-xs text-center">
                  <div className="font-title-lg text-title-lg text-on-surface">9:16</div>
                  <div className="font-label-sm text-label-sm text-on-surface-variant">Reels Ready</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FullSpectrumCulinaryProductionSection() {
  return (
    <section className="w-full bg-surface py-space-xl">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="mb-space-xl flex flex-col justify-between gap-space-md md:flex-row md:items-end">
          <div className="space-y-space-xs">
            <div className="font-label-sm text-label-sm uppercase text-secondary">02 / Capabilities</div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              Full-Spectrum Culinary Production
            </h2>
          </div>
          <p className="max-w-md font-body-md text-body-md text-on-surface-variant">
            Every frame is engineered to stop the scroll, build appetite, and convert local foodies into
            seated guests.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-gutter sm:grid-cols-2 lg:grid-cols-4">
          <div className="group flex flex-col justify-between gap-space-md rounded-xl bg-surface-container-low p-space-lg shadow-md transition-all duration-300 hover:bg-surface-container-high">
            <div className="flex items-center justify-between">
              <span className="material-symbols-outlined text-3xl text-secondary">videocam</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">01</span>
            </div>
            <div className="space-y-space-xs">
              <h3 className="font-title-lg text-title-lg text-on-surface">Professional Video Shoots</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Multi-angle cinema camera production with stabilized gimbal movement and custom lighting.
              </p>
            </div>
          </div>
          <div className="group flex flex-col justify-between gap-space-md rounded-xl bg-surface-container-low p-space-lg shadow-md transition-all duration-300 hover:bg-surface-container-high">
            <div className="flex items-center justify-between">
              <span className="material-symbols-outlined text-3xl text-secondary">movie_filter</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">02</span>
            </div>
            <div className="space-y-space-xs">
              <h3 className="font-title-lg text-title-lg text-on-surface">Cinematic Reels</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                High-retention vertical storytelling with rhythmic sound design and crisp color grading.
              </p>
            </div>
          </div>
          <div className="group flex flex-col justify-between gap-space-md rounded-xl bg-surface-container-low p-space-lg shadow-md transition-all duration-300 hover:bg-surface-container-high">
            <div className="flex items-center justify-between">
              <span className="material-symbols-outlined text-3xl text-secondary">restaurant</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">03</span>
            </div>
            <div className="space-y-space-xs">
              <h3 className="font-title-lg text-title-lg text-on-surface">Food Photography</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Macro textures, steam, and plating details styled for menus, Zomato, and billboards.
              </p>
            </div>
          </div>
          <div className="group flex flex-col justify-between gap-space-md rounded-xl bg-surface-container-low p-space-lg shadow-md transition-all duration-300 hover:bg-surface-container-high">
            <div className="flex items-center justify-between">
              <span className="material-symbols-outlined text-3xl text-secondary">deck</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">04</span>
            </div>
            <div className="space-y-space-xs">
              <h3 className="font-title-lg text-title-lg text-on-surface">Restaurant Ambience</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Architectural interior shots capturing warm lighting, seating vibes, and evening energy.
              </p>
            </div>
          </div>
          <div className="group flex flex-col justify-between gap-space-md rounded-xl bg-surface-container-low p-space-lg shadow-md transition-all duration-300 hover:bg-surface-container-high">
            <div className="flex items-center justify-between">
              <span className="material-symbols-outlined text-3xl text-secondary">shutter_speed</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">05</span>
            </div>
            <div className="space-y-space-xs">
              <h3 className="font-title-lg text-title-lg text-on-surface">Behind-the-Scenes Content</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Authentic prep-work, morning espresso dialing, and raw hospitality moments.
              </p>
            </div>
          </div>
          <div className="group flex flex-col justify-between gap-space-md rounded-xl bg-surface-container-low p-space-lg shadow-md transition-all duration-300 hover:bg-surface-container-high">
            <div className="flex items-center justify-between">
              <span className="material-symbols-outlined text-3xl text-secondary">skillet</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">06</span>
            </div>
            <div className="space-y-space-xs">
              <h3 className="font-title-lg text-title-lg text-on-surface">{'Chef & Kitchen Content'}</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Personality-driven chef spotlights, fire-wok action, and signature recipe stories.
              </p>
            </div>
          </div>
          <div className="group flex flex-col justify-between gap-space-md rounded-xl bg-surface-container-low p-space-lg shadow-md transition-all duration-300 hover:bg-surface-container-high">
            <div className="flex items-center justify-between">
              <span className="material-symbols-outlined text-3xl text-secondary">campaign</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">07</span>
            </div>
            <div className="space-y-space-xs">
              <h3 className="font-title-lg text-title-lg text-on-surface">Promotional Content</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Seasonal menu launches, weekend brunch campaigns, and high-converting ad creatives.
              </p>
            </div>
          </div>
          <div className="group flex flex-col justify-between gap-space-md rounded-xl bg-surface-container-low p-space-lg shadow-md transition-all duration-300 hover:bg-surface-container-high">
            <div className="flex items-center justify-between">
              <span className="material-symbols-outlined text-3xl text-secondary">auto_stories</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">08</span>
            </div>
            <div className="space-y-space-xs">
              <h3 className="font-title-lg text-title-lg text-on-surface">{'Stories & Posts'}</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Daily-ready carousels, interactive story templates, and cohesive feed aesthetics.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StillsBuiltForMenusAndSection() {
  return (
    <section className="w-full bg-surface py-space-xl">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="mb-space-xl flex flex-col justify-between gap-space-md md:flex-row md:items-end">
          <div className="space-y-space-xs">
            <div className="font-label-sm text-label-sm uppercase text-secondary">03 / Editorial Gallery</div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              {'Stills Built for Menus & Billboards'}
            </h2>
          </div>
          <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
            Shot on Full-Frame Mirrorless • Tethered Studio Lighting
          </span>
        </div>
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-12">
          <div className="group relative min-h-[420px] overflow-hidden rounded-xl bg-surface-container shadow-xl md:col-span-7">
            <img
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              src="/images/professional-content-creation-5.jpg"
              loading="lazy"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-surface-container-lowest/90 via-transparent to-transparent p-space-lg opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <div className="flex w-full items-center justify-between">
                <div>
                  <div className="font-title-lg text-title-lg text-on-surface">Wood-Fired Artisanal Menu</div>
                  <div className="font-body-sm text-body-sm text-on-surface-variant">
                    50mm f/1.8 • Softbox Key Light
                  </div>
                </div>
                <span className="rounded-full bg-secondary px-space-sm py-space-xs font-label-sm text-label-sm text-on-secondary">
                  Editorial Still
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-gutter md:col-span-5">
            <div className="group relative h-52 overflow-hidden rounded-xl bg-surface-container shadow-xl">
              <img
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                src="/images/professional-content-creation-6.jpg"
                loading="lazy"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-surface-container-lowest/90 via-transparent to-transparent p-space-md opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="font-title-lg text-title-lg text-on-surface">Evening Dining Ambience</div>
              </div>
            </div>
            <div className="group relative h-52 overflow-hidden rounded-xl bg-surface-container shadow-xl">
              <img
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                src="/images/professional-content-creation-7.jpg"
                loading="lazy"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-surface-container-lowest/90 via-transparent to-transparent p-space-md opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="font-title-lg text-title-lg text-on-surface">{'Dessert & Pastry Macro'}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FromConceptToCravingInSection() {
  return (
    <section className="w-full bg-surface-container-low py-space-xl">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="mb-space-xl space-y-space-xs">
          <div className="font-label-sm text-label-sm uppercase text-secondary">04 / The Process</div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">
            From Concept to Craving in 4 Steps
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-space-md rounded-xl bg-surface-container p-space-lg shadow-md">
            <div className="font-headline-lg text-headline-lg text-secondary">01</div>
            <h3 className="font-title-lg text-title-lg text-on-surface">{'Discovery & Moodboard'}</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              We audit your brand, signature dishes, and target audience to build a tailored shot list and
              visual direction.
            </p>
          </div>
          <div className="space-y-space-md rounded-xl bg-surface-container p-space-lg shadow-md">
            <div className="font-headline-lg text-headline-lg text-secondary">02</div>
            <h3 className="font-title-lg text-title-lg text-on-surface">On-Site Production</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Our crew arrives with cinema rigs, studio strobes, and props—working smoothly alongside your
              kitchen team.
            </p>
          </div>
          <div className="space-y-space-md rounded-xl bg-surface-container p-space-lg shadow-md">
            <div className="font-headline-lg text-headline-lg text-secondary">03</div>
            <h3 className="font-title-lg text-title-lg text-on-surface">{'Color & Sound Edit'}</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Precision color grading, rhythmic cuts, and licensed audio that give your brand an unmistakable
              signature look.
            </p>
          </div>
          <div className="space-y-space-md rounded-xl bg-surface-container p-space-lg shadow-md">
            <div className="font-headline-lg text-headline-lg text-secondary">04</div>
            <h3 className="font-title-lg text-title-lg text-on-surface">{'Delivery & Launch'}</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Organized cloud delivery in every aspect ratio—ready for Instagram Reels, Meta Ads, Zomato, and
              print.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function LetsMakeYourMenuUnforgettableSection() {
  return (
    <section className="w-full bg-surface-container-low py-space-xl">
      <div className="mx-auto max-w-7xl space-y-space-xl px-margin">
        <div className="flex flex-col items-start justify-between gap-space-lg rounded-xl bg-surface-container p-space-xl shadow-xl lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-space-xs">
            <div className="font-label-sm text-label-sm uppercase text-secondary">Ready to Shoot?</div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              Let’s Make Your Menu Unforgettable.
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Book a creative consultation for your restaurant or café in Chandigarh, Mohali, or Panchkula.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-space-xs rounded-full bg-secondary px-space-lg py-space-sm font-label-lg text-label-lg text-on-secondary shadow-lg transition-all hover:bg-primary-container hover:text-on-primary-container"
          >
            <span>Book a Consultation</span>
            <span className="material-symbols-outlined text-lg">arrow_forward</span>
          </Link>
        </div>
        <div className="space-y-space-md">
          <div className="font-label-sm text-label-sm uppercase text-on-surface-variant">
            Explore Related Services
          </div>
          <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
            <Link
              to="/services/social-media-management"
              className="group flex items-center justify-between rounded-xl bg-surface-container p-space-lg transition-all hover:bg-surface-container-high"
            >
              <div>
                <div className="font-title-lg text-title-lg text-on-surface">Social Media Management</div>
                <div className="font-body-sm text-body-sm text-on-surface-variant">
                  {'Daily storytelling & community growth'}
                </div>
              </div>
              <span className="material-symbols-outlined text-secondary transition-transform group-hover:translate-x-1">
                arrow_forward
              </span>
            </Link>
            <Link
              to="/services/paid-advertising"
              className="group flex items-center justify-between rounded-xl bg-surface-container p-space-lg transition-all hover:bg-surface-container-high"
            >
              <div>
                <div className="font-title-lg text-title-lg text-on-surface">Paid Advertising</div>
                <div className="font-body-sm text-body-sm text-on-surface-variant">
                  {'High-ROAS Meta & Google local ads'}
                </div>
              </div>
              <span className="material-symbols-outlined text-secondary transition-transform group-hover:translate-x-1">
                arrow_forward
              </span>
            </Link>
            <Link
              to="/services/website-development"
              className="group flex items-center justify-between rounded-xl bg-surface-container p-space-lg transition-all hover:bg-surface-container-high"
            >
              <div>
                <div className="font-title-lg text-title-lg text-on-surface">
                  Restaurant Website Development
                </div>
                <div className="font-body-sm text-body-sm text-on-surface-variant">
                  Fast, conversion-driven web experiences
                </div>
              </div>
              <span className="material-symbols-outlined text-secondary transition-transform group-hover:translate-x-1">
                arrow_forward
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
