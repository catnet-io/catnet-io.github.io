---
title: Recipes
description: Ready-made commands for inventories, unknown hosts, comparisons, and scheduled scans.
---

These examples use [jq](https://jqlang.org), a command line JSON processor.

## Keep an inventory

Save a scan, then turn it into a spreadsheet:

```sh
catnet scan 192.168.1.0/24 --format json --quiet -o scan.json
catnet export scan.json --format csv -o inventory.csv
```

## Find hosts with a port open

```sh
catnet scan 192.168.1.0/24 --ports 22,3389 --format json --quiet |
  jq -r '.devices[] | select(.openPorts != null and (.openPorts | index(3389))) | .ip'
```

## Find hosts that are not in your list

`known-hosts.txt` has one address per line. The last command prints the addresses that are not in it.

```sh
catnet scan 192.168.1.0/24 --format json --quiet -o scan.json
jq -r '.devices[] | select(.isAlive) | .ip' scan.json | sort > found.txt
comm -13 <(sort known-hosts.txt) found.txt
```

## Compare two scans

Lines that start with `<` were only in the first scan, and lines with `>` only in the second.

```sh
summary() { jq -r '.devices[] | select(.isAlive) | "\(.ip) \(.openPorts // [])"' "$1" | sort; }
diff <(summary monday.json) <(summary friday.json)
```

## Fail a job when something unexpected appears

```sh
#!/usr/bin/env bash
set -euo pipefail

catnet scan 10.0.1.0/24 --format json --quiet -o scan.json
jq -r '.devices[] | select(.isAlive) | .ip' scan.json | sort > found.txt

unknown=$(comm -13 <(sort known-hosts.txt) found.txt)
if [ -n "$unknown" ]; then
  echo "Unknown hosts:" >&2
  echo "$unknown" >&2
  exit 1
fi
```

Run it on a machine inside the network that you want to scan. A hosted CI runner cannot reach your
local network.

## Limit how long a scan takes

`catnet` 0.6.0 has no flag for this. On Linux, use `timeout`:

```sh
timeout --signal=INT 60 catnet scan 10.0.0.0/20 --quiet
```

An interrupted JSON scan saves nothing in this version, so use the table format if you need the partial
results. Version 0.7.0, [now in testing](/docs/install/#test-the-next-version), keeps them in JSON too.
