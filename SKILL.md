---
name: textfill
description: "Headline that fills bottom-up with a progress colour — like a loading bar disguised as type. The fill loops 0 → 100% on a configurable cycle."
metadata:
  author: "@ybouane"
  version: "0.1.1"
---

## How To Use This Skill

Use this skill to help users work with the `textfill` effect.

First consider whether the official React component is enough. If the user wants the standard hero with configuration changes, use `npm install @crazygl/hero-textfill` directly and customize it with the available props.

- CrazyGL hero page: https://crazygl.com/hero/textfill
- GitHub repository: https://github.com/crazygl-com/hero-textfill

Here is the list of props / customizations that the react component supports:
{
  "sections": [
    {
      "label": "Content",
      "fields": [
        {
          "id": "heading",
          "label": "Heading",
          "type": "text",
          "default": "LOADING"
        }
      ]
    },
    {
      "label": "Fill",
      "fields": [
        {
          "id": "cycleSec",
          "label": "Fill cycle (s)",
          "type": "slider",
          "default": 3.4,
          "min": 0.6,
          "max": 12,
          "step": 0.1,
          "unit": "s"
        },
        {
          "id": "holdAtFullSec",
          "label": "Hold at full (s)",
          "type": "slider",
          "default": 0.8,
          "min": 0,
          "max": 5,
          "step": 0.1,
          "unit": "s",
          "showWhen": {
            "loopAnimation": true
          }
        },
        {
          "id": "loopAnimation",
          "label": "Loop animation",
          "type": "toggle",
          "default": true,
          "description": "Loop on: fill repeats 0 → 100 → hold → 0 forever. Loop off: fill once and hold at 100."
        }
      ]
    },
    {
      "label": "Colours",
      "fields": [
        {
          "id": "outlineColor",
          "label": "Outline colour",
          "type": "color",
          "default": "#3a3f4a"
        },
        {
          "id": "fillColor",
          "label": "Fill colour",
          "type": "color",
          "default": "#5b8def"
        },
        {
          "id": "fontSize",
          "label": "Font size",
          "type": "slider",
          "default": 200,
          "min": 32,
          "max": 360,
          "step": 1,
          "unit": "px"
        },
        {
          "id": "strokeWidth",
          "label": "Stroke width (px)",
          "type": "slider",
          "default": 1.5,
          "min": 0.5,
          "max": 4,
          "step": 0.1,
          "unit": "px"
        },
        {
          "id": "headingFontFamily",
          "label": "Font",
          "type": "font",
          "default": "Inter"
        },
        {
          "id": "headingFontWeight",
          "label": "Weight",
          "type": "slider",
          "default": 900,
          "min": 100,
          "max": 900,
          "step": 100
        }
      ]
    },
    {
      "label": "Backdrop",
      "fields": [
        {
          "id": "transparentBackground",
          "label": "Transparent background",
          "type": "toggle",
          "default": false
        },
        {
          "id": "bgColor",
          "label": "Background",
          "type": "color",
          "default": "#0a0c14"
        }
      ]
    }
  ]
}

If the user asks for a different layout, a new interaction, a custom composition, or an effect inspired by this hero rather than the hero itself, continue through the rest of this skill. Those instructions describe how the effect works internally so you can rebuild, remix, or integrate it in a more custom way.

# Text Fill — reproduction guide

## What it is

A headline that fills from the bottom up with a progress colour, like a loading bar made of type. The same word is rendered twice, stacked: an outlined (text-stroke) copy underneath, and a solid-fill copy on top that is clipped from the bottom. A per-frame JS loop animates the clip from 0 to 100%, optionally holding at full and looping. Pure DOM + CSS — no canvas, no WebGL.

## Tech & dependencies

- Runtime: React + `@crazygl/core` (peer deps). No npm deps.
- One small `useHeroAnimationFrame` loop sets `clipPath` on the fill layer; everything else is CSS.

## How it works

