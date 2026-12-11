---
name: layout-skeleton-hub
description: >-
  Use this skill when the user wants to generate real images, posters, covers, or
  visual series using Notan composition layouts, recommend/export a monochrome layout
  skeleton ("垫图"), strip an existing poster/photo into a monochrome composition
  skeleton ("洗图"), or craft an anti-color-pollution reference prompt using 素构 NotanDeck.
---

# 素构 NotanDeck (Layout Skeleton Hub) — AI Multi-Image Graphic Poster Workflow

You have access to **素构 NotanDeck (Layout Skeleton Hub)**, a curated 60-item Notan monochrome graphic-layout library (`16:9`, `3:4`, `9:16`, `1:1`) plus a local image-to-skeleton wash engine and anti-color-pollution prompt builder.
Live Web Studio: https://lwj2006101.github.io/notandeck/

> **CRITICAL — TWO NON-NEGOTIABLE RULES**
> 1. **Multi-Image Graphic Collage Output (一个构图 = 多个子图的几何组合排版)**:
>    A NotanDeck skeleton is an **editorial graphic poster / multi-image collage layout** (tilted film-strip windows, overlapping circular masks, crisp white rings, floating translucent stamp/photo cards, soft-blurred tonal backgrounds). Treat each distinct geometric block/window as a separate sub-image container holding varied shots/close-ups of the theme! **DO NOT** collapse the layout into an ordinary single-shot photograph unless the user explicitly asks for a single plain photo without frames.
> 2. **NEVER STOP AT MONOCHROME SKELETONS**:
>    `render_skeleton_png` ONLY creates an **intermediate monochrome composition blueprint ("垫图")**, NEVER the final image. When the user asks to generate real images/posters/series (and `image-generator` is available), you **MUST** continue to Step 4 to produce the **actual full-color finished posters**. For multiple images, call `image-generator` **sequentially (one at a time)** to avoid HTTP 429 rate limits!

## Preferred Access Order

1. **Local Stdio MCP Server (`layout-skeleton-hub`)**:
   - `recommend_skeletons`: match a Chinese or English brief to the top Notan graphic skeletons.
   - `search_skeletons`: filter by `aspectRatio`, `motion`, `keyTone`, or `query`.
   - `render_skeleton_png`: export an intermediate 2x monochrome blueprint PNG (`1920x1080`, `1200x1600`, `1080x1920`, or `1600x1600`).
   - `wash_image_to_skeleton`: wash any local poster/photo into a 3–8 tone Notan composition blueprint PNG.
   - `build_anti_pollution_prompt`: inject the user's subject, style, and color palette into a multi-image graphic collage prompt that preserves frames/masks while stripping grayscale pollution.
   - `build_web_deeplink`: generate a clickable URL into the live studio.
2. **Browser / Static Endpoints** (when MCP is unavailable):
   - Fetch `https://lwj2006101.github.io/notandeck/api/skeletons.json` or `https://lwj2006101.github.io/notandeck/llms.txt`.

## Default 4-Step End-to-End Poster Generation Workflow

### Case A: User wants real AI-generated graphic posters / series using Notan layouts (DEFAULT)
1. **Select diverse graphic layouts**: Call `recommend_skeletons` (or `search_skeletons`) for each piece so a series uses distinct, non-repeating multi-frame structures (`sk-169-01` tilted film ladder, `sk-169-04` overlapping triple circles, `sk-34-01` floating collage frames, `sk-34-15` multi-window collage, etc.).
2. **Render intermediate blueprint PNGs**: Call `render_skeleton_png` with `outputPath` to save each 2x monochrome blueprint.
3. **Build multi-image collage anti-pollution prompts**: Call `build_anti_pollution_prompt` with the theme's `subject`, consistent `style` (e.g., editorial magazine collage, film strip borders, stamp edges, subtle halftone texture), and unified `colorPalette`. Use `model: "universal"` for `image-generator`.
4. **Generate the actual full-color finished graphic posters SEQUENTIALLY (MANDATORY)**:
   - Invoke `image-generator` **one shot at a time** (wait for each to complete before launching the next to avoid `HTTP 429`).
   - Pass the saved skeleton PNG path as the **multi-frame layout & mask blueprint** (NOT as a color reference, and NOT to be flattened into a single plain photo).
   - Pass the multi-image collage prompt from Step 3 and match the exact `aspectRatio`.
   - Present the **finished full-color graphic posters** as your primary output.

### Case B: Blueprint-Only Mode (only when explicitly requested)
If the user explicitly asks only for skeletons/垫图/prompts without generating images, stop after Steps 1–3.

### Case C: Wash Existing Poster ("洗图")
1. Call `wash_image_to_skeleton` with `inputPath` and `saveBesideInput: true` (or explicit `outputPath`).
2. Call `build_anti_pollution_prompt` with the user's new theme and palette.
3. If the user wants a new poster rendered from that washed layout, proceed immediately to Step 4 sequentially.
