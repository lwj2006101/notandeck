# Notan Composition Playbook & Parameter Guide

## 1. Aspect Ratios & Canonical 2x Export Sizes

| Ratio | Base ViewBox | 2x PNG Export | Primary Use Cases |
| :--- | :--- | :--- | :--- |
| `16:9` | `960 × 540` | `1920 × 1080` | Video covers, Bilibili/YouTube thumbnails, hero banners, widescreen film keyframes |
| `3:4` | `600 × 800` | `1200 × 1600` | Xiaohongshu (小红书) covers, fashion editorials, exhibition posters |
| `9:16` | `540 × 960` | `1080 × 1920` | Vertical movie posters, mobile wallpapers, key visuals (KV), short-video covers |
| `1:1` | `800 × 800` | `1600 × 1600` | Vinyl/music album sleeves, square lookbooks, product showcases |

## 2. Five Compositional Motions (`motion`)

- **`diagonal-slice` (斜切穿插)**: High-tension diagonal bands or wedges slicing across figure-ground boundaries. Best for cyberpunk, action, sports, bold editorial posters.
- **`center-focus` (中心聚焦)**: Strong central focal anchor framed by dark curtains, arches, concentric rings, or crosshairs. Best for luxury product shots, perfume/cosmetics, ritualistic character portraits, album icons.
- **`golden-ratio` (黄金分割)**: Asymmetric `0.382 / 0.618` focal mass balanced against generous negative space for typography. Best for minimalist architecture, zen/oriental aesthetics, clean commercial banners.
- **`diagonal-axis` (对角线)**: Directional kinetic flow along a corner-to-corner axis (light shafts, ascending stairs, swept wings). Best for dynamic movement, dramatic indoor lighting, sci-fi speed.
- **`layered-collage` (叠层拼贴)**: Overlapping photo frames, film strips, tilted cards, or zine sleeves with multi-plane depth. Best for multi-subject storytelling, lookbooks, vlogs, retro contact sheets.

## 3. Tuning Parameters (`render_skeleton_png`)

- `invert: true`: Flips high-key (bright paper) skeletons into low-key (dark noir) skeletons or vice versa—use this when the composition geometry is perfect but the lighting mood needs to reverse.
- `flipX: true`: Mirrors left-anchored compositions to right-anchored (e.g., making room for text on the opposite side).
- `blur` (`0–48`, default `20–32`): Controls background atmospheric `feGaussianBlur stdDeviation` while keeping foreground silhouettes razor-sharp. Raise to `34–42` for dreamy bokeh/mist; lower to `6–12` for crisp graphic art.
- `contrast` (`0.5–2.0`, default `1.0`): Raise to `1.4–1.8` to sharpen value separation for Flux Control/Reference; lower to `0.7–0.85` for softer tonal transitions.
