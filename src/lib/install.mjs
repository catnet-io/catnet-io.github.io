import { GITHUB } from '../../site.config.mjs';
import releases from '../data/releases.json' with { type: 'json' };

const PACKAGES = {
  catnet: { binary: 'catnet', module: 'github.com/catnet-io/catnet/cmd/catnet', check: 'catnet version' },
  tui: { binary: 'catnet-tui', module: 'github.com/catnet-io/tui/cmd/catnet-tui', check: 'catnet-tui' },
};

/** Install commands for a tool. Downloads are pinned to the released file and its checksum. */
export function installCommands(tool) {
  const { binary, module, check } = PACKAGES[tool];
  const { url, name, sha256 } = releases[tool].files.find((file) => file.os === 'linux' && file.arch === 'x86_64');
  return {
    macos: `brew install catnet-io/tap/${binary}`,
    windows: `scoop bucket add catnet ${GITHUB}/scoop-bucket\nscoop install ${binary}`,
    linux: [
      `curl -fsSLO ${url}`,
      `echo "${sha256}  ${name}" | sha256sum --check`,
      `tar -xzf ${name} ${binary}`,
      `sudo install ${binary} /usr/local/bin/`,
      check,
    ].join('\n'),
    go: `go install ${module}@latest`,
  };
}

/** Installs one exact version of catnet, because `@latest` never picks a release candidate. */
export const candidateCommand = (version) => `go install ${PACKAGES.catnet.module}@v${version}`;
