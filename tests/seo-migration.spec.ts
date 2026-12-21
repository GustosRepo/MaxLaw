import { test, expect } from '@playwright/test';
import { existsSync, readdirSync } from 'node:fs';
import redirects from './fixtures/seo-migration-redirects.json';

const origin = 'https://www.maxlawnv.com';
const beckmanPath = '/Woman-beaten-by-Match-com-predator-speaks-out.html';
const discoveryGaps = [
  'bad-checks', 'juvenile-crimes', 'larceny', 'prostitution', 'record-sealing', 'sexual-assault',
];

test('audited migration URLs permanently redirect to direct canonical destinations', async ({ request }) => {
  const checkedDestinations = new Set<string>();
  for (const { source, destination } of redirects) {
    const response = await request.get(source, { maxRedirects: 0 });
    expect(response.status(), source).toBe(308);
    const location = new URL(response.headers().location, origin);
    expect(location.pathname, source).toBe(destination);
    expect(location.search, source).toBe('');

    if (checkedDestinations.has(destination)) continue;
    const target = await request.get(destination, { maxRedirects: 0 });
    expect(target.status(), destination).toBe(200);
    const html = await target.text();
    const canonical = html.match(/<link\b[^>]*\brel="canonical"[^>]*\bhref="([^"]+)"/);
    expect(canonical, destination).not.toBeNull();
    expect(new URL(canonical![1]).href, destination).toBe(new URL(destination, origin).href);
    expect(html, destination).not.toMatch(/<meta\b[^>]*\bname="(?:robots|googlebot)"[^>]*\bcontent="[^"]*noindex/);
    expect(target.headers()['x-robots-tag'] || '', destination).not.toContain('noindex');
    checkedDestinations.add(destination);
  }
});

test('legacy matching preserves queries, case variants and documented slash normalization', async ({ request }) => {
  for (const source of ['/PERSONAL-INJURY/CAR-ACCIDENTS.HTML', '/Personal-Injury/Car-Accidents.shtml', '/car-accidents.html']) {
    const response = await request.get(source + '?utm_source=legacy&audit=1', { maxRedirects: 0 });
    expect(response.status(), source).toBe(308);
    const location = new URL(response.headers().location, origin);
    expect(location.pathname).toBe('/practice/car-accidents');
    expect(location.searchParams.get('utm_source')).toBe('legacy');
    expect(location.searchParams.get('audit')).toBe('1');
  }
  for (const [source, destination] of [
    ['/About-The-Firm/', '/about'],
    ['/marc-saggese-bio-page/', '/about/marc-a-saggese'],
    ['/practice-areas/', '/practice'],
    ['/practice-areas/seal-your-records/', '/criminal-defense/record-sealing'],
  ]) {
    const normalized = await request.get(source, { maxRedirects: 0 });
    expect(normalized.status(), source).toBe(308);
    expect(normalized.headers().location).toBe(source.slice(0, -1));
    const migrated = await request.get(normalized.headers().location, { maxRedirects: 0 });
    expect(migrated.status(), source).toBe(308);
    expect(new URL(migrated.headers().location, origin).pathname).toBe(destination);
  }
});

test('uncertain, retired and unrelated URLs remain genuine 404s', async ({ request }) => {
  for (const path of [
    '/Site-Map.html',
    '/Personal-Injury/Medical-Malpractice.html', '/practice/medical-malpractice',
    '/Personal-Injury/index.html', '/Personal-Injury/Types-Of-Accidents.html',
    '/Ask-a-Lawyer.html', '/assault.html', '/probation-violation.html',
    '/possession-of-controlled-substance.html',
    '/audit-nonexistent-7e14', '/Personal-Injury/Car-AccidentsXhtml',
  ]) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(404);
  }
});

test('the media card links to the restored Beckman coverage at its original URL', async ({ request }) => {
  const media = await request.get('/media');
  expect(media.status()).toBe(200);
  expect(await media.text()).toMatch(/<a\b[^>]*href="\/Woman-beaten-by-Match-com-predator-speaks-out\.html"[^>]*>Media Coverage of Beckman v\. Match\.com<\/a>/);

  const article = await request.get(beckmanPath, { maxRedirects: 0 });
  expect(article.status()).toBe(200);
  expect(article.headers()['x-robots-tag'] ?? '').not.toMatch(/noindex/i);
  const html = await article.text();
  expect(html).toMatch(/<h1\b[^>]*>Media Coverage of Beckman v\. Match\.com<\/h1>/);
  expect(html).toMatch(/<meta name="robots" content="index, follow"/);
  expect(html).toMatch(/<a\b[^>]*href="https:\/\/www\.reviewjournal\.com\/\?p=510782"[^>]*>[^<]*original lawsuit coverage<\/a>/);
  expect(html).toMatch(/<a\b[^>]*href="https:\/\/www\.courthousenews\.com\/ninth-circuit-takes-new-look-at-duty-to-warn-in-match-gone-bad\/"[^>]*>[^<]*appellate coverage<\/a>/);
});

