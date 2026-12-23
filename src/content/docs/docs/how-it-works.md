---
title: How it works
description: What happens during a scan, and how the CatNet programs share one engine.
---

## One engine, several programs

All scanning happens in the [engine](/docs/engine/). The command line, the terminal UI, and the desktop
app pass it targets and settings, and show what it returns. A fix in the engine reaches each program
when it moves to that engine version.

## Steps of a scan

For each address, the engine:

1. **Pings it.** On Linux and macOS it runs the system's `ping` command. On Windows it uses the
   system's ICMP functions. If there is no answer, the address is `DEAD` and the next steps are skipped.
2. **Looks up its name** with reverse DNS.
3. **Reads its MAC address** from the system's ARP table. This works only for hosts on your own subnet,
   because MAC addresses do not cross routers.
4. **Checks ports** by opening a TCP connection to each one. A port is open if the connection succeeds.
5. **Looks for clues** about the system and the type of device in the open ports and in what they
   answer.

Several addresses are processed at once, 64 by default, so results arrive in the order the hosts
finish.

## Why it needs no administrator rights

Scanners often build their own network packets, which needs special rights. CatNet uses regular system
functions and complete TCP connections instead. The cost is that its scans are easy to see in the logs
of the hosts.
