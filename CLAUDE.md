# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

`blog_games` is a collection of browser games meant to be embedded via iframe into a Tistory blog and hosted on GitHub Pages. The project's docs and UI text are in Korean. The repo root is `blog_games/` (the parent `GamePosting/` is not a git repo and holds nothing else).

There is no build system, package manager, linter, or test suite. Everything is static HTML. To run a game, open its `index.html` in a browser (or serve the folder with any static server, e.g. `python -m http.server`).

## Architecture

- `index.html` (root): portal page. A hand-written grid of `<a class="game-card" href="games/<name>/index.html">` cards, one per game.
- `games/<name>/index.html`: each game is a **fully self-contained single file** (inline `<style>` and `<script>`, ~750–2100 lines). Games share no code. Current games: `tictactoe`, `memorymatch`, `shooting`, `maze`.
- Shared conventions are copied between games by hand, not imported (CSS variables, `.ad-slot` styling, start/end screen structure, `startGame()`/reset flow). When changing a shared pattern, check the other games and the portal for the same copy.

- `docs/`: per-game overview docs (`docs/<name>.md`) and screenshots (`docs/screenshots/`). Screenshots and other documents are managed here, not in the repo root.

## Rules every game must follow (from README.md)

- A single `index.html`; no external resources or CDNs (fonts, libraries, images).
- Responsive for PC and mobile portrait. Must work at 400–500px width, with touch event support.
- Start and end screens include ad slots with ids `#ad-slot-top` and `#ad-slot-bottom`.
- Restart without a page reload, from the same screen.

## Adding a game

1. Create `games/<name>/index.html`.
2. Add a card for it to the root `index.html` grid.
3. Add a row to the game table in `README.md`.

## Deployment

GitHub Pages serves from `main` / root. URLs are `https://euiheonjeong.github.io/blog-games/` (portal) and `.../games/<name>/` (a game). Tistory embeds use an `<iframe>` with `width="100%" height="600"` and `max-width:500px` (full snippet in README.md).
