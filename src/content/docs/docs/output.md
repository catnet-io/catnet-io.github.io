---
title: Output formats
description: The table, JSON, CSV, and XML that CatNet writes, field by field.
---

Results go to standard output. Progress, warnings, and errors go to standard error.

## Table

The default format is for people. Its columns are `IP`, `HOSTNAME`, `MAC`, `STATUS`, and `PORTS`, with
`—` for anything unknown. The layout can change between versions, so use JSON in scripts.

## JSON

```sh
catnet scan 192.168.10.20 --format json --quiet
```

```json
{
  "schemaVersion": "2.0.0",
  "startTime": "2026-12-23T17:35:09.588257637Z",
  "endTime": "2026-12-23T17:35:10.591669076Z",
  "total": 1,
  "alive": 1,
  "devices": [
    {
      "ip": "192.168.10.20",
      "isAlive": true,
      "hostname": "web-01.lab",
      "mac": "02-42-AC-10-00-14",
      "os": "Unknown",
      "osFamily": "unknown",
      "deviceType": "unknown",
      "openPorts": [22, 80, 443]
    }
  ]
}
```

### Report

| Field | Type | Meaning |
| --- | --- | --- |
| `schemaVersion` | string | Version of this structure |
| `startTime`, `endTime` | string | Start and end, in UTC |
| `total` | number | Addresses scanned |
| `alive` | number | Hosts that answered |
| `devices` | array | One entry per address, in the order they finished |

### Device

| Field | Type | Meaning |
| --- | --- | --- |
| `ip` | string | IPv4 address |
| `isAlive` | boolean | Whether the host answered a ping |
| `hostname` | string | Name from reverse DNS, or empty |
| `mac` | string | MAC address, or empty for hosts outside your subnet |
| `openPorts` | array or null | Open ports, or `null` when none were found |
| `os`, `osFamily`, `deviceType`, `vendor` | string | Best guesses, which may be missing or wrong |

New fields can appear in later versions, so ignore the ones you do not know. A change in the first
number of `schemaVersion` means that existing fields changed.

## CSV

`catnet export` writes one line per address:

```csv
IP,Hostname,MAC,Status,OS,DeviceType,Vendor,Open Ports
192.168.10.20,web-01.lab,02-42-AC-10-00-14,Alive,Unknown,unknown,,22;80;443
```

Ports are separated by semicolons. A value that a spreadsheet could run as a formula gets a leading
`'`.

## XML

XML has the address, hostname, MAC address, and status of each host. It does not include ports. Use
JSON or CSV when you need them. Version 0.7.0, [now in testing](/docs/install/#test-the-next-version), adds them.

## File permissions

On Linux and macOS, files written with `--output` can be read only by the user who ran the command.
