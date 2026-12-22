import { AHREFS_SITE_ID } from '../src/lib/ahrefs-site';
import { test, expect, type Page } from '@playwright/test';

async function fillInquiry(page: Page, press = false) {
  const form = page.getByRole('form', { name: press ? 'Press inquiry form' : 'Free consultation form' });
  if (!press) await form.getByLabel('What type of matter is this?').selectOption('Injury');
  await form.getByLabel('First name').fill('Test');
  await form.getByLabel('Last name').fill('Visitor');
  await form.getByRole('textbox', { name: /^Email/ }).fill('visitor@example.test');
  await form.getByPlaceholder('Briefly describe your matter').fill('Test inquiry, no real message should be sent.');
  await form.getByRole('checkbox').check();
  return form;
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    let issued = 0;
    window.grecaptcha = {
      ready: callback => callback(),
      execute: async (_key, options) => {
        if (options.action !== 'contact_submit') throw new Error('Unexpected CAPTCHA action');
        return `browser-captcha-token-${++issued}`;
      },
    };
  });
  // No test may transmit contact data, analytics, chat or map requests off this machine.
  await page.route('**/*', route => {
    if (new URL(route.request().url()).pathname.startsWith('/monitoring')) return route.fulfill({ status: 200, body: '' });
    if (new URL(route.request().url()).hostname === '127.0.0.1') return route.continue();
    return route.fulfill({ status: 200, contentType: 'application/javascript', body: '' });
  });
});

test('footer credit uses its visible text as its accessible name', async ({ page, isMobile }) => {
  await page.goto('/');
  const credits = page.locator('footer a[href="https://code-werx.com"]');
  if (isMobile) {
    await expect(page.locator('footer a[href^="tel:"]')).toBeVisible();
    await expect(credits).toHaveCount(0);
    await page.setViewportSize({ width: 844, height: 390 });
  }
  const credit = credits.filter({ visible: true });
  await expect(credit).toHaveCount(1);
  await expect(credit).toBeVisible();
  await expect(credit).toHaveText('Made by Code Werx');
  await expect(credit).toHaveAccessibleName('Made by Code Werx');
});

test('Reject blocks analytics/chat and contact remains usable', async ({ page }) => {
  const monitoring: string[] = [];
  page.on('request', request => {
    const url = new URL(request.url());
    if (url.pathname.startsWith('/monitoring') || url.hostname.endsWith('.sentry.io')) monitoring.push(url.hostname);
  });
  await page.goto('/contact');
  const analyticsAndChat = page.locator('script[src*="googletagmanager"],script[src*="analytics.ahrefs.com"],script[src*="apexchat"]');
  await page.getByRole('button', { name: 'Reject', exact: true }).click();
  await expect(page.getByRole('form', { name: 'Free consultation form' })).toBeVisible();
  await expect(analyticsAndChat).toHaveCount(0);
  await page.reload();
  await expect(page.getByRole('button', { name: 'Reject', exact: true })).toHaveCount(0);
  await expect(analyticsAndChat).toHaveCount(0);
  await page.route('**/api/send-email', route => route.fulfill({ json: { success: true, submissionId: 'accepted-test' } }));
  const form = await fillInquiry(page);
  await form.getByRole('button', { name: 'Request a free consultation' }).click();
  await expect(form.getByRole('status')).toContainText('received your inquiry');
  expect(await page.evaluate(() => window.dataLayer?.length || 0)).toBe(0);
  expect(monitoring).toEqual([]);
});

