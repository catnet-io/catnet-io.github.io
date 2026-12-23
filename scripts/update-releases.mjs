// Refreshes src/data/releases.json from the latest GitHub releases. Run with `npm run releases`.
import { writeFile } from 'node:fs/promises';
import { toRelease } from '../src/lib/releases.mjs';

const REPOSITORIES = { catnet: 'catnet', tui: 'tui' };
const token = process.env.GITHUB_TOKEN;

async function get(url, headers = {}) {
  const response = await fetch(url, { headers });
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  return response;
}

async function latest(repository) {
  const url = `https://api.github.com/repos/catnet-io/${repository}/releases/latest`;
  const release = await (await get(url, token ? { authorization: `Bearer ${token}` } : {})).json();
  const checksums = release.assets.find(({ name }) => name === 'checksums.txt');
  if (!checksums) throw new Error(`${repository} ${release.tag_name} has no checksums.txt`);
  return toRelease(release, await (await get(checksums.browser_download_url)).text());
}

const releases = {};
for (const [name, repository] of Object.entries(REPOSITORIES)) releases[name] = await latest(repository);
await writeFile(new URL('../src/data/releases.json', import.meta.url), `${JSON.stringify(releases, null, 2)}\n`);
for (const [name, { version }] of Object.entries(releases)) console.log(`${name} ${version}`);
