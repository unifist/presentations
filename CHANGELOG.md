# Changelog

All notable changes to this project are documented here, following [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- The presentation format, revised from unum's to cover any deck, in `docs/presentation-format.md`.
- A Slidev theme that does it: 16:9 layout, text roles that alternate white and grey from plain Markdown, fades, colors by meaning,
  and `<At>` to place a Block by coordinates from the center.
- Down goes to the next beat. Up restarts the current beat, or goes to the previous one if it just started.
- A sample deck, and Docker and make targets to build, test, lint and serve.
- The Logical Flow deck, converted as is from its design deck: 37 slides in `decks/logical-flow/`.
- Its kit: the spine, piles of Issues, Buckets, timelines, weekly bars and chains of Terms, in `docs/logical-flow-kit.md`.
- The style, from that deck: its colors, Cormorant Garamond, sizes and positions.
- `<Show>`, `<Result>`, `<Legend>` and `<Alt>`.
- Up on a slide's first beat starts over everything that moves on it.
