import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.beforeEach(async ({ context, baseURL }) => {
  await context.route('**/*', route => {
    const req = route.request();
    const local = new URL(req.url()).origin === baseURL;
    return local && ['GET', 'HEAD'].includes(req.method()) ? route.continue() : route.abort();
  });
});

for (const path of ['/', '/about', '/practice/car-accidents', '/contact', '/privacy-policy', '/resources']) {
  test(path + ' renders and passes automated accessibility checks', async ({page}, info) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    expect(new URL(page.url()).pathname).toBe(path);
    await expect(page.locator('h1').first()).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    await expect.configure({soft:true}).poll(() => page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
      {timeout: 5000}).toBeLessThanOrEqual(1);
    const { violations } = await new AxeBuilder({page}).withTags([
      'wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22a','wcag22aa'
    ]).analyze();
    await info.attach('axe.json', { body: JSON.stringify(violations, null, 2), contentType: 'application/json' });
    expect(violations.map(v => [v.id, v.impact, v.nodes.length, v.nodes[0].target])).toEqual([]);
  });
}
