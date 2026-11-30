import clsx from 'clsx';
import PageMeta from '../components/ui/PageMeta';
import { useContactForm } from '../hooks/useContactForm';

export default function Contact() {
  const form = useContactForm();
  return (
    <>
      <PageMeta
        title="Contact | Grow With US."
        description="Tell us about your restaurant or café and get a growth plan."
      />
      <div className="flex w-full flex-col">
        <LetsTalkGrowthSection />
        <section className="w-full py-space-xl">
          <div className="mx-auto max-w-7xl px-margin">
            <div className="grid grid-cols-1 items-start gap-space-xl lg:grid-cols-12">
              <div className="flex flex-col gap-space-lg lg:col-span-5">
                <div className="rounded-xl bg-surface-container-low p-space-lg shadow-md">
                  <div className="mb-space-sm font-label-sm text-label-sm uppercase text-secondary">
                    Creative • Marketing • Technology
                  </div>
                  <h2 className="mb-space-sm font-headline-md text-headline-md text-on-surface">
                    Your Digital Growth Partner
                  </h2>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Grow With US. partners with ambitious restaurants, specialty cafés, and hospitality brands
                    to craft high-converting content, performance ads, and seamless dining technology.
                  </p>
                </div>
                <div className="flex flex-col gap-space-md rounded-xl bg-surface-container p-space-lg shadow-md">
                  <div className="font-label-lg text-label-lg text-on-surface">Direct Channels</div>
                  <a
                    className="group flex items-center justify-between rounded-lg bg-surface-container-high p-space-sm transition-colors hover:bg-surface-bright"
                    href="mailto:hello@growwithus.example"
                  >
                    <div className="flex min-w-0 items-center gap-space-sm">
                      <span className="material-symbols-outlined text-secondary">mail</span>
                      <div className="min-w-0">
                        <div className="font-label-sm text-label-sm text-on-surface-variant">
                          Business Email
                        </div>
                        <div className="truncate font-body-md text-body-md text-on-surface">
                          hello@growwithus.example
                        </div>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-on-surface-variant transition-all group-hover:translate-x-1 group-hover:text-secondary">
                      arrow_forward
                    </span>
                  </a>
                  <a
                    className="group flex items-center justify-between rounded-lg bg-surface-container-high p-space-sm transition-colors hover:bg-surface-bright"
                    href="tel:+910000000000"
                  >
                    <div className="flex min-w-0 items-center gap-space-sm">
                      <span className="material-symbols-outlined text-secondary">call</span>
                      <div className="min-w-0">
                        <div className="font-label-sm text-label-sm text-on-surface-variant">Phone</div>
                        <div className="truncate font-body-md text-body-md text-on-surface">
                          +91 00000 00000
                        </div>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-on-surface-variant transition-all group-hover:translate-x-1 group-hover:text-secondary">
                      arrow_forward
                    </span>
                  </a>
                  <a
                    className="group flex items-center justify-between rounded-lg bg-surface-container-high p-space-sm transition-colors hover:bg-surface-bright"
                    href={'https://wa.me/910000000000'}
                  >
                    <div className="flex min-w-0 items-center gap-space-sm">
                      <span className="material-symbols-outlined text-secondary">chat</span>
                      <div className="min-w-0">
                        <div className="font-label-sm text-label-sm text-on-surface-variant">WhatsApp</div>
                        <div className="truncate font-body-md text-body-md text-on-surface">
                          +91 00000 00000 (Chat Now)
                        </div>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-on-surface-variant transition-all group-hover:translate-x-1 group-hover:text-secondary">
                      arrow_forward
                    </span>
                  </a>
                  <a
                    className="group flex items-center justify-between rounded-lg bg-surface-container-high p-space-sm transition-colors hover:bg-surface-bright"
                    href="https://instagram.com/growwithus.ltd"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <div className="flex min-w-0 items-center gap-space-sm">
                      <span className="material-symbols-outlined text-secondary">photo_camera</span>
                      <div className="min-w-0">
                        <div className="font-label-sm text-label-sm text-on-surface-variant">Instagram</div>
                        <div className="truncate font-body-md text-body-md text-on-surface">
                          @growwithus.ltd
                        </div>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-on-surface-variant transition-all group-hover:translate-x-1 group-hover:text-secondary">
                      arrow_outward
                    </span>
                  </a>
                </div>
                <div className="rounded-xl bg-surface-container p-space-lg shadow-md">
                  <div className="mb-space-md flex items-center justify-between">
                    <div>
                      <div className="font-label-sm text-label-sm uppercase text-secondary">
                        Service Areas
                      </div>
                      <div className="font-headline-sm text-headline-sm text-on-surface">
                        {'Chandigarh & Mohali'}
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-secondary">location_on</span>
                  </div>
                  <div
                    className="mb-space-sm h-48 w-full overflow-hidden rounded-lg bg-cover bg-center"
                    data-location="Chandigarh, India"
                    style={{ backgroundImage: "url('/images/about-us-2.png')" }}
                  />
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    On-site content shoots, menu audits, and local growth campaigns across the Tricity
                    hospitality belt.
                  </p>
                </div>
              </div>
              <div className="lg:col-span-7">
                <div className="relative overflow-hidden rounded-xl bg-surface-container-low p-space-lg shadow-xl lg:p-space-xl">
                  <form
                    id="contact-form"
                    noValidate
                    className={clsx('flex flex-col gap-space-lg', !form.sent ? '' : 'hidden')}
                    onSubmit={form.submit}
                    ref={form.formRef}
                  >
                    <div>
                      <h2 className="mb-space-xs font-headline-md text-headline-md text-on-surface">
                        Tell Us About Your Brand
                      </h2>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Fill out the brief below and we’ll get back to you within 24 hours.
                      </p>
                    </div>
                    <div className="grid grid-cols-1 gap-space-md sm:grid-cols-2">
                      <div className="flex flex-col gap-space-xs">
                        <label className="font-label-lg text-label-lg text-on-surface" htmlFor="full-name">
                          {'Full Name '}
                          <span className="text-secondary">*</span>
                        </label>
                        <input
                          className="w-full rounded-lg bg-surface-container-high px-space-md py-space-sm font-body-md text-body-md text-on-surface transition-colors placeholder:text-on-surface-variant/60 focus:bg-surface-bright focus:outline-none"
                          id="full-name"
                          name="fullName"
                          placeholder="e.g. Aarav Sharma"
                          required
                          type="text"
                          aria-invalid={form.errors.includes('full-name')}
                        />
                        <span
                          className={clsx(
                            'error-msg font-label-sm text-label-sm text-error',
                            form.errors.includes('full-name') ? '' : 'hidden',
                          )}
                        >
                          Please enter your full name.
                        </span>
                      </div>
                      <div className="flex flex-col gap-space-xs">
                        <label
                          className="font-label-lg text-label-lg text-on-surface"
                          htmlFor="business-name"
                        >
                          {'Restaurant or Business Name '}
                          <span className="text-secondary">*</span>
                        </label>
                        <input
                          className="w-full rounded-lg bg-surface-container-high px-space-md py-space-sm font-body-md text-body-md text-on-surface transition-colors placeholder:text-on-surface-variant/60 focus:bg-surface-bright focus:outline-none"
                          id="business-name"
                          name="businessName"
                          placeholder={'e.g. Roast & Rye Café'}
                          required
                          type="text"
                          aria-invalid={form.errors.includes('business-name')}
                        />
                        <span
                          className={clsx(
                            'error-msg font-label-sm text-label-sm text-error',
                            form.errors.includes('business-name') ? '' : 'hidden',
                          )}
                        >
                          Please enter your business name.
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 gap-space-md sm:grid-cols-2">
                      <div className="flex flex-col gap-space-xs">
                        <label className="font-label-lg text-label-lg text-on-surface" htmlFor="phone">
                          {'Phone Number '}
                          <span className="text-secondary">*</span>
                        </label>
                        <input
                          className="w-full rounded-lg bg-surface-container-high px-space-md py-space-sm font-body-md text-body-md text-on-surface transition-colors placeholder:text-on-surface-variant/60 focus:bg-surface-bright focus:outline-none"
                          id="phone"
                          name="phone"
                          placeholder="+91 00000 00000"
                          required
                          type="tel"
                          aria-invalid={form.errors.includes('phone')}
                        />
                        <span
                          className={clsx(
                            'error-msg font-label-sm text-label-sm text-error',
                            form.errors.includes('phone') ? '' : 'hidden',
                          )}
                        >
                          Please enter a valid phone number.
                        </span>
                      </div>
                      <div className="flex flex-col gap-space-xs">
                        <label className="font-label-lg text-label-lg text-on-surface" htmlFor="email">
                          {'Email Address '}
                          <span className="text-secondary">*</span>
                        </label>
                        <input
                          className="w-full rounded-lg bg-surface-container-high px-space-md py-space-sm font-body-md text-body-md text-on-surface transition-colors placeholder:text-on-surface-variant/60 focus:bg-surface-bright focus:outline-none"
                          id="email"
                          name="email"
                          placeholder="you@yourbrand.com"
                          required
                          type="email"
                          aria-invalid={form.errors.includes('email')}
                        />
                        <span
                          className={clsx(
                            'error-msg font-label-sm text-label-sm text-error',
                            form.errors.includes('email') ? '' : 'hidden',
                          )}
                        >
                          Please enter a valid email address.
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 gap-space-md sm:grid-cols-2">
                      <div className="flex flex-col gap-space-xs">
                        <label className="font-label-lg text-label-lg text-on-surface" htmlFor="location">
                          {'Location '}
                          <span className="text-secondary">*</span>
                        </label>
                        <select
                          className="w-full rounded-lg bg-surface-container-high px-space-md py-space-sm font-body-md text-body-md text-on-surface transition-colors focus:bg-surface-bright focus:outline-none"
                          id="location"
                          name="location"
                          required
                          defaultValue=""
                          aria-invalid={form.errors.includes('location')}
                        >
                          <option disabled value="">
                            Select city / area
                          </option>
                          <option value="Chandigarh">Chandigarh</option>
                          <option value="Mohali">Mohali</option>
                          <option value="Panchkula">Panchkula</option>
                          <option value="Other">Other</option>
                        </select>
                        <span
                          className={clsx(
                            'error-msg font-label-sm text-label-sm text-error',
                            form.errors.includes('location') ? '' : 'hidden',
                          )}
                        >
                          Please select your location.
                        </span>
                      </div>
                      <div className="flex flex-col gap-space-xs">
                        <label className="font-label-lg text-label-lg text-on-surface" htmlFor="budget">
                          Estimated Monthly Budget
                        </label>
                        <select
                          className="w-full rounded-lg bg-surface-container-high px-space-md py-space-sm font-body-md text-body-md text-on-surface transition-colors focus:bg-surface-bright focus:outline-none"
                          id="budget"
                          name="budget"
                          defaultValue=""
                        >
                          <option disabled value="">
                            Select budget range
                          </option>
                          <option value="Under ₹25,000">Under ₹25,000</option>
                          <option value="₹25,000 – ₹50,000">₹25,000 – ₹50,000</option>
                          <option value="₹50,000 – ₹1,00,000">₹50,000 – ₹1,00,000</option>
                          <option value="₹1,00,000+">₹1,00,000+</option>
                        </select>
                      </div>
                    </div>
                    <div className="flex flex-col gap-space-sm">
                      <div className="flex items-center justify-between">
                        <label className="font-label-lg text-label-lg text-on-surface">
                          {'Interested Services '}
                          <span className="text-secondary">*</span>
                        </label>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          Select all that apply
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-space-xs" id="services-grid">
                        <button
                          data-service="Professional Content Creation"
                          type="button"
                          className={clsx(
                            'service-pill rounded-full px-space-md py-space-xs font-label-sm text-label-sm transition-all hover:bg-surface-bright hover:text-on-surface',
                            form.services.includes('Professional Content Creation')
                              ? 'bg-secondary font-semibold text-on-secondary'
                              : 'bg-surface-container-high text-on-surface-variant',
                          )}
                          onClick={() => form.toggleService('Professional Content Creation')}
                          aria-pressed={form.services.includes('Professional Content Creation')}
                        >
                          Professional Content Creation
                        </button>
                        <button
                          data-service="Social Media Management"
                          type="button"
                          className={clsx(
                            'service-pill rounded-full px-space-md py-space-xs font-label-sm text-label-sm transition-all hover:bg-surface-bright hover:text-on-surface',
                            form.services.includes('Social Media Management')
                              ? 'bg-secondary font-semibold text-on-secondary'
                              : 'bg-surface-container-high text-on-surface-variant',
                          )}
                          onClick={() => form.toggleService('Social Media Management')}
                          aria-pressed={form.services.includes('Social Media Management')}
                        >
                          Social Media Management
                        </button>
                        <button
                          data-service={'Graphic Designing & Promotions'}
                          type="button"
                          className={clsx(
                            'service-pill rounded-full px-space-md py-space-xs font-label-sm text-label-sm transition-all hover:bg-surface-bright hover:text-on-surface',
                            form.services.includes('Graphic Designing & Promotions')
                              ? 'bg-secondary font-semibold text-on-secondary'
                              : 'bg-surface-container-high text-on-surface-variant',
                          )}
                          onClick={() => form.toggleService('Graphic Designing & Promotions')}
                          aria-pressed={form.services.includes('Graphic Designing & Promotions')}
                        >
                          {'Graphic Designing & Promotions'}
                        </button>
                        <button
                          data-service="Paid Advertising"
                          type="button"
                          className={clsx(
                            'service-pill rounded-full px-space-md py-space-xs font-label-sm text-label-sm transition-all hover:bg-surface-bright hover:text-on-surface',
                            form.services.includes('Paid Advertising')
                              ? 'bg-secondary font-semibold text-on-secondary'
                              : 'bg-surface-container-high text-on-surface-variant',
                          )}
                          onClick={() => form.toggleService('Paid Advertising')}
                          aria-pressed={form.services.includes('Paid Advertising')}
                        >
                          Paid Advertising
                        </button>
                        <button
                          data-service={'QR Menu & Table Ordering'}
                          type="button"
                          className={clsx(
                            'service-pill rounded-full px-space-md py-space-xs font-label-sm text-label-sm transition-all hover:bg-surface-bright hover:text-on-surface',
                            form.services.includes('QR Menu & Table Ordering')
                              ? 'bg-secondary font-semibold text-on-secondary'
                              : 'bg-surface-container-high text-on-surface-variant',
                          )}
                          onClick={() => form.toggleService('QR Menu & Table Ordering')}
                          aria-pressed={form.services.includes('QR Menu & Table Ordering')}
                        >
                          {'QR Menu & Table Ordering'}
                        </button>
                        <button
                          data-service={'WhatsApp & Instagram Automation'}
                          type="button"
                          className={clsx(
                            'service-pill rounded-full px-space-md py-space-xs font-label-sm text-label-sm transition-all hover:bg-surface-bright hover:text-on-surface',
                            form.services.includes('WhatsApp & Instagram Automation')
                              ? 'bg-secondary font-semibold text-on-secondary'
                              : 'bg-surface-container-high text-on-surface-variant',
                          )}
                          onClick={() => form.toggleService('WhatsApp & Instagram Automation')}
                          aria-pressed={form.services.includes('WhatsApp & Instagram Automation')}
                        >
                          {'WhatsApp & Instagram Automation'}
                        </button>
                        <button
                          data-service="Restaurant Website Development"
                          type="button"
                          className={clsx(
                            'service-pill rounded-full px-space-md py-space-xs font-label-sm text-label-sm transition-all hover:bg-surface-bright hover:text-on-surface',
                            form.services.includes('Restaurant Website Development')
                              ? 'bg-secondary font-semibold text-on-secondary'
                              : 'bg-surface-container-high text-on-surface-variant',
                          )}
                          onClick={() => form.toggleService('Restaurant Website Development')}
                          aria-pressed={form.services.includes('Restaurant Website Development')}
                        >
                          Restaurant Website Development
                        </button>
                        <button
                          data-service="Google Business Profile Management"
                          type="button"
                          className={clsx(
                            'service-pill rounded-full px-space-md py-space-xs font-label-sm text-label-sm transition-all hover:bg-surface-bright hover:text-on-surface',
                            form.services.includes('Google Business Profile Management')
                              ? 'bg-secondary font-semibold text-on-secondary'
                              : 'bg-surface-container-high text-on-surface-variant',
                          )}
                          onClick={() => form.toggleService('Google Business Profile Management')}
                          aria-pressed={form.services.includes('Google Business Profile Management')}
                        >
                          Google Business Profile Management
                        </button>
                      </div>
                      <span
                        id="services-error"
                        className={clsx(
                          'font-label-sm text-label-sm text-error',
                          form.errors.includes('services') ? '' : 'hidden',
                        )}
                      >
                        Please select at least one service.
                      </span>
                    </div>
                    <div className="flex flex-col gap-space-xs">
                      <label className="font-label-lg text-label-lg text-on-surface" htmlFor="message">
                        {'Project Details & Goals'}
                      </label>
                      <textarea
                        className="w-full resize-none rounded-lg bg-surface-container-high px-space-md py-space-sm font-body-md text-body-md text-on-surface transition-colors placeholder:text-on-surface-variant/60 focus:bg-surface-bright focus:outline-none"
                        id="message"
                        name="message"
                        placeholder="Tell us about your current challenges, launch timeline, or what you want to achieve..."
                        rows={4}
                      />
                    </div>
                    <div className="pt-space-xs">
                      <button
                        className="inline-flex w-full items-center justify-center gap-space-sm rounded-full bg-secondary px-space-xl py-space-md font-label-lg text-label-lg text-on-secondary shadow-md transition-all hover:bg-primary-container hover:text-on-primary-container sm:w-auto"
                        type="submit"
                        disabled={form.sending}
                      >
                        <span>Send Inquiry</span>
                        <span className="material-symbols-outlined">arrow_forward</span>
                      </button>
                      {form.failure && (
                        <p role="alert" className="font-label-sm text-label-sm text-error">
                          {form.failure}
                        </p>
                      )}
                    </div>
                  </form>
                  <div
                    id="form-confirmation"
                    className={clsx(
                      'flex-col items-start gap-space-md py-space-xl',
                      form.sent ? 'flex' : 'hidden',
                    )}
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary/20 text-secondary">
                      <span
                        className="material-symbols-outlined text-4xl"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        check_circle
                      </span>
                    </div>
                    <h3 className="font-headline-lg text-headline-lg text-on-surface">Inquiry Received.</h3>
                    <p className="max-w-lg font-body-lg text-body-lg text-on-surface-variant">
                      {'Thank you, '}
                      <span className="font-semibold text-on-surface" id="confirm-name">
                        {form.sent?.name}
                      </span>
                      {'! We’ve received your brief for '}
                      <span className="font-semibold text-secondary" id="confirm-business">
                        {form.sent?.business}
                      </span>
                      {'. Our Chandigarh & Mohali growth team will reach out within 24 hours.'}
                    </p>
                    <div className="w-full max-w-lg rounded-lg bg-surface-container p-space-md">
                      <div className="mb-space-xs font-label-sm text-label-sm uppercase text-on-surface-variant">
                        Selected Services
                      </div>
                      <div className="font-body-sm text-body-sm text-on-surface" id="confirm-services">
                        {form.sent?.services.join(' • ')}
                      </div>
                    </div>
                    <button
                      className="mt-space-sm inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-lg py-space-sm font-label-lg text-label-lg text-on-surface transition-colors hover:bg-surface-bright"
                      id="reset-form-btn"
                      type="button"
                      onClick={form.reset}
                    >
                      <span className="material-symbols-outlined">refresh</span>
                      <span>Send Another Inquiry</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <script>
        {
          " (function () { const form = document.getElementById('contact-form'); const confirmation = document.getElementById('form-confirmation'); const resetBtn = document.getElementById('reset-form-btn'); const servicePills = document.querySelectorAll('.service-pill'); const servicesError = document.getElementById('services-error'); const selectedServices = new Set(); servicePills.forEach(pill => { pill.addEventListener('click', () => { const service = pill.getAttribute('data-service'); if (selectedServices.has(service)) { selectedServices.delete(service); pill.classList.remove('bg-secondary', 'text-on-secondary', 'font-semibold'); pill.classList.add('bg-surface-container-high', 'text-on-surface-variant'); } else { selectedServices.add(service); pill.classList.remove('bg-surface-container-high', 'text-on-surface-variant'); pill.classList.add('bg-secondary', 'text-on-secondary', 'font-semibold'); } if (selectedServices.size > 0) { servicesError.classList.add('hidden'); } }); }); form.addEventListener('submit', (e) => { e.preventDefault(); let isValid = true; const requiredFields = form.querySelectorAll('[required]'); requiredFields.forEach(field => { const errorSpan = field.parentElement.querySelector('.error-msg'); let fieldValid = field.value.trim() !== ''; if (field.type === 'email' && fieldValid) { const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/; fieldValid = emailRegex.test(field.value.trim()); } if (!fieldValid) { isValid = false; if (errorSpan) errorSpan.classList.remove('hidden'); } else { if (errorSpan) errorSpan.classList.add('hidden'); } }); if (selectedServices.size === 0) { isValid = false; servicesError.classList.remove('hidden'); } else { servicesError.classList.add('hidden'); } if (isValid) { document.getElementById('confirm-name').textContent = document.getElementById('full-name').value.trim(); document.getElementById('confirm-business').textContent = document.getElementById('business-name').value.trim(); document.getElementById('confirm-services').textContent = Array.from(selectedServices).join(' • '); form.classList.add('hidden'); confirmation.classList.remove('hidden'); confirmation.classList.add('flex'); } }); resetBtn.addEventListener('click', () => { form.reset(); selectedServices.clear(); servicePills.forEach(pill => { pill.classList.remove('bg-secondary', 'text-on-secondary', 'font-semibold'); pill.classList.add('bg-surface-container-high', 'text-on-surface-variant'); }); confirmation.classList.add('hidden'); confirmation.classList.remove('flex'); form.classList.remove('hidden'); }); })(); "
        }
      </script>
    </>
  );
}

function LetsTalkGrowthSection() {
  return (
    <section className="relative w-full overflow-hidden pb-space-lg pt-space-xl">
      <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
      <div className="relative z-10 mx-auto max-w-7xl px-margin">
        <div className="flex flex-col justify-between gap-space-lg lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="mb-space-md inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-sm py-space-xs font-label-sm text-label-sm uppercase text-secondary">
              <span className="h-2 w-2 animate-pulse rounded-full bg-secondary" />
              <span>01 / Start A Conversation</span>
            </div>
            <h1 className="font-display-xl text-display-xl tracking-tight text-on-surface">
              {'Let’s Talk '}
              <span className="text-secondary">Growth.</span>
            </h1>
          </div>
          <p className="max-w-md font-body-lg text-body-lg text-on-surface-variant">
            {
              'Ready to turn your restaurant or café into Chandigarh & Mohali’s most-visited destination? Tell us what you’re building.'
            }
          </p>
        </div>
      </div>
    </section>
  );
}
