# presentations
Core format for presentations

One template draws every deck, and a deck is one JSON file. [The format](docs/presentation-format.md) says what goes in it.

| Where | What |
|---|---|
| `decks/<name>/deck.json` | A deck |
| `template/` | The one template: styles, pieces, timing, keys and the build step |
| `docs/presentation-format.md` | The standard |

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
`make stop` stops it. Save the deck's file and the page follows.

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

Make `decks/<name>/deck.json`:

```json
{
  "title": "My Deck",
  "slides": [
    { "title": "My Deck" },
    { "title": "First", "blocks": ["A line of text."] }
  ]
}
```
