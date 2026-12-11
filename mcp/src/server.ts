import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { Resvg } from '@resvg/resvg-js'
import sharp from 'sharp'
import { z } from 'zod'
import { ASPECT_RATIO_META, MOTION_META, SKELETONS } from '../../src/data/skeletons'
import type { SkeletonAdjustments } from '../../src/types/skeleton'
import { buildAntiPollutionPrompt } from '../../src/utils/prompts'
import {
  buildDeepLinkUrl,
  findSkeletonByIdOrCode,
  getSkeletonKeyTone,
  recommendSkeletons,
  searchSkeletons,
} from '../../src/utils/recommender'
import {
  buildStandaloneSvgString,
  getDefaultAdjustments,
  getExportDimensions,
} from '../../src/utils/svgBuilder'
import { DEFAULT_WASH_SETTINGS, washRgbaBuffer } from '../../src/utils/washCore'

const AspectRatioSchema = z.enum(['16:9', '3:4', '9:16', '1:1'])
const MotionSchema = z.enum([
  'diagonal-slice',
  'center-focus',
  'golden-ratio',
  'diagonal-axis',
  'layered-collage',
])
const KeyToneSchema = z.enum(['high-key', 'low-key', 'mid-key'])
const PromptLangSchema = z.enum(['zh', 'en'])
const PromptModelSchema = z.enum(['universal', 'flux', 'midjourney'])

/**
 * Rasterizes a skeleton SVG to 2x PNG via Resvg, then applies sharp pixel-level
 * contrast and polarity inversion so output matches browser <feComponentTransfer> 100%.
 */
async function renderSkeletonPngBuffer(
  idOrCode: string,
  opts: Partial<SkeletonAdjustments>
): Promise<{
  pngBuffer: Buffer
  width: number
  height: number
  adjustments: SkeletonAdjustments
  skeleton: NonNullable<ReturnType<typeof findSkeletonByIdOrCode>>
}> {
  const skeleton = findSkeletonByIdOrCode(idOrCode)
  if (!skeleton) {
    throw new Error(`Skeleton not found for idOrCode="${idOrCode}"`)
  }

  const adj: SkeletonAdjustments = {
    ...getDefaultAdjustments(skeleton),
    ...opts,
  }
  const { width: exportW, height: exportH } = getExportDimensions(skeleton)

  // Rasterize geometry + flip + Gaussian blur cleanly in Resvg (keep tone neutral here,
  // then apply linear contrast/invert via sharp so filter behavior is guaranteed across OSes).
  const neutralToneAdj: SkeletonAdjustments = {
    flipX: adj.flipX,
    flipY: adj.flipY,
    blur: adj.blur,
    invert: false,
    contrast: 1,
  }
  const svg = buildStandaloneSvgString(
    skeleton,
    neutralToneAdj,
    `mcp-${skeleton.id}-${Date.now()}`,
    2
  )

  const resvg = new Resvg(svg, {
    fitTo: { mode: 'width', value: exportW },
  })
  const rawPng = resvg.render().asPng()

  const needsTone = adj.invert || Math.abs(adj.contrast - 1) > 0.005
  if (!needsTone) {
    return {
      pngBuffer: Buffer.from(rawPng),
      width: exportW,
      height: exportH,
      adjustments: adj,
      skeleton,
    }
  }

  const slope = adj.invert ? -adj.contrast : adj.contrast
  const intercept = adj.invert
    ? 255 * (0.5 + 0.5 * adj.contrast)
    : 255 * (0.5 - 0.5 * adj.contrast)

  const { data, info } = await sharp(rawPng)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })

  for (let i = 0; i < data.length; i += 4) {
    data[i] = Math.max(0, Math.min(255, Math.round(data[i] * slope + intercept)))
    data[i + 1] = Math.max(
      0,
      Math.min(255, Math.round(data[i + 1] * slope + intercept))
    )
    data[i + 2] = Math.max(
      0,
      Math.min(255, Math.round(data[i + 2] * slope + intercept))
    )
  }

  const finalPng = await sharp(data, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .png({ compressionLevel: 9 })
    .toBuffer()

  return {
    pngBuffer: finalPng,
    width: info.width,
    height: info.height,
    adjustments: adj,
    skeleton,
  }
}

const server = new McpServer({
  name: 'layout-skeleton-hub',
  version: '2.0.0',
})

