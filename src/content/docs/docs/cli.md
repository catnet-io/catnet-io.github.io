---
title: Command reference
description: Every catnet command, flag, target format, and exit code.
---

This page describes `catnet` 0.6.0. Run `catnet <command> --help` to see the flags of the version you
have.

## catnet scan

Scans one or more targets.

```sh
catnet scan [targets] [flags]
```

### Targets

Separate targets with spaces or commas. Repeated addresses are scanned once.

| Target | Meaning |
| --- | --- |
| `192.168.1.10` | One address |
| `192.168.1.0/24` | A network, without its network and broadcast addresses |
| `192.168.1.10-50` | A range in the last number |
| `auto` | The networks your computer is connected to. This is the default. |

A network or range can hold up to 65,536 addresses. CatNet accepts IPv4 addresses only, not hostnames.

### Flags

| Flag | Default | What it does |
| --- | --- | --- |
| `-p`, `--ports` | `22,80,443,139,445,3389` | TCP ports to check, separated by commas |
| `--no-ports` | off | Skips port checks |
| `--format` | `human` | Output format: `human` or `json` |
| `-o`, `--output` | none | Saves JSON to a file. Needs `--format json`. |
| `-q`, `--quiet` | off | Hides progress messages |
| `-t`, `--threads` | `64` | Hosts scanned at the same time, up to 256 |
| `--ping-timeout` | `1000` | Time to wait for a ping, in milliseconds |
| `--port-timeout` | `500` | Time to wait for each port, in milliseconds |
| `--no-color` | off | Turns off colors |

:::caution[Saving to a file]
In version 0.6.0, `--output` does nothing unless you also pass `--format json`.
:::

## catnet export

Converts a saved JSON scan to another format.

```sh
catnet export scan.json --format csv --output scan.csv
```

| Flag | Default | What it does |
| --- | --- | --- |
| `-f`, `--format` | required | `json`, `csv`, or `xml` |
| `-o`, `--output` | none | File to write |

:::caution[Name the output file]
Always pass `--output`. In version 0.6.0, the result goes to standard error without it, so pipes and
redirects receive nothing.
:::

## catnet version

Prints the version of the program and of the engine. `--short` prints only the program version.

## catnet completion

Prints a completion script for `bash`, `zsh`, `fish`, or `powershell`. See
[Shell completion](/docs/install/#shell-completion).

## Coming in 0.7.0

You can [test these changes](/docs/install/#test-the-next-version) in the release candidate:

- `scan --skip-discovery` checks the ports of every target, even if it does not seem to be up.
- `scan --output` also saves the table format, and `export` writes to standard output without `--output`.
- An interrupted JSON scan writes the hosts found so far, with `"incomplete": true`.
- Invalid ports, thread counts, and timeouts stop the command with exit code `1`.

## Exit codes

| Code | Meaning |
| --- | --- |
| `0` | The command finished |
| `1` | A target, flag, or input file is invalid |
| `2` | The scan or the export failed |
| `130` | The scan was interrupted, for example with Ctrl+C |

Exit code `0` does not mean that hosts were found. Check the `alive` field for that.
