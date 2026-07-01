<sub>*Hero made by [@ybouane](https://x.com/ybouane).*</sub>
<p align="center">
  <img src="https://crazygl.com/heroes/hero-textfill/banner-full.png" alt="Text Fill" width="640">
</p>

# @crazygl/hero-textfill

Headline that fills bottom-up with a progress colour — like a loading bar disguised as type. The fill loops 0 → 100% on a configurable cycle.

## Demo
[Text Fill](https://crazygl.com/hero/textfill)

## Install

```bash
npm install @crazygl/hero-textfill
```

## Usage

```tsx
import TextFill from '@crazygl/hero-textfill';

export default function Hero() {
	return (
		<TextFill
			heading="LOADING"
			cycleSec={3.4}
			fillColor="#5b8def"
		/>
	);
}
```

## Customise

- **Content** — `heading`.
- **Fill** — `cycleSec` (fill duration), `holdAtFullSec`, `loopAnimation` (loop forever vs fill once and hold).
- **Colours** — `outlineColor`, `fillColor`, plus `fontSize`, `strokeWidth`, `headingFontFamily`, `headingFontWeight`.
- **Backdrop** — `transparentBackground` or a solid `bgColor`.

## Best for

- Loading / progress-themed headlines and splash screens.
- Launch and coming-soon pages wanting a kinetic outlined wordmark.
- Bold, sporty or technical brand headers.



This hero is part of [CrazyGL](https://crazygl.com), a collection of production-ready WebGL, canvas, 3D, and typography effects. Every CrazyGL hero ships with an agent-ready `SKILL.md` file that helps developers and coding agents adapt the effect into custom landing pages and interactive experiences.