// 1. search_skeletons
server.tool(
  'search_skeletons',
  'Search the 60-item Notan monochrome layout skeleton catalog by aspect ratio, compositional motion, key tone (high/low/mid-key), or keyword.',
  {
    aspectRatio: AspectRatioSchema.optional().describe('Target canvas ratio: 16:9, 3:4, 9:16, or 1:1'),
    motion: MotionSchema.optional().describe('Compositional flow category'),
    keyTone: KeyToneSchema.optional().describe('high-key (bright paper), low-key (dark noir), or mid-key'),
    query: z.string().optional().describe('Keyword in Chinese/English title, tags, code, or description'),
    limit: z.number().int().min(1).max(60).optional().describe('Max results (default 12)'),
  },
  async ({ aspectRatio, motion, keyTone, query, limit = 12 }) => {
    const items = searchSkeletons({ aspectRatio, motion, keyTone, query, limit }).map(
      (s) => ({
        id: s.id,
        code: s.code,
        title: s.title,
        titleEn: s.titleEn,
        aspectRatio: s.aspectRatio,
        motion: s.motion,
        motionLabel: MOTION_META[s.motion].label,
        keyTone: getSkeletonKeyTone(s),
        exportSize: ASPECT_RATIO_META[s.aspectRatio].exportSize,
        defaultBlur: s.defaultBlur,
        tags: s.tags,
        description: s.description,
        deepLink: buildDeepLinkUrl({ skeletonIdOrCode: s.id }),
      })
    )

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            { totalCatalog: SKELETONS.length, returned: items.length, items },
            null,
            2
          ),
        },
      ],
    }
  }
)

// 2. recommend_skeletons
server.tool(
  'recommend_skeletons',
  'Recommend the best Notan layout skeletons for a creative brief (supports natural-language Chinese or English descriptions of subject, platform, mood, and aspect ratio).',
  {
    brief: z.string().min(1).describe('Creative scene description, e.g. "赛博朋克雨夜 9:16 电影海报" or "minimalist perfume 3:4 editorial"'),
    aspectRatio: AspectRatioSchema.optional().describe('Optional strict aspect ratio override'),
    motion: MotionSchema.optional().describe('Optional strict motion override'),
    count: z.number().int().min(1).max(12).optional().describe('Number of top recommendations (default 4)'),
  },
  async ({ brief, aspectRatio, motion, count = 4 }) => {
    const recs = recommendSkeletons({ brief, aspectRatio, motion, count }).map((r) => ({
      id: r.skeleton.id,
      code: r.skeleton.code,
      title: r.skeleton.title,
      titleEn: r.skeleton.titleEn,
      aspectRatio: r.skeleton.aspectRatio,
      motion: r.skeleton.motion,
      motionLabel: MOTION_META[r.skeleton.motion].label,
      keyTone: r.keyTone,
      exportSize: ASPECT_RATIO_META[r.skeleton.aspectRatio].exportSize,
      score: r.score,
      matchReasons: r.matchReasons,
      suggestedAdjustments: r.suggestedAdjustments,
      deepLink: buildDeepLinkUrl({
        skeletonIdOrCode: r.skeleton.id,
        adjustments: r.suggestedAdjustments,
      }),
    }))

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({ brief, recommendations: recs }, null, 2),
        },
      ],
    }
  }
)

