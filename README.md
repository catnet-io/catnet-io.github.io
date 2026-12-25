# CatNet website

[![CI](https://github.com/catnet-io/catnet-io.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/catnet-io/catnet-io.github.io/actions/workflows/ci.yml)
[![Deploy](https://github.com/catnet-io/catnet-io.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/catnet-io/catnet-io.github.io/actions/workflows/deploy.yml)

**<https://catnet-io.github.io/>**

The single website of [CatNet](https://github.com/catnet-io): product pages, documentation, and
downloads. It replaces the separate sites of `catnet` and `tui`.

Built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build), and published
with GitHub Pages.

## Work on the site

Needs Node.js 22.23.4 or later.

```bash
npm ci
npm run dev         # local server with live reload
npm test            # unit tests
npm run build       # builds into dist/
npm run test:site   # checks the built site: links, files, titles, security policy
```

| Where | What |
|---|---|
| `src/pages/` | Home, product, and install pages |
| `src/content/docs/docs/` | Documentation, in Markdown |
| `src/samples/` | Terminal output shown on the site |
| `src/data/releases.json` | Versions, downloads, and checksums |
| `src/styles/tokens.css` | Brand colors and typefaces |
| `site.config.mjs` | Public address of the site |

Changes go through a pull request to `main`. See the
[contributing guide](https://github.com/catnet-io/.github/blob/develop/CONTRIBUTING.md).

## Content rules

- Write in English, for someone who has never used CatNet.
- Describe the latest **final** version. Name the version when you mention something that is only in a
  release candidate.
- Test every command before you add it.
- Do not add analytics, external fonts, or scripts from other sites. The security policy blocks them.
- Internal audits and plans go in the private `internal` repository, never here.

## When CatNet has a new release

Versions, downloads, and checksums update by themselves once a day. A release candidate appears on the
site while it is ahead of the final version. To refresh the data in the repository, run
`npm run releases`. By hand, after a final version, review:

1. `docs/cli.md`, `docs/output.md`, `docs/limitations.md`, and `docs/recipes.md`. Search for the old
   version, and for "0.7.0" notes about what is coming.
2. The terminal samples. On Linux, as root, with `jq` and `tmux`:

   ```bash
   scripts/samples/lab.sh up
   scripts/samples/capture.sh path/to/catnet path/to/catnet-tui
   scripts/samples/lab.sh down
   ```

The lab is a virtual network, so the samples are real and expose nobody's devices.

## Publishing

Every push to `main` builds, tests, and publishes the site. In **Settings → Pages**, the source must be
**GitHub Actions**.

### Connect the domain

1. [Verify the domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)
   for the `catnet-io` organization, so that nobody else can use it on GitHub Pages.
2. In **Settings → Pages** of this repository, set the custom domain. Then create the DNS records that
   [GitHub asks for](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).
3. Change `SITE_URL` in `site.config.mjs`.
4. When the certificate is ready, turn on **Enforce HTTPS**.

This is the organization's site, so GitHub redirects `catnet-io.github.io` addresses to the domain.

### Old addresses

`/catnet/` and `/tui/` exist here on purpose: they are the addresses of the old sites. GitHub serves the
old sites there until Pages is turned off in the `catnet` and `tui` repositories.

## License

[MIT](LICENSE)
