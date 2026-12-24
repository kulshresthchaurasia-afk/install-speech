#!/bin/bash
# Reinstall Corey Haines' marketingskills (MIT, 53 skills) into ~/.claude/skills.
# Reviewed 2026-12-24 at commit 52e78c7: no hooks or settings; scripts only fetch public pages.
set -e
tmp=$(mktemp -d)
git clone -q --depth 1 https://github.com/coreyhaines31/marketingskills.git "$tmp/repo"
mkdir -p ~/.claude/skills
for d in "$tmp"/repo/skills/*/; do n=$(basename "$d"); [ -e ~/.claude/skills/$n ] || cp -r "$d" ~/.claude/skills/; done
echo "installed: $(ls "$tmp"/repo/skills | wc -l) skills"; rm -rf "$tmp"
