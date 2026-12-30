<div align="center">

# Dutil

**A personal fork of [Folio](https://folio-browser.github.io), the Firefox-based browser.**
Built on Firefox 162, for Windows and Linux.

[![Built on Firefox 162](https://img.shields.io/badge/built%20on-Firefox%20162-7fd8a8?style=for-the-badge)](#)
[![License: MPL 2.0](https://img.shields.io/badge/license-MPL%202.0-f0c36b?style=for-the-badge)](LICENSE)

</div>

Dutil starts from Folio: tabs in a sidebar, spaces, built-in ad blocking, colors from your wallpaper.
On top of that, this fork is changing a few things:

- Its own name and branding, and its own update channel.
- Removing Folio Sync (the cloud relay), the adult-content blocker and the Mods system.
- Persian UI with right-to-left layout.
- A separate search engine per space.
- A translate-page action.

The list is a work in progress: the code in this repository is where it stands right now.

Nothing is released yet. There are no downloads; build it from source (below).

## Fork it, build it

Dutil is free and open source under the [Mozilla Public License 2.0](LICENSE), like Firefox.
If you ship your own browser from it, give it its own name and logo: "Dutil" and its mark identify this project.

This repository holds **Dutil's changes**, not all of Firefox:

| Path | What it is |
| --- | --- |
| `source/` | Dutil's own code (sidebar, settings, new tab, theming, welcome tour, branding, blocker), copied into the Firefox tree as-is. |
| `patches/` | Every change Dutil makes to Firefox's own files, one patch per file. |
| `folio-upstream-changes.patch` | The same patches as one file. |
| `build/` | The build config (`mozconfig`) and the scripts that apply everything to a Firefox release. `build/BASE` names the Firefox version. |
| `tools/` | Fork maintenance scripts (`tools/rebrand.sh` renames the brand without touching internal ids). |

**To build:**

1. Download the Firefox source for the version in `build/BASE` from
   `https://archive.mozilla.org/pub/firefox/releases/<version>/source/` and unpack it.
2. Copy `source/` over the unpacked tree, then apply the patches: `patch -p1 < folio-upstream-changes.patch`
3. Copy `build/mozconfig` to the tree as `mozconfig` and run `./mach build`
   ([Firefox's build docs](https://firefox-source-docs.mozilla.org/setup/)).

`build/rebase.sh` and `build/release.sh` automate this when moving onto a new Firefox release; change the paths at the
top of each script for your machine.

## Credits

- **Folio browser** by Sammy Nashed ([folio-browser.github.io](https://folio-browser.github.io)): the whole base this fork stands on.
- **Firefox**: the engine underneath. Firefox is a trademark of the Mozilla Foundation; Dutil is not affiliated with Mozilla.
- The ad blocker uses uBlock Origin's filter lists and runs uBlock Origin's scriptlets (converted in
  `source/browser/components/folio-settings/blocker/`); uBlock Origin is GPLv3, source at https://github.com/gorhill/uBlock.
- The typing sounds are recordings from [Mechvibes](https://github.com/hainguyents13/mechvibes) (MIT; the license ships
  next to them in `source/browser/components/folio-settings/sounds/`).

## Licenses

Dutil's code is under the [Mozilla Public License 2.0](LICENSE). Font and icon licenses ship next to the files they
belong to.
