# presentations
Core format for presentations

A deck is [Slidev](https://sli.dev) Markdown. [The format](docs/presentation-format.md) says how every one looks and behaves, and
the theme in `theme/` does it.

| Where | What |
|---|---|
| `decks/<name>/slides.md` | A deck |
| `decks/<name>/{components,lib,styles}` | Its kit: what it draws its own way |
| `theme/` | What every deck shares: styles, components, keys |
| `docs/presentation-format.md` | The standard |
| `docs/logical-flow-kit.md` | Logical Flow's pictures and rules |

The decks: `logical-flow`, the Unifist Unum Logical Flow, and `sample`, which shows the format.

## Working on it

All you need is Docker and make.

```bash
make build
```

```bash
make serve DECK=logical-flow
```

Then open http://presentations.localhost:3030/. `DECK` picks the deck (the sample without it), `PORT` the port, and
`make stop` stops it.

```bash
make test
```

```bash
make lint
```

```bash
make dist
```

`make dist` builds every deck into `dist/`. `make` lists every target. Rebuild the image after changing `package.json`.

## A new deck

Make `decks/<name>/slides.md`, name the theme and a title at the top, and write:

```md
---
theme: ../../theme
title: My Deck
---

# My Deck
```