test('Ahrefs loads with consent and reports only the page path', async ({ page, baseURL }) => {
  const src = 'https://analytics.ahrefs.com/analytics.js';
  const script = page.locator(`head script[src="${src}"]`);
  const pageViews: string[] = [];
  await page.route(src, route => route.fulfill({
    contentType: 'application/javascript',
    body: `
      const tracker = document.currentScript;
      window.AhrefsAnalytics = {
        sendEvent(name) {
          if (name === 'pageview') fetch('/mock-ahrefs', { method: 'POST', body: tracker.dataset.pageLocation });
        },
      };
    `,
  }));
  await page.route('**/mock-ahrefs', route => {
    pageViews.push(route.request().postData() ?? '');
    return route.fulfill({ status: 204 });
  });

  await page.goto('/contact?email=visitor@example.test#intake');
  await expect(page.getByRole('button', { name: 'Accept', exact: true })).toBeVisible();
  await expect(script).toHaveCount(0);
  await page.getByRole('button', { name: 'Accept', exact: true }).click();
  await expect(script).toHaveCount(1);
  await expect(script).toHaveAttribute('async', '');
  await expect(script).toHaveAttribute('data-key', AHREFS_SITE_ID);
  await expect(script).toHaveAttribute('data-no-pageview-auto', '');
  await expect.poll(() => pageViews).toEqual([`${baseURL}/contact`]);

  const privacyLink = page.getByRole('form', { name: 'Free consultation form' }).getByRole('link', { name: 'Privacy Policy', exact: true });
  await privacyLink.first().click();
  await expect.poll(() => pageViews).toEqual([`${baseURL}/contact`, `${baseURL}/privacy-policy`]);
  await expect(script).toHaveCount(1);

  await page.getByRole('button', { name: 'Cookie preferences', exact: true }).click();
  await page.getByRole('button', { name: 'Reject', exact: true }).click();
  await expect(script).toHaveCount(0);
});

test('accepted consent tracks only successful inquiries without personal data', async ({ page }) => {
  await page.goto('/contact?email=must-not-enter-analytics@example.test');
  await page.getByRole('button', { name: 'Accept', exact: true }).click();
  await expect(page.locator('script[data-maxlaw-analytics]')).toHaveCount(1);
  let calls = 0;
  await page.route('**/api/send-email', route => {
    expect(route.request().postDataJSON().recaptchaToken).toBe(`browser-captcha-token-${calls + 1}`);
    calls++;
    return route.fulfill({ status: calls === 1 ? 503 : 200, json: calls === 1 ? { success: false, error: 'Please retry.' } : { success: true, submissionId: 'accepted-test' } });
  });
  const form = await fillInquiry(page);
  await form.evaluate(element => {
    element.addEventListener('submit', event => {
      element.dataset.submitPrevented = String(event.defaultPrevented);
    }, { once: true });
  });
  await form.getByRole('button', { name: 'Request a free consultation' }).click();
  await expect(form).toHaveAttribute('data-submit-prevented', 'true');
  await expect(form.getByRole('alert')).toContainText('Please retry');
  await expect(form.getByLabel('First name')).toHaveValue('Test');
  let events = await page.evaluate(() => (window.dataLayer || []).map(item => Array.from(item as ArrayLike<unknown>)));
  expect(events.filter(event => event[1] === 'generate_lead')).toHaveLength(0);
  await form.getByRole('button', { name: 'Request a free consultation' }).click();
  await expect(form.getByRole('status')).toBeVisible();
  events = await page.evaluate(() => (window.dataLayer || []).map(item => Array.from(item as ArrayLike<unknown>)));
  expect(events.filter(event => event[1] === 'generate_lead')).toHaveLength(1);
  expect(JSON.stringify(events)).not.toContain('visitor@example.test');
  expect(JSON.stringify(events)).not.toContain('must-not-enter-analytics');
  expect(JSON.stringify(events)).not.toContain('Test inquiry');
});

test('press form submits a real inquiry with consent and correct case type', async ({ page }) => {
  await page.goto('/media');
  await page.getByRole('button', { name: 'Reject', exact: true }).click();
  let submitted: Record<string, unknown> | undefined;
  await page.route('**/api/send-email', route => {
    submitted = route.request().postDataJSON();
    return route.fulfill({ json: { success: true, submissionId: 'press-test' } });
  });
  const form = await fillInquiry(page, true);
  await form.getByRole('button', { name: 'Send press inquiry' }).click();
  await expect(form.getByRole('status')).toBeVisible();
  expect(submitted?.caseType).toBe('Media / Press');
  expect(submitted?.consent).toBe(true);
  expect(submitted?.recaptchaToken).toBe('browser-captcha-token-1');
});

