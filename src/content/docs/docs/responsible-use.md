---
title: Responsible use
description: Get permission before you scan, and choose settings that do not disturb the network.
---

CatNet connects to every address you give it. Those connections are visible, can trigger alerts, and
in some places are illegal without permission.

## Before you scan

- **Get permission.** Scan only networks you own, or that the owner has authorized you to test. For
  professional work, get it in writing, with the address ranges and the dates.
- **Check the range.** A wrong digit can point the scan at someone else's network.
- **Warn the right people.** The team that watches the network will see the scan.
- **Cloud and hosting providers have their own rules.** Read them before you scan a rented server.

## Scan gently

Old devices, printers, and industrial equipment can misbehave when they receive many connections. To
reduce the load:

```sh
catnet scan 192.168.1.0/24 --threads 8 --ports 80,443
```

`--threads` sets how many hosts are scanned at once. `--no-ports` skips port checks and only pings.

## What CatNet sends

- A ping to each address.
- A TCP connection to each selected port of the hosts that answered.
- A short request to some open ports, to identify the service.
- A name lookup to your DNS server.

CatNet does not exploit vulnerabilities, guess passwords, or change anything on the hosts it scans.
