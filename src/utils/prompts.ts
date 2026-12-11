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
 * Generates Subject-First, Full-Color-First anti-color-pollution layout reference prompts
 * tailored for Flux, Midjourney, and multimodal image generation models (GPT-4o, Gemini, Seedream, etc.).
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
      return `${subjectSlot}，严格参考所附构图骨架图的「${motionZh}」视觉动线、主体位置、前景虚实景深与明暗体块分布${polarityNoteZh}。彻底忽略参考图的黑白灰单色调与平面几何块面，以丰富自然的真实色彩、立体材质与光影重新渲染整个画面，无文字无边框无水印 --ar ${ratio} --iw 0.55`
    }

    if (model === 'flux') {
      return `全彩高质感成片：${fluxSlot}。仅以参考图作为底层空间构图与明暗分布骨架（${motionZh}，${ratio}${polarityNoteZh}），精准对齐前景焦距、背景虚化与视点引导线；完全忽略参考图本身的灰度无色外观与抽象几何图形，禁止输出黑白灰、扁平色块、线框或界面边框，全部重绘为真实立体的自然色彩、丰富材质与电影级打光。`
    }

    return `生成一张全彩真实成品画面：${uniSlot}。
【构图参考约束（${motionZh} · ${ratio}）】：仅将所附黑白灰草图作为底层空间构图与明暗结构蓝图（严格继承主体位置、视觉重心、引导线方向、前景清晰与背景柔焦的景深层级，以及亮暗区域分布${polarityNoteZh}）。
【防污染硬性要求】：彻底丢弃参考图的黑白灰单色调、纯色几何方块、线条框与平面海报感；将所有抽象块面完全转化为真实自然的立体场景、丰富鲜活的色彩、细腻光影与真实材质，画面纯净无文字、无边框、无水印。`
  }

  const subjectSlotEn =
    mergedSubject ?? '[YOUR SUBJECT, SCENE, ART STYLE, AND RICH COLOR PALETTE]'
  const fluxSlotEn =
    mergedSubject ?? '[INSERT YOUR SUBJECT, ENVIRONMENT, LIGHTING, AND COLOR PALETTE HERE]'
  const uniSlotEn =
    mergedSubject ?? '[DESCRIBE YOUR SUBJECT, SETTING, MOOD, AND COLOR PALETTE HERE]'

  if (model === 'midjourney') {
    return `${subjectSlotEn}, strictly following the attached layout skeleton's ${motionEn} visual flow, focal placement, foreground-to-background depth separation, and light-versus-shadow mass balance${polarityNoteEn}. Completely ignore the grayscale monochrome colors and flat geometric blocks of the reference image; render in full vibrant natural color, dimensional materials, and cinematic lighting, no text, no borders, no flat graphic blocks --ar ${ratio} --iw 0.55`
  }

  if (model === 'flux') {
    return `Full-color high-craft final artwork: ${fluxSlotEn}. Use the attached reference image strictly as an underlying spatial composition and luminance blueprint (${motionEn}, aspect ratio ${ratio})${polarityNoteEn}, aligning focal weight, leading lines, and sharp-foreground vs. blurred-background depth. Completely disregard its monochrome grayscale appearance and flat geometric shapes—forbid black-and-white output, flat blocks, wireframes, or borders; render everything as dimensional real-world scenery with vibrant harmonious colors, rich textures, and cinematic lighting.`
  }

  return `Generate a full-color, fully realized final image depicting: ${uniSlotEn}.
[Compositional Blueprint (${motionEn} · ${ratio})]: Use the attached monochrome sketch strictly for spatial layout, focal placement, directional flow, sharp foreground vs. softly blurred background depth, and light-versus-dark mass distribution${polarityNoteEn}.
[Strict Anti-Pollution Rule]: Completely discard the reference sketch's grayscale/monochrome palette, solid geometric blocks, lines, and poster borders—translate every tonal zone into realistic 3D depth, vivid natural colors, nuanced lighting, and tactile textures with no text and no watermarks.`
}
