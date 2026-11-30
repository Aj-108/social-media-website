import { Link } from 'react-router-dom';
import PageMeta from '../components/ui/PageMeta';

export default function Pricing() {
  return (
    <>
      <PageMeta
        title="Pricing & Packages | Grow With US."
        description="Transparent monthly marketing packages from ₹14,999, plus one-time and recurring services."
      />
      <div className="flex w-full flex-col">
        <InvestInYourRestaurantsGrowthSection />
        <MonthlyMarketingPackagesSection />
        <DetailedPackageComparisonSection />
        <section className="w-full bg-surface-container-low py-space-xl">
          <div className="mx-auto max-w-7xl px-margin">
            <div className="grid grid-cols-1 gap-space-xl lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="mb-space-md">
                  <div className="mb-space-xs font-label-sm text-label-sm uppercase text-secondary">
                    04 / Project Builds
                  </div>
                  <h2 className="font-headline-md text-headline-md text-on-surface">One-Time Services</h2>
                </div>
                <div className={'overflow-hidden overflow-x-auto rounded-xl bg-surface-container shadow-md'}>
                  <table className="w-full border-collapse text-left">
                    <thead>
                      <tr className="bg-surface-container-high">
                        <th className="px-space-lg py-space-sm font-label-lg text-label-lg text-on-surface">
                          Service
                        </th>
                        <th className="px-space-lg py-space-sm text-right font-label-lg text-label-lg text-on-surface">
                          Investment
                        </th>
                      </tr>
                    </thead>
                    <tbody className="font-body-sm text-body-sm">
                      <tr className="bg-surface-container">
                        <td className="px-space-lg py-space-sm text-on-surface">Basic Digital QR Menu</td>
                        <td className="px-space-lg py-space-sm text-right font-semibold text-secondary">
                          ₹2,999–4,999
                        </td>
                      </tr>
                      <tr className="bg-surface-container-low">
                        <td className="px-space-lg py-space-sm text-on-surface">
                          QR Menu with Table Ordering
                        </td>
                        <td className="px-space-lg py-space-sm text-right font-semibold text-secondary">
                          ₹9,999–19,999
                        </td>
                      </tr>
                      <tr className="bg-surface-container">
                        <td className="px-space-lg py-space-sm text-on-surface">WhatsApp Automation Setup</td>
                        <td className="px-space-lg py-space-sm text-right font-semibold text-secondary">
                          ₹4,999–9,999
                        </td>
                      </tr>
                      <tr className="bg-surface-container-low">
                        <td className="px-space-lg py-space-sm text-on-surface">
                          Instagram Automation Setup
                        </td>
                        <td className="px-space-lg py-space-sm text-right font-semibold text-secondary">
                          ₹2,999–5,999
                        </td>
                      </tr>
                      <tr className="bg-surface-container">
                        <td className="px-space-lg py-space-sm text-on-surface">Combined Automation Setup</td>
                        <td className="px-space-lg py-space-sm text-right font-semibold text-secondary">
                          ₹7,999–14,999
                        </td>
                      </tr>
                      <tr className="bg-surface-container-low">
                        <td className="px-space-lg py-space-sm text-on-surface">Restaurant Website</td>
                        <td className="px-space-lg py-space-sm text-right font-semibold text-secondary">
                          ₹14,999–49,999
                        </td>
                      </tr>
                      <tr className="bg-surface-container">
                        <td className="px-space-lg py-space-sm text-on-surface">Individual Event Flyer</td>
                        <td className="px-space-lg py-space-sm text-right font-semibold text-secondary">
                          ₹499–1,499
                        </td>
                      </tr>
                      <tr className="bg-surface-container-low">
                        <td className="px-space-lg py-space-sm text-on-surface">Restaurant Menu Designing</td>
                        <td className="px-space-lg py-space-sm text-right font-semibold text-secondary">
                          ₹2,999–5,999
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="flex flex-col justify-between space-y-space-lg lg:col-span-5">
                <div>
                  <div className="mb-space-md">
                    <div className="mb-space-xs font-label-sm text-label-sm uppercase text-secondary">
                      05 / Ongoing Care
                    </div>
                    <h2 className="font-headline-md text-headline-md text-on-surface">
                      Additional Recurring Services
                    </h2>
                  </div>
                  <div
                    className={'overflow-hidden overflow-x-auto rounded-xl bg-surface-container shadow-md'}
                  >
                    <table className="w-full border-collapse text-left">
                      <thead>
                        <tr className="bg-surface-container-high">
                          <th className="px-space-lg py-space-sm font-label-lg text-label-lg text-on-surface">
                            Service
                          </th>
                          <th className="px-space-lg py-space-sm text-right font-label-lg text-label-lg text-on-surface">
                            Monthly
                          </th>
                        </tr>
                      </thead>
                      <tbody className="font-body-sm text-body-sm">
                        <tr className="bg-surface-container">
                          <td className="px-space-lg py-space-sm text-on-surface">
                            QR Ordering System Maintenance
                          </td>
                          <td className="px-space-lg py-space-sm text-right font-semibold text-secondary">
                            ₹999–2,999/mo
                          </td>
                        </tr>
                        <tr className="bg-surface-container-low">
                          <td className="px-space-lg py-space-sm text-on-surface">Website Maintenance</td>
                          <td className="px-space-lg py-space-sm text-right font-semibold text-secondary">
                            ₹999–2,999/mo
                          </td>
                        </tr>
                        <tr className="bg-surface-container">
                          <td className="px-space-lg py-space-sm text-on-surface">Automation Maintenance</td>
                          <td className="px-space-lg py-space-sm text-right font-semibold text-secondary">
                            ₹1,499–3,999/mo
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div className="relative overflow-hidden rounded-xl bg-surface-container p-space-lg">
                  <img
                    className="mb-space-md h-44 w-full rounded-lg object-cover"
                    src="/images/pricing-packages-1.jpg"
                  />
                  <div className="flex items-center justify-between gap-space-sm">
                    <div>
                      <div className="font-title-lg text-title-lg text-on-surface">Need a Custom Stack?</div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        {'Bundle technology & marketing for your outlet.'}
                      </p>
                    </div>
                    <Link
                      to="/contact"
                      aria-label="Contact Us"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-on-secondary transition-colors hover:bg-primary-container"
                    >
                      <span className="material-symbols-outlined">arrow_forward</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <PricingConditionsSection />
      </div>
    </>
  );
}

