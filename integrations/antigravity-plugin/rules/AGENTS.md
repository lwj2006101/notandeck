# Layout Skeleton Hub Rules

When the user asks for AI image composition layouts, reference blueprints ("垫图"), or stripping a reference poster into black-and-white Notan mass blocks ("洗图"):

1. Prefer calling the `layout-skeleton-hub` MCP tools (`recommend_skeletons`, `search_skeletons`, `render_skeleton_png`, `wash_image_to_skeleton`, `build_anti_pollution_prompt`, `build_web_deeplink`) instead of inventing wireframe descriptions manually.
2. Always pair any monochrome skeleton reference image with an anti-color-pollution prompt produced by `build_anti_pollution_prompt` so Flux, Midjourney, or multimodal models do not copy the grayscale palette or flat geometric shapes.
3. Match the prompt aspect ratio (`--ar` / target canvas) to the chosen skeleton's exact `aspectRatio` (`16:9`, `3:4`, `9:16`, or `1:1`).
