import { copyFile, mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const tmpBundlePath = path.join(rootDir, '.tmp-catalog-bundle.mjs')
const PUBLIC_SITE_URL = 'https://lwj2006101.github.io/notandeck'

async function main() {
  // Bundle src/data/skeletons.ts + recommender helper via esbuild for clean Node evaluation
  await build({
    entryPoints: [path.join(rootDir, 'src/utils/recommender.ts')],
    bundle: true,
    platform: 'node',
    format: 'esm',
    outfile: tmpBundlePath,
  })

  const mod = await import(`file://${tmpBundlePath.replace(/\\/g, '/')}?t=${Date.now()}`)
  const dataModPath = path.join(rootDir, '.tmp-data-bundle.mjs')
  await build({
    entryPoints: [path.join(rootDir, 'src/data/skeletons.ts')],
    bundle: true,
    platform: 'node',
    format: 'esm',
    outfile: dataModPath,
  })
  const dataMod = await import(`file://${dataModPath.replace(/\\/g, '/')}?t=${Date.now()}`)

  const skeletons = dataMod.SKELETONS
  const ASPECT_RATIO_META = dataMod.ASPECT_RATIO_META
  const MOTION_META = dataMod.MOTION_META
  const getSkeletonKeyTone = mod.getSkeletonKeyTone
  const buildDeepLinkUrl = mod.buildDeepLinkUrl

  // Compute balanced matrix stats
  const byAspectRatio = {}
  const byMotion = {}
  const matrix = {}

  for (const s of skeletons) {
    byAspectRatio[s.aspectRatio] = (byAspectRatio[s.aspectRatio] || 0) + 1
    byMotion[s.motion] = (byMotion[s.motion] || 0) + 1
    const key = `${s.aspectRatio}|${s.motion}`
    matrix[key] = (matrix[key] || 0) + 1
  }

  const catalogJson = {
    name: '素构 NotanDeck (Layout Skeleton Hub)',
    version: '2.0.0',
    siteUrl: PUBLIC_SITE_URL,
    description:
      'Pure client-side Notan monochrome composition skeleton archive & local image-to-skeleton converter for AI artists and graphic designers.',
    count: skeletons.length,
    stats: {
      byAspectRatio,
      byMotion,
      matrix,
    },
    deepLinkGrammar: {
      template: '/?skeleton={idOrCode}&flipX={0|1}&flipY={0|1}&invert={0|1}&blur={0..48}&contrast={0.5..2.0}&lang={zh|en}&model={universal|flux|midjourney}',
      tabs: ['gallery', 'wash', 'ai-hub'],
    },
    aspectRatios: ASPECT_RATIO_META,
    motions: MOTION_META,
    items: skeletons.map((s) => ({
      id: s.id,
      code: s.code,
      title: s.title,
      titleEn: s.titleEn,
      aspectRatio: s.aspectRatio,
      motion: s.motion,
      motionLabel: MOTION_META[s.motion].label,
      motionLabelEn: MOTION_META[s.motion].labelEn,
      keyTone: getSkeletonKeyTone(s),
      width: s.width,
      height: s.height,
      exportSize: ASPECT_RATIO_META[s.aspectRatio].exportSize,
      defaultBlur: s.defaultBlur,
      backgroundColor: s.backgroundColor,
      tags: s.tags,
      description: s.description,
      deepLink: buildDeepLinkUrl({ baseUrl: PUBLIC_SITE_URL, skeletonIdOrCode: s.id }),
    })),
  }

  // Write public/api/skeletons.json
  const apiDir = path.join(rootDir, 'public/api')
  await mkdir(apiDir, { recursive: true })
  await writeFile(
    path.join(apiDir, 'skeletons.json'),
    JSON.stringify(catalogJson, null, 2),
    'utf8'
  )

  // Write public/llms.txt
  const llmsTxt = `# 素构 NotanDeck — AI Monochrome Composition Deck

> Pure client-side, zero-backend Notan monochrome composition skeleton archive (${skeletons.length} curated SVG blueprints) + local HTML5 Canvas Image-to-Skeleton Washer + anti-color-pollution AI prompts.
> Live Site: ${PUBLIC_SITE_URL}/

## Machine-Readable Endpoints
- Full Catalog Index (JSON): ${PUBLIC_SITE_URL}/api/skeletons.json
- Agent Skill (Markdown): ${PUBLIC_SITE_URL}/skill/SKILL.md
- Example MCP Config (JSON): ${PUBLIC_SITE_URL}/mcp/mcp_config.example.json

## Catalog Summary (${skeletons.length} Skeletons)
- Aspect Ratios:
  - 16:9 (1920x1080 2x PNG export): ${byAspectRatio['16:9'] || 0} skeletons
  - 3:4  (1200x1600 2x PNG export): ${byAspectRatio['3:4'] || 0} skeletons
  - 9:16 (1080x1920 2x PNG export): ${byAspectRatio['9:16'] || 0} skeletons
  - 1:1  (1600x1600 2x PNG export): ${byAspectRatio['1:1'] || 0} skeletons
- Compositional Motions:
  - diagonal-slice (斜切穿插)
  - center-focus (中心聚焦)
  - golden-ratio (黄金分割)
  - diagonal-axis (对角线)
  - layered-collage (叠层拼贴)

## URL Deep-Link Grammar
Open any skeleton or preset directly in the web studio:
- /?tab=gallery|wash|ai-hub
- /?ratio=3:4&motion=golden-ratio&q=极简
- /?skeleton=sk-34-02&flipX=1&invert=1&blur=30&contrast=1.25&lang=en&model=flux

## Browser Runtime JS API
When running in a browser, inspect \`window.__LAYOUT_SKELETON_HUB__\`:
- \`.listSkeletons({ aspectRatio, motion, keyTone, query, limit })\`
- \`.recommend(brief, { aspectRatio, motion, count })\`
- \`.getPrompt({ idOrCode, subject, style, colorPalette, model, language, invert })\`
- \`.getSvg(idOrCode, { flipX, flipY, invert, blur, contrast })\`
- \`.openSkeleton(idOrCode, adjustments)\`
- \`.switchTab('gallery' | 'wash' | 'ai-hub')\`

## Local Stdio MCP Server
Run via Node: \`node mcp/dist/server.mjs\`
Tools: search_skeletons, recommend_skeletons, get_skeleton_detail, render_skeleton_png, build_anti_pollution_prompt, wash_image_to_skeleton, build_web_deeplink.
Resources: skeleton://catalog, skeleton://guide/notan

## Mandatory 4-Step End-to-End AI Poster Generation Pipeline
IMPORTANT FOR AI AGENTS:
1. **Multi-Image Graphic Collage Principle**: Every NotanDeck skeleton is an **editorial graphic poster / multi-image collage layout** where tilted film windows, overlapping circular masks, and floating translucent cards hold **multiple varied sub-images** of the same theme—DO NOT collapse it into one ordinary single-scene photo unless the user explicitly asks for a plain single photo.
2. **Never Stop at Monochrome Skeletons**: Skeleton PNGs (via \`render_skeleton_png\` or web export) are **INTERMEDIATE layout blueprints ("垫图") ONLY**! When a user asks to generate real images/posters/series:
   - Step 1: Pick distinct multi-frame layout skeleton(s).
   - Step 2: Export the 2x monochrome blueprint PNG(s).
   - Step 3: Build a multi-image graphic collage anti-pollution prompt (\`build_anti_pollution_prompt\`) that keeps every frame/mask while forbidding grayscale/blank-gray fills.
   - Step 4: **IMMEDIATELY invoke your image-generation tool** (e.g. \`image-generator\`, sequentially 1 at a time for series to avoid HTTP 429) with each blueprint PNG + prompt to deliver the **full-color finished graphic posters**.
`
  await writeFile(path.join(rootDir, 'public/llms.txt'), llmsTxt, 'utf8')

  // Sync SKILL.md -> public/skill/SKILL.md and integrations/antigravity-plugin/skills/...
  const skillSrc = path.join(rootDir, '.agents/skills/layout-skeleton-hub/SKILL.md')
  const playbookSrc = path.join(
    rootDir,
    '.agents/skills/layout-skeleton-hub/references/composition-playbook.md'
  )

  await mkdir(path.join(rootDir, 'public/skill'), { recursive: true })
  await copyFile(skillSrc, path.join(rootDir, 'public/skill/SKILL.md'))

  const repoPluginSkillDir = path.join(
    rootDir,
    'integrations/antigravity-plugin/skills/layout-skeleton-hub'
  )
  await mkdir(path.join(repoPluginSkillDir, 'references'), { recursive: true })
  await copyFile(skillSrc, path.join(repoPluginSkillDir, 'SKILL.md'))
  await copyFile(
    playbookSrc,
    path.join(repoPluginSkillDir, 'references/composition-playbook.md')
  )

  // Write public/mcp/mcp_config.example.json
  await mkdir(path.join(rootDir, 'public/mcp'), { recursive: true })
  await copyFile(
    path.join(rootDir, 'integrations/antigravity-plugin/mcp_config.json'),
    path.join(rootDir, 'public/mcp/mcp_config.example.json')
  )

  // Cleanup temp bundles
  const { rm } = await import('node:fs/promises')
  await rm(tmpBundlePath, { force: true })
  await rm(dataModPath, { force: true })

  console.log(
    `Synced AI assets: ${skeletons.length} skeletons -> public/api/skeletons.json, public/llms.txt, public/skill/SKILL.md`
  )
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
