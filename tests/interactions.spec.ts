import { expect, test, type Page } from '@playwright/test';

const errors: string[] = [];
test.beforeEach(async ({ page }) => {
  errors.length = 0;
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
});
test.afterEach(() => expect(errors).toEqual([]));

const button = (page: Page, name: string | RegExp) => page.locator('main').getByRole('button', { name });
const active = /(^|\s)bg-secondary(\s|$)/;

test('every internal link resolves, no placeholder hrefs or remote images', async ({ page }) => {
  const queue = ['/'];
  const seen = new Set<string>();
  while (queue.length) {
    const route = queue.pop()!;
    if (seen.has(route)) continue;
    seen.add(route);
    await page.goto(route);
    await page.locator('main h1').first().waitFor();
    await expect(page.getByText('Page not found.')).toHaveCount(0);
    await expect(page.locator('a[href="#"]')).toHaveCount(0);
    await expect(page.locator('[src*="googleusercontent"], [style*="googleusercontent"]')).toHaveCount(0);
    const broken = await page.evaluate(async () => {
      const bad: string[] = [];
      for (const img of Array.from(document.images)) {
        const src = img.getAttribute('src');
        if (src && !(await fetch(src)).headers.get('content-type')?.startsWith('image/')) bad.push(src);
      }
      return bad;
    });
    expect(broken, `broken images on ${route}`).toEqual([]);
    const links = await page
      .locator('a[href^="/"]')
      .evaluateAll((a) => a.map((x) => x.getAttribute('href')!));
    queue.push(...links.map((l) => l.split('#')[0]));
  }
  expect(seen.size).toBe(17);
});

test('desktop services menu opens on hover and navigates', async ({ page }) => {
  await page.goto('/');
  await page
    .getByRole('navigation', { name: 'Main' })
    .getByRole('link', { name: 'Services', exact: true })
    .hover();
  await page.getByRole('link', { name: /Paid Advertising High-ROAS/ }).click();
  await expect(page).toHaveURL(/paid-advertising/);
  await expect(page).toHaveTitle('Paid Advertising | Grow With US.');
});

test('mobile menu opens, navigates, and closes with Escape', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const menu = page.getByRole('dialog', { name: 'Menu' });
  await page.getByRole('button', { name: 'Open Menu' }).click();
  await expect(menu).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toHaveCount(0);
  await page.getByRole('button', { name: 'Open Menu' }).click();
  await menu.getByRole('link', { name: 'Pricing' }).click();
  await expect(page).toHaveURL(/pricing/);
  await expect(menu).toHaveCount(0);
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
});

test('home journey steps move the progress bar', async ({ page }) => {
  await page.goto('/');
  await page.locator('.journey-step').nth(2).click();
  await expect(page.locator('#journey-progress')).toHaveAttribute('style', /width: 50%/);
});

test('services filter and goal selector', async ({ page }) => {
  await page.goto('/services');
  await button(page, 'Creative').click();
  await expect(page.locator('.service-card:visible')).toHaveCount(3);
  await button(page, 'All Services').click();
  await expect(page.locator('.service-card:visible')).toHaveCount(8);
  await button(page, /opening a new restaurant/).click();
  await expect(page.locator('#goal-title')).toHaveText('I am opening a new restaurant');
  await expect(page.locator('#goal-services-list > div').first()).toBeVisible();
});

test('content creation videos and style tabs', async ({ page }) => {
  await page.goto('/services/content-creation');
  const card = page.locator('.demo-video-card').first();
  await card.locator('.demo-play-btn').click();
  await expect(card.locator('.demo-status')).toHaveText('Playing Demo...');
  await card.locator('.demo-play-btn').click();
  await expect(card.locator('.demo-status')).toHaveText('Paused');
  await page.locator('[data-style="kinetic"]').click();
  await expect(page.locator('#benefit-stat-1')).toHaveText('4.8x');
});

test('social FAQ keeps one answer open', async ({ page }) => {
  await page.goto('/services/social-media-management');
  const items = page.locator('.faq-item');
  await items.nth(0).click();
  await items.nth(1).click();
  await expect(page.locator('.faq-answer:visible')).toHaveCount(1);
  await items.nth(1).click();
  await expect(page.locator('.faq-answer:visible')).toHaveCount(0);
});

test('graphic design filter and lightbox', async ({ page }) => {
  await page.goto('/services/graphic-design');
  await button(page, 'Live Music').first().click();
  await expect(page.locator('.gallery-item:visible')).toHaveCount(1);
  await page.locator('.gallery-item:visible').click();
  await expect(page.locator('#lightbox-title')).toHaveText('Unplugged Sufi & Acoustic Fridays');
  await page.keyboard.press('Escape');
  await expect(page.locator('#lightbox-modal')).toBeHidden();
  await page.locator('.gallery-item:visible').click();
  await page.locator('#lightbox-modal').click({ position: { x: 5, y: 300 } });
  await expect(page.locator('#lightbox-modal')).toBeHidden();
});

