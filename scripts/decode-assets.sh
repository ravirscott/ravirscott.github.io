#!/usr/bin/env bash
# Decode binary assets stored as base64 text files.
#
# The GitHub MCP tools transfer text only, so the repo's image files are
# stored as `<path>.b64` (base64 of the original bytes). Large ones are split
# into `<path>.b64.00`, `.01`, ... because a single tool call cannot carry
# more than ~128 KB. `bun.lock` is split the same way (`bun.lock.00`, ...).
# This script restores everything before the build. Run from the repo root.
# See EXPORT-NOTES.md for the full story.
set -euo pipefail

# 1. Reassemble bun.lock from its parts.
if compgen -G "bun.lock.[0-9][0-9]" > /dev/null; then
  cat bun.lock.[0-9][0-9] > bun.lock
  rm bun.lock.[0-9][0-9]
  echo "reassembled bun.lock"
fi

# 2. Decode single-part base64 assets.
count=0
while IFS= read -r -d '' b64; do
  out="${b64%.b64}"
  base64 -d "$b64" > "$out"
  rm "$b64"
  count=$((count + 1))
done < <(find src public -name '*.b64' -print0)

# 3. Decode multi-part base64 assets (concatenate parts in order first).
while IFS= read -r -d '' first; do
  prefix="${first%.[0-9][0-9]}" # e.g. src/assets/hero-portrait.jpg.b64
  out="${prefix%.b64}"
  cat "${prefix}".[0-9][0-9] | base64 -d > "$out"
  rm "${prefix}".[0-9][0-9]
  count=$((count + 1))
done < <(find src public -name '*.b64.00' -print0)

echo "decoded $count binary asset(s)"
