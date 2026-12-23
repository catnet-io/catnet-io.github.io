---
title: Go library
description: Use the CatNet engine in a Go program, with events, settings, and stability.
---

The engine is the Go library behind every CatNet program. It uses only the standard library.

```sh
go get github.com/catnet-io/engine
```

## Stream results

`ScanStream` sends events to a channel while the scan runs and returns when it ends. Your code creates
the channel and closes it afterwards.

```go
package main

import (
	"context"
	"fmt"
	"log"

	"github.com/catnet-io/engine/pkg/events"
	"github.com/catnet-io/engine/pkg/profile"
	"github.com/catnet-io/engine/pkg/scan"
	"github.com/catnet-io/engine/pkg/targets"
)

func main() {
	ips, err := targets.ParseRange("192.168.10.0/27")
	if err != nil {
		log.Fatal(err)
	}

	stream := make(chan events.Event)
	done := make(chan struct{})
	go func() {
		defer close(done)
		for event := range stream {
			if found, ok := event.Data.(events.HostDiscoveredData); ok && found.Host.Alive {
				fmt.Println(found.Host.IP, found.Host.Hostname, found.Host.OpenPorts)
			}
		}
	}()

	err = scan.NewEngine().ScanStream(context.Background(), ips, profile.DefaultProfile(), stream)
	close(stream)
	<-done
	if err != nil {
		log.Fatal(err)
	}
}
```

## Events

| Event data | When it is sent |
| --- | --- |
| `events.HostDiscoveredData` | An address was checked. Look at `Host.Alive` to see whether it answered. |
| `events.ProgressData` | Progress changed. `Ratio` goes from 0 to 1. |

Your program must keep reading the channel until it is closed.

## Packages

| Package | Use it to |
| --- | --- |
| `pkg/scan` | Run a scan and receive events |
| `pkg/profile` | Choose ports, concurrency, and timeouts |
| `pkg/targets` | Turn `192.168.1.0/24` into a list of addresses |
| `pkg/results` | Read hosts and reports |
| `pkg/exporter` | Write a report as JSON, CSV, or XML |
| `pkg/coreerr` | Recognize errors with `errors.Is` |

`pkg/fingerprint` and `pkg/topology` are experimental. The full reference is on
[pkg.go.dev](https://pkg.go.dev/github.com/catnet-io/engine).

## Versions

Before 1.0, a minor version can change the API, so pin the version you use. The
[API stability policy](https://github.com/catnet-io/engine/blob/develop/docs/contracts/api-stability.md)
says which packages are meant to stay the same.
