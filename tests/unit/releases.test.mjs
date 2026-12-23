import assert from 'node:assert/strict';
import { test } from 'node:test';
import { toRelease } from '../../src/lib/releases.mjs';
import releases from '../../src/data/releases.json' with { type: 'json' };

const sha = 'a'.repeat(64);
const github = (names) => ({
  tag_name: 'v1.2.3',
  published_at: '2026-07-25T12:45:35Z',
  html_url: 'https://github.com/catnet-io/catnet/releases/tag/v1.2.3',
  assets: names.map((name) => ({ name, browser_download_url: `https://github.com/x/${name}` })),
});

test('reads both naming styles and sorts by system', () => {
  const names = ['catnet-tui_1.2.3_windows_amd64.zip', 'catnet_Darwin_arm64.tar.gz', 'checksums.txt'];
  const { version, files } = toRelease(github(names), names.map((n) => `${sha}  ${n}`).join('\n'));
  assert.equal(version, '1.2.3');
  assert.deepEqual(files.map(({ os, arch }) => [os, arch]), [['macos', 'arm64'], ['windows', 'x86_64']]);
});

test('refuses a download without a checksum', () => {
  assert.throws(() => toRelease(github(['catnet_Linux_arm64.tar.gz']), ''), /checksum/);
});

test('the stored releases cover every supported system', () => {
  for (const name of ['catnet', 'tui']) {
    const pairs = releases[name].files.map(({ os, arch }) => `${os}/${arch}`).sort();
    assert.deepEqual(pairs, ['linux', 'macos', 'windows'].flatMap((os) => [`${os}/arm64`, `${os}/x86_64`]).sort());
    for (const file of releases[name].files) assert.match(file.sha256, /^[0-9a-f]{64}$/);
  }
});
