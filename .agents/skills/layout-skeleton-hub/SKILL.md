---
name: layout-skeleton-hub
description: >-
  Use this skill when the user wants to find, recommend, preview, adjust, or export
  a Notan monochrome layout skeleton for AI image generation (Flux, Midjourney,
  GPT-4o, Gemini, Seedream) or graphic design, convert an existing poster/photo into
  a monochrome composition skeleton ("wash image"), or craft an anti-color-pollution
  reference prompt using Layout Skeleton Hub.
---

# 素构 NotanDeck (Layout Skeleton Hub) — AI Composition Workflow

You have access to **素构 NotanDeck (Layout Skeleton Hub)**, a curated 60-item Notan monochrome composition library (`16:9`, `3:4`, `9:16`, `1:1`) plus a local image-to-skeleton wash engine and anti-color-pollution prompt builder.
Live Web Studio: https://lwj2006101.github.io/notandeck/

## Preferred Access Order

1. **Local Stdio MCP Server (`layout-skeleton-hub`)** — fastest and works offline without opening a browser:
   - `recommend_skeletons`: match a Chinese or English scene brief to the top Notan skeletons.
   - `search_skeletons`: filter by `aspectRatio`, `motion`, `keyTone` (`high-key` / `low-key` / `mid-key`), or `query`.
   - `render_skeleton_png`: export a clean 2x watermark-free PNG (`1920x1080`, `1200x1600`, `1080x1920`, or `1600x1600`) with optional `flipX`, `flipY`, `invert`, `blur`, and `contrast` overrides.
   - `wash_image_to_skeleton`: wash any local poster, illustration, or photo into a 3–8 tone Notan composition skeleton PNG.
   - `build_anti_pollution_prompt`: inject the user's subject, style, and color palette into a model-specific anti-color-pollution prompt (`flux`, `midjourney`, or `universal`).
   - `build_web_deeplink`: generate a clickable URL that opens the live web studio directly on the tweaked skeleton.
2. **Browser / Static Endpoints** (when MCP is unavailable or the user asks to inspect interactively):
   - Fetch `https://lwj2006101.github.io/notandeck/api/skeletons.json` or `https://lwj2006101.github.io/notandeck/llms.txt`.
   - Call `window.__LAYOUT_SKELETON_HUB__` in browser context or open deep-links like `https://lwj2006101.github.io/notandeck/?skeleton=sk-34-02&invert=1&blur=28&model=flux`.

## Standard 3-Step Workflow

### Case A: User wants a composition skeleton for AI image generation
1. Call `recommend_skeletons` with the user's `brief` (and explicit `aspectRatio` / `motion` if stated).
2. Present the top 1–3 matches concisely with their `code`, `aspectRatio`, `motionLabel`, and why the Notan balance fits.
3. Call `render_skeleton_png` for the best match (passing `outputPath` if the user wants a file saved locally) AND call `build_anti_pollution_prompt` with the user's `subject`, `style`, and `colorPalette` so they get both the reference image and an immediately usable prompt.
4. Optionally include the clickable `deepLink` from the tool response so the user can fine-tune blur/contrast/flip in the web UI.

### Case B: User provides a reference image to strip text/color ("洗图")
1. Call `wash_image_to_skeleton` with `inputPath` and `saveBesideInput: true` (or explicit `outputPath`).
   - Heavy text or noisy textures? Increase `detailErase` to `18–26` and lower `toneLevels` to `4`.
   - Dramatic silhouette? Set `toneLevels: 3` and `contrast: 1.7–1.9`.
   - Soft painterly depth? Set `toneLevels: 6` and `edgeSoften: 8–12`.
2. Call `build_anti_pollution_prompt` with `customAspectRatio` matching the image orientation and the user's desired new subject/palette.

## Guardrails

- **Never omit the anti-color-pollution clause**: without explicit instructions to ignore grayscale colors and flat geometric shapes, Flux and Midjourney will desaturate or flatten the generated output.
- **Check exact aspect ratios**: match `--ar` (Midjourney) and target resolution to the skeleton's `aspectRatio`.
- For full motion taxonomy and parameter tuning tips, see [the composition playbook](./references/composition-playbook.md).
