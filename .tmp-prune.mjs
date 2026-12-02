import fs from 'node:fs';
import { isRetiredPath } from './src/server/http/retired-routes.mjs';
const files = process.argv.slice(2);
const retired = (href) => {
  const path = href.replace(/^https?:\/\/(www\.)?mc-novatools\.com/i, '').split(/[?#]/)[0];
  if (/^\/blog\/articles\//.test(path)) {
    const slug = path.replace(/^\/blog\/articles\//, '').replace(/\.html$|\/$/g, '');
    return !['browser-based-tools-vs-desktop-software-privacy-comparison', 'lazy-loading-images-implementation-guide-2026', 'rule-of-72-estimate-investment-doubling-time', 'understanding-json-web-tokens-structure-security'].includes(slug);
  }
  return path.startsWith('/') && isRetiredPath(path);
};
const hasRetired = (chunk) => [...chunk.matchAll(/href="([^"]+)"/g)].some((m) => retired(m[1]));
function removeBlocks(html, tag) {
  const re = new RegExp(`<${tag}\b[^>]*>(?:(?!<${tag}\b)[\s\S])*?<\/${tag}>`, 'gi');
  return html.replace(re, (block) => (hasRetired(block) ? '' : block));
}
for (const file of files) {
  const raw = fs.readFileSync(file, 'utf8');
  let html = raw;
  for (const tag of ['li', 'article', 'tr']) html = removeBlocks(html, tag);
  html = html.replace(/<a\b[^>]*\bhref="([^"]+)"[^>]*>(?:(?!<a\b)[\s\S])*?<\/a>/gi, (m, href) => (retired(href) ? '' : m));
  // Cards whose heading link was removed are left with an empty heading.
  html = html.replace(/<article class="guide-tool-card[^"]*">(?:(?!<article\b)[\s\S])*?<\/article>/g, (card) => (/<h3>\s*<\/h3>/.test(card) ? '' : card));
  if (html !== raw) { fs.writeFileSync(file, html); console.log('pruned', file); }
  const left = [...html.matchAll(/href="([^"]+)"/g)].filter((m) => retired(m[1])).map((m) => m[1]);
  if (left.length) console.log('LEFT', file, left.slice(0, 3));
}
