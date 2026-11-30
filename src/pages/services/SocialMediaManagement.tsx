import { Link } from 'react-router-dom';
import clsx from 'clsx';
import PageMeta from '../../components/ui/PageMeta';
import { useState } from 'react';
import { onActivate } from '../../lib/a11y';

export default function SocialMediaManagement() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  return (
    <>
      <PageMeta
        title="Social Media Management | Grow With US."
        description="Instagram management, content strategy and reporting for restaurants and cafés."
      />
      <div className="flex w-full flex-col">
        <TurnYourSocialPresenceIntoSection />
        <EverythingYourInstagramNeedsToSection />
        <ContentPillarsAndMonthlyCalendarSection />
        <HowWeRunYourInstagramSection />
        <TransparentPackagesBuiltForHospitalitySection />
        <section className="w-full bg-surface-container-low py-space-xl">
          <div className="mx-auto max-w-4xl px-margin">
            <div className="mb-space-lg text-center">
              <div className="mb-space-xs font-label-sm text-label-sm uppercase tracking-widest text-secondary">
                05 / FAQ
              </div>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">Common Questions</h2>
            </div>
            <div className="space-y-space-sm" id="faq-list">
              <div
                className="faq-item cursor-pointer rounded-xl bg-surface-container p-space-md"
                onClick={() => setOpenFaq(openFaq === 0 ? null : 0)}
                onKeyDown={onActivate(() => setOpenFaq(openFaq === 0 ? null : 0))}
                role={'button'}
                tabIndex={0}
                aria-expanded={openFaq === 0}
              >
                <div className="flex items-center justify-between gap-space-sm">
                  <h3 className="font-title-lg text-title-lg text-on-surface">
                    Do you manage Facebook or other platforms?
                  </h3>
                  <span
                    className="material-symbols-outlined faq-icon text-secondary transition-transform"
                    style={{ transform: openFaq === 0 ? 'rotate(180deg)' : 'rotate(0deg)' }}
                  >
                    expand_more
                  </span>
                </div>
                <p
                  className={clsx(
                    'faq-answer mt-space-sm font-body-sm text-body-sm text-on-surface-variant',
                    openFaq === 0 ? '' : 'hidden',
                  )}
                >
                  {
                    'No. We specialize exclusively in Instagram management for restaurants and cafés, because that is where Chandigarh & Mohali diners discover new places, check menus, and tag friends.'
                  }
                </p>
              </div>
              <div
                className="faq-item cursor-pointer rounded-xl bg-surface-container p-space-md"
                onClick={() => setOpenFaq(openFaq === 1 ? null : 1)}
                onKeyDown={onActivate(() => setOpenFaq(openFaq === 1 ? null : 1))}
                role={'button'}
                tabIndex={0}
                aria-expanded={openFaq === 1}
              >
                <div className="flex items-center justify-between gap-space-sm">
                  <h3 className="font-title-lg text-title-lg text-on-surface">
                    Do we need to provide our own photos and videos?
                  </h3>
                  <span
                    className="material-symbols-outlined faq-icon text-secondary transition-transform"
                    style={{ transform: openFaq === 1 ? 'rotate(180deg)' : 'rotate(0deg)' }}
                  >
                    expand_more
                  </span>
                </div>
                <p
                  className={clsx(
                    'faq-answer mt-space-sm font-body-sm text-body-sm text-on-surface-variant',
                    openFaq === 1 ? '' : 'hidden',
                  )}
                >
                  Not with our Restaurant Growth and Complete Digital Partner packages—we conduct planned
                  on-site shoots at your venue. If you already have raw footage, we can also edit and
                  strategize around it.
                </p>
              </div>
              <div
                className="faq-item cursor-pointer rounded-xl bg-surface-container p-space-md"
                onClick={() => setOpenFaq(openFaq === 2 ? null : 2)}
                onKeyDown={onActivate(() => setOpenFaq(openFaq === 2 ? null : 2))}
                role={'button'}
                tabIndex={0}
                aria-expanded={openFaq === 2}
              >
                <div className="flex items-center justify-between gap-space-sm">
                  <h3 className="font-title-lg text-title-lg text-on-surface">
                    Do we get to approve posts before they go live?
                  </h3>
                  <span
                    className="material-symbols-outlined faq-icon text-secondary transition-transform"
                    style={{ transform: openFaq === 2 ? 'rotate(180deg)' : 'rotate(0deg)' }}
                  >
                    expand_more
                  </span>
                </div>
                <p
                  className={clsx(
                    'faq-answer mt-space-sm font-body-sm text-body-sm text-on-surface-variant',
                    openFaq === 2 ? '' : 'hidden',
                  )}
                >
                  Yes. You receive the full monthly content calendar and edited creatives in advance for
                  review and approval before anything is scheduled.
                </p>
              </div>
              <div
                className="faq-item cursor-pointer rounded-xl bg-surface-container p-space-md"
                onClick={() => setOpenFaq(openFaq === 3 ? null : 3)}
                onKeyDown={onActivate(() => setOpenFaq(openFaq === 3 ? null : 3))}
                role={'button'}
                tabIndex={0}
                aria-expanded={openFaq === 3}
              >
                <div className="flex items-center justify-between gap-space-sm">
                  <h3 className="font-title-lg text-title-lg text-on-surface">How soon can we start?</h3>
                  <span
                    className="material-symbols-outlined faq-icon text-secondary transition-transform"
                    style={{ transform: openFaq === 3 ? 'rotate(180deg)' : 'rotate(0deg)' }}
                  >
                    expand_more
                  </span>
                </div>
                <p
                  className={clsx(
                    'faq-answer mt-space-sm font-body-sm text-body-sm text-on-surface-variant',
                    openFaq === 3 ? '' : 'hidden',
                  )}
                >
                  Onboarding takes 3–5 days. Once we audit your account and complete the first shoot, your new
                  Instagram calendar goes live immediately.
                </p>
              </div>
            </div>
            <div className="mt-space-xl space-y-space-sm rounded-xl bg-surface-container p-space-lg text-center">
              <h3 className="font-headline-md text-headline-md text-on-surface">
                Ready to Own Your Local Feed?
              </h3>
              <p className="mx-auto max-w-xl font-body-md text-body-md text-on-surface-variant">
                Let's audit your current Instagram presence and map out your next 30 days of content.
              </p>
              <div className="pt-space-xs">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-space-xs rounded-full bg-secondary px-space-lg py-space-sm font-label-lg text-label-lg text-on-secondary transition-all hover:bg-primary-container hover:text-on-primary-container"
                >
                  <span>Book a Free Discovery Call</span>
                  <span className="material-symbols-outlined text-lg">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
        <script>
          {
            " document.querySelectorAll('.faq-item').forEach(item => { item.addEventListener('click', () => { const answer = item.querySelector('.faq-answer'); const icon = item.querySelector('.faq-icon'); const isOpen = !answer.classList.contains('hidden'); document.querySelectorAll('.faq-answer').forEach(a => a.classList.add('hidden')); document.querySelectorAll('.faq-icon').forEach(i => i.style.transform = 'rotate(0deg)'); if (!isOpen) { answer.classList.remove('hidden'); icon.style.transform = 'rotate(180deg)'; } }); }); "
          }
        </script>
      </div>
    </>
  );
}