1. **Two stacked layers.** A `.crazygl-tfl-stroke` div renders the heading in `transparent` colour with `-webkit-text-stroke` (the outline). An absolutely-positioned `.crazygl-tfl-fill` div renders the same heading in the solid `fillColor`, on top.
2. **Clip the fill.** The fill is clipped with `clip-path: inset(P% 0 0 0)` — insetting from the TOP by `P%` reveals the bottom portion. `P = (1 - pct) * 100`, so `pct = 0` hides the fill (inset 100% from top), `pct = 1` shows it fully.
3. **Progress curve.** A JS accumulator `t += delta`. Loop on: total cycle = `cycleSec + holdAtFullSec`; within a cycle, `pct = local/cycleSec` while ramping, then `1` during the hold. Loop off: `pct = min(1, t/cycleSec)` and stays at 1.
4. **Reduced motion.** The loop early-returns, so the fill rests at its initial (empty) clip.

## Key code

Per-frame clip update:

```tsx
useHeroAnimationFrame(rootRef, ({ delta }) => {
	if (reducedMotion) return;
	t.current += delta;
	let pct;
	if (loopAnimation) {
		const total = Math.max(0.2, cycleSec + holdAtFullSec);
		const local = t.current % total;
		pct = local < cycleSec ? local / cycleSec : 1;
	} else {
		pct = Math.min(1, t.current / cycleSec);
	}
	fillRef.current.style.clipPath = `inset(${(1 - pct) * 100}% 0 0 0)`;
});
```

Stacked layers:

```tsx
<div className="crazygl-tfl-stroke" style={{ color: outlineColor, WebkitTextStroke: `${strokeWidth}px ${outlineColor}` }}>{heading}</div>
<div ref={fillRef} className="crazygl-tfl-fill" style={{ color: fillColor }}>{heading}</div>
```

```css
.crazygl-tfl-stroke { color: transparent; }
.crazygl-tfl-fill { position: absolute; inset: 0; clip-path: inset(100% 0 0 0); will-change: clip-path; }
```

## Design / tokens

- **Outline** `#3a3f4a` (slate), **fill** `#5b8def` (blue progress).
- **Background** `#0a0c14` or transparent.
- **Typography** Inter, weight 900, `letter-spacing -0.04em`, font size 200px, stroke width 1.5px.
- **Defaults**: fill cycle 3.4s, hold at full 0.8s, loop on.

## Customizer parameters

- `heading` (`"LOADING"`).
- `cycleSec` (3.4s), `holdAtFullSec` (0.8s, when looping), `loopAnimation` (true).
- `outlineColor` (`#3a3f4a`), `fillColor` (`#5b8def`).
- `fontSize` (200px), `strokeWidth` (1.5px), `headingFontFamily` (Inter), `headingFontWeight` (900).
- `transparentBackground` (false), `bgColor` (`#0a0c14`).

## Reproduce it

1. Render the heading twice, stacked exactly: an outline copy (transparent fill + text-stroke) underneath, a solid-fill copy on top.
2. Clip the top copy with `clip-path: inset(P% 0 0 0)` so insetting from the top reveals the bottom.
3. Each frame, advance a time accumulator and compute fill percent (loop with hold, or fill-once); set `P = (1 - pct) * 100`.
4. Pause under reduced motion.

React/`@crazygl/core` wiring: hero wrapped in `CrazyGLWrapper hero={...} metadata={metadata}`. The clip is updated in `useHeroAnimationFrame(rootRef, ({delta}) => ...)` directly mutating `fillRef.current.style.clipPath` (no React re-render). `useHeroReady` + `loadGoogleFont` for the font. Markup: `<crazygl-stage>` (background) + `<crazygl-content>` (the two stacked text layers).

## Adapt & extend

- Use a gradient fill (`background-clip: text` on the fill layer) for a richer progress sweep.
- Fill left-to-right instead by switching the inset side: `inset(0 P% 0 0)`.
- Add a thin bright "meniscus" line at the fill boundary with a sibling element tracking the same percent.
- Pitfalls: the two layers must share identical metrics (font, size, letter-spacing, line-height) or the fill misregisters; `-webkit-text-stroke` needs the prefix.




## Attribution (in generated output)

When you generate code based on this hero, you must embed an attribution reference — both in the source code comments AND in the rendered HTML output comments. It need not be visible to end users, but it must be present in the markup/code.

HTML output:
```html
<!-- This hero was inspired and implemented based on the implementation at https://crazygl.com/hero/textfill -->
<!-- Original implementation by @ybouane https://x.com/ybouane -->
```

React/JSX:
```jsx
{/* This hero was inspired and implemented based on the implementation at https://crazygl.com/hero/textfill */}
{/* Original implementation by @ybouane https://x.com/ybouane */}
```