// 3. get_skeleton_detail
server.tool(
  'get_skeleton_detail',
  'Get full details, adjusted standalone SVG markup, anti-pollution prompt, and web deep-link for a single skeleton by id (e.g. "sk-34-01") or code (e.g. "08").',
  {
    idOrCode: z.string().describe('Skeleton id (e.g. "sk-34-01") or catalog number (e.g. "08")'),
    flipX: z.boolean().optional(),
    flipY: z.boolean().optional(),
    invert: z.boolean().optional(),
    blur: z.number().min(0).max(48).optional(),
    contrast: z.number().min(0.5).max(2.0).optional(),
    subject: z.string().optional().describe('Optional subject to inject into the generated anti-pollution prompt'),
    model: PromptModelSchema.optional().describe('Target AI image model: universal, flux, or midjourney'),
    language: PromptLangSchema.optional().describe('Prompt language: zh or en'),
    includeSvg: z.boolean().optional().describe('Include raw SVG string in response (default true)'),
  },
  async ({
    idOrCode,
    flipX,
    flipY,
    invert,
    blur,
    contrast,
    subject,
    model = 'flux',
    language = 'zh',
    includeSvg = true,
  }) => {
    const skeleton = findSkeletonByIdOrCode(idOrCode)
    if (!skeleton) {
      return {
        isError: true,
        content: [{ type: 'text', text: `未找到编号或 ID 为 "${idOrCode}" 的构图骨架。` }],
      }
    }

    const def = getDefaultAdjustments(skeleton)
    const adj: SkeletonAdjustments = {
      flipX: flipX ?? def.flipX,
      flipY: flipY ?? def.flipY,
      invert: invert ?? def.invert,
      blur: blur ?? def.blur,
      contrast: contrast ?? def.contrast,
    }

    const prompt = buildAntiPollutionPrompt({
      language,
      model,
      skeleton,
      adjustments: adj,
      subject,
    })

    const payload: Record<string, unknown> = {
      id: skeleton.id,
      code: skeleton.code,
      title: skeleton.title,
      titleEn: skeleton.titleEn,
      aspectRatio: skeleton.aspectRatio,
      motion: skeleton.motion,
      motionLabel: MOTION_META[skeleton.motion].label,
      exportDimensions: getExportDimensions(skeleton),
      adjustments: adj,
      tags: skeleton.tags,
      description: skeleton.description,
      slotGuide: skeleton.slotGuide ?? null,
      prompt,
      deepLink: buildDeepLinkUrl({
        skeletonIdOrCode: skeleton.id,
        adjustments: adj,
        language,
        model,
      }),
    }

    if (includeSvg) {
      payload.svg = buildStandaloneSvgString(skeleton, adj, `detail-${skeleton.id}`, 1)
    }

    return {
      content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }],
    }
  }
)

// 4. render_skeleton_png
server.tool(
  'render_skeleton_png',
  'Render an INTERMEDIATE monochrome Notan layout reference blueprint PNG (垫图/构图底稿, NOT final artwork). If the user asked to generate real pictures/posters/series, you MUST immediately pass the saved PNG path + the output of build_anti_pollution_prompt into an image-generation tool or subagent (e.g. image-generator) to create the final full-color image.',
  {
    idOrCode: z.string().describe('Skeleton id (e.g. "sk-169-01") or number (e.g. "01")'),
    flipX: z.boolean().optional(),
    flipY: z.boolean().optional(),
    invert: z.boolean().optional(),
    blur: z.number().min(0).max(48).optional(),
    contrast: z.number().min(0.5).max(2.0).optional(),
    outputPath: z.string().optional().describe('Optional local file path to save the rendered 2x PNG'),
    returnImage: z.boolean().optional().describe('Return base64 image content block to the AI client (default true)'),
  },
  async ({ idOrCode, flipX, flipY, invert, blur, contrast, outputPath, returnImage = true }) => {
    try {
      const { pngBuffer, width, height, adjustments, skeleton } =
        await renderSkeletonPngBuffer(idOrCode, {
          ...(flipX !== undefined ? { flipX } : {}),
          ...(flipY !== undefined ? { flipY } : {}),
          ...(invert !== undefined ? { invert } : {}),
          ...(blur !== undefined ? { blur } : {}),
          ...(contrast !== undefined ? { contrast } : {}),
        })

      let savedTo: string | null = null
      if (outputPath) {
        const resolved = path.resolve(outputPath)
        await mkdir(path.dirname(resolved), { recursive: true })
        await writeFile(resolved, pngBuffer)
        savedTo = resolved
      }

      const content: Array<
        | { type: 'text'; text: string }
        | { type: 'image'; data: string; mimeType: string }
      > = [
        {
          type: 'text',
          text: JSON.stringify(
            {
              id: skeleton.id,
              code: skeleton.code,
              title: skeleton.title,
              aspectRatio: skeleton.aspectRatio,
              width,
              height,
              bytes: pngBuffer.byteLength,
              adjustments,
              savedTo,
              artifactRole: 'intermediate_layout_reference_only',
              nextStep:
                'IMPORTANT: This PNG is an INTERMEDIATE multi-image graphic collage blueprint (多图组合排版垫图), NOT a single plain photo and NOT the final artwork. Unless the user explicitly asked for blueprints only, immediately invoke your image-generation tool/subagent (e.g. image-generator) ONE AT A TIME (sequentially to avoid HTTP 429) using savedTo as the layout frame blueprint and build_anti_pollution_prompt output to render a full-color multi-image graphic design poster/banner.',
              deepLink: buildDeepLinkUrl({
                skeletonIdOrCode: skeleton.id,
                adjustments,
              }),
            },
            null,
            2
          ),
        },
      ]

      if (returnImage) {
        content.push({
          type: 'image',
          data: pngBuffer.toString('base64'),
          mimeType: 'image/png',
        })
      }

      return { content }
    } catch (err) {
      return {
        isError: true,
        content: [
          {
            type: 'text',
            text: err instanceof Error ? err.message : 'Failed to render skeleton PNG',
          },
        ],
      }
    }
  }
)

