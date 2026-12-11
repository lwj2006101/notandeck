import { MOTION_META } from '../data/skeletons'
import type {
  AspectRatio,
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
 * Generates anti-color-pollution layout reference prompts tailored for
 * Flux, Midjourney, and multimodal image generation models (GPT-4o, Gemini, Seedream, etc.).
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
  const motionZh = skeleton ? MOTION_META[skeleton.motion].label : '黑白灰块面构成'
  const motionEn = skeleton
    ? MOTION_META[skeleton.motion].labelEn
    : 'Notan value-mass composition'

  const polarityNoteZh = adjustments?.invert
    ? '（已反转明暗极性，请严格按当前图的亮暗分布安排主光与阴影）'
    : ''
  const polarityNoteEn = adjustments?.invert
    ? ' (note: light-dark polarity has been inverted; follow the current bright/dark distribution strictly)'
    : ''

  const mergedSubject = formatSubjectClause(subject, style, colorPalette, language)

  if (language === 'zh') {
    const subjectSlot =
      mergedSubject ?? '【请替换为你想画的主题、人物/物体、风格与完整色彩方案】'
    const fluxSlot =
      mergedSubject ?? '【在此输入你的画面主体、环境氛围、材质细节与丰富配色方案】'
    const uniSlot =
      mergedSubject ?? '【在这里填写你的主体、场景、风格、光影与期望主色调】'

    if (model === 'midjourney') {
      return `${subjectSlot}，严格参考所附构图骨架图的「${motionZh}」视觉动线、主体位置、前景虚实景深与黑白灰大块面明暗层级${polarityNoteZh}。绝对禁止沿用参考图的黑白灰单色调或抽象几何色块，必须以丰富自然的真实色彩、细腻材质与光影重新渲染整个画面，无文字水印 --ar ${ratio} --iw 0.55`
    }

    if (model === 'flux') {
      return `严格以所附参考图作为空间构图与光影骨架（${motionZh}动线，比例 ${ratio}）：仅提取参考图的视觉重心、斜切/框景结构、前景清晰与背景柔焦的景深关系，以及明暗体块节奏${polarityNoteZh}。忽略参考图本身的灰度无色彩外观与纯几何形状，将所有色块转化为真实的场景元素：${fluxSlot}，电影级自然打光，高饱和和谐色调，禁止输出黑白灰或抽象色块。`
    }

    return `请将所附黑白灰图片仅作为「版式构图与明暗层级骨架」参考（构图动线：${motionZh}，目标画幅：${ratio}）${polarityNoteZh}：
1. 严格遵循参考图的视觉重心、主体占比、引导线方向、前景锐利/背景虚化的层次感，以及亮部与暗部的面积分布；
2. 严禁受到参考图黑白灰颜色的污染！不要生成黑白照片或抽象几何块，请用鲜活丰富的真实色彩与细腻质感重构画面；
3. 画面内容替换要求：${uniSlot}。`
  }

  const subjectSlotEn =
    mergedSubject ?? '[YOUR SUBJECT, SCENE, ART STYLE, AND RICH COLOR PALETTE]'
  const fluxSlotEn =
    mergedSubject ?? '[INSERT YOUR SUBJECT, ENVIRONMENT, LIGHTING, AND COLOR PALETTE HERE]'
  const uniSlotEn =
    mergedSubject ?? '[DESCRIBE YOUR SUBJECT, SETTING, MOOD, AND COLOR PALETTE HERE]'

  if (model === 'midjourney') {
    return `${subjectSlotEn}, strictly following the attached layout skeleton's ${motionEn} visual flow, focal hierarchy, foreground-to-background depth separation, and Notan light-mid-dark luminance balance${polarityNoteEn}. Completely ignore the grayscale monochrome colors and flat abstract geometry of the reference image; render in full vibrant natural color, detailed materials, and cinematic lighting, no text, no flat graphic blocks --ar ${ratio} --iw 0.55`
  }

  if (model === 'flux') {
    return `Use the reference image strictly as an underlying compositional and value-structure blueprint (${motionEn}, aspect ratio ${ratio})${polarityNoteEn}. Preserve only the placement of visual weight, leading lines, sharp foreground vs. softly blurred background depth planes, and light-versus-shadow mass rhythm. Strictly disregard the monochrome grayscale palette and abstract geometric blocks—translate every tonal zone into fully realized, vividly colored visual elements: ${fluxSlotEn}. Rich realistic color harmony, tactile detail, non-monochrome final artwork.`
  }

  return `Treat the attached monochrome image strictly as a compositional & luminance layout skeleton (${motionEn}, target aspect ratio ${ratio})${polarityNoteEn}:
1. Follow its focal anchor placement, directional leading lines, sharp foreground vs. soft-blurred background depth hierarchy, and light/midtone/shadow mass distribution.
2. DO NOT copy its grayscale/black-and-white color scheme or flat geometric shapes—avoid any color desaturation or abstract block pollution.
3. Render the entire scene in rich, cohesive full color with natural textures and lighting depicting: ${uniSlotEn}.`
}
