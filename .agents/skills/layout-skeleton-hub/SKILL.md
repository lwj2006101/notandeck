---
name: layout-skeleton-hub
description: >-
  Use this skill when the user wants to generate real images, posters, covers, or
  visual series using Notan composition layouts, recommend/export a monochrome layout
  skeleton ("垫图"), strip an existing poster/photo into a monochrome composition
  skeleton ("洗图"), or craft an anti-color-pollution reference prompt using 素构 NotanDeck.
---

# 素构 NotanDeck (Layout Skeleton Hub) — AI Composition & Image Generation Workflow

You have access to **素构 NotanDeck (Layout Skeleton Hub)**, a curated 60-item Notan monochrome composition library (`16:9`, `3:4`, `9:16`, `1:1`) plus a local image-to-skeleton wash engine and anti-color-pollution prompt builder.
Live Web Studio: https://lwj2006101.github.io/notandeck/

> **CRITICAL — DO NOT STOP AT MONOCHROME SKELETONS!**
> `render_skeleton_png` ONLY creates an **intermediate monochrome composition blueprint ("垫图")**, NEVER the final image.
> Whenever the user asks to **generate real images, photos, posters, or a series** using these layouts (and an image-generation tool or subagent such as `image-generator` is available), **DO NOT STOP** after exporting skeletons and prompts!
> You **MUST** automatically continue to **Step 4**: pass each rendered skeleton PNG path + its `build_anti_pollution_prompt` output into your image-generation tool/subagent to render and deliver the **actual full-color finished images**.
> Stopping after Step 3 is ONLY permitted if the user explicitly says "只要构图骨架 / 只要垫图和提示词 / 不需要生图", OR if the current environment has zero image-generation capability.

## Preferred Access Order

1. **Local Stdio MCP Server (`layout-skeleton-hub`)** — fastest and works offline without opening a browser:
   - `recommend_skeletons`: match a Chinese or English scene brief to the top Notan skeletons.
   - `search_skeletons`: filter by `aspectRatio`, `motion`, `keyTone` (`high-key` / `low-key` / `mid-key`), or `query`.
   - `render_skeleton_png`: export an intermediate 2x monochrome blueprint PNG (`1920x1080`, `1200x1600`, `1080x1920`, or `1600x1600`) with optional `flipX`, `flipY`, `invert`, `blur`, and `contrast` overrides.
   - `wash_image_to_skeleton`: wash any local poster, illustration, or photo into a 3–8 tone Notan composition skeleton PNG.
   - `build_anti_pollution_prompt`: inject the user's subject, style, and color palette into a subject-first, full-color-first anti-pollution prompt (`flux`, `midjourney`, or `universal`).
   - `build_web_deeplink`: generate a clickable URL that opens the live web studio directly on the tweaked skeleton.
2. **Browser / Static Endpoints** (when MCP is unavailable or the user asks to inspect interactively):
   - Fetch `https://lwj2006101.github.io/notandeck/api/skeletons.json` or `https://lwj2006101.github.io/notandeck/llms.txt`.
   - Call `window.__LAYOUT_SKELETON_HUB__` in browser context or open deep-links like `https://lwj2006101.github.io/notandeck/?skeleton=sk-34-02&invert=1&blur=28&model=flux`.

## Default 4-Step End-to-End Image Generation Workflow

### Case A: User wants real AI-generated image(s) or a series using Notan layouts (DEFAULT)
1. **Select diverse layouts**: Call `recommend_skeletons` (or `search_skeletons`) for each shot so a multi-image series uses distinct, non-repeating skeletons (`motion` variety) matching the target aspect ratio(s).
2. **Render intermediate blueprint PNGs**: Call `render_skeleton_png` with `outputPath` (e.g. `./output/<project>/skeletons/01.png`) to save each 2x monochrome blueprint to disk.
3. **Build subject-first anti-pollution prompts**: Call `build_anti_pollution_prompt` with the shot's `subject`, consistent series `style`, and shared `colorPalette` (use `model: "universal"` for multimodal generators / `image-generator`, or `"flux"` / `"midjourney"` when targeting those).
4. **Generate the actual full-color finished images (MANDATORY)**:
   - For each shot, immediately invoke your image-generation tool or subagent (e.g. `invoke_subagent` with `TypeName: "image-generator"`).
   - Provide the saved skeleton PNG path as the **composition/luminance layout reference ONLY** (never pass it as a color palette reference).
   - Pass the subject-first anti-pollution prompt from Step 3 and enforce the exact target `aspectRatio` (`3:4`, `16:9`, `9:16`, or `1:1`).
   - For a series, keep the same photography/illustration medium, lighting mood, and unified color palette across every shot.
   - Present the **finished full-color images** as your primary output, with the skeleton codes & `build_web_deeplink` URLs as compact reference notes.

### Case B: Blueprint-Only Mode (only when explicitly requested)
If the user explicitly asks only for layout skeletons, 垫图, or prompts (e.g. "只要垫图和提示词，我自己去 Midjourney 跑"):
- Complete Steps 1–3, deliver the saved blueprint PNGs, copyable prompts, and `build_web_deeplink` URLs.

### Case C: User provides a reference image to strip text/color ("洗图")
1. Call `wash_image_to_skeleton` with `inputPath` and `saveBesideInput: true` (or explicit `outputPath`).
   - Heavy text or noisy textures? Increase `detailErase` to `18–26` and lower `toneLevels` to `4`.
   - Dramatic silhouette? Set `toneLevels: 3` and `contrast: 1.7–1.9`.
   - Soft painterly depth? Set `toneLevels: 6` and `edgeSoften: 8–12`.
2. Call `build_anti_pollution_prompt` with `customAspectRatio` matching the image orientation and the user's desired new subject/palette.
3. If the user wants a new full-color image generated from that washed layout, proceed immediately to Step 4 using the washed PNG + prompt!

## Guardrails

- **Never deliver monochrome skeletons as the final answer when the user asked for real pictures/series.**
- **Never omit the anti-color-pollution clause**: without explicit instructions to ignore grayscale colors and flat geometric blocks, image models will desaturate or flatten the generated output.
- **Match exact aspect ratios**: align `--ar` (Midjourney) and generator aspect ratio to the chosen skeleton's `aspectRatio`.
- For full motion taxonomy and parameter tuning tips, see [the composition playbook](./references/composition-playbook.md).