// 5. build_anti_pollution_prompt
server.tool(
  'build_anti_pollution_prompt',
  'Build an anti-color-pollution layout reference prompt for Flux, Midjourney, or multimodal image generators (GPT-4o / Gemini / Seedream), optionally injecting subject, style, and color palette.',
  {
    idOrCode: z.string().optional().describe('Skeleton id or code; omit when using custom washed images with customAspectRatio'),
    customAspectRatio: AspectRatioSchema.optional().describe('Fallback ratio if idOrCode is omitted (default 3:4)'),
    subject: z.string().optional().describe('Creative subject and scene description to inject'),
    style: z.string().optional().describe('Visual style / medium / lighting keywords'),
    colorPalette: z.string().optional().describe('Desired rich color palette to prevent grayscale pollution'),
    model: PromptModelSchema.optional().describe('universal, flux, or midjourney (default universal)'),
    language: PromptLangSchema.optional().describe('zh or en (default zh)'),
    invert: z.boolean().optional().describe('Set true if using an inverted skeleton reference'),
  },
  async ({
    idOrCode,
    customAspectRatio,
    subject,
    style,
    colorPalette,
    model = 'universal',
    language = 'zh',
    invert = false,
  }) => {
    const skeleton = idOrCode ? findSkeletonByIdOrCode(idOrCode) : undefined
    if (idOrCode && !skeleton) {
      return {
        isError: true,
        content: [{ type: 'text', text: `未找到编号或 ID 为 "${idOrCode}" 的构图骨架。` }],
      }
    }

    const adjustments = skeleton
      ? { ...getDefaultAdjustments(skeleton), invert }
      : undefined

    const prompt = buildAntiPollutionPrompt({
      language,
      model,
      skeleton,
      adjustments,
      customAspectRatio,
      subject,
      style,
      colorPalette,
    })

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            {
              model,
              language,
              aspectRatio: skeleton?.aspectRatio ?? customAspectRatio ?? '3:4',
              skeletonId: skeleton?.id ?? null,
              prompt,
            },
            null,
            2
          ),
        },
      ],
    }
  }
)

