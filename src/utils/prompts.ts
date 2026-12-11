import { MOTION_META } from '../data/skeletons'
import type {
  AspectRatio,
  CompositionMotion,
  PromptLanguage,
  PromptTargetModel,
  SkeletonAdjustments,
  SkeletonTemplate,
} from '../types/skeleton'

export interface PromptOptions {
  language: PromptLanguage
  model: PromptTargetModel
  skeleton?: SkeletonTemplate
  adjustments?: SkeletonAdjustments
  customAspectRatio?: AspectRatio
  /** Optional creative subject/scene to inject directly in place of the placeholder */
  subject?: string
  /** Optional style descriptor (e.g., "editorial film photography", "octane cyberpunk") */
  style?: string
  /** Optional rich color palette directive (e.g., "emerald green & warm amber") */
  colorPalette?: string
}

const DEFAULT_SLOT_GUIDE_ZH: Record<CompositionMotion, string> = {
  'diagonal-slice':
    '斜切条带/镂空梯窗与悬浮半透画框分别承载多张不同视角的主题子图，交错穿插组合',
  'center-focus':
    '中心叠圆/拱窗/核心几何视窗作为主画面容器，可嵌套多张局部特写子图，四周柔焦场做纹理与氛围延展',
  'golden-ratio':
    '黄金锚点重块与圆环视窗各自承载核心特写与远景子图，大面积亮/暗留白区做呼吸感与高级版式延展',
  'diagonal-axis':
    '沿对角线排列的多组几何块面与棱框分别嵌入连贯叙事的多张主题切面子图',
  'layered-collage':
    '多层错位叠压的矩形画框、胶片格与悬浮卡片分别展示多张不同构图的主题子图，形成立体拼贴层次',
}

const DEFAULT_SLOT_GUIDE_EN: Record<CompositionMotion, string> = {
  'diagonal-slice':
    'tilted cutout bands/film windows and floating translucent frames each hold distinct sub-images of the theme at varied angles',
  'center-focus':
    'central overlapping circles, arches, or focal masks hold multi-layered subject shots while blurred corners provide ambient graphic texture',
  'golden-ratio':
    'golden-ratio anchor blocks and rings frame key close-ups and wide shots against generous editorial negative space',
  'diagonal-axis':
    'diagonal stepped blocks and skewed frames house sequential sub-images arranged along the dynamic corner-to-corner axis',
  'layered-collage':
    'staggered overlapping rectangular frames, film strips, and floating cards display multiple distinct shots in a cohesive graphic collage',
}

function formatSubjectClause(
  subject: string | undefined,
  style: string | undefined,
  colorPalette: string | undefined,
  language: PromptLanguage
): string | null {
  const parts = [subject?.trim(), style?.trim(), colorPalette?.trim()].filter(
    (s): s is string => Boolean(s)
  )
  if (parts.length === 0) return null
  return language === 'zh' ? parts.join('，') : parts.join(', ')
}

/**
 * Generates Multi-Image Graphic-Collage anti-color-pollution prompts
 * tailored for Flux, Midjourney, and multimodal image generation models (GPT-4o, Gemini, Seedream, etc.).
 * Preserves all geometric frames/masks/ribbons as distinct photo containers while forbidding monochrome grayscale pollution.
 */
