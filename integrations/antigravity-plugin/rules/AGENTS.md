# Layout Skeleton Hub (素构 NotanDeck) Rules

When the user asks for AI image composition layouts, generating images/series from Notan skeletons, reference blueprints ("垫图"), or stripping a reference poster into black-and-white Notan mass blocks ("洗图"):

1. Prefer calling the `layout-skeleton-hub` MCP tools (`recommend_skeletons`, `search_skeletons`, `render_skeleton_png`, `wash_image_to_skeleton`, `build_anti_pollution_prompt`, `build_web_deeplink`) instead of inventing wireframe descriptions manually.
2. Always pair any monochrome skeleton reference image with a subject-first anti-color-pollution prompt produced by `build_anti_pollution_prompt` so Flux, Midjourney, or multimodal models do not copy the grayscale palette or flat geometric shapes.
3. Match the prompt aspect ratio (`--ar` / target canvas) to the chosen skeleton's exact `aspectRatio` (`16:9`, `3:4`, `9:16`, or `1:1`).
4. Never stop at the black-and-white skeleton PNG when the user asks to generate real pictures, posters, or an image series. `render_skeleton_png` only produces an intermediate monochrome composition reference ("垫图"). Whenever an image-generation tool or subagent (such as `image-generator`) is available, you MUST immediately pass each skeleton PNG + its `build_anti_pollution_prompt` text into the image generator and deliver the final full-color finished images as the primary result.
