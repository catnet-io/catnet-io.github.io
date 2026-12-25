import { GITHUB } from '../../site.config.mjs';
import releases from '../data/releases.json' with { type: 'json' };

const PACKAGES = {
  catnet: { binary: 'catnet', module: 'github.com/catnet-io/catnet/cmd/catnet', check: 'catnet version' },
  tui: { binary: 'catnet-tui', module: 'github.com/catnet-io/tui/cmd/catnet-tui', check: 'catnet-tui' },
};

/**
 * Install commands for a tool, or undefined for the beta of a tool that has none. Both channels get the
 * same ways to install. Downloads are pinned to the released file and its checksum.
 */
export function installCommands(tool, channel = 'stable') {
  const { binary, module, check } = PACKAGES[tool];
  const beta = channel === 'beta';
  const release = beta ? releases[tool].candidate : releases[tool];
  if (!release) return undefined;
  const { url, name, sha256 } = release.files.find((file) => file.os === 'linux' && file.arch === 'x86_64');
  const formula = beta ? `${binary}-beta` : binary;
  return {
    macos: `brew install catnet-io/tap/${formula}`,
    windows: `scoop bucket add catnet ${GITHUB}/scoop-bucket\nscoop install ${formula}`,
    linux: [
      `curl -fsSLO ${url}`,
      `echo "${sha256}  ${name}" | sha256sum --check`,
      `tar -xzf ${name} ${binary}`,
      `sudo install ${binary} /usr/local/bin/`,
      check,
    ].join('\n'),
    // `@latest` never picks a release candidate.
    go: `go install ${module}@${beta ? `v${release.version}` : 'latest'}`,
  };
}
