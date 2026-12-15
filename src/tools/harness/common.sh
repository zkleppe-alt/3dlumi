# shared paths: SRC = the source folder (this repo's src/, or klk3d), SITE = the site folder that holds three.min.js and models/
H="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; SRC="$(cd "$H/../.." && pwd)"
if [ -z "$SITE" ]; then if [ -f "$SRC/../three.min.js" ]; then SITE="$(cd "$SRC/.." && pwd)"; else SITE=/home/claude/3dlumi; fi; fi
