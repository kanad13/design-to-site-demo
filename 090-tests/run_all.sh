#!/bin/bash
# Canonical verification for the repository: structure, links, workspace isolation, kit consistency.
set -euo pipefail
cd "$(dirname "$0")/.."
python3 -m unittest discover -s 090-tests -p 'test_*.py' -v
