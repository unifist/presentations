# Presentation Format

The standard for every Unifist Unum Presentation. Same is same: anything built twice is generated, never built by hand.

A Presentation has Slides. Slides have Blocks. One template draws every Presentation, and a deck is only its data.

## Files

A deck is one file, `decks/<name>/deck.json`: its title and its Slides, each a title and its Blocks. A Slide can also have a
`label`, shown above its title in place of the deck's, and speaker `notes`.

```json
{
  "title": "My Deck",
  "slides": [
    { "title": "My Deck" },
    { "title": "Bucket", "blocks": [
      "A Bucket allows us to group related Issues before solving them at once.",
      "The other half of the shit bucket principle."
    ] }
  ]
}
```

Everything else is the template, `template/`. A build step turns each deck into [Slidev](https://sli.dev) slides in `build/`.
The first Slide is the cover, and every Slide after it is labeled with the deck's title.

The file holds words and numbers. The template works out positions, sizes and timing.

## Lines

A plain string is a line of text. Lines alternate white and grey: the first is the Lead, every second one is a Note, and the
rest are Statements. To name a line's role, wrap it: `{ "statement": "..." }`, with `"color": "green"` or `"italic": true`.

| Block | What it is |
|---|---|
| `lead`, `statement`, `note` | A line in that role |
| `lede` | A grey opening line over a list |
| `claim` | The Statement at the top of a picture |
| `caption` | Words read before the picture under them draws |
| `aside` | A grey line under a caption |
| `closing` | The line at the foot of a summary |
| `intro`, `name` | A Slide that introduces something by name |
| `bullets` | `[["Term", "what it means"]]` |

A Slide with `"close": true` sets many lines closer. A title too long for one line, or a cover with lines under its title,
pushes the rest down. A Slide holding columns of facts is set denser, its lines at the Aside size. Words between `*asterisks*`
in a source are emphasized.

## Pictures

| Block | What it holds |
|---|---|
| `spine` | `arrows` (`mosaic`, `cumulus`, `lightning`, `growth`, `resume`), `lit`, `names`, `becomes`, `alt`, by facet name |
| `turn` | One turn around the Galaxy Mosaic: `name`, `color`, `before`, `points`, `after` |
| `chain` | `[["Term", "meaning"]]`, each leading to the next. Bullets after it are what it gets us |
| `timeline` | `rows` of `title`, `steps` as `[label, units, color]`, `total` and `says`; `legend`, `note` |
| `search` | Panels of `find` (`grocery` or `hardware`), `heading`, `pile`, `bucket`, `sorting`, `work`, `total`, `says` |
| `weeks` | `each`, `unsolved` per week, `note`, `says`, and a `spark` Bucket with `name`, `added`, `holds` |
| `buckets` | A `spark` Bucket and `says`, then Buckets that fill (`into`, `route`, `add`) or empty (`drain`) |
| `figures` | Columns of `[heading, figure, text, color]`, the heading and color optional |
| `facts` | `[[heading, text, color]]`, one under another |
| `change` | `[heading, before, after, text]` |
| `numbered` | `[[number, name]]` in a grid |
| `source` | Where the Slide's facts come from, at its foot |
| `sources` | `[[name, citation]]`, every source |
| `legend` | `[[color, name]]` |
| `result` | `number`, `line`, `takeaway`, `color`. Two on a Slide are compared side by side |
| `alt` | What the picture shows, for a screen reader |

A `pile` is a letter an Issue: `g` grocery, `h` hardware, `o` other. `says` are captions read while that part draws.

## Placing

| Block | What it does |
|---|---|
| `{ "beat": block }` | Shows a line on the next click |
| `{ "columns": [[...], [...]] }` | Columns of Blocks, as many as are given |
| `{ "placed": [x, y], ... }` | Centers a Block on a point |

For `placed`, the origin is the center of the Slide, height runs from -1 at the bottom to 1 at the top, and width is in the
same units, so the sides are at -16/9 and 16/9.

## Beats

A Beat is one step on screen: a Slide's first state, then each click. Down goes to the next Beat. Up restarts the current Beat,
or goes to the previous one if pressed within 1 second of the Beat starting. Restarting a Slide's first Beat starts over
everything that moves on it. Endless loops never count as Beats.

## Layout and text

The canvas is 1280x720, locked to 16:9. These are the only sizes, all in Cormorant Garamond.

| Role | Style |
|---|---|
| Cover | 92 bold; the title on the cover |
| Title | 76 bold |
| Lead | 48 bold white |
| Statement | 40 bold white |
| Claim | 38 bold |
| Closing | 34 bold |
| Note | 30 grey |
| Caption | 30 |
| Takeaway | 30 bold, beside the result |
| Aside | 26 grey |
| Small | 24; bullets beside a picture, and what a chain's Terms mean |
| Detail | 18 grey; legends and names in a picture |
| Heading | 14 caps grey; over part of a picture |
| Label | 13 caps grey |
| Result | 84 colored number and a 26 grey line |
| Minor result | 56 colored number and a 22 grey line |

Every color, font, size, time and position is in [the template](../template/styles).

## Timing

- Text fades in over 0.8s and out over 0.6s.
- Reading time is the longer of 2.5s or 0.3s per word. Captions take turns by it.
- A caption comes before any motion. A search waits for its caption to be read, up to 4s.
- A bar wipes across or grows up as long as what it stands for.

## Color

| Color | Means |
|---|---|
| `green` | Growth |
| `red` | Failure |
| `orange` | Action |
| `blue` | Completion |
| `yellow` | Process |
| `purple` | Harvest |

The background is a night blue, text is `white` or `grey`, and `faint`, `muted` and `dim` are for what isn't in play.

## Rules

- Constant count: when items move, the number on screen stays the same.
- Squares sit on one grid, and a Bucket snaps to it.
- The spine's facets stay grey until mentioned, then light white.
- Every Bucket is shown before anything is routed into it.
- Steps always include the Flush: searching or Bucketing costs a step per Scat, plus one step for the Flush.
- Sparks are red, and turn yellow in a Bolt Bucket. Logical Flow calls these Lightning Issues and Goal Buckets.
- Rods, which Logical Flow calls Actions, are orange triangles pointing up.

## Content

- Text is Gaf's word for word, with only typos fixed.
- Terms are capitalized.
- Nothing invented: no captions, numbers or labels Gaf didn't give or approve.
- Alt and screen-reader text matches what's visible on screen.