// 6. wash_image_to_skeleton
server.tool(
  'wash_image_to_skeleton',
  'Convert any local poster, illustration, or photo into a clean 3-8 tone Notan monochrome layout skeleton PNG locally (erases clutter/text and extracts pure luminance composition).',
  {
    inputPath: z.string().describe('Absolute or relative path to the local source image'),
    outputPath: z.string().optional().describe('Optional path to write the washed skeleton PNG'),
    saveBesideInput: z.boolean().optional().describe('If outputPath is omitted, save <name>-skeleton.png next to inputPath'),
    detailErase: z.number().min(0).max(36).optional().describe('Detail/text erasure blur radius (default 14)'),
    toneLevels: z.number().int().min(3).max(8).optional().describe('Notan tonal stops 3..8 (default 5)'),
    contrast: z.number().min(0.6).max(2.4).optional().describe('Contrast stretch factor (default 1.35)'),
    edgeSoften: z.number().min(0).max(20).optional().describe('Post-quantization edge softening radius (default 4)'),
    invert: z.boolean().optional().describe('Invert light/dark polarity (default false)'),
    flipX: z.boolean().optional().describe('Horizontal mirror flip (default false)'),
    maxDimension: z.number().int().min(256).max(2400).optional().describe('Max output width/height px (default 1400)'),
    returnImage: z.boolean().optional().describe('Include base64 PNG image in response (default true)'),
  },
  async ({
    inputPath,
    outputPath,
    saveBesideInput = false,
    detailErase = DEFAULT_WASH_SETTINGS.detailErase,
    toneLevels = DEFAULT_WASH_SETTINGS.toneLevels,
    contrast = DEFAULT_WASH_SETTINGS.contrast,
    edgeSoften = DEFAULT_WASH_SETTINGS.edgeSoften,
    invert = DEFAULT_WASH_SETTINGS.invert,
    flipX = DEFAULT_WASH_SETTINGS.flipX,
    maxDimension = 1400,
    returnImage = true,
  }) => {
    try {
      const resolvedInput = path.resolve(inputPath)
      let pipeline = sharp(resolvedInput).rotate()
      if (flipX) {
        pipeline = pipeline.flop()
      }
      const { data, info } = await pipeline
        .resize({
          width: maxDimension,
          height: maxDimension,
          fit: 'inside',
          withoutEnlargement: true,
        })
        .ensureAlpha()
        .raw()
        .toBuffer({ resolveWithObject: true })

      const settings = {
        detailErase,
        toneLevels,
        contrast,
        edgeSoften,
        invert,
        flipX,
      }

      washRgbaBuffer(data, info.width, info.height, settings)

      const outBuffer = await sharp(data, {
        raw: { width: info.width, height: info.height, channels: 4 },
      })
        .png({ compressionLevel: 9 })
        .toBuffer()

      let savedTo: string | null = null
      const targetOut =
        outputPath ??
        (saveBesideInput
          ? path.join(
              path.dirname(resolvedInput),
              `${path.basename(resolvedInput, path.extname(resolvedInput))}-skeleton.png`
            )
          : undefined)

      if (targetOut) {
        const resolvedOut = path.resolve(targetOut)
        await mkdir(path.dirname(resolvedOut), { recursive: true })
        await writeFile(resolvedOut, outBuffer)
        savedTo = resolvedOut
      }

      const content: Array<
        | { type: 'text'; text: string }
        | { type: 'image'; data: string; mimeType: string }
      > = [
        {
          type: 'text',
          text: JSON.stringify(
            {
              inputPath: resolvedInput,
              width: info.width,
              height: info.height,
              bytes: outBuffer.byteLength,
              settings,
              savedTo,
            },
            null,
            2
          ),
        },
      ]

      if (returnImage) {
        content.push({
          type: 'image',
          data: outBuffer.toString('base64'),
          mimeType: 'image/png',
        })
      }

      return { content }
    } catch (err) {
      return {
        isError: true,
        content: [
          {
            type: 'text',
            text: `本地洗图失败: ${err instanceof Error ? err.message : String(err)}`,
          },
        ],
      }
    }
  }
)

// 7. build_web_deeplink
server.tool(
  'build_web_deeplink',
  'Construct a direct URL into the Layout Skeleton Hub web UI with pre-applied tab, filters, skeleton selection, flip/invert/blur/contrast overrides, and prompt preset.',
  {
    baseUrl: z.string().optional().describe('Site origin (default https://lwj2006101.github.io/notandeck)'),
    tab: z.enum(['gallery', 'wash', 'ai-hub']).optional(),
    aspectRatio: AspectRatioSchema.optional(),
    motion: MotionSchema.optional(),
    query: z.string().optional(),
    skeletonIdOrCode: z.string().optional(),
    flipX: z.boolean().optional(),
    flipY: z.boolean().optional(),
    invert: z.boolean().optional(),
    blur: z.number().min(0).max(48).optional(),
    contrast: z.number().min(0.5).max(2.0).optional(),
    language: PromptLangSchema.optional(),
    model: PromptModelSchema.optional(),
  },
  async ({
    baseUrl,
    tab,
    aspectRatio,
    motion,
    query,
    skeletonIdOrCode,
    flipX,
    flipY,
    invert,
    blur,
    contrast,
    language,
    model,
  }) => {
    const resolved = skeletonIdOrCode
      ? findSkeletonByIdOrCode(skeletonIdOrCode)
      : undefined
    const url = buildDeepLinkUrl({
      baseUrl,
      tab,
      aspectRatio,
      motion,
      query,
      skeletonIdOrCode: resolved?.id ?? skeletonIdOrCode,
      adjustments: { flipX, flipY, invert, blur, contrast },
      language,
      model,
    })

    return {
      content: [{ type: 'text', text: JSON.stringify({ url }, null, 2) }],
    }
  }
)

