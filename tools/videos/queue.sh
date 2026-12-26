#!/bin/bash
# queue.sh Scene "Name" [Scene "Name" ...]: wait for other final renders, then render each in turn
while pgrep -f "final.sh" > /dev/null; do sleep 10; done
while [ $# -gt 1 ]; do ./final.sh "$1" "$2"; shift 2; done
