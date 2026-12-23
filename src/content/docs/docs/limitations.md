---
title: Known limitations
description: What CatNet 0.6.0 cannot do yet, and how to work around it.
---

CatNet is not at version 1.0 yet. These limitations affect the published versions, `catnet` 0.6.0 and
`catnet-tui` 0.2.0. Each links to the issue where it is tracked.

## Results that can mislead you

- **Hosts that ignore pings show as `DEAD`.** Their ports are not checked. Windows ignores pings by
  default, so a Windows computer can be missing from the results.
  ([engine#168](https://github.com/catnet-io/engine/issues/168))
- **Without the `ping` command, every host shows as `DEAD`.** This happens in minimal containers.
  Install `ping` first. ([engine#169](https://github.com/catnet-io/engine/issues/169))
- **On macOS, some MAC addresses may be missing.**
  ([engine#173](https://github.com/catnet-io/engine/issues/173))
- **System and device types are guesses.** Do not rely on them.
  ([engine#177](https://github.com/catnet-io/engine/issues/177))

## Command line

- **`scan --output` needs `--format json`.** Otherwise no file is written.
  ([catnet#101](https://github.com/catnet-io/catnet/issues/101))
- **`export` needs `--output`.** Otherwise the result goes to standard error.
  ([catnet#100](https://github.com/catnet-io/catnet/issues/100))
- **An interrupted JSON scan saves nothing.**
  ([catnet#102](https://github.com/catnet-io/catnet/issues/102))
- **There is no time limit for the whole scan.**
  ([catnet#44](https://github.com/catnet-io/catnet/issues/44))

## Not supported yet

- IPv6 ([engine#180](https://github.com/catnet-io/engine/issues/180))
- Hostnames as targets ([engine#179](https://github.com/catnet-io/engine/issues/179))
- UDP ports ([engine#124](https://github.com/catnet-io/engine/issues/124))
- Signed programs for macOS and Windows ([catnet#111](https://github.com/catnet-io/catnet/issues/111))

Found something else? [Open an issue](https://github.com/catnet-io/catnet/issues/new).