test('consented chat and analytics scripts and the on-demand office map can load', async ({ page }) => {
  await page.route('https://www.apexchat.net/scripts/invitation.ashx?*', route => route.fulfill({
    contentType: 'application/javascript',
    body: "document.documentElement.dataset.testChat = 'loaded';",
  }));
  await page.route('https://www.googletagmanager.com/gtag/js?*', route => route.fulfill({
    contentType: 'application/javascript',
    body: "document.documentElement.dataset.testAnalytics = 'loaded';",
  }));
  await page.route('https://www.google.com/maps?*', route => route.fulfill({
    contentType: 'text/html',
    body: '<p>Office map test response</p>',
  }));

  await page.goto('/');
  await page.getByRole('button', { name: 'Accept', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-test-chat', 'loaded');
  await expect(page.locator('html')).toHaveAttribute('data-test-analytics', 'loaded');

  await page.goto('/contact');
  await page.getByRole('button', { name: 'Show office map' }).click();
  const map = page.frameLocator('iframe[title="Office location map"]');
  await expect(map.getByText('Office map test response', { exact: true })).toBeVisible();
});

test('cookie preferences can revoke consent and unload third-party scripts', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Accept', exact: true }).click();
  await expect(page.locator('script[data-maxlaw-analytics]')).toHaveCount(1);
  await page.getByRole('button', { name: 'Cookie preferences', exact: true }).click();
  await page.getByRole('button', { name: 'Reject', exact: true }).click();
  await expect(page.locator('script[data-maxlaw-analytics]')).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => localStorage.getItem('maxlaw-cookie-consent'))).toBe('rejected');
});

test('main pages render without overflow, duplicate headings, nested main or browser errors', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => localStorage.setItem('maxlaw-cookie-consent', 'rejected'));
  for (const route of ['/', '/about', '/media', '/results', '/contact', '/practice/car-accidents', '/criminal-defense/record-sealing', '/resources/medical-bills-after-nevada-car-accident']) {
    await page.goto(route);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('main main')).toHaveCount(0);
    if (route === '/results') {
      const cards = page.getByRole('article');
      await expect(cards.first()).toBeVisible();
      for (const card of await cards.all()) {
        await expect(card.getByRole('heading', { level: 2 })).toBeVisible();
      }
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    if (route === '/') {
      await expect(page.locator('#results')).toHaveCount(1);
      await expect(page.locator('#reviews')).toHaveCount(1);
      await expect(page.getByText('3 weeks ago', { exact: true })).toHaveCount(0);
      await page.screenshot({ path: testInfo.outputPath('homepage.png') });
      for (const id of ['results', 'reviews']) {
        const section = page.locator('#' + id);
        await section.scrollIntoViewIfNeeded();
        await expect(section.getByRole('heading').first()).toBeVisible();
        await section.screenshot({ path: testInfo.outputPath(id + '.png') });
      }
      await page.getByRole('button', { name: 'Cookie preferences', exact: true }).scrollIntoViewIfNeeded();
      await expect(page.getByRole('button', { name: 'Cookie preferences', exact: true })).toBeVisible();
    }
    if (route === '/criminal-defense/record-sealing') await expect(page.locator('h1')).toHaveText('Las Vegas Record Sealing Lawyer');
  }
  expect(errors).toEqual([]);
});