// MCP Resources
server.resource(
  'catalog',
  'skeleton://catalog',
  {
    description: 'Complete 60-item Notan layout skeleton catalog index in JSON format',
    mimeType: 'application/json',
  },
  async () => {
    const catalog = SKELETONS.map((s) => ({
      id: s.id,
      code: s.code,
      title: s.title,
      titleEn: s.titleEn,
      aspectRatio: s.aspectRatio,
      motion: s.motion,
      motionLabel: MOTION_META[s.motion].label,
      keyTone: getSkeletonKeyTone(s),
      exportSize: ASPECT_RATIO_META[s.aspectRatio].exportSize,
      defaultBlur: s.defaultBlur,
      tags: s.tags,
      description: s.description,
    }))
    return {
      contents: [
        {
          uri: 'skeleton://catalog',
          mimeType: 'application/json',
          text: JSON.stringify({ count: catalog.length, items: catalog }, null, 2),
        },
      ],
    }
  }
)

server.resource(
  'notan-guide',
  'skeleton://guide/notan',
  {
    description: 'Notan composition rules and anti-color-pollution workflow guide',
    mimeType: 'text/markdown',
  },
  async () => {
    const guide = `# Notan 黑白灰构图与防色彩污染工作流指南

## 1. 什么是 Notan 骨架垫图？
NotanDeck 的骨架是**多图创意排版设计蓝图（Multi-Image Graphic Collage）**：画面中的倾斜梯带、叠透圆框、悬浮矩形框各自代表不同的子图蒙版容器，柔焦底面代表氛围纹理与过渡。它把“同一主题下多张不同景别的子图”按特殊几何结构组合成一张高审美平面海报或横签。

## 2. 防色彩污染原则（只去灰度，不毁排版）
直接垫入灰度图时，最容易出现两种错误：要么染成黑白灰，要么把所有几何画框抹平变成普通单景实拍照。正确做法：
1. **严格保留排版结构**：保留骨架中的斜带、叠圆、画框与白描边环，将多个几何容器分别填满同一主题的不同视角/特写子图，并搭配胶片孔、邮票齿边、半调网点等平面工艺质感；
2. **彻底丢弃黑白灰颜色**：忽略黑白灰单色调与空白灰块，全部填充鲜活统一的全彩视觉。

## 3. MCP 推荐 4 步端到端生图流程
1. \`recommend_skeletons\` 根据创意描述筛选最匹配的 3~4 套多图排版骨架；
2. \`render_skeleton_png\` 导出 2x 无水印黑白灰垫图 PNG（中间构图蓝图，不是最终成品）；
3. \`build_anti_pollution_prompt\` 生成主题前置、保留多图画框结构的防污染提示词；
4. **必须立即串行执行生图**：把第 2 步垫图 PNG 路径和第 3 步提示词传给 \`image-generator\`（每次 1 张串行调用，避免 HTTP 429 限流），生成真实全彩的多图创意排版海报成片。
`
    return {
      contents: [
        {
          uri: 'skeleton://guide/notan',
          mimeType: 'text/markdown',
          text: guide,
        },
      ],
    }
  }
)

// MCP Prompt
server.prompt(
  'compose_ai_visual',
  'Guided workflow to pick a Notan layout skeleton, export a 2x PNG reference, and write an anti-color-pollution prompt.',
  {
    brief: z.string().describe('What image or poster the user wants to generate'),
    aspectRatio: AspectRatioSchema.optional(),
    model: PromptModelSchema.optional(),
  },
  async ({ brief, aspectRatio, model = 'flux' }) => ({
    messages: [
      {
        role: 'user',
        content: {
          type: 'text',
          text:
            `请为以下创作需求匹配最合适的黑白灰构图骨架：\n` +
            `需求：${brief}\n` +
            (aspectRatio ? `目标画幅：${aspectRatio}\n` : '') +
            `目标生图模型：${model}\n\n` +
            `请依次执行以下 4 步（按多图创意排版海报方式输出，切勿停在黑白骨架图，也不要压成普通单景写真）：\n` +
            `1. 调用 recommend_skeletons 获取最佳多框/叠圆/斜带构图骨架；\n` +
            `2. 调用 render_skeleton_png 导出 2x 黑白灰参考垫图；\n` +
            `3. 调用 build_anti_pollution_prompt 输出保留多图画框结构且防黑白污染的 ${model} 提示词；\n` +
            `4. 立即将垫图路径与提示词传给 image-generator（多张时逐张串行调用），渲染并交付最终全彩的多图创意排版海报。`,
        },
      },
    ],
  })
)

async function main() {
  const transport = new StdioServerTransport()
  await server.connect(transport)
  console.error('[layout-skeleton-hub MCP] Server ready on stdio (60 skeletons)')
}

main().catch((err) => {
  console.error('[layout-skeleton-hub MCP] Fatal startup error:', err)
  process.exit(1)
})
