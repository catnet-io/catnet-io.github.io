#!/usr/bin/env bash
# Records the terminal samples used by the site. Needs lab.sh up, jq, and tmux.
set -euo pipefail

catnet=$(realpath "$1")
tui=$(realpath "$2")
out=$(realpath "$(dirname "$0")/../../src/samples")
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
cd "$work"

lab() { ip netns exec lab-scan "$@"; }
target=192.168.10.0/27

lab "$catnet" scan "$target" --quiet | grep ALIVE | sort -V >"$out/scan-table.txt"

lab "$catnet" scan "$target" --format json --quiet -o scan.json
jq -c '.devices[] | select(.isAlive) | {ip, hostname, openPorts}' scan.json | sort -V >"$out/scan-jq.txt"

"$catnet" export scan.json --format csv -o scan.csv
grep Alive scan.csv | sort -V >"$out/scan-csv.txt"

lab "$catnet" scan 192.168.10.20 --format json --quiet >"$out/scan-host.json"

session="tmux -L catnet-samples -u"
$session new-session -d -x 104 -y 26 "ip netns exec lab-scan env COLORTERM=truecolor TERM=xterm-256color '$tui'"
sleep 2
$session send-keys "$target"
sleep 1
$session send-keys Enter
sleep 6
$session capture-pane -ep >"$out/tui-results.ans"
$session kill-server