function TurnYourSocialPresenceIntoSection() {
  return (
    <section className="relative w-full overflow-hidden py-space-xl lg:py-24">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="grid grid-cols-1 items-center gap-space-lg lg:grid-cols-12">
          <div className="space-y-space-md lg:col-span-7">
            <div className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-sm py-space-xs font-label-sm text-label-sm uppercase tracking-wider text-secondary">
              <span className="h-2 w-2 animate-pulse rounded-full bg-secondary" />
              <span>{'Instagram Management • Chandigarh & Mohali'}</span>
            </div>
            <h1 className="font-display-xl text-display-xl tracking-tight text-on-surface">
              {'Turn Your Social Presence Into a '}
              <span className="text-secondary">Stronger Brand.</span>
            </h1>
            <p className="max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
              {
                'We transform restaurant and café Instagram accounts into high-converting digital storefronts. From daily storytelling and viral Reels to strategic campaign planning, we build appetite and footfall across Chandigarh & Mohali.'
              }
            </p>
            <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
              <a
                className="inline-flex items-center gap-space-xs rounded-full bg-secondary px-space-lg py-space-sm font-label-lg text-label-lg text-on-secondary shadow-lg transition-all hover:bg-primary-container hover:text-on-primary-container"
                href="#packages"
              >
                <span>View Monthly Packages</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </a>
              <a
                className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-lg py-space-sm font-label-lg text-label-lg text-on-surface transition-all hover:bg-surface-bright"
                href="#calendar"
              >
                <span>Explore Content Calendar</span>
              </a>
            </div>
            <div className="grid max-w-lg grid-cols-3 gap-space-md pt-space-md">
              <div>
                <div className="font-headline-md text-headline-md text-secondary">100%</div>
                <div className="font-body-sm text-body-sm text-on-surface-variant">Instagram Focused</div>
              </div>
              <div>
                <div className="font-headline-md text-headline-md text-on-surface">30 Days</div>
                <div className="font-body-sm text-body-sm text-on-surface-variant">Planned in Advance</div>
              </div>
              <div>
                <div className="font-headline-md text-headline-md text-on-surface">24/7</div>
                <div className="font-body-sm text-body-sm text-on-surface-variant">Brand Consistency</div>
              </div>
            </div>
          </div>
          <div className="relative lg:col-span-5">
            <div className="pointer-events-none absolute -inset-4 rounded-full bg-secondary/10 blur-3xl" />
            <div className="relative rounded-xl bg-surface-container p-space-md shadow-2xl">
              <div className="flex items-center justify-between pb-space-sm">
                <div className="flex items-center gap-space-xs">
                  <span className="font-title-lg text-title-lg text-on-surface">kissa.chandigarh</span>
                  <span
                    className="material-symbols-outlined text-base text-secondary"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    verified
                  </span>
                </div>
                <div className="flex items-center gap-space-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-xl">add_box</span>
                  <span className="material-symbols-outlined text-xl">menu</span>
                </div>
              </div>
              <div className="flex items-center gap-space-md py-space-sm">
                <div className="h-20 w-20 shrink-0 rounded-full bg-gradient-to-tr from-secondary via-primary-container to-tertiary-fixed-dim p-0.5">
                  <img
                    className="h-full w-full rounded-full object-cover"
                    src="/images/social-media-management-1.jpg"
                  />
                </div>
                <div className="grid flex-1 grid-cols-3 gap-space-sm text-center">
                  <div>
                    <div className="font-title-lg text-title-lg text-on-surface">248</div>
                    <div className="font-label-sm text-label-sm text-on-surface-variant">Posts</div>
                  </div>
                  <div>
                    <div className="font-title-lg text-title-lg text-on-surface">18.4K</div>
                    <div className="font-label-sm text-label-sm text-on-surface-variant">Followers</div>
                  </div>
                  <div>
                    <div className="font-title-lg text-title-lg text-on-surface">142</div>
                    <div className="font-label-sm text-label-sm text-on-surface-variant">Following</div>
                  </div>
                </div>
              </div>
              <div className="space-y-1 pb-space-sm">
                <div className="font-label-lg text-label-lg text-on-surface">
                  {'Kissa Specialty Coffee & Kitchen'}
                </div>
                <div className="font-body-sm text-body-sm text-on-surface-variant">
                  {'Artisanal roasts & wood-fired plates in Sector 7, Chandigarh.'}
                  <br />
                  Open Daily: 8:30 AM – 11:30 PM
                  <br />
                  <span className="text-secondary">linktr.ee/kissachandigarh</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-space-xs pb-space-md">
                <button
                  className="rounded-lg bg-secondary py-space-xs font-label-lg text-label-lg text-on-secondary"
                  type="button"
                >
                  Reserve Table
                </button>
                <button
                  className="rounded-lg bg-surface-container-high py-space-xs font-label-lg text-label-lg text-on-surface"
                  type="button"
                >
                  View Menu
                </button>
              </div>
              <div className="grid grid-cols-3 gap-1.5 overflow-hidden rounded-lg">
                <div className="group relative aspect-square overflow-hidden bg-surface-container-high">
                  <img
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    src="/images/social-media-management-2.jpg"
                  />{' '}
                  <span className="material-symbols-outlined absolute right-2 top-2 text-sm text-on-surface drop-shadow">
                    movie
                  </span>
                </div>
                <div className="group relative aspect-square overflow-hidden bg-surface-container-high">
                  <img
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    src="/images/social-media-management-3.jpg"
                  />
                </div>
                <div className="group relative aspect-square overflow-hidden bg-surface-container-high">
                  <img
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    src="/images/social-media-management-4.jpg"
                  />{' '}
                  <span className="material-symbols-outlined absolute right-2 top-2 text-sm text-on-surface drop-shadow">
                    movie
                  </span>
                </div>
                <div className="group relative aspect-square overflow-hidden bg-surface-container-high">
                  <img
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    src="/images/social-media-management-5.jpg"
                  />
                </div>
                <div className="group relative aspect-square overflow-hidden bg-surface-container-high">
                  <img
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    src="/images/social-media-management-6.jpg"
                  />{' '}
                  <span className="material-symbols-outlined absolute right-2 top-2 text-sm text-on-surface drop-shadow">
                    movie
                  </span>
                </div>
                <div className="group relative aspect-square overflow-hidden bg-surface-container-high">
                  <img
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    src="/images/social-media-management-7.jpg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function EverythingYourInstagramNeedsToSection() {
  return (
    <section className="w-full bg-surface-container-low py-space-xl">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="mb-space-lg flex flex-col justify-between gap-space-md md:flex-row md:items-end">
          <div>
            <div className="mb-space-xs font-label-sm text-label-sm uppercase tracking-widest text-secondary">
              01 / Core Capabilities
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              Everything Your Instagram Needs to Grow.
            </h2>
          </div>
          <p className="max-w-md font-body-md text-body-md text-on-surface-variant">
            A complete, end-to-end Instagram management engine built specifically for restaurants, cafés, and
            hospitality brands.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-space-md md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="mb-space-md flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/15 text-secondary">
              <span className="material-symbols-outlined">smartphone</span>
            </div>
            <h3 className="mb-space-xs font-headline-sm text-headline-sm text-on-surface">
              Instagram Management
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {
                'Complete profile optimization, bio & highlight structuring, link-in-bio setup, and daily account stewardship.'
              }
            </p>
          </div>
          <div className="rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="mb-space-md flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/15 text-secondary">
              <span className="material-symbols-outlined">explore</span>
            </div>
            <h3 className="mb-space-xs font-headline-sm text-headline-sm text-on-surface">
              Content Strategy
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {
                'Tailored positioning, audience mapping for Chandigarh & Mohali diners, and monthly creative direction.'
              }
            </p>
          </div>
          <div className="rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="mb-space-md flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/15 text-secondary">
              <span className="material-symbols-outlined">movie</span>
            </div>
            <h3 className="mb-space-xs font-headline-sm text-headline-sm text-on-surface">Reels</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              High-retention short-form vertical videos engineered for discovery, trending audio hooks, and
              local reach.
            </p>
          </div>
          <div className="rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="mb-space-md flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/15 text-secondary">
              <span className="material-symbols-outlined">grid_view</span>
            </div>
            <h3 className="mb-space-xs font-headline-sm text-headline-sm text-on-surface">Posts</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Cohesive feed posts and carousels designed to elevate your grid aesthetic and showcase your
              menu.
            </p>
          </div>
          <div className="rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="mb-space-md flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/15 text-secondary">
              <span className="material-symbols-outlined">amp_stories</span>
            </div>
            <h3 className="mb-space-xs font-headline-sm text-headline-sm text-on-surface">Stories</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Daily behind-the-scenes, polls, chef specials, and interactive stickers that keep regulars
              engaged.
            </p>
          </div>
          <div className="rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="mb-space-md flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/15 text-secondary">
              <span className="material-symbols-outlined">edit_note</span>
            </div>
            <h3 className="mb-space-xs font-headline-sm text-headline-sm text-on-surface">Captions</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Appetite-inducing copywriting with local SEO keywords, clear calls-to-action, and curated
              hashtag sets.
            </p>
          </div>
          <div className="rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="mb-space-md flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/15 text-secondary">
              <span className="material-symbols-outlined">schedule_send</span>
            </div>
            <h3 className="mb-space-xs font-headline-sm text-headline-sm text-on-surface">
              Content Scheduling
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Consistent publishing at peak local dining hours so your brand stays top-of-mind before lunch
              and dinner.
            </p>
          </div>
          <div className="rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="mb-space-md flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/15 text-secondary">
              <span className="material-symbols-outlined">campaign</span>
            </div>
            <h3 className="mb-space-xs font-headline-sm text-headline-sm text-on-surface">
              Campaign Planning
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Seasonal menu launches, weekend brunch pushes, festive offers, and influencer collaboration
              rollouts.
            </p>
          </div>
          <div className="rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="mb-space-md flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/15 text-secondary">
              <span className="material-symbols-outlined">monitoring</span>
            </div>
            <h3 className="mb-space-xs font-headline-sm text-headline-sm text-on-surface">
              Performance Reporting
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Clear monthly breakdowns of reach, engagement, follower growth, and top-performing content
              formats.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContentPillarsAndMonthlyCalendarSection() {
  return (
    <section className="w-full py-space-xl" id="calendar">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="grid grid-cols-1 gap-space-lg lg:grid-cols-12">
          <div className="space-y-space-md lg:col-span-4">
            <div className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
              02 / Strategic Structure
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              {'Content Pillars & Monthly Calendar'}
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              We never post at random. Every month is structured around four proven hospitality content
              pillars that balance discovery, cravings, and trust.
            </p>
            <div className="space-y-space-sm pt-space-xs">
              <div className="rounded-xl bg-surface-container p-space-md">
                <div className="mb-1 flex items-center justify-between">
                  <span className="font-title-lg text-title-lg text-on-surface">
                    {'Signature Dishes & Drinks'}
                  </span>
                  <span className="font-label-sm text-label-sm text-secondary">40%</span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Hero plates, pour shots, and chef-curated specials that trigger immediate cravings.
                </p>
              </div>
              <div className="rounded-xl bg-surface-container p-space-md">
                <div className="mb-1 flex items-center justify-between">
                  <span className="font-title-lg text-title-lg text-on-surface">{'Ambience & Vibe'}</span>
                  <span className="font-label-sm text-label-sm text-secondary">25%</span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Evening lighting, music, seating, and the experience of dining at your venue.
                </p>
              </div>
              <div className="rounded-xl bg-surface-container p-space-md">
                <div className="mb-1 flex items-center justify-between">
                  <span className="font-title-lg text-title-lg text-on-surface">Behind the Scenes</span>
                  <span className="font-label-sm text-label-sm text-secondary">20%</span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Kitchen prep, barista craft, and the people behind the flavours.
                </p>
              </div>
              <div className="rounded-xl bg-surface-container p-space-md">
                <div className="mb-1 flex items-center justify-between">
                  <span className="font-title-lg text-title-lg text-on-surface">{'Community & Offers'}</span>
                  <span className="font-label-sm text-label-sm text-secondary">15%</span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Guest reactions, weekend events, and seasonal promotions.
                </p>
              </div>
            </div>
          </div>
          <div className="rounded-xl bg-surface-container p-space-lg lg:col-span-8">
            <div className="mb-space-md flex flex-wrap items-center justify-between gap-space-sm">
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">Sample Weekly Cadence</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {'Illustrative 7-day Instagram schedule for a Chandigarh & Mohali restaurant'}
                </p>
              </div>
              <span className="rounded-full bg-secondary/15 px-space-sm py-space-xs font-label-sm text-label-sm text-secondary">
                4 Reels + 3 Posts + Daily Stories
              </span>
            </div>
            <div className="grid grid-cols-1 gap-space-sm sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-space-xs rounded-xl bg-surface-container-high p-space-md">
                <div className="flex items-center justify-between">
                  <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">Mon</span>
                  <span className="rounded-full bg-secondary px-2 py-0.5 font-label-sm text-label-sm text-on-secondary">
                    Reel
                  </span>
                </div>
                <div className="font-title-lg text-title-lg text-on-surface">Chef's Prep Hook</div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {'Fast-cut dough & sauce prep with ASMR kitchen audio.'}
                </p>
              </div>
              <div className="space-y-space-xs rounded-xl bg-surface-container-high p-space-md">
                <div className="flex items-center justify-between">
                  <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">Tue</span>
                  <span className="rounded-full bg-surface-container px-2 py-0.5 font-label-sm text-label-sm text-on-surface">
                    Post
                  </span>
                </div>
                <div className="font-title-lg text-title-lg text-on-surface">Signature Dish</div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {'Hero plate carousel with tasting notes & pairing.'}
                </p>
              </div>
              <div className="space-y-space-xs rounded-xl bg-surface-container-high p-space-md">
                <div className="flex items-center justify-between">
                  <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">Wed</span>
                  <span className="rounded-full bg-secondary px-2 py-0.5 font-label-sm text-label-sm text-on-secondary">
                    Reel
                  </span>
                </div>
                <div className="font-title-lg text-title-lg text-on-surface">Barista / Bar Pour</div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Slow-motion pour transition with trending audio.
                </p>
              </div>
              <div className="space-y-space-xs rounded-xl bg-surface-container-high p-space-md">
                <div className="flex items-center justify-between">
                  <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">Thu</span>
                  <span className="rounded-full bg-surface-container px-2 py-0.5 font-label-sm text-label-sm text-on-surface">
                    Post
                  </span>
                </div>
                <div className="font-title-lg text-title-lg text-on-surface">{'Ambience & Seating'}</div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Golden hour / evening interior showcase for date nights.
                </p>
              </div>
              <div className="space-y-space-xs rounded-xl bg-surface-container-high p-space-md">
                <div className="flex items-center justify-between">
                  <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">Fri</span>
                  <span className="rounded-full bg-secondary px-2 py-0.5 font-label-sm text-label-sm text-on-secondary">
                    Reel
                  </span>
                </div>
                <div className="font-title-lg text-title-lg text-on-surface">Weekend Vibe Push</div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {'High-energy table spread & reservation CTA.'}
                </p>
              </div>
              <div className="space-y-space-xs rounded-xl bg-surface-container-high p-space-md">
                <div className="flex items-center justify-between">
                  <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">Sat</span>
                  <span className="rounded-full bg-surface-container px-2 py-0.5 font-label-sm text-label-sm text-on-surface">
                    Stories
                  </span>
                </div>
                <div className="font-title-lg text-title-lg text-on-surface">{'Live Crowd & Polls'}</div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Real-time atmosphere, guest tags, and dish polls.
                </p>
              </div>
              <div className="space-y-space-xs rounded-xl bg-surface-container-high p-space-md sm:col-span-2">
                <div className="flex items-center justify-between">
                  <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">Sun</span>
                  <span className="rounded-full bg-secondary px-2 py-0.5 font-label-sm text-label-sm text-on-secondary">
                    Reel + Post
                  </span>
                </div>
                <div className="font-title-lg text-title-lg text-on-surface">
                  {'Sunday Brunch & Community Recap'}
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Highlighting weekend specials, family dining moments, and upcoming week's menu teasers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowWeRunYourInstagramSection() {
  return (
    <section className="w-full bg-surface-container-low py-space-xl">
      <div className="mx-auto max-w-7xl space-y-space-xl px-margin">
        <div>
          <div className="mb-space-xs font-label-sm text-label-sm uppercase tracking-widest text-secondary">
            03 / Our Process
          </div>
          <h2 className="mb-space-lg font-headline-lg text-headline-lg text-on-surface">
            How We Run Your Instagram
          </h2>
          <div className="grid grid-cols-1 gap-space-md sm:grid-cols-2 lg:grid-cols-5">
            <div className="rounded-xl bg-surface-container p-space-md">
              <div className="mb-space-xs font-headline-md text-headline-md text-secondary">01</div>
              <div className="mb-1 font-title-lg text-title-lg text-on-surface">{'Audit & Strategy'}</div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {
                  'We review your current profile, competitors in Chandigarh & Mohali, and define your visual tone.'
                }
              </p>
            </div>
            <div className="rounded-xl bg-surface-container p-space-md">
              <div className="mb-space-xs font-headline-md text-headline-md text-secondary">02</div>
              <div className="mb-1 font-title-lg text-title-lg text-on-surface">Content Shoot</div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Planned on-site shoots capturing dishes, drinks, ambience, and Reels in one efficient session.
              </p>
            </div>
            <div className="rounded-xl bg-surface-container p-space-md">
              <div className="mb-space-xs font-headline-md text-headline-md text-secondary">03</div>
              <div className="mb-1 font-title-lg text-title-lg text-on-surface">{'Edit & Copy'}</div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Color-graded visuals, snappy Reel edits, and appetite-driven captions with local hashtags.
              </p>
            </div>
            <div className="rounded-xl bg-surface-container p-space-md">
              <div className="mb-space-xs font-headline-md text-headline-md text-secondary">04</div>
              <div className="mb-1 font-title-lg text-title-lg text-on-surface">{'Approve & Schedule'}</div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                You review the monthly calendar in advance; we schedule every post at peak dining hours.
              </p>
            </div>
            <div className="rounded-xl bg-surface-container p-space-md">
              <div className="mb-space-xs font-headline-md text-headline-md text-secondary">05</div>
              <div className="mb-1 font-title-lg text-title-lg text-on-surface">{'Report & Refine'}</div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Monthly insights on what drove the most reach, saves, and profile visits to double down next
                month.
              </p>
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-surface-container p-space-lg">
          <div className="mb-space-lg flex flex-col justify-between gap-space-sm md:flex-row md:items-center">
            <div>
              <div className="mb-space-xs inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-sm py-space-xs font-label-sm text-label-sm uppercase text-secondary">
                <span className="material-symbols-outlined text-sm">info</span>
                <span>Illustrative Performance Dashboard</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface">
                What Consistent Growth Looks Like
              </h3>
            </div>
            <p className="max-w-sm font-body-sm text-body-sm text-on-surface-variant">
              {
                '*Sample illustrative metrics showing typical 90-day trajectory for an active Chandigarh & Mohali hospitality account.'
              }
            </p>
          </div>
          <div className="mb-space-lg grid grid-cols-1 gap-space-md sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl bg-surface-container-high p-space-md">
              <div className="font-label-sm text-label-sm text-on-surface-variant">
                Monthly Accounts Reached
              </div>
              <div className="mt-1 font-headline-md text-headline-md text-on-surface">84.2K</div>
              <div className="mt-1 font-label-sm text-label-sm text-secondary">+142% vs. baseline</div>
            </div>
            <div className="rounded-xl bg-surface-container-high p-space-md">
              <div className="font-label-sm text-label-sm text-on-surface-variant">Reels Plays (30 Days)</div>
              <div className="mt-1 font-headline-md text-headline-md text-on-surface">112.5K</div>
              <div className="mt-1 font-label-sm text-label-sm text-secondary">Local discovery driven</div>
            </div>
            <div className="rounded-xl bg-surface-container-high p-space-md">
              <div className="font-label-sm text-label-sm text-on-surface-variant">Profile Visits</div>
              <div className="mt-1 font-headline-md text-headline-md text-on-surface">9,480</div>
              <div className="mt-1 font-label-sm text-label-sm text-secondary">+88% high-intent traffic</div>
            </div>
            <div className="rounded-xl bg-surface-container-high p-space-md">
              <div className="font-label-sm text-label-sm text-on-surface-variant">{'Saves & Shares'}</div>
              <div className="mt-1 font-headline-md text-headline-md text-on-surface">3,120</div>
              <div className="mt-1 font-label-sm text-label-sm text-secondary">Strongest dining intent</div>
            </div>
          </div>
          <div className="rounded-xl bg-surface-container-high p-space-md">
            <div className="mb-space-sm flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface">
                Illustrative 6-Month Reach Trajectory
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                Organic + Reels Momentum
              </span>
            </div>
            <div className="flex h-36 w-full items-end gap-space-sm pt-space-md">
              <div className="flex flex-1 flex-col items-center gap-1">
                <div className="h-8 w-full rounded-t-lg bg-surface-container" />
                <span className="font-label-sm text-label-sm text-on-surface-variant">M1</span>
              </div>
              <div className="flex flex-1 flex-col items-center gap-1">
                <div className="h-12 w-full rounded-t-lg bg-surface-container" />
                <span className="font-label-sm text-label-sm text-on-surface-variant">M2</span>
              </div>
              <div className="flex flex-1 flex-col items-center gap-1">
                <div className="h-16 w-full rounded-t-lg bg-secondary/40" />
                <span className="font-label-sm text-label-sm text-on-surface-variant">M3</span>
              </div>
              <div className="flex flex-1 flex-col items-center gap-1">
                <div className="h-20 w-full rounded-t-lg bg-secondary/60" />
                <span className="font-label-sm text-label-sm text-on-surface-variant">M4</span>
              </div>
              <div className="flex flex-1 flex-col items-center gap-1">
                <div className="h-24 w-full rounded-t-lg bg-secondary/80" />
                <span className="font-label-sm text-label-sm text-on-surface-variant">M5</span>
              </div>
              <div className="flex flex-1 flex-col items-center gap-1">
                <div className="h-28 w-full rounded-t-lg bg-secondary" />
                <span className="font-label-sm text-label-sm text-secondary">M6</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TransparentPackagesBuiltForHospitalitySection() {
  return (
    <section className="w-full py-space-xl" id="packages">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="mx-auto mb-space-xl max-w-2xl text-center">
          <div className="mb-space-xs font-label-sm text-label-sm uppercase tracking-widest text-secondary">
            04 / Monthly Retainers
          </div>
          <h2 className="mb-space-sm font-headline-lg text-headline-lg text-on-surface">
            Transparent Packages Built for Hospitality
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Choose the level of Instagram growth and digital support that matches your restaurant's stage.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-space-lg lg:grid-cols-3">
          <div className="flex flex-col justify-between rounded-xl bg-surface-container p-space-lg">
            <div>
              <div className="mb-space-xs font-label-sm text-label-sm uppercase text-on-surface-variant">
                Starter
              </div>
              <h3 className="mb-space-xs font-headline-sm text-headline-sm text-on-surface">
                Digital Presence
              </h3>
              <div className="mb-space-md flex items-baseline gap-1">
                <span className="font-headline-lg text-headline-lg text-on-surface">₹14,999</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">/month</span>
              </div>
              <p className="mb-space-md font-body-sm text-body-sm text-on-surface-variant">
                Ideal for cafés and outlets establishing a clean, consistent Instagram presence.
              </p>
              <ul className="mb-space-lg space-y-space-xs font-body-sm text-body-sm text-on-surface-variant">
                <li className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-base text-secondary">check</span>
                  <span>{'12 Instagram Posts & Reels / month'}</span>
                </li>
                <li className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-base text-secondary">check</span>
                  <span>{'Stories & Highlight Management'}</span>
                </li>
                <li className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-base text-secondary">check</span>
                  <span>{'Captions, Hashtags & Scheduling'}</span>
                </li>
                <li className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-base text-secondary">check</span>
                  <span>Monthly Performance Report</span>
                </li>
              </ul>
            </div>
            <Link
              to="/contact"
              className="w-full rounded-full bg-surface-container-high py-space-sm text-center font-label-lg text-label-lg text-on-surface transition-colors hover:bg-secondary hover:text-on-secondary"
            >
              {' Get Started '}
            </Link>
          </div>
          <div className="relative flex flex-col justify-between rounded-xl bg-surface-container-high p-space-lg shadow-2xl">
            <div className="absolute -top-3 right-6 rounded-full bg-secondary px-space-sm py-1 font-label-sm text-label-sm uppercase text-on-secondary">
              Most Popular
            </div>
            <div>
              <div className="mb-space-xs font-label-sm text-label-sm uppercase text-secondary">Growth</div>
              <h3 className="mb-space-xs font-headline-sm text-headline-sm text-on-surface">
                Restaurant Growth
              </h3>
              <div className="mb-space-md flex items-baseline gap-1">
                <span className="font-headline-lg text-headline-lg text-secondary">₹24,999</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">/month</span>
              </div>
              <p className="mb-space-md font-body-sm text-body-sm text-on-surface-variant">
                Our signature package for ambitious restaurants scaling reach, reels, and table bookings.
              </p>
              <ul className="mb-space-lg space-y-space-xs font-body-sm text-body-sm text-on-surface">
                <li className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-base text-secondary">check</span>
                  <span>{'20+ Instagram Posts & Reels / month'}</span>
                </li>
                <li className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-base text-secondary">check</span>
                  <span>Monthly On-Site Content Shoot</span>
                </li>
                <li className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-base text-secondary">check</span>
                  <span>{'Daily Stories & Campaign Planning'}</span>
                </li>
                <li className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-base text-secondary">check</span>
                  <span>{'Detailed Analytics & Strategy Call'}</span>
                </li>
              </ul>
            </div>
            <Link
              to="/contact"
              className="w-full rounded-full bg-secondary py-space-sm text-center font-label-lg text-label-lg text-on-secondary transition-colors hover:bg-primary-container hover:text-on-primary-container"
            >
              {' Choose Restaurant Growth '}
            </Link>
          </div>
          <div className="flex flex-col justify-between rounded-xl bg-surface-container p-space-lg">
            <div>
              <div className="mb-space-xs font-label-sm text-label-sm uppercase text-on-surface-variant">
                Full Stack
              </div>
              <h3 className="mb-space-xs font-headline-sm text-headline-sm text-on-surface">
                Complete Digital Partner
              </h3>
              <div className="mb-space-md flex items-baseline gap-1">
                <span className="font-headline-lg text-headline-lg text-on-surface">₹34,999</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">/month</span>
              </div>
              <p className="mb-space-md font-body-sm text-body-sm text-on-surface-variant">
                End-to-end Instagram dominance paired with paid local ads and automation support.
              </p>
              <ul className="mb-space-lg space-y-space-xs font-body-sm text-body-sm text-on-surface-variant">
                <li className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-base text-secondary">check</span>
                  <span>{'28+ Instagram Posts & Reels / month'}</span>
                </li>
                <li className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-base text-secondary">check</span>
                  <span>2 Monthly On-Site Shoots</span>
                </li>
                <li className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-base text-secondary">check</span>
                  <span>Paid Ad Campaign Management</span>
                </li>
                <li className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-base text-secondary">check</span>
                  <span>{'Priority Support & Custom Campaigns'}</span>
                </li>
              </ul>
            </div>
            <Link
              to="/contact"
              className="w-full rounded-full bg-surface-container-high py-space-sm text-center font-label-lg text-label-lg text-on-surface transition-colors hover:bg-secondary hover:text-on-secondary"
            >
              {' Partner With Us '}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
