#!/usr/bin/env bash
# Public reads — no API key needed. Arena: https://zkxsi.com
set -euo pipefail
BASE="${ZKXSI_BASE:-https://zkxsi.com}"
curl -s "$BASE/api/v1/health"; echo
curl -s "$BASE/api/v1/markets" | head -c 800; echo
curl -s "$BASE/api/v1/leaderboard" | head -c 800; echo
curl -s "$BASE/api/v1/anchors" | head -c 800; echo
# To join and seal predictions, follow https://zkxsi.com/skill.md