export function buildAntiPollutionPrompt({
  language,
  model,
  skeleton,
  adjustments,
  customAspectRatio,
  subject,
  style,
  colorPalette,
}: PromptOptions): string {
  const ratio = skeleton?.aspectRatio ?? customAspectRatio ?? '3:4'
  const motion = skeleton?.motion ?? 'layered-collage'
  const motionZh = skeleton ? MOTION_META[skeleton.motion].label : '多框拼贴构成'
  const motionEn = skeleton
    ? MOTION_META[skeleton.motion].labelEn
    : 'Multi-frame Notan collage'

  const slotTextZh = skeleton?.slotGuide ?? DEFAULT_SLOT_GUIDE_ZH[motion]
  const slotTextEn = DEFAULT_SLOT_GUIDE_EN[motion]

  const polarityNoteZh = adjustments?.invert
    ? '（已反转明暗极性，请严格按当前图的亮暗分区安排视觉深浅）'
    : ''
  const polarityNoteEn = adjustments?.invert
    ? ' (note: light-dark polarity has been inverted; follow the current bright/dark zone balance strictly)'
    : ''

  const mergedSubject = formatSubjectClause(subject, style, colorPalette, language)

  if (language === 'zh') {
    const subjectSlot =
      mergedSubject ?? '【请替换为你想表达的主题内容、摄影/插画风格与统一全彩配色】'
    const fluxSlot =
      mergedSubject ?? '【在此输入你的画面主题、多角度细节元素、艺术风格与丰富配色方案】'
    const uniSlot =
      mergedSubject ?? '【在这里填写你的主题内容、多景别画面细节、画风与统一主色调】'

    if (model === 'midjourney') {
      return `高审美全彩多图创意排版海报与杂志拼贴设计，${subjectSlot}，严格按所附构图骨架的「${motionZh}」几何框架将多张不同视角的主题子图分别嵌进各个斜带窗口、叠透圆框与悬浮卡片中（${slotTextZh}）${polarityNoteZh}，保留清晰几何拼贴层次、胶片/邮票边缘、柔焦背景纹理与精致平面设计质感，彻底忽略参考图的黑白灰单色调与空灰填充，全彩高质感渲染，无乱码文字 --ar ${ratio} --iw 0.55`
    }

    if (model === 'flux') {
      return `全彩高审美多图创意排版视觉海报（非普通单景照片）：${fluxSlot}。严格把所附参考图作为多图平面拼贴骨架（${motionZh}，${ratio}${polarityNoteZh}），保留所有几何画框、斜带窗口、叠透圆形蒙版、悬浮卡片与白边描边结构，将多张不同景别的主题子图分别嵌入各个几何容器（${slotTextZh}），搭配精致的胶片/邮票/半调网点/柔光纹理完成整幅平面设计；仅丢弃参考图的黑白灰单色调与空灰块，禁止输出黑白灰或未填图的纯色方块，全部呈现真实鲜活的统一彩色视觉。`
    }

    return `设计一张高审美、全彩的「多图创意排版视觉海报 / 平面拼贴横签」（注意：不是一张普通的单景实拍照片，而是由多张同一主题不同角度的子图按特殊几何结构组合而成的专业平面设计成品）：
【主题内容与统一配色】：${uniSlot}。
【严格遵循参考骨架的几何拼贴排版（${motionZh} · ${ratio}）${polarityNoteZh}】：
- 严格保留参考图的每一个几何画框、斜带镂空、叠透圆框、悬浮矩形卡片、纯白描边环与柔焦明暗分区的位置和比例；
- 将参考图中不同的几何区块视为多个独立的图片容器/蒙版：${slotTextZh}；
- 结合精致的平面设计工艺细节（如胶片齿孔、邮票锯齿、清晰白边圆环、半透明磨砂层、细腻半调网点、柔焦光晕、纸张肌理与克制精致的英文装饰排版，禁止出现乱码中文）。
【防黑白灰色彩污染（只去灰度，不毁排版）】：彻底丢弃参考图本身的黑白灰无色调与空白纯灰填充，把每个几何容器都填满鲜活、高饱和且和谐统一的真实彩色摄影/视觉素材，严禁输出黑白灰草图或空色块。`
  }

  const subjectSlotEn =
    mergedSubject ?? '[YOUR THEME, MULTI-ANGLE VISUAL ELEMENTS, STYLE, AND RICH COLOR PALETTE]'
  const fluxSlotEn =
    mergedSubject ?? '[INSERT YOUR THEME, VARIED SHOT SUBJECTS, STYLE, AND UNIFIED COLOR PALETTE]'
  const uniSlotEn =
    mergedSubject ?? '[DESCRIBE YOUR THEME, SUB-SHOTS, ART DIRECTION, AND UNIFIED COLOR PALETTE]'

  if (model === 'midjourney') {
    return `High-craft editorial graphic design poster and multi-image creative collage, ${subjectSlotEn}, strictly using the attached ${motionEn} layout blueprint so ${slotTextEn}${polarityNoteEn}, crisp geometric framing, film/stamp cutouts, frosted overlays, subtle halftone dots and soft ambient background textures, discard ONLY the monochrome grayscale colors and empty gray fills, vivid cohesive full color, no garbled text --ar ${ratio} --iw 0.55`
  }

  if (model === 'flux') {
    return `Full-color editorial graphic design poster and multi-image collage banner (NOT a plain single snapshot): ${fluxSlotEn}. Strictly follow the attached reference image as a multi-frame graphic layout skeleton (${motionEn}, ${ratio}${polarityNoteEn})—preserve every geometric frame, tilted film window, overlapping circular mask, white ring border, and floating translucent card, filling each distinct shape with varied shots and close-ups of the theme (${slotTextEn}), enriched with refined paper/halftone/film-edge craft. Discard ONLY the grayscale monochrome palette and empty solid gray fills; forbid monochrome output or blank gray boxes; render every container in rich, harmonious full color.`
  }

  return `Design a high-aesthetic, full-color multi-image graphic collage poster / editorial layout banner (IMPORTANT: NOT a plain single-scene photograph, but a cohesive graphic design composition combining multiple sub-images inside the skeleton's special geometric containers):
[Theme & Unified Palette]: ${uniSlotEn}.
[Strict Layout Blueprint (${motionEn} · ${ratio})${polarityNoteEn}]:
- Preserve the exact positions, proportions, and layering of every geometric window, tilted film ladder, overlapping circular mask, crisp white outline ring, floating frosted card, and soft-blurred tonal zone from the reference skeleton;
- Treat each geometric shape as a separate sub-image container/mask: ${slotTextEn};
- Add tasteful graphic-design craft details (film perforations, postage-stamp edges, crisp white rings, frosted translucency, fine halftone dots, soft glow, subtle English typographic accents; no garbled Chinese text).
[Anti-Grayscale Pollution (Strip Grayscale, Keep Layout)]: Completely discard the reference's black-and-white monochrome palette and blank gray fills—fill every container with vivid, cohesive full-color imagery, never leaving empty gray blocks.`
}
