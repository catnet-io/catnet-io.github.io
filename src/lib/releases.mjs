const SYSTEMS = { darwin: 'macos', linux: 'linux', windows: 'windows' };
const ARCHITECTURES = { amd64: 'x86_64', x86_64: 'x86_64', arm64: 'arm64' };
const ARCHIVE = /_(darwin|linux|windows)_(amd64|x86_64|arm64)\.(?:tar\.gz|zip)$/i;

/**
 * Keeps what the site shows from a GitHub release. Every download must have a checksum, so a page
 * never offers a file that people cannot verify.
 */
export function toRelease(release, checksums) {
  const sums = new Map(checksums.split('\n').filter(Boolean).map((line) => line.trim().split(/\s+/).reverse()));
  const files = release.assets.flatMap(({ name, browser_download_url: url }) => {
    const match = name.match(ARCHIVE);
    if (!match) return [];
    const sha256 = sums.get(name);
    if (!sha256) throw new Error(`${name} has no checksum in ${release.tag_name}`);
    return [{ name, url, os: SYSTEMS[match[1].toLowerCase()], arch: ARCHITECTURES[match[2].toLowerCase()], sha256 }];
  });
  files.sort((a, b) => `${a.os}/${a.arch}`.localeCompare(`${b.os}/${b.arch}`));
  return {
    version: release.tag_name.replace(/^v/, ''),
    date: release.published_at.slice(0, 10),
    url: release.html_url,
    files,
  };
}

const VERSION = /^v?(\d+)\.(\d+)\.(\d+)(?:-rc\.(\d+))?$/;

/** Sort key of a version. A final version comes after its own release candidates. */
function sortKey(tag) {
  const match = tag.match(VERSION);
  if (!match) return null;
  const [, major, minor, patch, candidate] = match;
  return [major, minor, patch, candidate ?? Infinity].map(Number);
}

function compare(a, b) {
  const difference = a.findIndex((part, index) => part !== b[index]);
  return difference === -1 ? 0 : a[difference] - b[difference];
}

/** The newest release candidate that is ahead of the final release, or undefined if there is none. */
export function findCandidate(releases, finalTag) {
  const final = sortKey(finalTag);
  return releases
    .filter(({ prerelease, draft, tag_name: tag }) => prerelease && !draft && sortKey(tag))
    .filter(({ tag_name: tag }) => compare(sortKey(tag), final) > 0)
    .sort((a, b) => compare(sortKey(b.tag_name), sortKey(a.tag_name)))[0];
}