test('the main navigation opens Resources and About and the footer link to Media', async ({ page, isMobile }) => {
  await page.goto('/about');
  const homeLink = page.getByRole('banner').getByRole('link', { name: 'The Law Offices of Saggese & Associates homepage', exact: true });
  await expect(homeLink).toHaveAttribute('href', '/');
  await expect(homeLink.locator('img')).toHaveAttribute('alt', 'The Law Offices of Saggese & Associates homepage');
  const mainNav = page.getByRole('navigation', { name: 'Main navigation' });
  const resources = mainNav.getByRole('link', { name: 'Resources', exact: true });
  const media = { name: 'Media & Press', exact: true };
  await expect(page.getByRole('main').getByRole('link', media)).toHaveAttribute('href', '/media');
  await expect(page.getByRole('contentinfo').getByRole('link', media)).toHaveAttribute('href', '/media');
  if (isMobile) {
    await expect(mainNav.locator('a[href="tel:+17027788883"]')).toBeVisible();
    const menu = mainNav.locator('summary');
    await menu.click();
    await expect(resources).toBeVisible();
    await menu.press('Escape');
    await expect(resources).toHaveCount(0);
    await expect(menu).toBeFocused();
    await menu.press('Enter');
  }
  await expect(resources).toHaveAttribute('href', '/resources');
  await resources.click();
  await expect(page).toHaveURL(/\/resources$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Legal Resources');
  if (isMobile) await expect(resources).toHaveCount(0);

  await page.getByRole('link', { name: 'How to Get a Las Vegas Car Accident Report', exact: true }).click();
  await expect(page).toHaveURL(/\/resources\/las-vegas-car-accident-report$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('How to Get a Las Vegas Car Accident Report');
  await expect(page.getByRole('link', { name: 'Nevada DMV Form SR-1 (PDF)' })).toHaveAttribute('href', 'https://dmv.nv.gov/pdfforms/sr1.pdf');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('homepage topics without their own page link directly to the consultation form', async ({ page, isMobile }) => {
  await page.addInitScript(() => localStorage.setItem('maxlaw-cookie-consent', 'rejected'));
  await page.goto('/');
  if (!isMobile) await page.getByText('See Accident Topics', { exact: true }).click();

  const consultation = page.getByRole('link', { name: 'Bicycle Accident (consultation)', exact: true });
  await expect(consultation).toHaveAttribute('href', '/contact');
  await expect(page.locator('main a[href^="/contact?case="]')).toHaveCount(0);
  await consultation.click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(page.getByRole('form', { name: 'Free consultation form' })).toBeVisible();
});

test('practice directory links to every retained criminal service', async ({ page }) => {
  await page.goto('/practice');
  const slugs = ['bad-checks', 'burglary', 'domestic-violence', 'drugs', 'dui', 'forgery', 'juvenile-crimes', 'larceny', 'murder', 'prostitution', 'record-sealing', 'sexual-assault', 'theft'];
  for (const slug of slugs) await expect(page.locator(`main a[href="/criminal-defense/${slug}"]`).last()).toBeVisible();

  await page.getByRole('link', { name: 'Las Vegas criminal defense overview', exact: true }).click();
  await expect(page).toHaveURL(/\/criminal-defense$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Las Vegas Criminal Defense');
  const services = page.getByRole('region', { name: 'Criminal defense services' });
  for (const slug of slugs) {
    await expect(services.locator(`a[href="/criminal-defense/${slug}"]`)).toBeVisible();
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('practice disclosure supports keyboard, outside click and accurate active links', async ({ page }) => {
  await page.goto('/criminal-defense/record-sealing');
  const disclosure = page.locator('details').filter({ has: page.locator('nav[aria-label="Practice areas"]') });
  const summary = disclosure.locator('summary');
  const navigation = disclosure.getByRole('navigation', { name: 'Practice areas' });
  await expect(summary).toHaveText('Record Sealing▾');
  await expect(navigation).toBeHidden();
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(navigation).toBeVisible();
  await expect(navigation.getByRole('link', { name: 'Record Sealing', exact: true })).toHaveAttribute('aria-current', 'page');
  await page.keyboard.press('Escape');
  await expect(navigation).toBeHidden();
  await expect(summary).toBeFocused();
  await summary.click();
  // The open panel intentionally overlays the heading; use uncovered page chrome.
  await page.mouse.click(4, 4);
  await expect(navigation).toBeHidden();
  await summary.click();
  await navigation.getByRole('link', { name: 'Car Accidents', exact: true }).click();
  await expect(page).toHaveURL(/\/practice\/car-accidents$/);
  await expect(summary).toHaveText('Car Accidents▾');
  await expect(navigation).toBeHidden();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('practice navigation and core content work without JavaScript', async ({ page }) => {
  const context = await page.context().browser()!.newContext({ javaScriptEnabled: false, viewport: page.viewportSize()! });
  try {
    await context.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1'
      ? route.continue() : route.fulfill({ status: 200, body: '' }));
    const noJs = await context.newPage();
    await noJs.goto('http://127.0.0.1:3100/practice/car-accidents');
    await expect(noJs.locator('h1')).toHaveText('Las Vegas Car Accident Attorney');
    await expect(noJs.getByRole('heading', { name: 'How the Firm Builds a Car Accident Claim' })).toBeVisible();
    const navigation = noJs.getByRole('navigation', { name: 'Practice areas' });
    await noJs.locator('details').filter({ has: noJs.locator('nav[aria-label="Practice areas"]') }).locator('summary').click();
    const recordSealing = navigation.getByRole('link', { name: 'Record Sealing', exact: true });
    await expect(recordSealing).toBeVisible();
    await recordSealing.click();
    await expect(noJs.locator('h1')).toHaveText('Las Vegas Record Sealing Lawyer');
    await noJs.goto('http://127.0.0.1:3100/about');
    await noJs.getByText('Do you offer free consultations?', { exact: true }).click();
    await expect(noJs.getByText('Yes — we provide free initial consultations to discuss your case and options.', { exact: true })).toBeVisible();
    await noJs.getByText('How do I schedule a consultation?', { exact: true }).click();
    await expect(noJs.getByText('Call our office at (702) 778‑8883 or use the contact form to request an appointment.', { exact: true })).toBeVisible();
  } finally {
    await context.close();
  }
});

test('analytics errors cannot turn an accepted inquiry into a submission failure', async ({ page }) => {
  await page.goto('/contact');
  await page.getByRole('button', { name: 'Accept', exact: true }).click();
  await page.evaluate(() => { window.gtag = () => { throw new Error('Analytics blocked'); }; });
  await page.route('**/api/send-email', route => route.fulfill({ json: { success: true, submissionId: 'saved-test' } }));
  const form = await fillInquiry(page);
  await form.getByRole('button', { name: 'Request a free consultation' }).click();
  await expect(form.getByRole('status')).toContainText('received your inquiry');
  await expect(form.getByRole('alert')).toHaveCount(0);
});

test('blocked browser storage does not break the consent controls', async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.getItem = () => { throw new Error('Storage unavailable'); };
    Storage.prototype.setItem = () => { throw new Error('Storage unavailable'); };
  });
  await page.goto('/contact');
  await page.getByRole('button', { name: 'Reject', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Reject', exact: true })).toHaveCount(0);
  await expect(page.getByRole('form', { name: 'Free consultation form' })).toBeVisible();
});

test('CAPTCHA errors preserve the inquiry and do not contact the email endpoint', async ({ page }) => {
  await page.goto('/contact');
  await page.getByRole('button', { name: 'Reject', exact: true }).click();
  await page.evaluate(() => { window.grecaptcha!.execute = async () => { throw new Error('CAPTCHA unavailable'); }; });
  let submitted = false;
  await page.route('**/api/send-email', route => { submitted = true; return route.fulfill({ json: { success: true } }); });
  const form = await fillInquiry(page);
  await form.getByRole('button', { name: 'Request a free consultation' }).click();
  await expect(form.getByRole('alert')).toContainText('Spam verification failed');
  await expect(form.getByLabel('First name')).toHaveValue('Test');
  expect(submitted).toBe(false);
});

test('loads reCAPTCHA only when the form is submitted and sends the issued token', async ({ page }) => {
  await page.goto('/contact');
  await page.getByRole('button', { name: 'Reject', exact: true }).click();
  await page.evaluate(() => { delete window.grecaptcha; });
  await expect(page.locator('script[data-maxlaw-recaptcha]')).toHaveCount(0);
  await page.route('https://www.google.com/recaptcha/api.js?*', route => route.fulfill({
    contentType: 'application/javascript',
    body: "window.grecaptcha={ready:function(cb){cb();},execute:async function(){return 'loaded-captcha-token';}};",
  }));
  let token = '';
  await page.route('**/api/send-email', route => {
    token = route.request().postDataJSON().recaptchaToken;
    return route.fulfill({ json: { success: true } });
  });
  const form = await fillInquiry(page);
  await form.getByRole('button', { name: 'Request a free consultation' }).click();
  await expect(form.getByRole('status')).toContainText('received your inquiry');
  expect(token).toBe('loaded-captcha-token');
  await expect(page.locator('script[data-maxlaw-recaptcha]')).toHaveCount(1);
});
