import { Link } from 'react-router-dom';
import clsx from 'clsx';
import PageMeta from '../../components/ui/PageMeta';
import { useState } from 'react';
import { reviewReplies, type ReviewRepliesKey } from '../../data/reviewReplies';

export default function GoogleBusinessProfile() {
  const [mockup, setMockup] = useState('search');
  const [tone, setTone] = useState<ReviewRepliesKey>('positive');
  return (
    <>
      <PageMeta
        title="Google Business Profile Management | Grow With US."
        description="Get found on Google Search and Maps by diners in Chandigarh & Mohali."
      />
      <div className="flex w-full flex-col">
        <BeFoundWhenCustomersAreSection />
        <section className="w-full bg-surface-container-low py-space-xl" id="mockups">
          <div className="mx-auto max-w-7xl px-margin">
            <div className="mb-space-lg flex flex-col justify-between gap-space-md md:flex-row md:items-end">
              <div className="max-w-2xl space-y-space-xs">
                <div className="font-label-sm text-label-sm uppercase text-secondary">
                  {'01 / Search & Maps Presence'}
                </div>
                <h2 className="font-headline-lg text-headline-lg text-on-surface">
                  How Diners See You First
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Fictional restaurant mockups demonstrating how an optimised profile commands attention
                  across Google Search and Google Maps in Chandigarh and Mohali.
                </p>
              </div>
              <div className="inline-flex self-start rounded-full bg-surface-container-high p-1">
                <button
                  data-mockup-tab="search"
                  type="button"
                  className={clsx(
                    'rounded-full px-space-md py-space-xs font-label-lg text-label-lg transition-all',
                    mockup === 'search' ? 'bg-secondary text-on-secondary' : 'text-on-surface-variant',
                  )}
                  onClick={() => setMockup('search')}
                >
                  Google Search
                </button>
                <button
                  data-mockup-tab="maps"
                  type="button"
                  className={clsx(
                    'rounded-full px-space-md py-space-xs font-label-lg text-label-lg transition-all hover:text-on-surface',
                    mockup === 'maps' ? 'bg-secondary text-on-secondary' : 'text-on-surface-variant',
                  )}
                  onClick={() => setMockup('maps')}
                >
                  Google Maps
                </button>
              </div>
            </div>
            <div
              id="mockup-search"
              className={clsx(
                'grid grid-cols-1 items-start gap-space-lg lg:grid-cols-12',
                mockup === 'search' ? '' : 'hidden',
              )}
            >
              <div className="rounded-xl bg-surface-container p-space-lg shadow-lg lg:col-span-7">
                <div className="mb-space-lg flex items-center gap-space-sm rounded-full bg-surface-container-lowest px-space-md py-space-sm">
                  <span className="material-symbols-outlined text-on-surface-variant">search</span>
                  <span className="font-body-md text-body-md text-on-surface">
                    best wood fired kitchen sector 26 chandigarh
                  </span>
                  <span className="material-symbols-outlined ml-auto text-secondary">mic</span>
                </div>
                <div className="space-y-space-md rounded-xl bg-surface-container-high p-space-lg">
                  <div className="flex flex-col justify-between gap-space-sm sm:flex-row sm:items-start">
                    <div>
                      <div className="flex items-center gap-space-xs">
                        <h3 className="font-headline-sm text-headline-sm text-on-surface">
                          {'Saffron & Smoke Kitchen'}
                        </h3>
                        <span className="rounded-full bg-secondary/20 px-2 py-0.5 font-label-sm text-label-sm text-secondary">
                          Verified
                        </span>
                      </div>
                      <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
                        {'Modern Indian & Wood-Fired Grill • Sector 26, Chandigarh'}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 self-start rounded-lg bg-surface-container-low px-space-sm py-space-xs">
                      <span
                        className="material-symbols-outlined text-base text-secondary"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        restaurant
                      </span>
                      <span className="font-label-sm text-label-sm text-on-surface">Dine-in • Takeaway</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-space-xs">
                    <img
                      className="h-28 w-full rounded-lg object-cover"
                      src="/images/google-business-profile-management-1.jpg"
                    />
                    <img
                      className="h-28 w-full rounded-lg object-cover"
                      src="/images/google-business-profile-management-2.jpg"
                    />
                    <img
                      className="h-28 w-full rounded-lg object-cover"
                      src="/images/google-business-profile-management-3.jpg"
                    />
                  </div>
                  <div className="flex flex-wrap gap-space-xs pt-space-xs">
                    <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-space-sm py-space-xs font-label-sm text-label-sm text-on-secondary">
                      <span className="material-symbols-outlined text-sm">directions</span>
                      {' Directions'}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-surface-container-low px-space-sm py-space-xs font-label-sm text-label-sm text-on-surface">
                      <span className="material-symbols-outlined text-sm">restaurant_menu</span>
                      {' Menu'}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-surface-container-low px-space-sm py-space-xs font-label-sm text-label-sm text-on-surface">
                      <span className="material-symbols-outlined text-sm">language</span>
                      {' Website'}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-surface-container-low px-space-sm py-space-xs font-label-sm text-label-sm text-on-surface">
                      <span className="material-symbols-outlined text-sm">call</span>
                      {' Call'}
                    </span>
                  </div>
                  <div className="space-y-1 rounded-lg bg-surface-container-low p-space-sm font-body-sm text-body-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-on-surface-variant">Address:</span>
                      <span className="text-on-surface">SCO 42, Madhya Marg, Sector 26, Chandigarh</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-on-surface-variant">Hours:</span>
                      <span className="text-secondary">Open • Closes 11:30 PM</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-on-surface-variant">Menu Link:</span>
                      <span className="text-on-surface">saffronandsmoke.example/menu</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-space-md lg:col-span-5">
                <div className="rounded-xl bg-surface-container p-space-lg shadow-md">
                  <div className="mb-space-xs font-label-sm text-label-sm uppercase text-secondary">
                    Why This Layout Converts
                  </div>
                  <h3 className="mb-space-sm font-headline-sm text-headline-sm text-on-surface">
                    Zero-Friction Diner Decisions
                  </h3>
                  <p className="mb-space-md font-body-md text-body-md text-on-surface-variant">
                    When hungry customers search on mobile, they rarely scroll past the local knowledge panel.
                    High-contrast food photography, verified opening hours, and direct menu links remove
                    hesitation.
                  </p>
                  <ul className="space-y-space-xs font-body-sm text-body-sm text-on-surface-variant">
                    <li className="flex items-center gap-space-xs">
                      <span className="material-symbols-outlined text-base text-secondary">check_circle</span>
                      <span>Direct menu URLs reduce third-party aggregator commissions</span>
                    </li>
                    <li className="flex items-center gap-space-xs">
                      <span className="material-symbols-outlined text-base text-secondary">check_circle</span>
                      <span>{'Accurate Sector & Phase pins prevent lost cab or foot traffic'}</span>
                    </li>
                    <li className="flex items-center gap-space-xs">
                      <span className="material-symbols-outlined text-base text-secondary">check_circle</span>
                      <span>Fresh dish photos signal active kitchen quality</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div
              id="mockup-maps"
              className={clsx(
                'grid grid-cols-1 items-start gap-space-lg lg:grid-cols-12',
                mockup === 'maps' ? '' : 'hidden',
              )}
            >
              <div className="space-y-space-md rounded-xl bg-surface-container p-space-lg shadow-lg lg:col-span-7">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">
                      Kaveri Courtyard Café
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {'Specialty Coffee & All-Day Brunch • Phase 7, Mohali'}
                    </p>
                  </div>
                  <span className="rounded-full bg-secondary px-space-sm py-1 font-label-sm text-label-sm text-on-secondary">
                    Pin Verified
                  </span>
                </div>
                <div
                  className="h-64 w-full rounded-xl bg-cover bg-center"
                  data-location="Phase 7, Mohali, Punjab"
                  style={{ backgroundImage: "url('/images/google-business-profile-management-4.png')" }}
                />
                <div className="grid grid-cols-1 gap-space-sm sm:grid-cols-3">
                  <div className="rounded-lg bg-surface-container-low p-space-sm">
                    <div className="font-label-sm text-label-sm text-on-surface-variant">
                      Primary Category
                    </div>
                    <div className="mt-1 font-body-md text-body-md text-on-surface">
                      Specialty Coffee Shop
                    </div>
                  </div>
                  <div className="rounded-lg bg-surface-container-low p-space-sm">
                    <div className="font-label-sm text-label-sm text-on-surface-variant">Service Options</div>
                    <div className="mt-1 font-body-md text-body-md text-on-surface">
                      Outdoor Seating • Wi-Fi
                    </div>
                  </div>
                  <div className="rounded-lg bg-surface-container-low p-space-sm">
                    <div className="font-label-sm text-label-sm text-on-surface-variant">Peak Hours</div>
                    <div className="mt-1 font-body-md text-body-md text-secondary">6:00 PM – 9:30 PM</div>
                  </div>
                </div>
              </div>
              <div className="space-y-space-sm rounded-xl bg-surface-container p-space-lg shadow-md lg:col-span-5">
                <div className="font-label-sm text-label-sm uppercase text-secondary">
                  {'Mohali & Chandigarh Precision'}
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  {'Exact Pin Placement & Attributes'}
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  In dense commercial markets like Sector 26, Sector 7, or Mohali Phase 7, an inaccurate map
                  pin sends diners to the wrong block. We verify coordinates, parking attributes, and
                  accessibility tags.
                </p>
              </div>
            </div>
          </div>
        </section>
        <EverythingYourProfileNeedsSection />
        <section className="w-full bg-surface-container-low py-space-xl">
          <div className="mx-auto max-w-7xl px-margin">
            <div className="grid grid-cols-1 items-stretch gap-space-lg lg:grid-cols-12">
              <div className="flex flex-col justify-between rounded-xl bg-surface-container p-space-lg shadow-lg lg:col-span-6">
                <div>
                  <div className="mb-space-md flex items-center justify-between">
                    <span className="font-label-sm text-label-sm uppercase text-secondary">
                      03 / Example Profile Structure
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      Fictional Venue
                    </span>
                  </div>
                  <h3 className="mb-space-xs font-headline-md text-headline-md text-on-surface">
                    The Copper Kettle
                  </h3>
                  <p className="mb-space-md font-body-sm text-body-sm text-on-surface-variant">
                    {'Artisanal Bakery & Bistro • Sector 7-C, Chandigarh'}
                  </p>
                  <div className="space-y-space-sm rounded-xl bg-surface-container-low p-space-md">
                    <div className="flex items-start gap-space-sm">
                      <span className="material-symbols-outlined text-xl text-secondary">category</span>
                      <div>
                        <div className="font-label-lg text-label-lg text-on-surface">Categories</div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          Bistro (Primary) • Bakery • Brunch Restaurant
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-space-sm">
                      <span className="material-symbols-outlined text-xl text-secondary">schedule</span>
                      <div>
                        <div className="font-label-lg text-label-lg text-on-surface">
                          {'Hours & Holiday Sync'}
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          {'Mon–Sun: 8:30 AM – 11:00 PM • Diwali & Holiday hours pre-scheduled'}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-space-sm">
                      <span className="material-symbols-outlined text-xl text-secondary">link</span>
                      <div>
                        <div className="font-label-lg text-label-lg text-on-surface">Action Links</div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          Menu: copperkettle.example/menu • Reserve: copperkettle.example/book
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-space-md flex items-center justify-between pt-space-md font-body-sm text-body-sm text-on-surface-variant">
                  <span>Profile Completeness</span>
                  <span className="font-label-lg text-label-lg text-secondary">100% Optimised</span>
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-xl bg-surface-container p-space-lg shadow-lg lg:col-span-6">
                <div>
                  <div className="mb-space-md flex items-center justify-between">
                    <span className="font-label-sm text-label-sm uppercase text-secondary">
                      Review Response Workflow
                    </span>
                    <span className="rounded-full bg-surface-container-high px-space-xs py-1 font-label-sm text-label-sm text-on-surface-variant">
                      Brand-Voice Composer
                    </span>
                  </div>
                  <p className="mb-space-md font-body-sm text-body-sm text-on-surface-variant">
                    Select a response scenario below to preview how our team crafts thoughtful, on-brand
                    replies to genuine customer feedback.
                  </p>
                  <div className="mb-space-md flex flex-wrap gap-space-xs">
                    <button
                      data-reply-tab="positive"
                      type="button"
                      className={clsx(
                        'rounded-full px-space-sm py-space-xs font-label-sm text-label-sm transition-all',
                        tone === 'positive'
                          ? 'bg-secondary text-on-secondary'
                          : 'bg-surface-container-high text-on-surface-variant',
                      )}
                      onClick={() => setTone('positive')}
                    >
                      Positive Visit
                    </button>
                    <button
                      data-reply-tab="constructive"
                      type="button"
                      className={clsx(
                        'rounded-full px-space-sm py-space-xs font-label-sm text-label-sm transition-all hover:text-on-surface',
                        tone === 'constructive'
                          ? 'bg-secondary text-on-secondary'
                          : 'bg-surface-container-high text-on-surface-variant',
                      )}
                      onClick={() => setTone('constructive')}
                    >
                      Constructive Feedback
                    </button>
                    <button
                      data-reply-tab="inquiry"
                      type="button"
                      className={clsx(
                        'rounded-full px-space-sm py-space-xs font-label-sm text-label-sm transition-all hover:text-on-surface',
                        tone === 'inquiry'
                          ? 'bg-secondary text-on-secondary'
                          : 'bg-surface-container-high text-on-surface-variant',
                      )}
                      onClick={() => setTone('inquiry')}
                    >
                      {'Menu / Seating Q&A'}
                    </button>
                  </div>
                  <div className="space-y-space-sm rounded-xl bg-surface-container-low p-space-md">
                    <div className="flex items-center justify-between">
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        Draft Owner Response
                      </span>
                      <span className="font-label-sm text-label-sm text-secondary">
                        {'Target SLA: < 24 hrs'}
                      </span>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface" id="reply-preview-text">
                      {tone === 'positive'
                        ? '"Thank you for dining with us at The Copper Kettle! We\'re glad you enjoyed our sourdough brunch plates and courtyard ambience. Looking forward to welcoming you back soon."'
                        : reviewReplies[tone]}
                    </p>
                  </div>
                </div>
                <div className="mt-space-md grid grid-cols-2 gap-space-sm">
                  <div className="rounded-lg bg-surface-container-low p-space-sm">
                    <div className="font-label-sm text-label-sm text-on-surface-variant">Response Tone</div>
                    <div className="mt-1 font-body-sm text-body-sm text-on-surface">
                      Warm, Hospitality-First
                    </div>
                  </div>
                  <div className="rounded-lg bg-surface-container-low p-space-sm">
                    <div className="font-label-sm text-label-sm text-on-surface-variant">Escalation</div>
                    <div className="mt-1 font-body-sm text-body-sm text-on-surface">Direct Manager Alert</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <BusinessProfileOptimisationChecklistSection />
        <LetsOptimiseYourRestaurantsLocalSection />
      </div>
      <script>
        {
          " (function () { const mockupTabs = document.querySelectorAll('[data-mockup-tab]'); const searchPanel = document.getElementById('mockup-search'); const mapsPanel = document.getElementById('mockup-maps'); mockupTabs.forEach((tab) => { tab.addEventListener('click', () => { const target = tab.getAttribute('data-mockup-tab'); mockupTabs.forEach((t) => { t.classList.remove('bg-secondary', 'text-on-secondary'); t.classList.add('text-on-surface-variant'); }); tab.classList.add('bg-secondary', 'text-on-secondary'); tab.classList.remove('text-on-surface-variant'); if (target === 'search') { searchPanel.classList.remove('hidden'); mapsPanel.classList.add('hidden'); } else { mapsPanel.classList.remove('hidden'); searchPanel.classList.add('hidden'); } }); }); const replyTabs = document.querySelectorAll('[data-reply-tab]'); const replyText = document.getElementById('reply-preview-text'); const replies = { positive: '\"Thank you for dining with us at The Copper Kettle! We\\'re glad you enjoyed our sourdough brunch plates and courtyard ambience. Looking forward to welcoming you back soon.\"', constructive: '\"Thank you for sharing your honest feedback. We\\'re sorry the wait time during peak dinner hours fell short of expectations. Our floor manager has reviewed this with the team, and we\\'d love to make your next visit seamless.\"', inquiry: '\"Hi there! Yes, we offer dedicated outdoor courtyard seating and gluten-free sourdough options daily. Feel free to call us or use our website link to reserve a table.\"' }; replyTabs.forEach((tab) => { tab.addEventListener('click', () => { const key = tab.getAttribute('data-reply-tab'); replyTabs.forEach((t) => { t.classList.remove('bg-secondary', 'text-on-secondary'); t.classList.add('bg-surface-container-high', 'text-on-surface-variant'); }); tab.classList.add('bg-secondary', 'text-on-secondary'); tab.classList.remove('bg-surface-container-high', 'text-on-surface-variant'); if (replies[key]) { replyText.textContent = replies[key]; } }); }); })(); "
        }
      </script>
    </>
  );
}

