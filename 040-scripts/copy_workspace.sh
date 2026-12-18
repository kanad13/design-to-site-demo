#!/bin/bash
# usage: copy_workspace.sh DEST
# Copies 030-workspace/ to DEST, outside the repository, so the live session sees only the workspace.
# Re-running replaces an earlier copy, which resets the demo between rehearsals.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$ROOT/030-workspace"
[ $# -eq 1 ] || { echo "usage: $0 DEST" >&2; exit 2; }
DEST="$(python3 -c 'import os,sys; print(os.path.abspath(sys.argv[1]))' "$1")"

case "$DEST/" in
  "$ROOT"/*) echo "refusing: DEST must be outside the repository ($ROOT)" >&2; exit 1 ;;
esac

# Remove only a folder that is recognizably an earlier workspace copy; anything else is the user's data.
if [ -e "$DEST" ]; then
  if [ -f "$DEST/prompt.md" ] && [ -f "$DEST/AGENTS.md" ] && [ -d "$DEST/inputs" ]; then
    rm -rf "$DEST"
  elif [ -d "$DEST" ] && [ -z "$(ls -A "$DEST")" ]; then
    :
  else
    echo "refusing: $DEST exists and is not a workspace copy" >&2; exit 1
  fi
fi

mkdir -p "$DEST"
cp -R "$SRC/." "$DEST/"
rm -f "$DEST/site/.gitkeep"
echo "Workspace copied to $DEST"
