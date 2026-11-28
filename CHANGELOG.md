# Changelog

All notable changes to this project are documented here, following [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [0.3.0] - 2026-11-28

### Added

- The Gift of The Machine as a deck, in the standard style: 25 slides with their speaker notes. Its "Read aloud" isn't
  here yet.
- Slides can have a `label` and `notes`.
- `figures`, `facts`, `change`, `numbered`, `source` and `sources` pieces, and `columns` take any number.

## [0.2.0] - 2026-11-27

### Changed

- A deck is now one JSON file, `decks/<name>/deck.json`, drawn by one template, `template/`. Positions, sizes and timing
  are worked out by the template, so some Logical Flow Slides move a little differently than before.
- Logical Flow's pieces and rules moved into the template and the format doc.
- `make serve` follows the deck's file as it's saved.

### Fixed

- The warning about the Vite config when serving.

### Added

- CI: Jenkins runs `make build`, `test`, `lint` and `setup`, and tags the version on `main`.
- `make setup` builds every deck from a clean install.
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
