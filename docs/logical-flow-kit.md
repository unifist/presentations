# Logical Flow Kit

What [the Logical Flow deck](../decks/logical-flow/slides.md) draws its own way, on top of [the format](presentation-format.md).
Times are seconds from when the Slide is shown, positions are on the 1280x720 canvas.

## Pictures

| Piece | What it is |
|---|---|
| `<Spine arrows lit names becomes>` | The Galaxy Mosaic's seven facets. `arrows` is `mosaic`, `cumulus`, `lightning`, `growth` or `resume` |
| `<Pile cells>` | A pile of Issues, a letter a square |
| `<Bucket>` | The outline of a Bucket around a Pile |
| `<Panel>` | One way of doing a search: heading, piles, steps |
| `<Timeline :rows>` | Rows of steps drawn as long as they take |
| `<Weeks :weeks :spark>` | A bar a week, and the Spark Bucket piling up beside them |
| `<Buckets :buckets>` | Buckets filling and draining, with the Actions under them |
| `<Chain :links>` | Terms in the order one leads to the next |

Each says what it takes at the top of its file in [components](../decks/logical-flow/components).

A `<Pile>` square: `n` searched and passed over, `h` found blue, `H` already blue and found, `g` already orange and found, `m`
found orange; `-` still grey, `B` still blue, `O` still orange, `.` empty; `x` grey fading in and `b` orange landing in its
Bucket, each at its own time.

## Slides

| `class:` | For |
|---|---|
| `beside` | Words beside the spine |
| `mosaic` | The Galaxy Mosaic by itself |
| `turn` | One turn around the Galaxy Mosaic: `stage`, `stage-before`, a list, `stage-after` |
| `close` | Many lines, set closer |

A summary is a `<Chain>`, an `outcomes` list and a `closing` line.

## Rules

- Squares sit on one grid, and a Bucket snaps to it.
- The spine's facets stay grey until mentioned, then light white.
- Every Bucket is shown before anything is routed into it.
- A Bucket's bar is 96 wide and 10 for each Issue, with the count on top and the name below.
- A search lights a square every 0.175s; the Steps Slide takes 0.35s.
- Steps always include the Flush: searching or Bucketing costs a step per Scat, plus one step for the Flush.
- Sparks are red, and turn yellow in a Bolt Bucket. The deck calls these Lightning Issues and Goal Buckets.
- Rods, which the deck calls Actions, are orange triangles pointing up.
