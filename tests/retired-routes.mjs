import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import {
  RETIRED_TOOL_PREFIXES,
  RETIRED_TOOL_ROUTES,
  PLACEHOLDER_TOOL_PREFIXES,
  PLACEHOLDER_TOOL_ROUTES,
  isRetiredPath,
  handleRetired
} from '../src/server/http/retired-routes.mjs';

// Retired tools and articles answer 410; the rest of the site is untouched.
for (const path of [
  '/tools/pdf/merge/', '/tools/pdf/merge', '/tools/pdf/redact/index.html', '/tools/image/compress/',
  '/tools/security/share-safe-check/', '/tools/Security/Share-Safe-Check', '/tools/data/file-merger/',
  '/blog/articles/pdf-financial-records', '/blog/articles/pdf-financial-records.html',
  '/blog/articles/edit-pdf-without-adobe-acrobat-free-methods/',
  '/categories/pdf-tools.html', '/categories/image-tools', '/categories/pdf-tools/',
  '/tools/text/word-counter/', '/tools/dev/json-formatter/', '/tools/security/jwt-decoder/', '/tools/finance/tax/',
  '/tools/converters/currency-converter/', '/categories/data-tools.html', '/categories/text-writing'
]) assert.equal(isRetiredPath(path), true, `${path} should be retired`);

for (const path of [
  '/', '/tools/', '/tools/security/rlsproof/', '/tools/security/rlsproofx/',
  '/tools/design/invoice-generator/', '/tools/finance/retirement/', '/tools/pdfx/', '/tools/finance/taxes/',
  '/blog/articles/understanding-json-web-tokens-structure-security', '/blog/articles/',
  '/categories/', '/categories/finance-tools.html', '/categories/security-tools',
  '/tools/dev/geo-compliance-inspector/', '/tools/finance/compound-interest/', '/tools/converters/unit-converter/',
  '/tools/education/pre-post-results/', '/categories/developer-tools.html',
  '/ar/tools/dev/geo-compliance-inspector/', '/ar/categories/finance-tools.html',
  '/finance/retirement/', '/finance/tax/details/', '/ar/tools/dev/json-formatter/details/'
]) assert.equal(isRetiredPath(path), false, `${path} must keep working`);

const next = () => 'static';
const gone = handleRetired({ request: new Request('https://mc-novatools.com/tools/pdf/split/'), next });
assert.equal(gone.status, 410);
assert.match(gone.headers.get('X-Robots-Tag'), /noindex/);
assert.match(await gone.text(), /retired/i);
const head = handleRetired({ request: new Request('https://mc-novatools.com/tools/pdf/split/', { method: 'HEAD' }), next });
assert.equal(head.status, 410);
assert.equal(handleRetired({ request: new Request('https://mc-novatools.com/tools/finance/roi-calculator/'), next }), 'static');

// The source of every retired tool is gone (kept in git: archive/file-tools-2026-11-27).
for (const route of [...RETIRED_TOOL_PREFIXES, ...RETIRED_TOOL_ROUTES, ...PLACEHOLDER_TOOL_PREFIXES, ...PLACEHOLDER_TOOL_ROUTES]) {
  assert.equal(existsSync(`src${route}`), false, `src${route} should be deleted`);
}

for (const slug of ['pdf-tools', 'image-tools', 'data-tools', 'productivity-tools', 'social-media-tools', 'text-writing']) assert.equal(existsSync(`categories/${slug}.html`), false);

// The Functions only run when _routes.json leaves these prefixes in.
const routes = JSON.parse(readFileSync('public/_routes.json', 'utf8'));
const excluded = (path) => routes.exclude.some((rule) => rule.endsWith('/*') ? path.startsWith(rule.slice(0, -1)) : path === rule);
for (const route of [...RETIRED_TOOL_PREFIXES, ...RETIRED_TOOL_ROUTES, ...PLACEHOLDER_TOOL_PREFIXES, ...PLACEHOLDER_TOOL_ROUTES, '/categories/pdf-tools.html', '/blog/articles/pdf-financial-records']) {
  assert.equal(excluded(route), false, `${route} is excluded from Functions in public/_routes.json`);
}
assert.equal(routes.exclude.length + routes.include.length <= 100, true, 'Cloudflare allows at most 100 route rules');

for (const path of ['/ar/tools/dev/json-formatter/', '/finance/tax/', '/ar/categories/data-tools.html']) {
  assert.ok(!excluded(path) && routes.include.includes('/*'), `${path} must reach Pages Functions`);
  const { onRequest } = await import(`../functions${path.replace(/\/$/, '')}.js`);
  for (const method of ['GET', 'HEAD']) {
    const response = await onRequest({ request: new Request(`https://mc-novatools.com${path}`, { method }), next });
    assert.equal(response.status, 410, `${method} ${path}`);
    assert.equal(response.headers.get('X-Robots-Tag'), 'noindex');
    if (method === 'HEAD') assert.equal(await response.text(), '');
  }
}

// Every page left is a certified tool: no 'currently unavailable' placeholders ship.
{
  const { globSync } = await import('glob');
  const certified = new Set(JSON.parse(readFileSync('src/data/tool-certification.json', 'utf8')).records
    .filter((r) => r.CertificationStatus === 'CERTIFIED').map((r) => r.Route));
  const pages = globSync('src/tools/**/index.html', { posix: true })
    .map((file) => `/${file.replace(/\\/g, '/').replace(/^src\//, '').replace(/index\.html$/, '')}`)
    .filter((route) => route !== '/tools/request/');
  assert.ok(pages.length > 0, 'no tool pages found');
  for (const route of pages) assert.ok(certified.has(route), `${route} ships but is not certified`);
}

console.log('retired routes: pass');
