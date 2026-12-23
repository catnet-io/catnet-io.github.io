---
title: Security
description: Report a vulnerability and see how CatNet is built and released.
---

## Report a vulnerability

**Do not open a public issue.** Send a private report in the affected project:

- [Command line](https://github.com/catnet-io/catnet/security/advisories/new)
- [Terminal UI](https://github.com/catnet-io/tui/security/advisories/new)
- [Desktop app](https://github.com/catnet-io/app/security/advisories/new)
- [Engine](https://github.com/catnet-io/engine/security/advisories/new)

Include the version, the steps to reproduce the problem, and its impact. Expect an answer within five
business days. The
[security policy](https://github.com/catnet-io/.github/blob/develop/SECURITY.md) has the details.

Only the latest version of each project receives security fixes.

## How CatNet protects you

- **Checksums.** Each command line and terminal UI release has SHA-256 checksums, also shown on the
  [install page](/install/).
- **Few dependencies.** The engine uses only the Go standard library.
- **Automatic checks.** Code changes go through static analysis and a scan for known vulnerabilities.
- **No tracking.** The programs have no telemetry, and this site has no analytics or cookies.

The programs are not signed yet
([catnet#111](https://github.com/catnet-io/catnet/issues/111)).
