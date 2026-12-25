import assert from 'node:assert/strict';
import { test } from 'node:test';
import { findCandidate, toRelease } from '../../src/lib/releases.mjs';
import { installCommands } from '../../src/lib/install.mjs';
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

const tagged = (tag_name, prerelease = true) => ({ tag_name, prerelease, draft: false });

test('finds the newest release candidate ahead of the final release', () => {
  const list = [tagged('v0.7.0-rc.2'), tagged('v0.7.0-rc.10'), tagged('v0.6.0-rc.3'), tagged('v0.6.0', false)];
  assert.equal(findCandidate(list, 'v0.6.0').tag_name, 'v0.7.0-rc.10');
});

test('drops the candidate once its final version is out', () => {
  assert.equal(findCandidate([tagged('v0.7.0', false), tagged('v0.7.0-rc.2')], 'v0.7.0'), undefined);
});

test('ignores drafts and tags that are not release candidates', () => {
  const list = [{ ...tagged('v0.8.0-rc.1'), draft: true }, tagged('nightly')];
  assert.equal(findCandidate(list, 'v0.6.0'), undefined);
});

test('the beta has the same ways to install as the final version', { skip: !releases.catnet.candidate }, () => {
  const stable = installCommands('catnet');
  const beta = installCommands('catnet', 'beta');
  const { version } = releases.catnet.candidate;
  assert.deepEqual(Object.keys(beta), Object.keys(stable));
  assert.match(stable.macos, /\/catnet$/);
  assert.match(beta.macos, /\/catnet-beta$/);
  assert.match(beta.windows, /install catnet-beta$/);
  assert.ok(beta.go.endsWith(`@v${version}`));
  assert.ok(beta.linux.includes(`/v${version}/`));
});

test('a tool without a candidate has no beta commands', { skip: Boolean(releases.tui.candidate) }, () => {
  assert.equal(installCommands('tui', 'beta'), undefined);
});
