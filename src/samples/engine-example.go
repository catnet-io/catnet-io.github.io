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