test('practice navigation links exist in initial HTML before interaction', async ({ request }) => {
  for (const path of ['/practice', '/practice/car-accidents', '/criminal-defense', '/criminal-defense/record-sealing']) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    const html = await response.text();
    for (const slug of discoveryGaps) {
      expect(html, `${path} links to ${slug}`).toMatch(new RegExp(`<a\\b[^>]*\\bhref="/criminal-defense/${slug}"`));
    }
    expect(html).toContain('<details');
    expect(html).toContain('<summary');
  }
});

test('both practice overviews are linked from the homepage and service areas', async ({ request }) => {
  for (const path of ['/', '/service-areas']) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    const html = await response.text();
    expect(html).toMatch(/<a\b[^>]*href="\/criminal-defense"/);
    expect(html).toMatch(/<a\b[^>]*href="\/practice#injury-law"/);
  }
  const practice = await request.get('/practice');
  expect(await practice.text()).toMatch(/id="injury-law"/);
});

test('public text and images receive the appropriate security headers', async ({ request }) => {
  for (const path of ['/', '/contact', '/resources/medical-bills-after-nevada-car-accident', beckmanPath]) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    const headers = response.headers();
    expect(headers['x-frame-options'], path).toBe('SAMEORIGIN');
    expect(headers['x-content-type-options'], path).toBe('nosniff');
    expect(headers['referrer-policy'], path).toBe('strict-origin-when-cross-origin');
    expect(headers['content-security-policy'], path).toBe("base-uri 'self'; frame-ancestors 'self'; object-src 'none'");
  }

  const image = await request.get('/_next/image?url=%2Foffice-building.jpg&w=384&q=75');
  expect(image.status()).toBe(200);
  expect(image.headers()['content-type']).toMatch(/^image\//);
  expect(image.headers()['content-security-policy']).toContain('sandbox');
});

test('sitemap contains only direct canonical public pages', async ({ request }) => {
  const response = await request.get('/sitemap.xml');
  expect(response.status()).toBe(200);
  const xml = await response.text();
  expect(xml).not.toContain('<lastmod>');
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  const guideUrls = readdirSync('src/app/resources')
    .filter(slug => existsSync(`src/app/resources/${slug}/page.tsx`))
    .map(slug => `${origin}/resources/${slug}`);
  expect(urls.filter(url => url.startsWith(`${origin}/resources/`)).sort()).toEqual(guideUrls.sort());
  expect(urls).toHaveLength(39 + guideUrls.length); // Includes the Resources index.
  expect(urls).toContain(`${origin}${beckmanPath}`);
  expect(urls).toContain(`${origin}/criminal-defense`);
  expect(urls).toContain(`${origin}/resources`);
  expect(urls).toContain(`${origin}/resources/las-vegas-car-accident-report`);
  expect(urls).toContain(`${origin}/resources/medical-bills-after-nevada-car-accident`);
  expect(urls).toContain(`${origin}/resources/rear-end-collision-las-vegas`);
  expect(urls).toContain(`${origin}/resources/truck-accident-evidence-nevada`);
  expect(new Set(urls).size).toBe(urls.length);
  const titles = new Set<string>();
  for (const url of urls) {
    expect(url.startsWith(origin)).toBe(true);
    const path = new URL(url).pathname;
    expect(path).not.toMatch(/^\/plain|^\/api\//);
    if (path.endsWith('.html')) expect(path).toBe(beckmanPath);
    const target = await request.get(path, { maxRedirects: 0 });
    expect(target.status(), path).toBe(200);
    const html = await target.text();
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    expect(title, path).toBeTruthy();
    expect((title!.match(/Saggese (?:&amp;|&) Associates/g) || []).length, path).toBeLessThanOrEqual(1);
    expect(titles.has(title!), path).toBe(false);
    titles.add(title!);
    const canonical = html.match(/<link\b[^>]*\brel="canonical"[^>]*\bhref="([^"]+)"/);
    expect(canonical, path).not.toBeNull();
    expect(new URL(canonical![1]).href, path).toBe(new URL(url).href);
    expect(html, path).not.toMatch(/<meta\b[^>]*\bname="(?:robots|googlebot)"[^>]*\bcontent="[^"]*noindex/);
  }
  const robots = await request.get('/robots.txt');
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain(`Sitemap: ${origin}/sitemap.xml`);
});

