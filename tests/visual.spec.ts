// Compares each React route with the original Stitch export, rendered live side by side.
// Needs network access (the originals load Tailwind from its CDN).
import { expect, test, type Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.resolve(root, '../stitch_grow_with_us_agency_platform');
const output = path.join(root, 'tests/output');
const urlMap: Record<string, string> = JSON.parse(
  fs.readFileSync(path.join(root, 'scripts/url-map.json'), 'utf8'),
);
const local = new Map(
  Object.entries(urlMap).map(([url, file]) => [new URL(url.replaceAll('&amp;', '&')).href, file]),
);

const pages: [string, string][] = [
  ['home_page', '/'],
  ['about_us_page', '/about'],
  ['services_overview_page', '/services'],
  ['professional_content_creation_page', '/services/content-creation'],
  ['social_media_management_page', '/services/social-media-management'],
  ['graphic_designing_event_promotions_page', '/services/graphic-design'],
  ['paid_advertising_page', '/services/paid-advertising'],
  ['qr_menu_table_ordering_page', '/services/qr-ordering'],
  ['whatsapp_instagram_automation_page', '/services/automation'],
  ['restaurant_website_development_page', '/services/website-development'],
  ['google_business_profile_management_page', '/services/google-business-profile'],
  ['pricing_packages_page', '/pricing'],
  ['contact_us_page', '/contact'],
  ['interactive_demo_hub', '/demos'],
  ['restaurant_website_demo', '/demos/restaurant-website'],
  ['qr_table_ordering_customer_demo', '/demos/qr-ordering'],
];

/** Screenshots <main> and the site footer. */
async function capture(page: Page, url: string, route = url) {
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.locator('main h1').first().waitFor();
  await page.addStyleTag({
    content:
      '*{animation:none!important;transition:none!important;caret-color:transparent!important} header.fixed{visibility:hidden}',
  });
  await page.evaluate(async () => {
    document.querySelectorAll('img').forEach((img) => (img.loading = 'eager'));
    await document.fonts.ready;
    await Promise.all(Array.from(document.images, (img) => img.decode().catch(() => {})));
  });
  await page.waitForTimeout(500);
  const shot = async (tag: string) =>
    PNG.sync.read(await page.locator(`body > ${tag}, #root > ${tag}`).screenshot());
  const parts: Record<string, PNG> = { main: await shot('main'), footer: await shot('footer') };
  // The export's header differs slightly per page (active-link styling), so compare it once, on the home page.
  if (route === '/' || route.endsWith('home_page/code.html')) {
    await page.addStyleTag({ content: 'header.fixed{visibility:visible!important}' });
    await page.evaluate(() => window.scrollTo(0, 0));
    parts.header = PNG.sync.read(
      await page.locator('header.fixed').screenshot({ mask: [page.locator('img[alt="Profile"]')] }),
    );
  }
  return parts;
}

for (const width of [1440, 768, 390]) {
  for (const [folder, route] of pages) {
    test(`${route} @ ${width}px`, async ({ page, context }) => {
      await context.route('https://lh3.googleusercontent.com/**', (r) => {
        const file = local.get(r.request().url());
        return file ? r.fulfill({ path: path.join(root, 'public', file) }) : r.abort();
      });
      await page.setViewportSize({ width, height: 900 });
      const originalUrl = pathToFileURL(path.join(source, folder, 'code.html')).href;
      const original = await capture(page, originalUrl);
      const rebuilt = await capture(page, route, route);

      for (const part of Object.keys(original)) {
        const before = original[part];
        const after = rebuilt[part];
        const w = Math.min(before.width, after.width);
        const h = Math.min(before.height, after.height);
        const crop = (img: PNG) => {
          const out = new PNG({ width: w, height: h });
          PNG.bitblt(img, out, 0, 0, w, h, 0, 0);
          return out;
        };
        const diff = new PNG({ width: w, height: h });
        const changed = pixelmatch(crop(before).data, crop(after).data, diff.data, w, h, { threshold: 0.1 });
        const ratio = changed / (w * h);
        const name = `${folder}-${width}-${part}`;
        if (ratio > 0.001 || before.height !== after.height) {
          fs.mkdirSync(output, { recursive: true });
          for (const [kind, img] of Object.entries({ original: before, rebuilt: after, diff }))
            fs.writeFileSync(path.join(output, `${name}-${kind}.png`), PNG.sync.write(img));
        }
        console.log(
          `RESULT ${name} diff=${(ratio * 100).toFixed(2)}% height=${before.height}/${after.height}`,
        );
        expect.soft(Math.abs(before.height - after.height), `${part} height`).toBeLessThanOrEqual(2);
        expect.soft(ratio, `${part} changed pixel ratio`).toBeLessThan(0.01);
      }
    });
  }
}
