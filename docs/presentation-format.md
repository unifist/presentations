# Presentation Format

The standard for every Unifist Unum Presentation. Same is same: anything built twice is generated, never built by hand.

A Presentation has Slides. Slides have Blocks: text like titles and bullets, or animations.

## Files

A deck is [Slidev](https://sli.dev) Markdown in `decks/<name>/slides.md`, with Vue components where Markdown isn't enough. It names
the theme and its title at the top:

```md
---
theme: ../../theme
title: Sample Deck
---
```

Everything decks share is in the theme, `theme/`. [The sample deck](../decks/sample/slides.md) shows each thing below.

## Slides

`---` starts the next Slide. A Slide's kind is its Slidev layout, named with `layout:`. The first Slide is the cover, and every
Slide after it is labeled with the deck's title. `cover`, `default` and `two-cols` are the layouts placed so far.

## Beats

A Beat is one step on screen: a Slide's first state, then each click. Blocks show all at once, or one at a time with `<v-click>`.

Down goes to the next Beat. Up restarts the current Beat, or goes to the previous one if pressed within 1 second of the Beat
starting. Every other key does what it does in Slidev.

Endless loops never count as Beats.

## Layout

The canvas is 1280x720, locked to 16:9.

| Position | From the top or left |
|---|---|
| Left margin | 80 |
| Label | 56 down |
| Title | 84 down |
| Caption | 186 down |
| Body | 200 down, 1080 wide |
| Cover title | 200 down, 560 wide |
| Result | 610 down |

Blocks flow down from the top left, 22 apart. A Slide names its layout and Blocks name the slot they fill:

```md
---
layout: two-cols
---

# Slots

On the left.

::right::

On the right.
```

A Block can also be centered on a point. The origin is the center of the Slide, height runs from -1 at the bottom to 1 at the top,
and width is in the same units, so the sides are at -16/9 and 16/9:

```md
<At :x="1.4" :y="-0.6">

<div class="note">Right and below</div>

</At>
```

## Text

These are the only sizes.

| Role | Style |
|---|---|
| Cover | 92 bold; the title on the cover |
| Title | 76 bold |
| Lead | 48 bold white |
| Statement | 40 bold white |
| Note | 30 grey |
| Caption | 30, at its position; explains the Slide before anything moves |
| Label | 14 caps grey |
| Result | 84 colored number and a 26 grey line, at its position |
| Takeaway | 30 bold, beside the result |

Lines of text alternate white and grey, and plain Markdown does it: the first line of a slot is the Lead, every second line is a
Note, and the rest are Statements. Bullets use the Note size. To name a role outright, give it as the class:

```md
<p class="caption">Explaining the Slide before anything moves.</p>

<div class="result"><strong class="green">12</strong><span>what it counts</span><span class="takeaway">What it means</span></div>
```

## Timing

- Text fades in over 0.8s and out over 0.6s.
- Small elements, marked `class="small"`, fade over 0.4s.
- Reading time is the longer of 2.5s or 0.3s per word.

## Color

The class is the color's name.

| Color | Means |
|---|---|
| `green` | Growth |
| `red` | Failure |
| `orange` | Action |
| `blue` | Completion |
| `yellow` | Process |
| `purple` | Harvest |

Every color, font, size, time and position is in [tokens.css](../theme/styles/tokens.css). The colors and font there are
placeholders until [the style is made](https://github.com/unifist/presentations/issues/2).

## Behavior

- **Explain before doing:** a caption comes before any motion.
- **Constant count:** when items move, the number on screen stays the same.

## Content

- Text is Gaf's word for word, with only typos fixed.
- Terms are capitalized.
- Nothing invented: no captions, numbers or labels Gaf didn't give or approve.
- Alt and screen-reader text matches what's visible on screen.