test('paid ads range toggle and multi-open FAQ', async ({ page }) => {
  await page.goto('/services/paid-advertising');
  await button(page, '30 Days').click();
  await expect(page.locator('#kpi-reach')).toHaveText('194,500');
  const faqs = page.locator('.faq-trigger');
  const before = await faqs.evaluateAll((els) => els.map((e) => e.getAttribute('aria-expanded')));
  for (let i = 0; i < before.length; i++) if (before[i] === 'false') await faqs.nth(i).click();
  await expect(page.locator('.faq-trigger[aria-expanded="true"]')).toHaveCount(before.length);
});

test('QR ordering, website device and Google profile tabs', async ({ page }) => {
  await page.goto('/services/qr-ordering');
  await page.locator('#tab-restaurant').click();
  await expect(page.locator('#panel-restaurant')).toBeVisible();
  await expect(page.locator('#panel-customer')).toBeHidden();

  await page.goto('/services/website-development');
  await button(page, 'Mobile').click();
  await expect(page.locator('#device-frame')).toHaveCSS('max-width', '46%');

  await page.goto('/services/google-business-profile');
  await button(page, 'Google Maps').click();
  await expect(page.locator('#mockup-maps')).toBeVisible();
  await button(page, 'Constructive Feedback').click();
  await expect(page.locator('#reply-preview-text')).toContainText('honest feedback');
});

test('automation chatbot, comment flow and booking', async ({ page }) => {
  await page.goto('/services/automation');
  await button(page, 'Instagram DM').click();
  await expect(page.locator('#chat-channel-title')).toHaveText('Instagram DM Demo');
  await button(page, 'Show me the menu').click();
  await expect(page.locator('#chat-messages')).toContainText('Here is our digital menu');
  await page.locator('#chat-demo-input').fill('timings');
  await page.locator('#chat-demo-input').press('Enter');
  await expect(page.locator('#chat-messages')).toContainText('Sector 7');
  await page.locator('#reset-chat-btn').click();
  await expect(page.locator('#chat-messages p')).toHaveCount(1);
  await button(page, 'Comment-to-DM Flow').click();
  await button(page, 'Comment "ROOFTOP"').click();
  await expect(page.locator('#comment-step-2')).toContainText('rooftop details');
  await button(page, 'Booking Enquiry Flow').click();
  await page.locator('#demo-time-slot').selectOption({ index: 2 });
  await page.locator('#simulate-booking-btn').click();
  await expect(page.locator('#booking-demo-text')).toContainText('9:30 PM');
});

test('contact form validates, confirms and resets', async ({ page }) => {
  await page.goto('/contact');
  await button(page, /Send Inquiry/).click();
  await expect(page.locator('#services-error')).toBeVisible();
  await expect(page.locator('.error-msg:visible').first()).toBeVisible();
  await page.locator('#full-name').fill('Test Person');
  await page.locator('#business-name').fill('Test Cafe');
  await page.locator('#phone').fill('9999999999');
  await page.locator('#email').fill('not-an-email');
  await page.locator('#location').selectOption({ index: 1 });
  await button(page, 'Paid Advertising').click();
  await button(page, 'Social Media Management').click();
  await button(page, /Send Inquiry/).click();
  await expect(page.locator('.error-msg:visible')).toHaveCount(1);
  await page.locator('#email').fill('test@example.com');
  await button(page, /Send Inquiry/).click();
  await expect(page.locator('#confirm-name')).toHaveText('Test Person');
  await expect(page.locator('#confirm-services')).toHaveText('Paid Advertising • Social Media Management');
  await page.locator('#reset-form-btn').click();
  await expect(page.locator('#full-name')).toHaveValue('');
});