function InvestInYourRestaurantsGrowthSection() {
  return (
    <section className="relative w-full overflow-hidden pb-space-xl pt-space-xl">
      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
      <div className="relative z-10 mx-auto max-w-7xl px-margin">
        <div className="grid grid-cols-1 items-end gap-space-lg lg:grid-cols-12">
          <div className="space-y-space-md lg:col-span-8">
            <div className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-sm py-space-xs font-label-sm text-label-sm uppercase text-secondary">
              <span className="h-2 w-2 rounded-full bg-secondary" />
              <span>01 / Transparent Investment</span>
            </div>
            <h1 className="font-display-xl text-display-xl tracking-tight text-on-surface">
              {"Invest in Your Restaurant's "}
              <span className="text-secondary">Growth.</span>
            </h1>
            <p className="max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
              Flexible marketing and digital solutions designed around your business needs.
            </p>
          </div>
          <div className="flex flex-col items-start justify-end space-y-space-sm lg:col-span-4 lg:items-end">
            <div className="w-full rounded-xl bg-surface-container-low p-space-md lg:w-auto">
              <div className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                Billing Cycle
              </div>
              <div className="mt-1 font-headline-sm text-headline-sm text-on-surface">
                {'Monthly Retainers & One-Time Builds'}
              </div>
              <div className="mt-1 font-body-sm text-body-sm text-secondary">
                {'Chandigarh & Mohali Hospitality'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MonthlyMarketingPackagesSection() {
  return (
    <section className="w-full bg-surface-container-low py-space-xl">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="mb-space-xl flex flex-col justify-between gap-space-md md:flex-row md:items-end">
          <div>
            <div className="mb-space-xs font-label-sm text-label-sm uppercase text-secondary">
              02 / Monthly Retainers
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">Monthly Marketing Packages</h2>
          </div>
          <p className="max-w-md font-body-md text-body-md text-on-surface-variant">
            Consistent content, active community management, and performance-driven campaigns built for
            hospitality.
          </p>
        </div>
        <div className="grid grid-cols-1 items-stretch gap-space-lg lg:grid-cols-3">
          <div className="flex flex-col justify-between rounded-xl bg-surface-container p-space-lg shadow-md transition-all duration-300 hover:bg-surface-container-high">
            <div>
              <div className="mb-space-md flex items-center justify-between gap-space-sm">
                <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                  Foundation
                </span>
                <span className="material-symbols-outlined text-on-surface-variant">storefront</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">Digital Presence</h3>
              <div className="mb-space-lg mt-space-md flex items-baseline gap-space-xs">
                <span className="font-headline-lg text-headline-lg text-on-surface">₹14,999</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">/month</span>
              </div>
              <ul className="mb-space-lg space-y-space-sm font-body-sm text-body-sm text-on-surface-variant">
                <li className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                    check_circle
                  </span>
                  <span>6 professional reels</span>
                </li>
                <li className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                    check_circle
                  </span>
                  <span>8 posts</span>
                </li>
                <li className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                    check_circle
                  </span>
                  <span>12 stories</span>
                </li>
                <li className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                    check_circle
                  </span>
                  <span>2 professional shoots per month</span>
                </li>
                <li className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                    check_circle
                  </span>
                  <span>Instagram management</span>
                </li>
                <li className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                    check_circle
                  </span>
                  <span>Content planning and captions</span>
                </li>
                <li className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                    check_circle
                  </span>
                  <span>Monthly performance report</span>
                </li>
              </ul>
            </div>
            <Link
              to="/contact"
              className="inline-flex w-full items-center justify-center gap-space-xs rounded-full bg-surface-container-highest px-space-lg py-space-sm font-label-lg text-label-lg text-on-surface transition-colors hover:bg-secondary hover:text-on-secondary"
            >
              <span>Request Proposal</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
          </div>
          <div className="relative flex flex-col justify-between rounded-xl bg-surface-container-high p-space-lg shadow-xl lg:-mt-4 lg:mb-4">
            <div className="absolute -top-3 right-6 rounded-full bg-secondary px-space-sm py-space-xs font-label-sm text-label-sm uppercase text-on-secondary">
              Recommended
            </div>
            <div>
              <div className="mb-space-md flex items-center justify-between gap-space-sm">
                <span className="font-label-sm text-label-sm uppercase text-secondary">Most Popular</span>
                <span
                  className="material-symbols-outlined text-secondary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  trending_up
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">Restaurant Growth</h3>
              <div className="mb-space-lg mt-space-md flex items-baseline gap-space-xs">
                <span className="font-headline-lg text-headline-lg text-secondary">₹24,999</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">/month</span>
              </div>
              <ul className="mb-space-lg space-y-space-sm font-body-sm text-body-sm text-on-surface">
                <li className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                    check_circle
                  </span>
                  <span>10 professional reels</span>
                </li>
                <li className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                    check_circle
                  </span>
                  <span>12 posts</span>
                </li>
                <li className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                    check_circle
                  </span>
                  <span>20 stories</span>
                </li>
                <li className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                    check_circle
                  </span>
                  <span>4 scheduled professional shoots</span>
                </li>
                <li className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                    check_circle
                  </span>
                  <span>Complete social media management</span>
                </li>
                <li className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                    check_circle
                  </span>
                  <span>Event and promotional flyers</span>
                </li>
                <li className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                    check_circle
                  </span>
                  <span>Meta ads management</span>
                </li>
                <li className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                    check_circle
                  </span>
                  <span>Google Business Profile management</span>
                </li>
                <li className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                    check_circle
                  </span>
                  <span>Monthly growth strategy and reporting</span>
                </li>
              </ul>
            </div>
            <Link
              to="/contact"
              className="inline-flex w-full items-center justify-center gap-space-xs rounded-full bg-secondary px-space-lg py-space-sm font-label-lg text-label-lg text-on-secondary transition-colors hover:bg-primary-container hover:text-on-primary-container"
            >
              <span>Request Proposal</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
          </div>
          <div className="flex flex-col justify-between rounded-xl bg-surface-container p-space-lg shadow-md transition-all duration-300 hover:bg-surface-container-high">
            <div>
              <div className="mb-space-md flex items-center justify-between gap-space-sm">
                <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                  Full-Stack
                </span>
                <span className="material-symbols-outlined text-on-surface-variant">rocket_launch</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">Complete Digital Partner</h3>
              <div className="mb-space-lg mt-space-md flex items-baseline gap-space-xs">
                <span className="font-headline-lg text-headline-lg text-on-surface">₹34,999</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">/month</span>
              </div>
              <ul className="mb-space-lg space-y-space-sm font-body-sm text-body-sm text-on-surface-variant">
                <li className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                    check_circle
                  </span>
                  <span>16 professional reels</span>
                </li>
                <li className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                    check_circle
                  </span>
                  <span>16 posts</span>
                </li>
                <li className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                    check_circle
                  </span>
                  <span>30 stories</span>
                </li>
                <li className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                    check_circle
                  </span>
                  <span>4 scheduled professional shoots</span>
                </li>
                <li className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                    check_circle
                  </span>
                  <span>Complete social media management</span>
                </li>
                <li className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                    check_circle
                  </span>
                  <span>Paid advertising management</span>
                </li>
                <li className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                    check_circle
                  </span>
                  <span>Event and promotional flyers</span>
                </li>
                <li className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                    check_circle
                  </span>
                  <span>WhatsApp and Instagram automation management</span>
                </li>
                <li className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                    check_circle
                  </span>
                  <span>QR menu maintenance</span>
                </li>
                <li className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                    check_circle
                  </span>
                  <span>Website maintenance</span>
                </li>
                <li className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                    check_circle
                  </span>
                  <span>Google Business Profile management</span>
                </li>
                <li className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined shrink-0 text-lg text-secondary">
                    check_circle
                  </span>
                  <span>Detailed performance reporting</span>
                </li>
              </ul>
            </div>
            <Link
              to="/contact"
              className="inline-flex w-full items-center justify-center gap-space-xs rounded-full bg-surface-container-highest px-space-lg py-space-sm font-label-lg text-label-lg text-on-surface transition-colors hover:bg-secondary hover:text-on-secondary"
            >
              <span>Request Proposal</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function DetailedPackageComparisonSection() {
  return (
    <section className="w-full bg-surface py-space-xl">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="mb-space-lg">
          <div className="mb-space-xs font-label-sm text-label-sm uppercase text-secondary">
            03 / Side-by-Side
          </div>
          <h2 className="font-headline-md text-headline-md text-on-surface">Detailed Package Comparison</h2>
        </div>
        <div className="overflow-hidden rounded-xl bg-surface-container shadow-md">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-surface-container-high">
                  <th className="px-space-lg py-space-md font-label-lg text-label-lg text-on-surface">
                    Deliverable / Feature
                  </th>
                  <th className="px-space-lg py-space-md font-label-lg text-label-lg text-on-surface">
                    Digital Presence
                  </th>
                  <th className="px-space-lg py-space-md font-label-lg text-label-lg text-secondary">
                    Restaurant Growth
                  </th>
                  <th className="px-space-lg py-space-md font-label-lg text-label-lg text-on-surface">
                    Complete Digital Partner
                  </th>
                </tr>
              </thead>
              <tbody className="font-body-sm text-body-sm">
                <tr className="bg-surface-container">
                  <td className="px-space-lg py-space-sm font-medium text-on-surface">Monthly Investment</td>
                  <td className="px-space-lg py-space-sm text-on-surface-variant">₹14,999/mo</td>
                  <td className="px-space-lg py-space-sm font-semibold text-secondary">₹24,999/mo</td>
                  <td className="px-space-lg py-space-sm text-on-surface-variant">₹34,999/mo</td>
                </tr>
                <tr className="bg-surface-container-low">
                  <td className="px-space-lg py-space-sm font-medium text-on-surface">Professional Reels</td>
                  <td className="px-space-lg py-space-sm text-on-surface-variant">6 / month</td>
                  <td className="px-space-lg py-space-sm text-on-surface">10 / month</td>
                  <td className="px-space-lg py-space-sm text-on-surface-variant">16 / month</td>
                </tr>
                <tr className="bg-surface-container">
                  <td className="px-space-lg py-space-sm font-medium text-on-surface">Posts</td>
                  <td className="px-space-lg py-space-sm text-on-surface-variant">8 / month</td>
                  <td className="px-space-lg py-space-sm text-on-surface">12 / month</td>
                  <td className="px-space-lg py-space-sm text-on-surface-variant">16 / month</td>
                </tr>
                <tr className="bg-surface-container-low">
                  <td className="px-space-lg py-space-sm font-medium text-on-surface">Stories</td>
                  <td className="px-space-lg py-space-sm text-on-surface-variant">12 / month</td>
                  <td className="px-space-lg py-space-sm text-on-surface">20 / month</td>
                  <td className="px-space-lg py-space-sm text-on-surface-variant">30 / month</td>
                </tr>
                <tr className="bg-surface-container">
                  <td className="px-space-lg py-space-sm font-medium text-on-surface">Professional Shoots</td>
                  <td className="px-space-lg py-space-sm text-on-surface-variant">2 / month</td>
                  <td className="px-space-lg py-space-sm text-on-surface">4 scheduled / month</td>
                  <td className="px-space-lg py-space-sm text-on-surface-variant">4 scheduled / month</td>
                </tr>
                <tr className="bg-surface-container-low">
                  <td className="px-space-lg py-space-sm font-medium text-on-surface">
                    Social Media Management
                  </td>
                  <td className="px-space-lg py-space-sm text-on-surface-variant">Instagram</td>
                  <td className="px-space-lg py-space-sm text-on-surface">Complete</td>
                  <td className="px-space-lg py-space-sm text-on-surface-variant">Complete</td>
                </tr>
                <tr className="bg-surface-container">
                  <td className="px-space-lg py-space-sm font-medium text-on-surface">
                    {'Event & Promotional Flyers'}
                  </td>
                  <td className="px-space-lg py-space-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-lg text-on-surface-variant/40">
                      remove
                    </span>
                  </td>
                  <td className="px-space-lg py-space-sm text-secondary">
                    <span className="material-symbols-outlined text-lg">check</span>
                  </td>
                  <td className="px-space-lg py-space-sm text-secondary">
                    <span className="material-symbols-outlined text-lg">check</span>
                  </td>
                </tr>
                <tr className="bg-surface-container-low">
                  <td className="px-space-lg py-space-sm font-medium text-on-surface">
                    Paid Advertising Management
                  </td>
                  <td className="px-space-lg py-space-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-lg text-on-surface-variant/40">
                      remove
                    </span>
                  </td>
                  <td className="px-space-lg py-space-sm text-on-surface">Meta Ads</td>
                  <td className="px-space-lg py-space-sm text-on-surface-variant">Full Paid Ads</td>
                </tr>
                <tr className="bg-surface-container">
                  <td className="px-space-lg py-space-sm font-medium text-on-surface">
                    Google Business Profile
                  </td>
                  <td className="px-space-lg py-space-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-lg text-on-surface-variant/40">
                      remove
                    </span>
                  </td>
                  <td className="px-space-lg py-space-sm text-secondary">
                    <span className="material-symbols-outlined text-lg">check</span>
                  </td>
                  <td className="px-space-lg py-space-sm text-secondary">
                    <span className="material-symbols-outlined text-lg">check</span>
                  </td>
                </tr>
                <tr className="bg-surface-container-low">
                  <td className="px-space-lg py-space-sm font-medium text-on-surface">
                    {'WhatsApp & IG Automation'}
                  </td>
                  <td className="px-space-lg py-space-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-lg text-on-surface-variant/40">
                      remove
                    </span>
                  </td>
                  <td className="px-space-lg py-space-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-lg text-on-surface-variant/40">
                      remove
                    </span>
                  </td>
                  <td className="px-space-lg py-space-sm text-secondary">
                    <span className="material-symbols-outlined text-lg">check</span>
                  </td>
                </tr>
                <tr className="bg-surface-container">
                  <td className="px-space-lg py-space-sm font-medium text-on-surface">
                    {'QR Menu & Website Maintenance'}
                  </td>
                  <td className="px-space-lg py-space-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-lg text-on-surface-variant/40">
                      remove
                    </span>
                  </td>
                  <td className="px-space-lg py-space-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-lg text-on-surface-variant/40">
                      remove
                    </span>
                  </td>
                  <td className="px-space-lg py-space-sm text-secondary">
                    <span className="material-symbols-outlined text-lg">check</span>
                  </td>
                </tr>
                <tr className="bg-surface-container-low">
                  <td className="px-space-lg py-space-sm font-medium text-on-surface">
                    Performance Reporting
                  </td>
                  <td className="px-space-lg py-space-sm text-on-surface-variant">Monthly Report</td>
                  <td className="px-space-lg py-space-sm text-on-surface">{'Monthly Strategy & Report'}</td>
                  <td className="px-space-lg py-space-sm text-on-surface-variant">Detailed Reporting</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

function PricingConditionsSection() {
  return (
    <section className="w-full bg-surface py-space-xl">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="rounded-xl bg-surface-container p-space-lg md:p-space-xl">
          <div className="grid grid-cols-1 items-start gap-space-lg lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="mb-space-xs font-label-sm text-label-sm uppercase text-secondary">
                {'06 / Terms & Transparency'}
              </div>
              <h2 className="font-headline-md text-headline-md text-on-surface">Pricing Conditions</h2>
              <p className="mt-space-sm font-body-sm text-body-sm text-on-surface-variant">
                Clear terms so there are zero surprises as we scale your hospitality brand.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-space-md sm:grid-cols-2 lg:col-span-8">
              <div className="flex items-start gap-space-sm rounded-lg bg-surface-container-low p-space-md">
                <span className="material-symbols-outlined shrink-0 text-secondary">campaign</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  Advertising budgets charged separately
                </span>
              </div>
              <div className="flex items-start gap-space-sm rounded-lg bg-surface-container-low p-space-md">
                <span className="material-symbols-outlined shrink-0 text-secondary">dns</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  Hosting, API, and third-party subscriptions may be charged separately
                </span>
              </div>
              <div className="flex items-start gap-space-sm rounded-lg bg-surface-container-low p-space-md">
                <span className="material-symbols-outlined shrink-0 text-secondary">build</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  Initial technology setup separate where applicable
                </span>
              </div>
              <div className="flex items-start gap-space-sm rounded-lg bg-surface-container-low p-space-md">
                <span className="material-symbols-outlined shrink-0 text-secondary">tune</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  Custom requirements quoted individually
                </span>
              </div>
              <div className="flex items-start gap-space-sm rounded-lg bg-surface-container-low p-space-md sm:col-span-2">
                <span className="material-symbols-outlined shrink-0 text-secondary">info</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  No guaranteed marketing outcomes
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
