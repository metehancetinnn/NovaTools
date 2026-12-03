import { readFile } from 'node:fs/promises';
import { test, expect } from '@playwright/test';

const TOOL = '/tools/education/pre-post-results/';
const MARKER = 'SYNTHETIC-PREPOST-RECEIPT';
const payload = (name, csv) => ({ name, mimeType: 'text/csv', buffer: Buffer.from(csv, 'utf8') });

for (const [name, width, height] of [['phone', 390, 844], ['desktop', 1440, 900]]) {
  test('school counseling import, matched text scale and CSV export on ' + name, async ({ page, baseURL }) => {
    await page.setViewportSize({ width, height });
    const failures = [];
    const traffic = [];
    const origin = new URL(baseURL).origin;
    page.on('pageerror', error => failures.push(error.message));
    page.on('request', request => traffic.push(request));
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      return /^https?:$/.test(url.protocol) && url.origin !== origin ? route.abort() : route.continue();
    });

    expect((await page.goto(TOOL))?.ok()).toBeTruthy();
    await expect(page.locator('#worked-example')).toHaveCount(1);
    await expect(page.locator('link[rel=manifest]')).toHaveAttribute('href', '/manifest.json');
    await page.locator('#preFile').setInputFiles(payload('before.csv',
      'Student code,Frequency\n' + MARKER + ',Often\nB,Never\nC,Unsure\nE,Sometimes\n'));
    await page.locator('#postFile').setInputFiles(payload('after.csv',
      'Student code,Frequency\n' + MARKER + ',Sometimes\nB,Never\nC,Often\nD,Often\n' + MARKER.toLowerCase() + ',Never\n'));
    await expect(page.locator('#setupSection')).toBeVisible();
    await page.locator('#idColumn').selectOption('Student code');
    await page.getByLabel('Answer type for Frequency').selectOption('text-scale');
    await page.getByLabel('Ordered labels for Frequency').fill('Never\nRarely\nSometimes\nOften');
    await expect(page.getByLabel('Target value for Frequency')).toHaveValue('4');
    await page.getByLabel('Reverse score Frequency').check();
    await page.locator('#analyzeBtn').click();

    await expect(page.locator('#resultsSection')).toBeVisible();
    await expect(page.locator('#warnings')).toContainText(/duplicate student code/i);
    await expect(page.locator('#warnings')).toContainText(/left out/i);
    await expect(page.locator('#warnings')).toContainText(/matched pairs, n=2.*50 percentage points/i);
    await expect(page.locator('#summary')).not.toHaveValue('');
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#downloadCsv').click();
    const downloaded = await downloadPromise;
    expect(downloaded.suggestedFilename()).toMatch(/-results\.csv$/);
    const csv = await readFile(await downloaded.path(), 'utf8');
    expect(csv).toContain('Students,Before %,After %,Change (points),Before mean,After mean');
    expect(csv).toContain('Frequency,text-scale (reversed),2,50,100,50,2.5,4');
    expect(csv.toLowerCase()).not.toContain(MARKER.toLowerCase());

    const state = await page.evaluate(() => ({
      storage: JSON.stringify([Object.entries(localStorage), Object.entries(sessionStorage)]),
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
    }));
    expect(state.storage.toLowerCase()).not.toContain(MARKER.toLowerCase());
    expect(state.overflow).toBe(false);
    for (const request of traffic) {
      const requestData = [request.url(), request.postData() || '', JSON.stringify(request.headers())].join(' ');
      expect(requestData.toLowerCase()).not.toContain(MARKER.toLowerCase());
      const url = new URL(request.url());
      expect(url.hostname).not.toMatch(/(^|\.)googlesyndication\.com$/);
    }
    expect(failures).toEqual([]);
  });
}



test('certified catalog resolves and the core guide is reachable without scripts', async ({ browser, baseURL, request }) => {
  const manifest = JSON.parse(await readFile(new URL('../../tools-manifest.json', import.meta.url), 'utf8'));
  const verified = manifest.tools.filter(item => item.public && item.indexable && item.certificationStatus === 'CERTIFIED');
  expect(verified.some(item => item.id === 'pre-post-results')).toBe(true);
  for (const item of verified) {
    const href = '/tools/' + item.path.replace(/^\/+|\/+$/g, '') + '/';
    const response = await request.get(href);
    expect(response.status(), href).toBe(200);
    const html = await response.text();
    expect(html, href).not.toMatch(/<meta[^>]*name=["']robots["'][^>]*noindex/i);
    expect(html, href).toMatch(/<h1(?:\s|>)/i);
  }

  const context = await browser.newContext({ baseURL, javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto('/');
    const example = page.getByRole('link', { name: 'See a worked example' });
    await expect(example).toBeVisible();
    await example.click();
    await expect(page.locator('#worked-example')).toBeVisible();
    await page.goto('/blog/');
    await expect(page.getByRole('link', { name: 'Follow the worked example' })).toBeVisible();
    await expect(page.locator('#emptyState')).toBeHidden();
  } finally {
    await context.close();
  }
});
