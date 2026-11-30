import { Link } from 'react-router-dom';
import clsx from 'clsx';
import PageMeta from '../../components/ui/PageMeta';
import { useState } from 'react';
import { kpiData, type KpiDataKey } from '../../data/campaignKpis';

export default function PaidAdvertising() {
  const [range, setRange] = useState<KpiDataKey>('7d');
  const [openFaqs, setOpenFaqs] = useState<number[]>([]);
  const toggleFaq = (id: number) =>
    setOpenFaqs((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  return (
    <>
      <PageMeta
        title="Paid Advertising | Grow With US."
        description="Hyper-local Meta and Google ad campaigns that bring diners through your door."
      />
      <div className="flex w-full flex-col">
        <ReachTheRightPeopleAtSection />
        <ScrollStoppingAdMockupsSection />
        <SevenCoreCampaignTypesSection />
        <FromDiscoveryToDiningTableSection />
        <section className="w-full py-24" id="analytics-preview">
          <div className="mx-auto max-w-7xl px-margin">
            <div className="mb-space-lg flex flex-col justify-between gap-space-md md:flex-row md:items-end">
              <div className="space-y-space-xs">
                <div className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-sm py-1 font-label-sm text-label-sm uppercase text-secondary">
                  <span>Illustrative Dashboard Preview</span>
                </div>
                <h2 className="font-headline-lg text-headline-lg text-on-surface">
                  How We Track Campaign Health
                </h2>
              </div>
              <div className="flex items-center gap-space-xs rounded-full bg-surface-container-low p-1">
                <button
                  data-range="7d"
                  type="button"
                  className={clsx(
                    'range-btn rounded-full px-space-md py-space-xs font-label-sm text-label-sm transition-colors',
                    range === '7d' ? 'bg-secondary text-on-secondary' : 'text-on-surface-variant',
                  )}
                  onClick={() => setRange('7d')}
                >
                  7 Days
                </button>
                <button
                  data-range="30d"
                  type="button"
                  className={clsx(
                    'range-btn rounded-full px-space-md py-space-xs font-label-sm text-label-sm transition-colors hover:text-on-surface',
                    range === '30d' ? 'bg-secondary text-on-secondary' : 'text-on-surface-variant',
                  )}
                  onClick={() => setRange('30d')}
                >
                  30 Days
                </button>
              </div>
            </div>
            <div className="space-y-space-lg rounded-xl bg-surface-container p-space-lg shadow-xl">
              <div className="grid grid-cols-2 gap-space-md lg:grid-cols-4">
                <div className="space-y-1 rounded-xl bg-surface-container-high p-space-md">
                  <div className="font-label-sm text-label-sm text-on-surface-variant">
                    Illustrative Reach
                  </div>
                  <div className="font-headline-md text-headline-md text-on-surface" id="kpi-reach">
                    {kpiData[range].reach}
                  </div>
                  <div className="font-label-sm text-label-sm text-secondary">Local Tricity Users</div>
                </div>
                <div className="space-y-1 rounded-xl bg-surface-container-high p-space-md">
                  <div className="font-label-sm text-label-sm text-on-surface-variant">
                    {'Link & Map Clicks'}
                  </div>
                  <div className="font-headline-md text-headline-md text-on-surface" id="kpi-clicks">
                    {kpiData[range].clicks}
                  </div>
                  <div className="font-label-sm text-label-sm text-secondary">2.94% Avg. CTR</div>
                </div>
                <div className="space-y-1 rounded-xl bg-surface-container-high p-space-md">
                  <div className="font-label-sm text-label-sm text-on-surface-variant">
                    WhatsApp Enquiries
                  </div>
                  <div className="font-headline-md text-headline-md text-on-surface" id="kpi-enquiries">
                    {kpiData[range].enquiries}
                  </div>
                  <div className="font-label-sm text-label-sm text-secondary">{'Table & Event Leads'}</div>
                </div>
                <div className="space-y-1 rounded-xl bg-surface-container-high p-space-md">
                  <div className="font-label-sm text-label-sm text-on-surface-variant">Sample Ad Spend</div>
                  <div className="font-headline-md text-headline-md text-on-surface" id="kpi-spend">
                    {kpiData[range].spend}
                  </div>
                  <div className="font-label-sm text-label-sm text-on-surface-variant">
                    Paid to Meta/Google
                  </div>
                </div>
              </div>
              <div className="space-y-space-sm rounded-xl bg-surface-container-low p-space-md">
                <div className="flex items-center justify-between">
                  <span className="font-label-lg text-label-lg text-on-surface">
                    {'Weekly Engagement & Click Trend (Simulated)'}
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Not a guarantee of results
                  </span>
                </div>
                <div className="w-full pt-2">
                  <svg
                    className="h-40 w-full text-secondary"
                    fill="none"
                    viewBox="0 0 700 160"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {' '}
                    <rect
                      fill="currentColor"
                      fillOpacity="0.35"
                      height="50"
                      rx="6"
                      width="60"
                      x="20"
                      y="90"
                    />{' '}
                    <rect
                      fill="currentColor"
                      fillOpacity="0.45"
                      height="70"
                      rx="6"
                      width="60"
                      x="115"
                      y="70"
                    />{' '}
                    <rect
                      fill="currentColor"
                      fillOpacity="0.4"
                      height="60"
                      rx="6"
                      width="60"
                      x="210"
                      y="80"
                    />{' '}
                    <rect
                      fill="currentColor"
                      fillOpacity="0.65"
                      height="95"
                      rx="6"
                      width="60"
                      x="305"
                      y="45"
                    />{' '}
                    <rect
                      fill="currentColor"
                      fillOpacity="0.9"
                      height="115"
                      rx="6"
                      width="60"
                      x="400"
                      y="25"
                    />{' '}
                    <rect fill="currentColor" height="125" rx="6" width="60" x="495" y="15" />{' '}
                    <rect
                      fill="currentColor"
                      fillOpacity="0.75"
                      height="105"
                      rx="6"
                      width="60"
                      x="590"
                      y="35"
                    />{' '}
                    <text
                      fill="#c3caac"
                      fontFamily="Inter, sans-serif"
                      fontSize="11"
                      textAnchor="middle"
                      x="50"
                      y="156"
                    >
                      Mon
                    </text>{' '}
                    <text
                      fill="#c3caac"
                      fontFamily="Inter, sans-serif"
                      fontSize="11"
                      textAnchor="middle"
                      x="145"
                      y="156"
                    >
                      Tue
                    </text>{' '}
                    <text
                      fill="#c3caac"
                      fontFamily="Inter, sans-serif"
                      fontSize="11"
                      textAnchor="middle"
                      x="240"
                      y="156"
                    >
                      Wed
                    </text>{' '}
                    <text
                      fill="#c3caac"
                      fontFamily="Inter, sans-serif"
                      fontSize="11"
                      textAnchor="middle"
                      x="335"
                      y="156"
                    >
                      Thu
                    </text>{' '}
                    <text
                      fill="#c3caac"
                      fontFamily="Inter, sans-serif"
                      fontSize="11"
                      textAnchor="middle"
                      x="430"
                      y="156"
                    >
                      Fri
                    </text>{' '}
                    <text
                      fill="#e5e2e1"
                      fontFamily="Inter, sans-serif"
                      fontSize="11"
                      fontWeight="600"
                      textAnchor="middle"
                      x="525"
                      y="156"
                    >
                      Sat
                    </text>{' '}
                    <text
                      fill="#c3caac"
                      fontFamily="Inter, sans-serif"
                      fontSize="11"
                      textAnchor="middle"
                      x="620"
                      y="156"
                    >
                      Sun
                    </text>{' '}
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="w-full bg-surface-container-low py-24">
          <div className="mx-auto max-w-7xl px-margin">
            <div className="grid grid-cols-1 gap-space-xl lg:grid-cols-12">
              <div className="space-y-space-lg lg:col-span-5">
                <div className="space-y-space-xs">
                  <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
                    Workflow
                  </span>
                  <h2 className="font-headline-md text-headline-md text-on-surface">Our 4-Step Ad Process</h2>
                </div>
                <div className="space-y-space-md">
                  <div className="flex gap-space-md">
                    <span className="font-title-lg text-title-lg text-secondary">01</span>
                    <div>
                      <h3 className="font-title-lg text-title-lg text-on-surface">
                        {'Audit & Offer Mapping'}
                      </h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        We align on your outlet goals, peak/off-peak hours, and separate monthly ad budget.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-space-md">
                    <span className="font-title-lg text-title-lg text-secondary">02</span>
                    <div>
                      <h3 className="font-title-lg text-title-lg text-on-surface">Creative Production</h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Designing high-contrast static ads, reels, and persuasive local copy.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-space-md">
                    <span className="font-title-lg text-title-lg text-secondary">03</span>
                    <div>
                      <h3 className="font-title-lg text-title-lg text-on-surface">
                        {'Launch & A/B Testing'}
                      </h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        {'Testing multiple audiences and creatives across Chandigarh & Mohali.'}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-space-md">
                    <span className="font-title-lg text-title-lg text-secondary">04</span>
                    <div>
                      <h3 className="font-title-lg text-title-lg text-on-surface">
                        {'Weekly Optimization & Reporting'}
                      </h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Trimming underperforming ads and sharing clear, honest performance reports.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-space-lg lg:col-span-7">
                <div className="space-y-space-xs">
                  <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
                    FAQ
                  </span>
                  <h2 className="font-headline-md text-headline-md text-on-surface">Common Questions</h2>
                </div>
                <div className="space-y-space-sm">
                  <div className="faq-item overflow-hidden rounded-xl bg-surface-container">
                    <button
                      className="faq-trigger flex w-full items-center justify-between px-space-lg py-space-md text-left"
                      type="button"
                      onClick={() => toggleFaq(0)}
                      aria-expanded={openFaqs.includes(0)}
                    >
                      <span className="font-title-lg text-title-lg text-on-surface">
                        Is the advertising budget included in your agency fee?
                      </span>
                      <span
                        className="material-symbols-outlined text-secondary transition-transform"
                        style={{ transform: openFaqs.includes(0) ? 'rotate(180deg)' : 'rotate(0deg)' }}
                      >
                        expand_more
                      </span>
                    </button>
                    <div
                      className={clsx(
                        'faq-content px-space-lg pb-space-md font-body-sm text-body-sm text-on-surface-variant',
                        openFaqs.includes(0) ? '' : 'hidden',
                      )}
                    >
                      No. Advertising budgets are completely separate from our agency management fees. Your ad
                      spend is billed directly by Meta or Google to your linked payment method, giving you
                      100% transparency.
                    </div>
                  </div>
                  <div className="faq-item overflow-hidden rounded-xl bg-surface-container">
                    <button
                      className="faq-trigger flex w-full items-center justify-between px-space-lg py-space-md text-left"
                      type="button"
                      onClick={() => toggleFaq(1)}
                      aria-expanded={openFaqs.includes(1)}
                    >
                      <span className="font-title-lg text-title-lg text-on-surface">
                        Do you guarantee a specific number of bookings or ROI?
                      </span>
                      <span
                        className="material-symbols-outlined text-secondary transition-transform"
                        style={{ transform: openFaqs.includes(1) ? 'rotate(180deg)' : 'rotate(0deg)' }}
                      >
                        expand_more
                      </span>
                    </button>
                    <div
                      className={clsx(
                        'faq-content px-space-lg pb-space-md font-body-sm text-body-sm text-on-surface-variant',
                        openFaqs.includes(1) ? '' : 'hidden',
                      )}
                    >
                      We do not promise guaranteed sales, table bookings, financial returns, or follower
                      growth. Paid advertising performance depends on your offer, pricing, food quality,
                      seasonality, and market competition. We guarantee disciplined strategy, creative
                      quality, and active optimization.
                    </div>
                  </div>
                  <div className="faq-item overflow-hidden rounded-xl bg-surface-container">
                    <button
                      className="faq-trigger flex w-full items-center justify-between px-space-lg py-space-md text-left"
                      type="button"
                      onClick={() => toggleFaq(2)}
                      aria-expanded={openFaqs.includes(2)}
                    >
                      <span className="font-title-lg text-title-lg text-on-surface">
                        How much ad spend should a restaurant in Chandigarh/Mohali start with?
                      </span>
                      <span
                        className="material-symbols-outlined text-secondary transition-transform"
                        style={{ transform: openFaqs.includes(2) ? 'rotate(180deg)' : 'rotate(0deg)' }}
                      >
                        expand_more
                      </span>
                    </button>
                    <div
                      className={clsx(
                        'faq-content px-space-lg pb-space-md font-body-sm text-body-sm text-on-surface-variant',
                        openFaqs.includes(2) ? '' : 'hidden',
                      )}
                    >
                      Most single-outlet restaurants and cafés start with a dedicated monthly ad budget
                      between ₹10,000 and ₹25,000 depending on whether they are running ongoing awareness or a
                      major event/launch campaign.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <ReadyToPutYourVenueSection />
      </div>
      <script>
        {
          " (function () { const data = { '7d': { reach: '48,200', clicks: '1,420', enquiries: '86', spend: '₹12,000' }, '30d': { reach: '194,500', clicks: '5,890', enquiries: '342', spend: '₹45,000' } }; document.querySelectorAll('.range-btn').forEach(btn => { btn.addEventListener('click', () => { const range = btn.getAttribute('data-range'); document.querySelectorAll('.range-btn').forEach(b => { b.classList.remove('bg-secondary', 'text-on-secondary'); b.classList.add('text-on-surface-variant'); }); btn.classList.add('bg-secondary', 'text-on-secondary'); btn.classList.remove('text-on-surface-variant'); const d = data[range]; if (d) { document.getElementById('kpi-reach').textContent = d.reach; document.getElementById('kpi-clicks').textContent = d.clicks; document.getElementById('kpi-enquiries').textContent = d.enquiries; document.getElementById('kpi-spend').textContent = d.spend; } }); }); document.querySelectorAll('.faq-trigger').forEach(trigger => { trigger.addEventListener('click', () => { const content = trigger.nextElementSibling; const icon = trigger.querySelector('.material-symbols-outlined'); const isHidden = content.classList.contains('hidden'); content.classList.toggle('hidden'); if (icon) { icon.style.transform = isHidden ? 'rotate(180deg)' : 'rotate(0deg)'; } }); }); })(); "
        }
      </script>
    </>
  );
}

function ReachTheRightPeopleAtSection() {
  return (
    <section className="relative w-full overflow-hidden pb-24 pt-16 lg:pb-32 lg:pt-24">
      <div className="pointer-events-none absolute right-0 top-0 h-[520px] w-[520px] rounded-full bg-secondary/10 blur-[120px]" />
      <div className="relative z-10 mx-auto max-w-7xl px-margin">
        <div className="grid grid-cols-1 items-end gap-space-lg lg:grid-cols-12">
          <div className="space-y-space-md lg:col-span-8">
            <div className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-sm py-space-xs font-label-sm text-label-sm uppercase tracking-widest text-secondary">
              <span className="h-2 w-2 rounded-full bg-secondary" />
              <span>04 / Paid Advertising</span>
            </div>
            <h1 className="font-display-xl text-display-xl tracking-tight text-on-surface">
              {'Reach the Right People. '}
              <span className="text-secondary">At the Right Time.</span>
            </h1>
            <p className="max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
              {
                'Precision Meta and Google ad campaigns engineered for restaurants, specialty cafés, and hospitality venues across Chandigarh & Mohali.'
              }
            </p>
            <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
              <Link
                to="/contact"
                className="inline-flex items-center gap-space-xs rounded-full bg-secondary px-space-lg py-space-sm font-label-lg text-label-lg text-on-secondary shadow-lg transition-all hover:bg-primary-container hover:text-on-primary-container"
              >
                <span>Plan Your Campaign</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </Link>
              <a
                className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-lg py-space-sm font-label-lg text-label-lg text-on-surface transition-all hover:bg-surface-bright"
                href="#analytics-preview"
              >
                <span>View Illustrative Metrics</span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-4">
            <div className="space-y-space-sm rounded-xl bg-surface-container-low p-space-lg shadow-xl">
              <div className="flex items-center gap-space-xs font-label-sm text-label-sm uppercase text-secondary">
                <span className="material-symbols-outlined text-base">info</span>
                <span>Transparent Fee Structure</span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                <strong className="text-on-surface">Ad Spend ≠ Management Fee:</strong>
                {
                  ' Your advertising budget is paid directly to Meta or Google. Our agency fee covers strategy, creative direction, setup, and ongoing optimization. We do not guarantee specific sales, bookings, or follower counts.'
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ScrollStoppingAdMockupsSection() {
  return (
    <section className="w-full bg-surface-container-low py-24">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="mb-space-xl flex flex-col justify-between gap-space-md md:flex-row md:items-end">
          <div className="space-y-space-xs">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
              Creative Formats
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">Scroll-Stopping Ad Mockups</h2>
          </div>
          <p className="max-w-md font-body-md text-body-md text-on-surface-variant">
            Editorial food photography and motion-first reels tailored for Instagram Stories, Reels, Feed, and
            Google Local Search.
          </p>
        </div>
        <div className="grid grid-cols-1 items-start gap-space-lg md:grid-cols-3">
          <div className="space-y-space-md rounded-xl bg-surface-container p-space-md shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-space-xs">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary font-label-sm text-label-sm font-bold text-on-secondary">
                  CR
                </div>
                <div>
                  <div className="font-label-lg text-label-lg text-on-surface">{'Copper & Roast'}</div>
                  <div className="font-label-sm text-label-sm text-on-surface-variant">
                    Sponsored • Sector 26, Chd
                  </div>
                </div>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant">more_horiz</span>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-surface-container-highest">
              <img
                className="h-full w-full object-cover"
                src="/images/paid-advertising-1.jpg"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 space-y-space-xs">
                <span className="inline-block rounded bg-secondary px-space-xs py-1 font-label-sm text-label-sm uppercase text-on-secondary">
                  Weekend Tasting Menu
                </span>
                <div className="font-headline-sm text-headline-sm text-on-surface">
                  Wood-Fired Evenings in Sector 26
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-surface-container-high px-space-md py-space-sm">
              <span className="font-label-lg text-label-lg text-secondary">Reserve a Table</span>
              <span className="material-symbols-outlined text-secondary">arrow_outward</span>
            </div>
          </div>
          <div className="space-y-space-md rounded-xl bg-surface-container p-space-md shadow-xl md:-mt-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-space-xs">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-container font-label-sm text-label-sm font-bold text-on-primary-container">
                  KB
                </div>
                <div>
                  <div className="font-label-lg text-label-lg text-on-surface">Kasauli Brews</div>
                  <div className="font-label-sm text-label-sm text-on-surface-variant">
                    Sponsored • Mohali Phase 7
                  </div>
                </div>
              </div>
              <span className="rounded-full bg-surface-container-high px-space-xs py-1 font-label-sm text-label-sm text-secondary">
                9:16 Reel
              </span>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-surface-container-highest">
              <img
                className="h-full w-full object-cover"
                src="/images/paid-advertising-2.jpg"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent" />
              <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-surface/80 text-on-surface backdrop-blur-md">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                  play_arrow
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 space-y-space-xs">
                <div className="font-headline-sm text-headline-sm text-on-surface">Live Acoustic Friday</div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {'Curated small plates & craft pours from 8 PM.'}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-secondary px-space-md py-space-sm text-on-secondary">
              <span className="font-label-lg text-label-lg">Book Guestlist</span>
              <span className="material-symbols-outlined">event_available</span>
            </div>
          </div>
          <div className="space-y-space-md rounded-xl bg-surface-container p-space-md shadow-xl">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm uppercase text-secondary">
                {'Google Search & Maps'}
              </span>
              <span className="material-symbols-outlined text-on-surface-variant">travel_explore</span>
            </div>
            <div className="space-y-space-sm rounded-lg bg-surface-container-high p-space-md">
              <div className="flex items-center gap-space-xs font-body-sm text-body-sm text-on-surface-variant">
                <span className="material-symbols-outlined text-base text-secondary">search</span>
                <span>"best specialty coffee near me"</span>
              </div>
              <div className="space-y-space-xs rounded-lg bg-surface-container-lowest p-space-md">
                <div className="flex items-center gap-space-xs">
                  <span className="rounded bg-secondary px-1.5 py-0.5 font-label-sm text-label-sm font-bold text-on-secondary">
                    Ad
                  </span>
                  <span className="font-title-lg text-title-lg text-on-surface">
                    {'Verve Roastery & Kitchen'}
                  </span>
                </div>
                <div className="flex items-center gap-space-xs font-body-sm text-body-sm text-secondary">
                  <span>4.8</span>
                  <span
                    className="material-symbols-outlined text-sm"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                  <span className="text-on-surface-variant">(420+ reviews) • Sector 8, Chandigarh</span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {
                    'Single-origin pour overs, sourdough tartines & shaded courtyard seating. Open till 11 PM.'
                  }
                </p>
                <div className="flex gap-space-xs pt-space-xs">
                  <span className="rounded-full bg-surface-container-high px-space-sm py-1 font-label-sm text-label-sm text-on-surface">
                    Directions
                  </span>
                  <span className="rounded-full bg-surface-container-high px-space-sm py-1 font-label-sm text-label-sm text-on-surface">
                    Menu
                  </span>
                </div>
              </div>
            </div>
            <div className="h-36 overflow-hidden rounded-lg bg-surface-container-highest">
              <div
                className="h-full w-full bg-cover bg-center"
                data-location="Sector 8, Chandigarh, India"
                style={{ backgroundImage: "url('/images/paid-advertising-3.png')" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SevenCoreCampaignTypesSection() {
  return (
    <section className="w-full py-24">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="mb-space-xl grid grid-cols-1 gap-space-lg lg:grid-cols-12">
          <div className="space-y-space-xs lg:col-span-7">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
              Campaign Architecture
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">Seven Core Campaign Types</h2>
          </div>
          <div className="flex items-end lg:col-span-5">
            <p className="font-body-md text-body-md text-on-surface-variant">
              Every rupee of ad spend is mapped to a specific hospitality objective—from grand openings to
              weekday table fills.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-space-md md:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-space-sm rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-container-high text-secondary">
              <span className="material-symbols-outlined">visibility</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface">Restaurant Awareness</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              High-reach video and carousel campaigns introducing your ambiance, chef story, and signature
              dishes to foodies across the Tricity.
            </p>
          </div>
          <div className="space-y-space-sm rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-container-high text-secondary">
              <span className="material-symbols-outlined">location_on</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface">Local Audience Targeting</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Hyper-local radius targeting (3km–10km) around Chandigarh Sectors, Mohali Phases, IT Park, and
              Panchkula neighborhoods.
            </p>
          </div>
          <div className="space-y-space-sm rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-container-high text-secondary">
              <span className="material-symbols-outlined">table_restaurant</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface">Table Booking Enquiries</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Click-to-WhatsApp and instant lead form ads designed to capture group dining, family dinners,
              and weekend reservation requests.
            </p>
          </div>
          <div className="space-y-space-sm rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-container-high text-secondary">
              <span className="material-symbols-outlined">celebration</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface">Event Promotions</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Time-sensitive bursts for live music nights, Sufi evenings, DJ sundowners, comedy nights, and
              seasonal tasting menus.
            </p>
          </div>
          <div className="space-y-space-sm rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-container-high text-secondary">
              <span className="material-symbols-outlined">local_offer</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface">{'Food Offers & Combos'}</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Day-parted promotions for corporate lunch combos, happy hour pours, and weekday cafe specials to
              lift off-peak footfall.
            </p>
          </div>
          <div className="space-y-space-sm rounded-xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-container-high text-secondary">
              <span className="material-symbols-outlined">storefront</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface">Restaurant Opening Launches</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Multi-phase launch teasers, countdowns, and opening-week awareness sprints to build immediate
              local buzz for new venues.
            </p>
          </div>
          <div className="flex flex-col items-start justify-between gap-space-md rounded-xl bg-surface-container-high p-space-lg md:col-span-2 md:flex-row md:items-center lg:col-span-3">
            <div className="max-w-2xl space-y-space-xs">
              <div className="inline-flex items-center gap-space-xs font-label-sm text-label-sm uppercase text-secondary">
                <span className="material-symbols-outlined text-base">sync</span>
                <span>Retargeting Engine</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">Warm Audience Retargeting</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Re-engage people who watched your reels, visited your Instagram profile, or clicked your menu
                link—reminding them to book when they are deciding where to eat.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-space-xs rounded-full bg-secondary px-space-md py-space-sm font-label-lg text-label-lg text-on-secondary transition-colors hover:bg-primary-container"
            >
              <span>Build Your Mix</span>
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function FromDiscoveryToDiningTableSection() {
  return (
    <section className="w-full bg-surface-container-low py-24">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="grid grid-cols-1 items-center gap-space-xl lg:grid-cols-12">
          <div className="space-y-space-lg lg:col-span-6">
            <div className="space-y-space-xs">
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
                Full-Funnel Strategy
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                From Discovery to Dining Table
              </h2>
            </div>
            <div className="space-y-space-sm">
              <div className="flex items-center justify-between gap-space-md rounded-xl bg-surface-container p-space-md">
                <div className="space-y-1">
                  <div className="font-label-sm text-label-sm uppercase text-secondary">
                    01 • Top of Funnel (Cold)
                  </div>
                  <div className="font-title-lg text-title-lg text-on-surface">
                    {'Local Discovery & Cravings'}
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {'Reels & visual carousels served to diners within 5–10km of your outlet.'}
                  </p>
                </div>
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-surface-container-high font-headline-sm text-headline-sm text-secondary">
                  TOFU
                </div>
              </div>
              <div className="flex items-center justify-between gap-space-md rounded-xl bg-surface-container p-space-md lg:mx-4">
                <div className="space-y-1">
                  <div className="font-label-sm text-label-sm uppercase text-secondary">
                    02 • Middle of Funnel (Warm)
                  </div>
                  <div className="font-title-lg text-title-lg text-on-surface">
                    {'Menu & Vibe Consideration'}
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Retargeting video viewers with signature dishes, reviews, and event lineups.
                  </p>
                </div>
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-surface-container-high font-headline-sm text-headline-sm text-secondary">
                  MOFU
                </div>
              </div>
              <div className="flex items-center justify-between gap-space-md rounded-xl bg-surface-container-high p-space-md lg:mx-8">
                <div className="space-y-1">
                  <div className="font-label-sm text-label-sm uppercase text-secondary">
                    03 • Bottom of Funnel (Action)
                  </div>
                  <div className="font-title-lg text-title-lg text-on-surface">
                    {'Enquiries, Directions & Bookings'}
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Direct WhatsApp table enquiries, Google Maps directions, and offer claims.
                  </p>
                </div>
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-secondary font-headline-sm text-headline-sm text-on-secondary">
                  BOFU
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="space-y-space-md rounded-xl bg-surface-container p-space-lg shadow-xl">
              <div className="flex items-center justify-between">
                <span className="font-label-lg text-label-lg text-on-surface">
                  {'Chandigarh & Mohali Geo-Targeting'}
                </span>
                <span className="rounded-full bg-surface-container-high px-space-sm py-1 font-label-sm text-label-sm text-secondary">
                  3km – 10km Radius
                </span>
              </div>
              <div className="relative flex items-center justify-center py-4">
                <svg
                  className="w-full max-w-md text-secondary"
                  fill="none"
                  viewBox="0 0 360 260"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {' '}
                  <circle
                    cx="180"
                    cy="130"
                    r="110"
                    stroke="currentColor"
                    strokeDasharray="6 6"
                    strokeOpacity="0.18"
                    strokeWidth="1.5"
                  />{' '}
                  <circle
                    cx="180"
                    cy="130"
                    r="75"
                    stroke="currentColor"
                    strokeOpacity="0.35"
                    strokeWidth="1.5"
                  />{' '}
                  <circle
                    cx="180"
                    cy="130"
                    fill="currentColor"
                    fillOpacity="0.12"
                    r="40"
                    stroke="currentColor"
                    strokeWidth="2"
                  />{' '}
                  <circle cx="180" cy="130" fill="currentColor" r="8" />{' '}
                  <circle cx="120" cy="85" fill="currentColor" fillOpacity="0.8" r="5" />{' '}
                  <circle cx="245" cy="95" fill="currentColor" fillOpacity="0.8" r="5" />{' '}
                  <circle cx="225" cy="185" fill="currentColor" fillOpacity="0.8" r="5" />{' '}
                  <circle cx="115" cy="170" fill="currentColor" fillOpacity="0.8" r="5" />{' '}
                  <text
                    fill="#e5e2e1"
                    fontFamily="Inter, sans-serif"
                    fontSize="11"
                    fontWeight="600"
                    textAnchor="middle"
                    x="180"
                    y="152"
                  >
                    Your Restaurant
                  </text>{' '}
                  <text
                    fill="#c3caac"
                    fontFamily="Inter, sans-serif"
                    fontSize="10"
                    textAnchor="middle"
                    x="120"
                    y="73"
                  >
                    {'Sector 17 & 26'}
                  </text>{' '}
                  <text
                    fill="#c3caac"
                    fontFamily="Inter, sans-serif"
                    fontSize="10"
                    textAnchor="middle"
                    x="245"
                    y="83"
                  >
                    IT Park
                  </text>{' '}
                  <text
                    fill="#c3caac"
                    fontFamily="Inter, sans-serif"
                    fontSize="10"
                    textAnchor="middle"
                    x="225"
                    y="203"
                  >
                    Mohali Phase 7
                  </text>{' '}
                  <text
                    fill="#c3caac"
                    fontFamily="Inter, sans-serif"
                    fontSize="10"
                    textAnchor="middle"
                    x="115"
                    y="188"
                  >
                    Sector 35
                  </text>{' '}
                </svg>
              </div>
              <div className="grid grid-cols-3 gap-space-sm text-center">
                <div className="rounded-lg bg-surface-container-high p-space-sm">
                  <div className="font-label-sm text-label-sm text-on-surface-variant">Interests</div>
                  <div className="font-label-lg text-label-lg text-on-surface">{'Fine Dining & Cafés'}</div>
                </div>
                <div className="rounded-lg bg-surface-container-high p-space-sm">
                  <div className="font-label-sm text-label-sm text-on-surface-variant">Behaviors</div>
                  <div className="font-label-lg text-label-lg text-on-surface">Frequent Diners</div>
                </div>
                <div className="rounded-lg bg-surface-container-high p-space-sm">
                  <div className="font-label-sm text-label-sm text-on-surface-variant">Timing</div>
                  <div className="font-label-lg text-label-lg text-on-surface">Peak Meal Hours</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ReadyToPutYourVenueSection() {
  return (
    <section className="w-full py-20">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="flex flex-col items-start justify-between gap-space-lg rounded-xl bg-surface-container-high p-space-xl md:flex-row md:items-center">
          <div className="max-w-xl space-y-space-xs">
            <h2 className="font-headline-md text-headline-md text-on-surface">
              Ready to put your venue in front of local diners?
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Let’s map out a realistic, transparent paid advertising plan for your restaurant.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-space-xs rounded-full bg-secondary px-space-lg py-space-sm font-label-lg text-label-lg text-on-secondary transition-all hover:bg-primary-container"
          >
            <span>Book a Strategy Call</span>
            <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
