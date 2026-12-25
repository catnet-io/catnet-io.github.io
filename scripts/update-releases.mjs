// Refreshes src/data/releases.json from the latest GitHub releases. Run with `npm run releases`.
import { writeFile } from 'node:fs/promises';
import { findCandidate, toRelease } from '../src/lib/releases.mjs';

const REPOSITORIES = { catnet: 'catnet', tui: 'tui' };
const token = process.env.GITHUB_TOKEN;

async function get(url, headers = {}) {
  const response = await fetch(url, { headers });
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  return response;
}

async function api(path) {
  const headers = token ? { authorization: `Bearer ${token}` } : {};
  return (await get(`https://api.github.com/repos/catnet-io/${path}`, headers)).json();
}

async function withChecksums(release) {
  const checksums = release.assets.find(({ name }) => name === 'checksums.txt');
  if (!checksums) throw new Error(`${release.html_url} has no checksums.txt`);
  return toRelease(release, await (await get(checksums.browser_download_url)).text());
}

async function current(repository) {
  const final = await api(`${repository}/releases/latest`);
  const candidate = findCandidate(await api(`${repository}/releases?per_page=30`), final.tag_name);
  return { ...(await withChecksums(final)), candidate: candidate ? await withChecksums(candidate) : null };
}

const releases = {};
for (const [name, repository] of Object.entries(REPOSITORIES)) releases[name] = await current(repository);
await writeFile(new URL('../src/data/releases.json', import.meta.url), `${JSON.stringify(releases, null, 2)}\n`);
for (const [name, { version, candidate }] of Object.entries(releases)) {
  console.log(name, version, candidate ? `(testing ${candidate.version})` : '');
}
