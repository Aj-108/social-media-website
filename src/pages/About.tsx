import { Link } from 'react-router-dom';
import PageMeta from '../components/ui/PageMeta';

export default function About() {
  return (
    <>
      <PageMeta
        title="About | Grow With US."
        description="Why Grow With US. exists: our mission, values and how we help hospitality brands grow."
      />
      <div className="flex w-full flex-col">
        <WeBelieveGreatBusinessesDeserveSection />
        <SimplifyingDigitalGrowthSoYouSection />
        <MissionAndVisionSection />
        <OurCoreValuesSection />
        <WhatMakesUsDifferentSection />
        <FounderNameSection />
        <LetsBuildSomethingGreatTogetherSection />
      </div>
    </>
  );
}

function WeBelieveGreatBusinessesDeserveSection() {
  return (
    <section className="relative w-full overflow-hidden py-space-xl lg:py-28">
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
      <div className="relative z-10 mx-auto max-w-7xl px-margin">
        <div className="grid grid-cols-1 items-center gap-space-lg lg:grid-cols-12">
          <div className="space-y-space-md lg:col-span-7">
            <div className="flex items-center gap-space-sm font-label-sm text-label-sm uppercase tracking-widest text-secondary">
              <span>01 / About Us</span>
              <span className="text-on-surface-variant">•</span>
              <span className="text-on-surface-variant">{'Chandigarh & Mohali'}</span>
            </div>
            <h1 className="font-display-xl text-display-xl tracking-tight text-on-surface">
              {'We Believe Great Businesses Deserve Greater '}
              <span className="text-secondary">Visibility.</span>
            </h1>
            <p className="max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
              {
                'Grow With US. is a restaurant-focused creative, marketing, and technology agency in Chandigarh & Mohali. We partner with ambitious cafés, fine-dining spaces, and hospitality brands to turn culinary craft into unmistakable digital presence.'
              }
            </p>
            <div className="flex flex-wrap items-center gap-space-md pt-space-sm">
              <Link
                to="/contact"
                className="inline-flex items-center gap-space-xs rounded-full bg-secondary px-space-lg py-space-sm font-label-lg text-label-lg text-on-secondary shadow-lg transition-all hover:bg-primary-container hover:text-on-primary-container"
              >
                <span>Start a Conversation</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </Link>
              <Link
                to="/our-work"
                className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-lg py-space-sm font-label-lg text-label-lg text-on-surface transition-all hover:bg-surface-container-highest"
              >
                <span>Explore Our Work</span>
              </Link>
            </div>
          </div>
          <div className="relative mt-space-lg lg:col-span-5 lg:mt-0">
            <div className="relative overflow-hidden rounded-xl bg-surface-container shadow-2xl">
              <img className="h-[420px] w-full object-cover lg:h-[480px]" src="/images/about-us-1.jpg" />
              <div className="absolute inset-0 bg-gradient-to-t from-surface/90 via-surface/20 to-transparent" />
            </div>
            <div className="relative mt-space-md max-w-xs rounded-xl bg-surface-container-high p-space-md shadow-xl lg:absolute lg:-bottom-6 lg:-left-8 lg:mt-0">
              <div className="flex items-center gap-space-sm">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary/15 text-secondary">
                  <span className="material-symbols-outlined">restaurant</span>
                </div>
                <div>
                  <div className="font-title-lg text-title-lg text-on-surface">100% Hospitality</div>
                  <div className="font-body-sm text-body-sm text-on-surface-variant">
                    {'Built exclusively for restaurants & cafés'}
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

function SimplifyingDigitalGrowthSoYouSection() {
  return (
    <section className="w-full bg-surface-container-low py-space-xl lg:py-24">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="grid grid-cols-1 items-start gap-space-lg lg:grid-cols-12">
          <div className="hidden justify-center pt-space-xs lg:col-span-1 lg:flex">
            <span className="rotate-180 font-label-sm text-label-sm uppercase tracking-widest text-secondary [writing-mode:vertical-rl]">
              {' 02 / Our Story '}
            </span>
          </div>
          <div className="space-y-space-md lg:col-span-5">
            <div className="font-label-sm text-label-sm uppercase tracking-widest text-secondary lg:hidden">
              02 / Our Story
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              {'Simplifying digital growth so you can focus on the '}
              <span className="text-secondary">guest experience.</span>
            </h2>
            <div className="rounded-xl bg-surface-container p-space-md shadow-md">
              <div className="mb-space-xs flex items-center justify-between">
                <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                  Hospitality Growth Trajectory
                </span>
                <span className="font-label-sm text-label-sm text-secondary">Creative + Tech</span>
              </div>
              <svg
                aria-hidden="true"
                className="h-16 w-full text-secondary"
                fill="none"
                viewBox="0 0 280 64"
                xmlns="http://www.w3.org/2000/svg"
              >
                {' '}
                <path
                  d="M4 54 C 44 50, 68 38, 108 36 C 148 34, 176 18, 216 14 C 240 12, 260 6, 276 4"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                />{' '}
                <circle cx="276" cy="4" fill="currentColor" r="3.5" />{' '}
              </svg>
            </div>
          </div>
          <div className="space-y-space-md font-body-lg text-body-lg text-on-surface-variant lg:col-span-6">
            <p>
              Grow With US. was established as a dedicated creative, marketing, and technology agency with one
              clear purpose: to simplify restaurant marketing and digital transformation.
            </p>
            <p>
              Running a kitchen, training staff, and delivering memorable hospitality already demand
              everything from an owner. Navigating fragmented agencies, inconsistent content, and disconnected
              booking tools shouldn't pull you away from the floor.
            </p>
            <p className="text-on-surface">
              We bring editorial storytelling, performance-driven campaigns, and practical dining technology
              under one roof—letting restaurant and café owners focus on what they do best: food and
              hospitality.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function MissionAndVisionSection() {
  return (
    <section className="w-full py-space-xl lg:py-24">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="mb-space-lg flex flex-col justify-between gap-space-md md:flex-row md:items-end">
          <div>
            <div className="mb-space-xs font-label-sm text-label-sm uppercase tracking-widest text-secondary">
              {'03 / Purpose & Direction'}
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">{'Mission & Vision'}</h2>
          </div>
          <p className="max-w-md font-body-md text-body-md text-on-surface-variant">
            {'Guided by clarity and built for measurable hospitality impact across Chandigarh & Mohali.'}
          </p>
        </div>
        <div className="grid grid-cols-1 gap-space-lg md:grid-cols-2">
          <div className="flex flex-col justify-between gap-space-lg rounded-xl bg-surface-container p-space-lg shadow-lg transition-colors hover:bg-surface-container-high lg:p-space-xl">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
                01 // Our Mission
              </span>
              <span className="material-symbols-outlined text-3xl text-secondary">target</span>
            </div>
            <p className="font-headline-sm text-headline-sm text-on-surface">
              “To help restaurants and cafés grow through meaningful creativity, strategic marketing and
              practical digital solutions.”
            </p>
          </div>
          <div className="flex flex-col justify-between gap-space-lg rounded-xl bg-surface-container-high p-space-lg shadow-lg transition-colors hover:bg-surface-container-highest lg:p-space-xl">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
                02 // Our Vision
              </span>
              <span className="material-symbols-outlined text-3xl text-secondary">visibility</span>
            </div>
            <p className="font-headline-sm text-headline-sm text-on-surface">
              “To become a trusted digital growth partner for hospitality businesses.”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function OurCoreValuesSection() {
  return (
    <section className="w-full bg-surface-container-low py-space-xl lg:py-24">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="mb-space-lg">
          <div className="mb-space-xs font-label-sm text-label-sm uppercase tracking-widest text-secondary">
            04 / What Guides Us
          </div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">Our Core Values</h2>
        </div>
        <div className="grid grid-cols-1 gap-space-md sm:grid-cols-2 lg:grid-cols-3" id="values-grid">
          <div className="value-card cursor-default rounded-xl bg-surface-container p-space-lg shadow-md transition-all hover:bg-surface-container-high">
            <div className="mb-space-md flex h-11 w-11 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
              <span className="material-symbols-outlined">palette</span>
            </div>
            <h3 className="mb-space-xs font-title-lg text-title-lg text-on-surface">Creativity</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Editorial visuals and storytelling that capture the true aroma, craft, and atmosphere of your
              space.
            </p>
          </div>
          <div className="value-card cursor-default rounded-xl bg-surface-container p-space-lg shadow-md transition-all hover:bg-surface-container-high">
            <div className="mb-space-md flex h-11 w-11 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
              <span className="material-symbols-outlined">verified_user</span>
            </div>
            <h3 className="mb-space-xs font-title-lg text-title-lg text-on-surface">Transparency</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Clear reporting, honest timelines, and straightforward communication with zero agency jargon.
            </p>
          </div>
          <div className="value-card cursor-default rounded-xl bg-surface-container p-space-lg shadow-md transition-all hover:bg-surface-container-high">
            <div className="mb-space-md flex h-11 w-11 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
              <span className="material-symbols-outlined">bolt</span>
            </div>
            <h3 className="mb-space-xs font-title-lg text-title-lg text-on-surface">Innovation</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Practical digital tools—from QR ordering to automated WhatsApp flows—that solve real floor
              challenges.
            </p>
          </div>
          <div className="value-card cursor-default rounded-xl bg-surface-container p-space-lg shadow-md transition-all hover:bg-surface-container-high">
            <div className="mb-space-md flex h-11 w-11 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
              <span className="material-symbols-outlined">workspace_premium</span>
            </div>
            <h3 className="mb-space-xs font-title-lg text-title-lg text-on-surface">Quality</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Uncompromising attention to detail in every frame we shoot, ad we launch, and line of code we
              ship.
            </p>
          </div>
          <div className="value-card cursor-default rounded-xl bg-surface-container p-space-lg shadow-md transition-all hover:bg-surface-container-high">
            <div className="mb-space-md flex h-11 w-11 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
              <span className="material-symbols-outlined">favorite</span>
            </div>
            <h3 className="mb-space-xs font-title-lg text-title-lg text-on-surface">
              Customer-first thinking
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Every campaign and interface is designed around how real diners discover, book, and order.
            </p>
          </div>
          <div className="value-card cursor-default rounded-xl bg-surface-container p-space-lg shadow-md transition-all hover:bg-surface-container-high">
            <div className="mb-space-md flex h-11 w-11 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
              <span className="material-symbols-outlined">handshake</span>
            </div>
            <h3 className="mb-space-xs font-title-lg text-title-lg text-on-surface">
              Long-term partnerships
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              We grow alongside your brand—from soft launch to packed weekend tables and new outlets.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhatMakesUsDifferentSection() {
  return (
    <section className="w-full py-space-xl lg:py-24">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="grid grid-cols-1 items-center gap-space-lg lg:grid-cols-12">
          <div className="space-y-space-md lg:col-span-6">
            <div className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
              05 / The Advantage
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              {'What Makes Us '}
              <span className="text-secondary">Different</span>
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              {
                'Most agencies only post photos or only run ads. We unite three essential disciplines into one cohesive growth engine for restaurants in Chandigarh & Mohali.'
              }
            </p>
            <div className="space-y-space-sm pt-space-xs">
              <div className="flex items-start gap-space-md rounded-xl bg-surface-container p-space-md">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary font-label-lg text-label-lg text-on-secondary">
                  01
                </div>
                <div>
                  <h3 className="font-title-lg text-title-lg text-on-surface">
                    Professional Content Creation
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Editorial food photography, short-form reels, and brand visuals crafted to stop the scroll
                    and build appetite.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-space-md rounded-xl bg-surface-container p-space-md">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary font-label-lg text-label-lg text-on-secondary">
                  02
                </div>
                <div>
                  <h3 className="font-title-lg text-title-lg text-on-surface">Paid Marketing</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {
                      'Hyper-local Meta & Google ad campaigns engineered to drive footfall, table reservations, and direct orders.'
                    }
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-space-md rounded-xl bg-surface-container p-space-md">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary font-label-lg text-label-lg text-on-secondary">
                  03
                </div>
                <div>
                  <h3 className="font-title-lg text-title-lg text-on-surface">Custom Digital Technology</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {
                      'QR menus, table ordering systems, high-converting restaurant websites, and WhatsApp & Instagram automation.'
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-space-md lg:col-span-6">
            <div className="overflow-hidden rounded-xl bg-surface-container shadow-xl">
              <div
                className="h-72 w-full bg-cover bg-center"
                data-location="Chandigarh, India"
                style={{ backgroundImage: "url('/images/about-us-2.png')" }}
              />
              <div className="flex items-center justify-between bg-surface-container-high p-space-md">
                <div>
                  <div className="font-label-sm text-label-sm uppercase text-secondary">Local Roots</div>
                  <div className="font-title-lg text-title-lg text-on-surface">
                    {'Serving Chandigarh & Mohali'}
                  </div>
                </div>
                <span className="material-symbols-outlined text-2xl text-secondary">location_on</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FounderNameSection() {
  return (
    <section className="w-full bg-surface-container-low py-space-xl lg:py-24">
      <div className="mx-auto max-w-7xl px-margin">
        <div className="rounded-xl bg-surface-container p-space-lg shadow-xl lg:p-space-xl">
          <div className="grid grid-cols-1 items-center gap-space-lg lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="relative overflow-hidden rounded-xl bg-surface-container-high shadow-lg">
                <img
                  className="h-80 w-full object-cover lg:h-96"
                  src="/images/about-us-3.jpg"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="space-y-space-md lg:col-span-8">
              <div className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
                06 / Leadership
              </div>
              <div>
                <h2 className="font-headline-md text-headline-md text-on-surface">[Founder Name]</h2>
                <div className="mt-space-xs font-label-lg text-label-lg text-secondary">
                  Founder, Grow With US.
                </div>
              </div>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                {
                  '[Editable Biography: Share your personal story, your passion for hospitality and digital craftsmanship, and what inspired you to launch Grow With US. to help restaurants and cafés in Chandigarh & Mohali thrive.]'
                }
              </p>
              <div className="flex items-center gap-space-sm pt-space-xs font-label-sm text-label-sm text-on-surface-variant">
                <span className="material-symbols-outlined text-base text-secondary">edit_note</span>
                <span>Profile details can be customized anytime</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function LetsBuildSomethingGreatTogetherSection() {
  return (
    <section className="relative w-full overflow-hidden py-space-xl lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-secondary/10 via-transparent to-transparent" />
      <div className="relative z-10 mx-auto max-w-5xl space-y-space-md px-margin text-center">
        <div className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
          Ready When You Are
        </div>
        <h2 className="font-display-xl text-display-xl tracking-tight text-on-surface">
          {'Let’s Build Something '}
          <span className="text-secondary">Great Together.</span>
        </h2>
        <p className="mx-auto max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
          {
            'Whether you’re launching a specialty café or scaling an established restaurant in Chandigarh & Mohali, we’re ready to help you stand out.'
          }
        </p>
        <div className="flex flex-wrap items-center justify-center gap-space-md pt-space-sm">
          <Link
            to="/contact"
            className="inline-flex items-center gap-space-xs rounded-full bg-secondary px-space-xl py-space-md font-label-lg text-label-lg text-on-secondary shadow-xl transition-all hover:bg-primary-container hover:text-on-primary-container"
          >
            <span>Let’s Talk</span>
            <span className="material-symbols-outlined text-lg">arrow_forward</span>
          </Link>
          <Link
            to="/services/content-creation"
            className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-xl py-space-md font-label-lg text-label-lg text-on-surface transition-all hover:bg-surface-container-highest"
          >
            <span>View Services</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
