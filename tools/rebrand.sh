#!/bin/bash
# Rebrand this Folio fork under your own name.
#
#   tools/rebrand.sh "My Browser"                # display name only, slug = my-browser
#   tools/rebrand.sh "My Browser" my-browser     # explicit slug
#   tools/rebrand.sh "My Browser" my-browser --deep   # also rename internal ids (needs a build to verify)
#
# What --brand (the default) changes:
#   - the display name in the UI, brand.ftl / brand.properties, the about dialog and README
#   - the update channel / MAR ids (build/mozconfig), so your builds never mix with Folio's updater
#   - links to the Folio project (website, Discord, Reddit, Ko-fi) are pointed at your GitHub repo
# What it deliberately leaves alone (they are internal ids, not the brand):
#   - pref names (folio.*), file names (folio-settings/, FolioAgents.sys.mjs), CSS vars (--folio-*),
#     about:folio / about:folio-newtab URLs. Renaming those touches every patch and must be tested
#     with a real build: that is what --deep does.
#
# Run it from the repository root. Requires git (it refuses to run on a dirty tree unless FORCE=1).
set -eu

NAME=${1:?usage: tools/rebrand.sh "Display Name" [slug] [--deep]}
SLUG=${2:-$(echo "$NAME" | tr '[:upper:]' '[:lower:]' | sed 's/[^a-z0-9]\+/-/g; s/^-//; s/-$//')}
MODE=${3:-}
USER_GH=${USER_GH:-hamedbarzegarofficial}
REPO=${REPO:-desktop}
ROOT=$(cd "$(dirname "$0")/.." && pwd)
cd "$ROOT"

if [ "$(git status --porcelain | wc -l)" != 0 ] && [ "${FORCE:-0}" != 1 ]; then
  echo "Working tree is not clean. Commit or stash first, or run with FORCE=1."
  exit 1
fi

echo "Rebranding to: $NAME (slug: $SLUG), mode: ${MODE:-brand}"

# 1. Folio's own links first: point them at your repository, not at a renamed host.
find . -path ./.git -prune -o -type f -print0 \
  | xargs -0 grep -lI 'folio-browser' 2>/dev/null \
  | xargs -r sed -i \
    -e "s#https://folio-browser.github.io/update#https://github.com/$USER_GH/$REPO/releases#g" \
    -e "s#https://folio-browser.github.io#https://github.com/$USER_GH/$REPO#g" \
    -e "s#https://github.com/folio-browser/desktop#https://github.com/$USER_GH/$REPO#g"

# Community and funding links have no equivalent for a fork: drop the lines that only carry them.
community=$(grep -rlI 'discord.gg/NCdM68y3Xa\|reddit.com/r/FolioBrowser\|ko-fi.com/sammynashed\|folio-browser/mods\|folio-browser/android' . --exclude-dir=.git 2>/dev/null || true)
if [ -n "$community" ]; then
  echo "$community" | xargs sed -i \
    -e 's#https://discord.gg/NCdM68y3Xa##g' \
    -e 's#https://www.reddit.com/r/FolioBrowser/##g' \
    -e 's#https://ko-fi.com/sammynashed##g' \
    -e 's#https://github.com/folio-browser/mods##g' \
    -e 's#https://github.com/folio-browser/android##g'
fi

# 2. The brand name itself: standalone "Folio" only.
#    Compound identifiers (FolioTheme, FolioSync, folio-settings) are left alone on purpose.
NAME_SED=$(printf '%s' "$NAME" | sed 's/[&|\\]/\\&/g')
grep -rlI --null '\bFolio\b' . --exclude-dir=.git --exclude=rebrand.sh \
  | xargs -0 sed -i -e "s|\bFolio [Bb]rowser\b|$NAME_SED|g" -e "s|\bFolio\b|$NAME_SED|g"

# 3. Brand files that spell the name in their own way.
B=source/browser/branding/folio
sed -i "s/^MOZ_APP_DISPLAYNAME=.*/MOZ_APP_DISPLAYNAME=$NAME/" $B/configure.sh

# 4. Update identity: your updater channel, not Folio's.
sed -i "s/folio-release/${SLUG}-release/g" build/mozconfig

if [ "$MODE" = "--deep" ]; then
  # Rename internal ids too: prefs, about: pages, file and directory names.
  # Only do this when you are ready to build and fix what breaks.
  find source -depth -name '*folio*' -o -path source/browser/branding/folio | while IFS= read -r p; do
    parent=$(dirname "$p"); base=$(basename "$p")
    newbase=$(echo "$base" | sed "s/folio/$SLUG/gI")
    [ "$base" != "$newbase" ] && mv "$parent/$base" "$parent/$newbase"
  done
  grep -rlI --null 'folio' source patches build --include='*.js' --include='*.mjs' --include='*.xhtml' --include='*.html' \
    --include='*.css' --include='*.json' --include='*.mn' --include='*.build' --include='*.patch' --include='*.sh' --include='mozconfig*' \
    | xargs -0 sed -i \
      -e "s/about:folio/about:$SLUG/g" \
      -e "s/--folio-/--$SLUG-/g" \
      -e "s/folio\./$SLUG./g" \
      -e "s/folio-/$SLUG-/g" \
      -e "s/Folio\([A-Z]\)/${NAME// /}\\1/g"
  sed -i "s#browser/branding/folio#browser/branding/$SLUG#" build/mozconfig
  echo "Deep rename done. Build it and fix what breaks before shipping."
fi

echo "Done. Review with: git diff --stat"
echo "Note: the logo files under $B are still Folio's. Replace them with your own artwork before shipping:"
echo "  default16/22/24/32/48/64/128/256.png, firefox.* (the window icon), content/about-logo*.png|svg, content/folio-mark.svg"
