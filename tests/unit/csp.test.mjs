import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { test } from 'node:test';
import { addPolicy } from '../../src/lib/csp.mjs';

const hash = (text) => `'sha256-${createHash('sha256').update(text).digest('base64')}'`;

test('allows only the inline scripts that are in the page', () => {
  const html = addPolicy('<head><meta charset="utf-8"></head><script>let a</script><script src="/a.js"></script>');
  assert.match(html, /<meta charset="utf-8"><meta http-equiv="Content-Security-Policy"/);
  assert.ok(html.includes(hash('let a')));
  assert.equal(html.match(/sha256-/g).length, 1);
  assert.ok(!/script-src[^;]*'unsafe-inline'/.test(html));
});

test('does not hash data blocks, which never run', () => {
  const html = addPolicy('<head><meta charset="utf-8"></head><script type="application/ld+json">{}</script>');
  assert.ok(!html.includes('sha256-'));
});

test('refuses a page without a charset, where the policy cannot be placed', () => {
  assert.throws(() => addPolicy('<head></head>'), /charset/);
});
