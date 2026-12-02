# Glowwww Sans

**A heavy geometric sans cut from the Glowwww wordmark.** Flat terminals, sharp w's, and an `o` that can become the orb.

![Glowwww Sans specimen](preview.png)

Glowwww Sans is a five-weight display and UI family made for [Glowwww](https://glowwww.com), with a small party trick: type `glowwww` and the first `o` turns into the orb. It ships as OTF, TTF and WOFF2.

## What's inside

| Format | Best for | Path |
| --- | --- | --- |
| OTF | Installing on your computer, design tools | [`fonts/otf/`](fonts/otf) |
| TTF | Installing anywhere | [`fonts/ttf/`](fonts/ttf) |
| WOFF2 | The web | [`fonts/woff2/`](fonts/woff2) |

Five weights:

| Weight | Name |
| --- | --- |
| 400 | Regular |
| 500 | Medium |
| 700 | Bold |
| 800 | ExtraBold |
| 900 | Black |

Open [`specimen.html`](specimen.html) in a browser for the full type specimen. It is self-contained, with the fonts embedded.

## The orb

| Feature | What it does | How to use it |
| --- | --- | --- |
| `rlig` | Typing `glowwww` swaps the first `o` for the orb automatically. On by default. | Just type `glowwww` |
| `ss01` | Turns every lowercase `o` into the mono orb, and every uppercase `O` into the cap orb. | `font-feature-settings: "ss01"` |
| `ss02` | Turns every `o` into the red-ring colour orb. Needs a COLR-capable app or browser. | `font-feature-settings: "ss02"` |
| `U+E000` | The colour orb as a standalone glyph. | Insert the character directly |

Turn the automatic orb off with:

```css
font-feature-settings: "rlig" 0;
```

## Install on your computer

1. Download this repo (or just the [`fonts/ttf/`](fonts/ttf) folder).
2. Install the weights you want:
   - **Windows:** select the `.ttf` or `.otf` files, right-click, then **Install**.
   - **macOS:** double-click the files and choose **Install Font** in Font Book.
3. Pick **Glowwww Sans** in your design or writing app.

## Use on the web

The quickest route is [`web/glowwww-type.css`](web/glowwww-type.css). It expects the `fonts/woff2` folder to sit next to `web/`, which is how this repo is laid out.

```html
<link rel="stylesheet" href="web/glowwww-type.css">

<h1 class="gw-display">glowwww</h1>
<p class="gw-body">A heavy geometric sans cut from the wordmark.</p>
```

Or wire up the fonts yourself:

```css
@font-face {
  font-family: "Glowwww Sans";
  font-weight: 400;
  font-display: swap;
  src: url("fonts/woff2/GlowwwwSans-Regular.woff2") format("woff2");
}
@font-face {
  font-family: "Glowwww Sans";
  font-weight: 500;
  font-display: swap;
  src: url("fonts/woff2/GlowwwwSans-Medium.woff2") format("woff2");
}
@font-face {
  font-family: "Glowwww Sans";
  font-weight: 700;
  font-display: swap;
  src: url("fonts/woff2/GlowwwwSans-Bold.woff2") format("woff2");
}
@font-face {
  font-family: "Glowwww Sans";
  font-weight: 800;
  font-display: swap;
  src: url("fonts/woff2/GlowwwwSans-ExtraBold.woff2") format("woff2");
}
@font-face {
  font-family: "Glowwww Sans";
  font-weight: 900;
  font-display: swap;
  src: url("fonts/woff2/GlowwwwSans-Black.woff2") format("woff2");
}
```

A Tailwind config snippet lives in [`web/tailwind.snippet.js`](web/tailwind.snippet.js).

## Character set

Latin `A-Z` and `a-z`, digits `0-9`, common punctuation, and symbols including `$`.

Not included yet: accented letters and Devanagari. Text using them falls back to the next font in your stack.

## License

Released under the [SIL Open Font License 1.1](LICENSE), with **"Glowwww Sans"** as a Reserved Font Name.

You can use it in personal and commercial work, embed it in apps and websites, modify it, and redistribute it. You cannot sell the font by itself, and modified versions cannot use the reserved name. See [`LICENSE`](LICENSE) for the full text.

## Version

1.0
