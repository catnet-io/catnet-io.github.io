---
title: Terminal UI
description: Run catnet-tui, move around, and export what you find.
---

`catnet-tui` is an interactive scanner for the terminal. It is in alpha: the main workflow works, and
the interface can still change. This page describes version 0.2.0.

## Start a scan

1. Run `catnet-tui`.
2. Type a target, such as `192.168.1.0/24`. Leave it empty to scan the networks you are connected to.
3. Press <kbd>Enter</kbd>.

Targets work as they do [on the command line](/docs/cli/#targets).

## Keys

| Key | Action |
| --- | --- |
| <kbd>↑</kbd> <kbd>↓</kbd> or <kbd>k</kbd> <kbd>j</kbd> | Move between hosts |
| <kbd>t</kbd> | Switch between the table, the map, and both |
| <kbd>e</kbd> | Export the results |
| <kbd>q</kbd> | Stop the scan, or go back to start a new one |
| <kbd>Esc</kbd> | Stop the scan, or leave the program |
| <kbd>Ctrl+C</kbd> | Leave the program |

## The network map

The map lists each host with its likely role. CatNet infers the roles from addresses and open ports,
so treat them as a hint, not as a survey of the physical network.

## Export

<kbd>e</kbd> writes `catnet_export.json` in the folder where you started the program, replacing the
file if it exists. This file has a different structure from `catnet scan --format json`, so
`catnet export` cannot convert it.
