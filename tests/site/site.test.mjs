// Checks the built site in dist/. Run `npm run build` first.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { SITE_URL } from '../../site.config.mjs';

const DIST = new URL('../../dist/', import.meta.url).pathname;
const pages = readdirSync(DIST, { recursive: true })
  .filter((file) => file.endsWith('.html'))
  .map((file) => ({ file, html: readFileSync(join(DIST, file), 'utf8') }));
const content = pages.filter(({ html }) => !html.includes('http-equiv="refresh"'));

const attributes = (html, pattern) => [...html.matchAll(pattern)].map(([, value]) => value);
const fileFor = (path) => (path.endsWith('/') ? `${path}index.html` : path).slice(1);

function assertNone(problems) {
  assert.deepEqual(problems, []);
}

test('has the pages people already link to', () => {
  for (const path of ['/', '/catnet/', '/catnet/architecture.html', '/tui/', '/docs/', '/install/']) {
    assert.ok(existsSync(join(DIST, fileFor(path))), `${path} is missing`);
  }
});

test('internal links and anchors lead somewhere', () => {
  const problems = [];
  for (const { file, html } of pages) {
    for (const href of attributes(html, /<a\b[^>]*?\shref="([^"]+)"/g)) {
      if (/^https?:/.test(href)) continue;
      const { pathname, hash } = new URL(href, `${SITE_URL}/${file.replace(/index\.html$/, '')}`);
      const target = join(DIST, fileFor(decodeURI(pathname)));
      if (!existsSync(target)) problems.push(`${file}: ${href}`);
      else if (hash && !readFileSync(target, 'utf8').includes(`id="${decodeURIComponent(hash.slice(1))}"`)) {
        problems.push(`${file}: ${href} has no such section`);
      }
    }
  }
  assertNone(problems);
});

test('images, styles, and scripts come from the site itself and exist', () => {
  const problems = [];
  for (const { file, html } of pages) {
    const sources = attributes(html, /<(?:img|script|source)\b[^>]*?\ssrc="([^"]+)"/g);
    const styles = attributes(html, /<link\b[^>]*rel="(?:stylesheet|icon|apple-touch-icon)"[^>]*href="([^"]+)"/g);
    for (const url of [...sources, ...styles]) {
      if (!url.startsWith('/') || !existsSync(join(DIST, url.split('?')[0]))) problems.push(`${file}: ${url}`);
    }
  }
  assertNone(problems);
});

test('every page has one title, one description, and one main heading', () => {
  const problems = [];
  for (const { file, html } of content) {
    for (const [name, pattern] of [['title', /<title>[^<]+<\/title>/g], ['description', /<meta name="description"/g], ['h1', /<h1\b/g]]) {
      const count = html.match(pattern)?.length ?? 0;
      if (count !== 1) problems.push(`${file}: ${count} ${name}`);
    }
  }
  assertNone(problems);
});

test('every page has a content security policy without unsafe scripts', () => {
  assertNone(
    pages.filter(({ html }) => !/http-equiv="Content-Security-Policy" content="[^"]*script-src (?![^;"]*'unsafe-inline')/.test(html)).map(({ file }) => file),
  );
});

test('no page shows an email address', () => {
  assertNone(pages.flatMap(({ file, html }) => (html.match(/[\w.+-]+@[\w-]+\.(?:com|org|net|io)\b/g) ?? []).map((email) => `${file}: ${email}`)));
});