test('demo hub filter, alerts and reset', async ({ page }) => {
  await page.goto('/demos');
  await button(page, 'QR Order').click();
  await expect(page.locator('.demo-card:visible')).toHaveCount(1);
  await button(page, /Simulate Table #04 Scan/).click();
  await expect(page.getByRole('status')).toContainText('Table #04');
  await page.locator('#reset-state-btn').click();
  await expect(page.getByRole('status')).toContainText('restored');
  await expect(page.locator('.demo-card:visible')).toHaveCount(3);
});

test('restaurant website demo', async ({ page }) => {
  await page.goto('/demos/restaurant-website');
  const cards = page.locator('.menu-item-card:visible');
  await page.getByRole('tab', { name: 'Artisanal Coffee' }).click();
  await expect(cards).toHaveCount(2);
  await page.locator('#menu-search-input').fill('zzz');
  await expect(page.locator('#no-search-results')).toBeVisible();
  await button(page, 'Clear Search Filter').click();
  await expect(cards).toHaveCount(6);
  await button(page, /Add to Order/)
    .first()
    .click();
  await expect(page.locator('#demo-order-toast')).toContainText('Added "Cold Brew Tonic" (₹240)');
  await page.locator('#btn-view-mobile').click();
  await expect(page.locator('#cafe-root')).toHaveCSS('max-width', '414px');
  await page.locator('#guest-name').fill('Asha');
  await page.locator('#guest-phone').fill('9876543210');
  await button(page, /^5–8/).click();
  await button(page, /Request Table Reservation/).click();
  await expect(page.locator('#reservation-modal')).toBeVisible();
  await expect(page.locator('#modal-guest-name')).toHaveText('Asha');
  await expect(page.locator('#modal-guest-count')).toHaveText('5-8 Guests');
  await button(page, 'Awesome, Got It').click();
  await expect(page.locator('#reservation-modal')).toBeHidden();
  await button(page, /WhatsApp Concierge/).click();
  await expect(page.locator('#demo-order-toast')).toContainText('WhatsApp Host desk');
  await button(page, /Reset$/).click();
  await expect(page.locator('#guest-name')).toHaveValue('');
});

test('QR table ordering demo flow', async ({ page }) => {
  await page.goto('/demos/qr-ordering');
  await page.locator('#startOrderingBtn').click();
  await page.locator('#dishSearchInput').fill('cortado');
  await expect(page.locator('.menu-item-card:visible')).toHaveCount(1);
  await page.locator('#clearSearchBtn').click();
  await button(page, 'Non-Veg').click();
  await expect(page.locator('.menu-item-card:visible')).toHaveCount(1);
  await page.locator('.quick-add-btn:visible').click();
  await expect(page.locator('.quick-add-btn:visible')).toContainText('Added');
  await expect(page.locator('.quick-add-btn:visible')).toContainText('+ Add');
  await page.locator('.filter-chip[data-filter="all"]').click();
  await page.locator('#openCustomiseCard').click();
  await page.locator('input[name="crustOption"][value="80"]').check();
  await page.locator('#addonTruffleOil').check();
  await page.locator('#stepperPlus').click();
  await expect(page.locator('#customisedPriceTotal')).toHaveText('₹1440');
  await page.locator('#saveCustomisedItemBtn').click();
  await expect(page.locator('#screen-cart')).toBeVisible();
  await expect(page.locator('#navCartBadge')).toBeVisible();
  await page.locator('#confirmOrderBtn').click();
  await page.locator('#goToTrackingBtn').click();
  await page.locator('#trackingCallServerBtn').click();
  await expect(page.locator('#trackingCallServerBtn')).toContainText('Alerting Floor...');
  await expect(page.locator('#trackingCallServerBtn')).toContainText('Server Coming!');
  await expect(page.locator('#trackingCallServerBtn')).toContainText('Call Server', { timeout: 6000 });
  await page.locator('#globalResetBtn').click();
  await expect(page.locator('#screen-welcome')).toBeVisible();
  await expect(page.locator('#navCartBadge')).toBeHidden();
});

test('each Explore Service button opens its own service page', async ({ page }) => {
  const expected = [
    ['Professional Content Creation', '/services/content-creation'],
    ['Social Media Management', '/services/social-media-management'],
    ['Graphic Designing & Promotions', '/services/graphic-design'],
    ['Paid Advertising', '/services/paid-advertising'],
    ['QR Menu & Table Ordering', '/services/qr-ordering'],
    ['WhatsApp & Instagram Automation', '/services/automation'],
    ['Restaurant Website Development', '/services/website-development'],
    ['Google Business Profile Management', '/services/google-business-profile'],
  ];
  await page.goto('/services');
  for (const [title, path] of expected) {
    const card = page
      .locator('article')
      .filter({ has: page.getByRole('heading', { name: title, level: 3 }) });
    await expect(card.getByRole('link', { name: /Explore Service/ })).toHaveAttribute('href', path);
  }
});

test('Automations Simulator from the Demos menu stays in the Demos section', async ({ page }) => {
  await page.goto('/demos');
  await page.locator('header').getByRole('link', { name: 'Demos', exact: true }).hover();
  await page
    .locator('header')
    .getByRole('link', { name: /Automations Simulator/ })
    .click();
  await expect(page).toHaveURL(/\/demos\/automation#automation-demo$/);
  await expect(page.locator('header').getByRole('link', { name: 'Demos', exact: true })).toHaveAttribute(
    'aria-current',
    'page',
  );
  await expect(
    page.locator('header').getByRole('link', { name: 'Services', exact: true }),
  ).not.toHaveAttribute('aria-current', 'page');
  await expect(page.locator('#automation-demo')).toBeInViewport();
});

test('a stale page file after a deploy recovers by reloading once', async ({ page }) => {
  let failed = false;
  await page.route(/ServicesOverview-.*\.js/, (route) => {
    if (failed) return route.continue();
    failed = true;
    return route.abort();
  });
  await page.goto('/');
  await page.locator('header').getByRole('link', { name: 'Services', exact: true }).click();
  await expect.poll(() => failed).toBe(true); // the first request for the page file was blocked
  await expect(page).toHaveURL(/\/services$/);
  await expect(page.locator('main').getByRole('article').first()).toBeVisible(); // loaded after the reload
  await expect(page.getByText('Something went wrong.')).toHaveCount(0);
  errors.length = 0; // the one blocked request is expected to log a console error
});
