#!/usr/bin/env bash
# Builds an isolated virtual network with five hosts, so the terminal samples on the site come
# from real scans without exposing anyone's network. Linux only; run as root.
#
#   sudo scripts/samples/lab.sh up
#   sudo scripts/samples/capture.sh path/to/catnet path/to/catnet-tui
#   sudo scripts/samples/lab.sh down
set -euo pipefail

readonly BRIDGE=catnet-lab0
readonly HOSTS=(
  "scan  50 workstation.lab"
  "gw    1  gateway.lab      80 443"
  "nas   12 nas.lab          22 139 445"
  "web   20 web-01.lab       22 80 443"
  "db    21 db-01.lab        22"
  "print 30 printer.lab      80"
)

add_host() {
  local name=$1 octet=$2 ns="lab-$1"
  ip netns add "$ns"
  ip link add "v-$name" type veth peer name eth0 netns "$ns"
  ip link set "v-$name" master "$BRIDGE" up
  ip -n "$ns" link set eth0 address "$(printf '02:42:ac:10:00:%02x' "$octet")"
  ip -n "$ns" addr add "192.168.10.$octet/24" dev eth0
  ip -n "$ns" link set eth0 up
  ip -n "$ns" link set lo up
}

listen() {
  local ns=$1
  shift
  setsid ip netns exec "$ns" python3 -c '
import signal, socket, sys
servers = [socket.create_server(("", int(port))) for port in sys.argv[1:]]
signal.pause()' "$@" >/dev/null 2>&1 &
}

up() {
  ip link add "$BRIDGE" type bridge
  ip link set "$BRIDGE" up
  mkdir -p /etc/netns/lab-scan
  echo "127.0.0.1 localhost" >/etc/netns/lab-scan/hosts
  : >/etc/netns/lab-scan/resolv.conf
  local host name octet hostname ports
  for host in "${HOSTS[@]}"; do
    read -r name octet hostname ports <<<"$host"
    add_host "$name" "$octet"
    echo "192.168.10.$octet $hostname" >>/etc/netns/lab-scan/hosts
    # shellcheck disable=SC2086  # ports is a list
    [ -z "$ports" ] || listen "lab-$name" $ports
  done
}

down() {
  local host name
  for host in "${HOSTS[@]}"; do
    read -r name _ <<<"$host"
    ip netns pids "lab-$name" 2>/dev/null | xargs -r kill
    ip netns del "lab-$name" 2>/dev/null || true
  done
  ip link del "$BRIDGE" 2>/dev/null || true
  rm -rf /etc/netns/lab-scan
}

case "${1:-}" in
  up) up ;;
  down) down ;;
  *) echo "usage: $0 up|down" >&2; exit 1 ;;
esac