test('the rear-end guide is discoverable and sourced in initial HTML', async ({ request }) => {
  const path = '/resources/rear-end-collision-las-vegas';
  for (const source of ['/resources', '/practice/car-accidents']) {
    const response = await request.get(source);
    expect(await response.text()).toContain(`href="${path}"`);
  }

  const article = await request.get(path);
  expect(article.status()).toBe(200);
  const html = await article.text();
  expect(html).toMatch(/<h1\b[^>]*>What to Do After a Rear-End Collision in Las Vegas<\/h1>/);
  expect(html).toContain('href="/practice/car-accidents"');
  expect(html).toContain('href="https://www.leg.state.nv.us/NRS/NRS-484B.html#NRS484BSec127"');
  expect(html).toContain('href="https://www.leg.state.nv.us/NRS/NRS-041.html#NRS041Sec141"');
  const structuredData = [...html.matchAll(/<script type="application\/ld\+json">([^<]*)<\/script>/g)]
    .map(([, json]) => JSON.parse(json));
  const blogPosting = structuredData.find(node => node['@type'] === 'BlogPosting');
  expect(blogPosting?.url).toBe(`${origin}${path}`);
  expect(html.toLowerCase()).toContain(`datetime="${blogPosting.datePublished}"`);
});

test('the medical bills guide is discoverable and cites state and local sources in initial HTML', async ({ request }) => {
  const path = '/resources/medical-bills-after-nevada-car-accident';
  for (const source of ['/resources', '/practice/car-accidents']) {
    const response = await request.get(source);
    expect(response.status()).toBe(200);
    expect(await response.text()).toContain(`href="${path}"`);
  }

  const article = await request.get(path);
  expect(article.status()).toBe(200);
  const html = await article.text();
  expect(html).toMatch(/<h1\b[^>]*>Who Pays Medical Bills After a Nevada Car Accident\?<\/h1>/);
  for (const source of [
    'https://www.leg.state.nv.us/NRS/NRS-449A.html#NRS449ASec159',
    'https://www.leg.state.nv.us/NRS/NRS-687B.html#NRS687BSec145',
    'https://www.leg.state.nv.us/NRS/NRS-439B.html#NRS439BSec2841',
    'https://www.umcsn.com/patients-visitors/patient-information/billing-insurance',
  ]) {
    expect(html).toContain(`href="${source}"`);
  }
  expect(html).toContain('href="/practice/car-accidents"');
  expect(html).toContain('Sources checked November 30, 2026');
});

test('diagnostics remain noindexed while verification and public pages stay accessible', async ({ request }) => {
  const plain = await request.get('/plain.html');
  expect(plain.status()).toBe(200);
  expect(await plain.text()).toMatch(/<meta name="robots" content="noindex, follow"/);
  for (const path of ['/plain', '/plain-danger']) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    expect(await response.text()).toMatch(/<meta name="robots" content="noindex, nofollow"/);
  }
  const verification = await request.get('/google672e3108f67e1467.html');
  expect(verification.status()).toBe(200);
  expect(await verification.text()).toContain('google-site-verification: google672e3108f67e1467.html');
});

test('car and settlement pages expose sourced content and contextual links in initial HTML', async ({ request }) => {
  const car = await request.get('/practice/car-accidents');
  const carHtml = await car.text();
  for (const heading of ['When Fault Is Disputed', 'Compensation and Supporting Records', 'Preparing for a Car Accident Consultation', 'Attorney Fees and Case Expenses', 'Records After a Las Vegas Crash']) {
    expect(carHtml).toMatch(new RegExp(`<h[23]\\b[^>]*>${heading}</h[23]>`));
  }
  expect(carHtml).toMatch(/<a\b[^>]*href="\/practice\/insurance-settlements-and-checks"[^>]*>settlement offers and disbursement<\/a>/);
  expect(carHtml).toMatch(/<a\b[^>]*href="\/practice\/cell-phone-related-accidents"[^>]*>Distracted driving crashes<\/a>/);
  expect(carHtml).toContain('https://www.leg.state.nv.us/NRS/NRS-041.html#NRS041Sec141');
  expect(carHtml).toContain('https://www.leg.state.nv.us/NRS/NRS-011.html#NRS011Sec190');
  expect(carHtml).not.toContain("Nevada&#x27;s statute of limitations for injury claims is two years from the date of the accident.");
  const settlement = await request.get('/practice/insurance-settlements-and-checks');
  const settlementHtml = await settlement.text();
  expect(settlementHtml).toMatch(/<a\b[^>]*href="\/practice\/car-accidents"[^>]*>Las Vegas car accident representation<\/a>/);
  for (const source of ['https://www.leg.state.nv.us/CourtRules/RPC.html', 'https://www.cms.gov/medicare/coordination-benefits-recovery/attorney-services/conditional-payment-information', 'https://www.irs.gov/government-entities/tax-implications-of-settlements-and-judgments']) {
    expect(settlementHtml).toContain(source);
  }
  const statistics = await request.get('/practice/car-accident-statistics');
  const statisticsHtml = await statistics.text();
  expect(statisticsHtml).toContain('FARS Annual Report File');
  expect(statisticsHtml).not.toContain('Final FARS data');
  expect(statisticsHtml).toContain('https://cdan.dot.gov/tsftables/tsfar.htm');
});
