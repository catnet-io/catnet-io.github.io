---
title: Desktop app
description: What the CatNet desktop app does and which files to download.
---

The desktop app is in maintenance while development focuses on the command line. This page describes
version 0.5.0.

## Download

Get the file from [GitHub Releases](https://github.com/catnet-io/app/releases/tag/v0.5.0):

- **Windows:** `catnet-windows.exe`.
- **Linux:** `catnet-linux`. Make it executable with `chmod +x catnet-linux`.
- **macOS:** there is no installable version yet
  ([app#131](https://github.com/catnet-io/app/issues/131)).

The files are not signed and have no published checksums.

## Scan

1. Type a range, or select the magnifying glass to fill in your own network.
2. Select **Start**. Hosts appear as they answer.
3. Select a column heading to sort the table.
4. Select **Export** to save the results as JSON or CSV.

## In development

Scan history, comparison between scans, and a panel with host details are ready in the source code and
will come in the next version.
