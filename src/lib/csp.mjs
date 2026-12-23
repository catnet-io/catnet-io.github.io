import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const CHARSET = /<meta charset="utf-8"\s*\/?>/i;
const SCRIPT = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;

/** Inline scripts that the browser runs. External files and data blocks need no hash. */
function inlineScripts(html) {
  return [...html.matchAll(SCRIPT)]
    .filter(([, attributes]) => !/\bsrc=/.test(attributes) && !/type="(?!module")[^"]*"/.test(attributes))
    .map(([, , code]) => code);
}

/**
 * Adds a Content Security Policy to a built page. GitHub Pages cannot send custom headers, so the
 * policy travels in a meta tag. Inline styles stay allowed because the code highlighter needs them.
 */
export function addPolicy(html) {
  if (!CHARSET.test(html)) throw new Error('The page has no charset meta tag to place the policy after.');
  const hashes = new Set(
    inlineScripts(html).map((code) => `'sha256-${createHash('sha256').update(code).digest('base64')}'`),
  );
  const policy = [
    "default-src 'self'",
    // The search index runs as WebAssembly.
    ["script-src 'self' 'wasm-unsafe-eval'", ...hashes].join(' '),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    // Vite inlines the smallest font files.
    "font-src 'self' data:",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
  ].join('; ');
  return html.replace(CHARSET, (meta) => `${meta}<meta http-equiv="Content-Security-Policy" content="${policy}">`);
}

/** Astro integration: adds the policy to every page after the build. */
export const contentSecurityPolicy = () => ({
  name: 'content-security-policy',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const root = fileURLToPath(dir);
      const pages = (await readdir(root, { recursive: true })).filter((file) => file.endsWith('.html'));
      await Promise.all(
        pages.map(async (page) => {
          const path = join(root, page);
          await writeFile(path, addPolicy(await readFile(path, 'utf8')));
        }),
      );
    },
  },
});
