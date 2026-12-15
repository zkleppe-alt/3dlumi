#!/bin/bash
# the ship gate: every level visited once, page errors counted. Usage: bash tools/harness/run_smoke.sh 387   -> tools/harness/out/smoke387.log
# pass = the log ends with "total errors 0" then "done". Takes ~25 min. Don't rebuild dist while it runs (it serves dist/test2.html).
source "$(dirname "$0")/common.sh"
mkdir -p "$H/out"; cd "$H" && python3 mktest.py >/dev/null && bash serve.sh && python3 smoke.py > "out/smoke$1.log" 2>&1; echo done >> "out/smoke$1.log"