function BeFoundWhenCustomersAreSection() {
  return (
    <section className="relative w-full overflow-hidden py-space-xl lg:py-24">
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
      <div className="relative z-10 mx-auto max-w-7xl px-margin">
        <div className="grid grid-cols-1 items-center gap-space-lg lg:grid-cols-12">
          <div className="space-y-space-md lg:col-span-7">
            <div className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-sm py-space-xs font-label-sm text-label-sm uppercase text-secondary">
              <span
                className="material-symbols-outlined text-base"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                location_on
              </span>
              <span>{'Chandigarh & Mohali Local Discovery'}</span>
            </div>
            <h1 className="font-display-xl text-display-xl tracking-tight text-on-surface">
              {'Be Found '}
              <span className="text-secondary">When Customers Are Looking.</span>
            </h1>
            <p className="max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
              Turn local searches into packed tables. We structure, optimise, and actively manage your Google
              Business Profile so diners across Chandigarh and Mohali discover your restaurant with accurate
              menus, vibrant photography, and up-to-date hours.
            </p>
            <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
              <a
                className="inline-flex items-center gap-space-xs rounded-full bg-secondary px-space-lg py-space-sm font-label-lg text-label-lg text-on-secondary shadow-md transition-all hover:bg-primary-container hover:text-on-primary-container"
                href="#enquiry-cta"
              >
                <span>Request a Profile Audit</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </a>
              <a
                className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-lg py-space-sm font-label-lg text-label-lg text-on-surface transition-all hover:bg-surface-container-highest"
                href="#mockups"
              >
                <span>Explore Live Previews</span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-xl bg-surface-container p-space-lg shadow-xl">
              <div className="mb-space-md flex items-center justify-between">
                <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                  Local Discovery Snapshot
                </span>
                <span className="rounded-full bg-secondary/15 px-space-xs py-1 font-label-sm text-label-sm text-secondary">
                  Live Telemetry
                </span>
              </div>
              <div className="mb-space-md grid grid-cols-2 gap-space-sm">
                <div className="rounded-lg bg-surface-container-low p-space-sm">
                  <div className="font-label-sm text-label-sm text-on-surface-variant">
                    Direction Requests
                  </div>
                  <div className="mt-1 font-headline-md text-headline-md text-on-surface">1,420</div>
                  <div className="mt-1 flex items-center gap-1 font-body-sm text-body-sm text-secondary">
                    <span className="material-symbols-outlined text-sm">trending_up</span>
                    <span>+34% vs. prior 30d</span>
                  </div>
                </div>
                <div className="rounded-lg bg-surface-container-low p-space-sm">
                  <div className="font-label-sm text-label-sm text-on-surface-variant">
                    {'Website & Menu Clicks'}
                  </div>
                  <div className="mt-1 font-headline-md text-headline-md text-on-surface">2,890</div>
                  <div className="mt-1 flex items-center gap-1 font-body-sm text-body-sm text-secondary">
                    <span className="material-symbols-outlined text-sm">ads_click</span>
                    <span>High-intent diners</span>
                  </div>
                </div>
              </div>
              <div className="rounded-lg bg-surface-container-low p-space-sm">
                <div className="mb-space-xs flex items-center justify-between">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Weekly Profile Interactions
                  </span>
                  <span className="font-label-sm text-label-sm text-secondary">{'Sector 26 & Mohali'}</span>
                </div>
                <svg
                  className="h-16 w-full text-secondary"
                  fill="none"
                  viewBox="0 0 320 72"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {' '}
                  <path
                    d="M8 58 L52 48 L96 52 L140 34 L184 38 L228 20 L272 24 L312 10"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="3"
                  />{' '}
                  <circle cx="312" cy="10" fill="currentColor" r="4" />{' '}
                  <circle cx="228" cy="20" fill="currentColor" opacity="0.6" r="3" />{' '}
                  <circle cx="140" cy="34" fill="currentColor" opacity="0.6" r="3" />{' '}
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function EverythingYourProfileNeedsSection() {
  return (
    <section className="w-full py-space-xl">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="mb-space-lg max-w-2xl space-y-space-xs">
          <div className="font-label-sm text-label-sm uppercase text-secondary">
            02 / Complete Management Scope
          </div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">Everything Your Profile Needs</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            A structured, ongoing management system built specifically for restaurants, cafés, and hospitality
            venues.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-space-md md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <span className="material-symbols-outlined mb-space-sm text-3xl text-secondary">tune</span>
            <h3 className="mb-space-xs font-title-lg text-title-lg text-on-surface">
              Business Profile Optimisation
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Strategic primary and secondary category selection, keyword-aligned descriptions, and attribute
              tagging.
            </p>
          </div>
          <div className="rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <span className="material-symbols-outlined mb-space-sm text-3xl text-secondary">verified</span>
            <h3 className="mb-space-xs font-title-lg text-title-lg text-on-surface">
              Accurate Business Information
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {
                'Consistent NAP (Name, Address, Phone), holiday hours, and special festival timings across Chandigarh & Mohali.'
              }
            </p>
          </div>
          <div className="rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <span className="material-symbols-outlined mb-space-sm text-3xl text-secondary">
              photo_camera
            </span>
            <h3 className="mb-space-xs font-title-lg text-title-lg text-on-surface">
              Restaurant Photographs
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Curated exterior, interior, ambience, and signature dish photography uploaded with proper
              geo-relevant context.
            </p>
          </div>
          <div className="rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <span className="material-symbols-outlined mb-space-sm text-3xl text-secondary">menu_book</span>
            <h3 className="mb-space-xs font-title-lg text-title-lg text-on-surface">
              Menu and Website Links
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Direct links to your digital menu, table reservation page, and official website to drive
              commission-free bookings.
            </p>
          </div>
          <div className="rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <span className="material-symbols-outlined mb-space-sm text-3xl text-secondary">forum</span>
            <h3 className="mb-space-xs font-title-lg text-title-lg text-on-surface">Review Management</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {
                'Timely, brand-aligned responses to genuine diner feedback, plus Q&A monitoring and escalation workflows.'
              }
            </p>
          </div>
          <div className="rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <span className="material-symbols-outlined mb-space-sm text-3xl text-secondary">campaign</span>
            <h3 className="mb-space-xs font-title-lg text-title-lg text-on-surface">Business Updates</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Regular Google Posts announcing seasonal menu launches, chef specials, and patio openings.
            </p>
          </div>
          <div className="rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <span className="material-symbols-outlined mb-space-sm text-3xl text-secondary">
              local_activity
            </span>
            <h3 className="mb-space-xs font-title-lg text-title-lg text-on-surface">Event and Offer Posts</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Time-bound promotional posts for live music nights, brunch buffets, and weekday lunch offers.
            </p>
          </div>
          <div className="rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <span className="material-symbols-outlined mb-space-sm text-3xl text-secondary">explore</span>
            <h3 className="mb-space-xs font-title-lg text-title-lg text-on-surface">Local Visibility</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Structured local signals that help your venue appear clearly when nearby diners search by
              cuisine or neighbourhood.
            </p>
          </div>
          <div className="rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <span className="material-symbols-outlined mb-space-sm text-3xl text-secondary">monitoring</span>
            <h3 className="mb-space-xs font-title-lg text-title-lg text-on-surface">
              Performance Monitoring
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Monthly reporting on profile views, direction requests, phone calls, and website clicks.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function BusinessProfileOptimisationChecklistSection() {
  return (
    <section className="w-full py-space-xl">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="grid grid-cols-1 gap-space-lg lg:grid-cols-12">
          <div className="rounded-xl bg-surface-container p-space-lg lg:col-span-6">
            <div className="mb-space-xs font-label-sm text-label-sm uppercase text-secondary">
              04 / Readiness Audit
            </div>
            <h2 className="mb-space-sm font-headline-md text-headline-md text-on-surface">
              Business Profile Optimisation Checklist
            </h2>
            <p className="mb-space-md font-body-sm text-body-sm text-on-surface-variant">
              Click items to test your current restaurant profile readiness.
            </p>
            <div className="space-y-space-xs" id="checklist-container">
              <label className="flex cursor-pointer items-center gap-space-sm rounded-lg bg-surface-container-low p-space-sm transition-colors hover:bg-surface-container-high">
                <input defaultChecked className="h-4 w-4 rounded accent-secondary" type="checkbox" />
                <span className="font-body-sm text-body-sm text-on-surface">
                  {'Primary & secondary cuisine categories accurately set'}
                </span>
              </label>{' '}
              <label className="flex cursor-pointer items-center gap-space-sm rounded-lg bg-surface-container-low p-space-sm transition-colors hover:bg-surface-container-high">
                <input defaultChecked className="h-4 w-4 rounded accent-secondary" type="checkbox" />
                <span className="font-body-sm text-body-sm text-on-surface">
                  Map pin verified at exact entrance / parking access
                </span>
              </label>{' '}
              <label className="flex cursor-pointer items-center gap-space-sm rounded-lg bg-surface-container-low p-space-sm transition-colors hover:bg-surface-container-high">
                <input className="h-4 w-4 rounded accent-secondary" type="checkbox" />
                <span className="font-body-sm text-body-sm text-on-surface">
                  {'15+ high-resolution interior & dish photos uploaded'}
                </span>
              </label>{' '}
              <label className="flex cursor-pointer items-center gap-space-sm rounded-lg bg-surface-container-low p-space-sm transition-colors hover:bg-surface-container-high">
                <input className="h-4 w-4 rounded accent-secondary" type="checkbox" />
                <span className="font-body-sm text-body-sm text-on-surface">
                  {'Direct menu & table reservation links connected'}
                </span>
              </label>{' '}
              <label className="flex cursor-pointer items-center gap-space-sm rounded-lg bg-surface-container-low p-space-sm transition-colors hover:bg-surface-container-high">
                <input className="h-4 w-4 rounded accent-secondary" type="checkbox" />
                <span className="font-body-sm text-body-sm text-on-surface">
                  {'Weekly event/offer posts & review response workflow active'}
                </span>
              </label>
            </div>
          </div>
          <div className="space-y-space-md lg:col-span-6">
            <div className="font-label-sm text-label-sm uppercase text-secondary">Why It Matters</div>
            <h2 className="font-headline-md text-headline-md text-on-surface">Benefits of Local Discovery</h2>
            <div className="grid grid-cols-1 gap-space-sm sm:grid-cols-2">
              <div className="rounded-xl bg-surface-container p-space-md">
                <span className="material-symbols-outlined mb-space-xs text-2xl text-secondary">
                  directions_car
                </span>
                <h3 className="mb-1 font-title-lg text-title-lg text-on-surface">High-Intent Footfall</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Capture diners actively looking for a place to eat nearby right now.
                </p>
              </div>
              <div className="rounded-xl bg-surface-container p-space-md">
                <span className="material-symbols-outlined mb-space-xs text-2xl text-secondary">savings</span>
                <h3 className="mb-1 font-title-lg text-title-lg text-on-surface">Direct Bookings</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Route guests straight to your menu or phone line instead of aggregator apps.
                </p>
              </div>
              <div className="rounded-xl bg-surface-container p-space-md">
                <span className="material-symbols-outlined mb-space-xs text-2xl text-secondary">
                  verified_user
                </span>
                <h3 className="mb-1 font-title-lg text-title-lg text-on-surface">
                  Stronger First Impression
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Cohesive photography and accurate hours build immediate trust before guests arrive.
                </p>
              </div>
              <div className="rounded-xl bg-surface-container p-space-md">
                <span className="material-symbols-outlined mb-space-xs text-2xl text-secondary">
                  insights
                </span>
                <h3 className="mb-1 font-title-lg text-title-lg text-on-surface">Clear Attribution</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Track calls, direction taps, and menu clicks every month with transparent reporting.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function LetsOptimiseYourRestaurantsLocalSection() {
  return (
    <section className="w-full bg-surface-container-low py-space-xl" id="enquiry-cta">
      <div className="mx-auto max-w-5xl px-margin">
        <div className="relative space-y-space-md overflow-hidden rounded-xl bg-surface-container p-space-lg text-center shadow-xl lg:p-space-xl">
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-secondary/10 blur-3xl" />
          <div className="relative z-10 mx-auto max-w-2xl space-y-space-sm">
            <div className="font-label-sm text-label-sm uppercase text-secondary">Ready to Grow Locally?</div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              Let's Optimise Your Restaurant's Local Presence
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Book a free 15-minute Google Business Profile audit for your Chandigarh or Mohali venue. We'll
              review your current listing, photos, and local discovery opportunities.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-space-sm pt-space-sm">
              <Link
                to="/contact"
                className="inline-flex items-center gap-space-xs rounded-full bg-secondary px-space-lg py-space-sm font-label-lg text-label-lg text-on-secondary shadow-md transition-all hover:bg-primary-container hover:text-on-primary-container"
              >
                <span>Book Your Free Profile Audit</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </Link>
              <Link
                to="/pricing"
                className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-lg py-space-sm font-label-lg text-label-lg text-on-surface transition-all hover:bg-surface-container-highest"
              >
                <span>View Management Plans</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
