---
title: Get started
description: Install CatNet, run a first scan, and read the results.
sidebar:
  label: Get started
---

This guide takes you from nothing to a first scan with `catnet`, the command line program.

## 1. Install

On Linux or macOS with [Homebrew](https://brew.sh):

```sh
brew install catnet-io/tap/catnet
```

On Windows with [Scoop](https://scoop.sh):

```powershell
scoop bucket add catnet https://github.com/catnet-io/scoop-bucket
scoop install catnet
```

For other methods, see [Install CatNet](/docs/install/).

## 2. Scan your network

:::caution
Scan only networks you own or have permission to test. See [Responsible use](/docs/responsible-use/).
:::

With no target, CatNet scans the networks your computer is connected to:

```sh
catnet scan
```

To choose the target yourself, give it an address, a range, or a network:

```sh
catnet scan 192.168.1.0/24
```

## 3. Read the results

Each address gets a line. Hosts that answered a ping are `ALIVE`:

```text
  IP  HOSTNAME  MAC  STATUS  PORTS
  192.168.10.20  web-01.lab  02-42-AC-10-00-14  ALIVE  22, 80, 443
  192.168.10.5  —  —  DEAD  —
```

To see only the hosts that answered, in order:

```sh
catnet scan 192.168.1.0/24 --quiet | grep ALIVE | sort -V
```

`DEAD` means that the host did not answer a ping. It can still be there: Windows, for example, ignores
pings by default. See [Known limitations](/docs/limitations/).

## Next steps

- [Command reference](/docs/cli/): every command and flag.
- [Recipes](/docs/recipes/): inventories, unknown hosts, and scheduled scans.
- [Output formats](/docs/output/): the fields in JSON, CSV, and XML.
