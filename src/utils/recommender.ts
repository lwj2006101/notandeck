import { MOTION_META, SKELETONS } from '../data/skeletons'
import type {
  AspectRatio,
  CompositionMotion,
  PromptLanguage,
  PromptTargetModel,
  SkeletonAdjustments,
  SkeletonTemplate,
} from '../types/skeleton'
import { getDefaultAdjustments } from './svgBuilder'

export type KeyTone = 'high-key' | 'low-key' | 'mid-key'

export function getSkeletonKeyTone(skeleton: SkeletonTemplate): KeyTone {
  const bg = skeleton.backgroundColor.toLowerCase()
  if (bg === '#f5f5f5') return 'high-key'
  if (bg === '#0f0f0f' || bg === '#2b2b2b') return 'low-key'
  return 'mid-key'
}

export function findSkeletonByIdOrCode(
  idOrCode: string
): SkeletonTemplate | undefined {
  const trimmed = idOrCode.trim().toLowerCase()
  if (!trimmed) return undefined
  const stripped = trimmed.replace(/^no\.?/, '')
  const padded = /^\d+$/.test(stripped) ? stripped.padStart(2, '0') : stripped

  return SKELETONS.find(
    (s) =>
      s.id.toLowerCase() === trimmed ||
      s.code.toLowerCase() === stripped ||
      s.code.toLowerCase() === padded
  )
}

export interface SearchSkeletonsParams {
  aspectRatio?: AspectRatio
  motion?: CompositionMotion
  query?: string
  keyTone?: KeyTone
  limit?: number
}

export function searchSkeletons(
  params: SearchSkeletonsParams = {}
): SkeletonTemplate[] {
  const q = params.query?.trim().toLowerCase()
  const filtered = SKELETONS.filter((s) => {
    if (params.aspectRatio && s.aspectRatio !== params.aspectRatio) return false
    if (params.motion && s.motion !== params.motion) return false
    if (params.keyTone && getSkeletonKeyTone(s) !== params.keyTone) return false
    if (q) {
      const hay = [
        s.id,
        s.code,
        `no.${s.code}`,
        s.title,
        s.titleEn,
        s.description,
        MOTION_META[s.motion].label,
        MOTION_META[s.motion].labelEn,
        ...s.tags,
      ]
        .join(' ')
        .toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })

  if (params.limit && params.limit > 0) {
    return filtered.slice(0, params.limit)
  }
  return filtered
}

export interface RecommendParams {
  brief: string
  aspectRatio?: AspectRatio
  motion?: CompositionMotion
  count?: number
}

export interface SkeletonRecommendation {
  skeleton: SkeletonTemplate
  score: number
  keyTone: KeyTone
  matchReasons: string[]
  suggestedAdjustments: SkeletonAdjustments
}

const ASPECT_HINTS: Array<{ ratio: AspectRatio; patterns: RegExp[]; label: string }> = [
  {
    ratio: '9:16',
    patterns: [/9\s*[:：/x×]\s*16/, /竖版|竖屏|手机壁纸|锁屏|电影海报|抖音|reels|shorts|vertical|wallpaper/i],
    label: '匹配竖版 9:16 场景',
  },
  {
    ratio: '3:4',
    patterns: [/3\s*[:：/x×]\s*4/, /小红书|杂志|画报|封面图|展讯|xhs|editorial|portrait/i],
    label: '匹配 3:4 封面/海报比例',
  },
  {
    ratio: '16:9',
    patterns: [/16\s*[:：/x×]\s*9/, /横版|横屏|横签|头图|banner|youtube|b站|bilibili|电影剧照|宽屏|widescreen|hero/i],
    label: '匹配 16:9 横版宽画幅',
  },
  {
    ratio: '1:1',
    patterns: [/1\s*[:：/x×]\s*1/, /专辑|唱片|黑胶|方图|头像|logo|album|vinyl|square/i],
    label: '匹配 1:1 专辑/方图比例',
  },
]

const MOTION_HINTS: Array<{ motion: CompositionMotion; patterns: RegExp[]; label: string }> = [
  {
    motion: 'diagonal-slice',
    patterns: [/斜切|穿插|梯带|斜带|锋利|冲击|破界|分裂|斜角|slash|slice|blade|ladder|film|shear|brutalist/i],
    label: '契合「斜切穿插」视觉冲击力',
  },
  {
    motion: 'center-focus',
    patterns: [/居中|中心|对称|聚焦|三圆|叠圆|圆环|拱门|双幕|菱框|center|symmetry|circle|orb|ring|spotlight|monolith/i],
    label: '契合「中心聚焦」主视觉凝视',
  },
  {
    motion: 'golden-ratio',
    patterns: [/留白|黄金|极简|非对称|呼吸|三分|悬臂|大白场|minimal|negative space|golden|asymmetric|quiet/i],
    label: '契合「黄金分割」大留白呼吸感',
  },
  {
    motion: 'diagonal-axis',
    patterns: [/动感|速度|轨迹|斜翼|斜光|攀升|阶梯|动态|菱形|diagonal|dynamic|kinetic|motion|speed|beam/i],
    label: '契合「对角线」动势引导',
  },
  {
    motion: 'layered-collage',
    patterns: [/拼贴|胶片|手账|叠层|多图|画框|半透|悬浮卡|排版|画报|封套|collage|layered|film|frame|card|deck/i],
    label: '契合「叠层拼贴」多卡面叙事',
  },
]

/**
 * Deterministic ZH/EN semantic matcher that recommends the best Notan skeletons
 * and optional parameter tweaks (e.g. invert / blur) from a creative brief.
 */
export function recommendSkeletons({
  brief,
  aspectRatio,
  motion,
  count = 4,
}: RecommendParams): SkeletonRecommendation[] {
  const text = brief.trim()
  const lower = text.toLowerCase()

  // 1. Detect implicit ratio & motion from natural language when not explicitly constrained
  let inferredRatio: AspectRatio | undefined = aspectRatio
  let ratioReason = ''
  if (!inferredRatio) {
    for (const hint of ASPECT_HINTS) {
      if (hint.patterns.some((p) => p.test(text))) {
        inferredRatio = hint.ratio
        ratioReason = hint.label
        break
      }
    }
  } else {
    ratioReason = `已锁定画幅 ${inferredRatio}`
  }

  const inferredMotions = new Set<CompositionMotion>()
  const motionReasons = new Map<CompositionMotion, string>()
  if (motion) {
    inferredMotions.add(motion)
    motionReasons.set(motion, `已锁定动线「${MOTION_META[motion].label}」`)
  } else {
    for (const hint of MOTION_HINTS) {
      if (hint.patterns.some((p) => p.test(text))) {
        inferredMotions.add(hint.motion)
        motionReasons.set(hint.motion, hint.label)
      }
    }
  }

  // 2. Detect lighting / mood polarity preference
  const wantsLowKey = /暗黑|暗调|夜|赛博|剧场|霓虹|电影感|史诗|悬疑|神秘|黑胶|cyber|dark|night|noir|neon|moody|cinema/i.test(
    text
  )
  const wantsHighKey = /极简|高调|清新|留白|亮底|白场|素雅|画报|杂志|minimal|bright|clean|editorial|white|airy/i.test(
    text
  )
  const wantsSoftDepth = /虚化|柔焦|雾|景深|朦胧|氛围|氛围感|mist|blur|bokeh|fog|atmosphere/i.test(
    text
  )

  const tokens = lower
    .split(/[\s,，。、;；|/]+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2)

  const pool = SKELETONS.filter((s) => {
    if (aspectRatio && s.aspectRatio !== aspectRatio) return false
    if (motion && s.motion !== motion) return false
    return true
  })

  const scored: SkeletonRecommendation[] = pool.map((skeleton) => {
    let score = 10
    const reasons: string[] = []
    const keyTone = getSkeletonKeyTone(skeleton)
    const adj = getDefaultAdjustments(skeleton)

    if (inferredRatio && skeleton.aspectRatio === inferredRatio) {
      score += 40
      if (ratioReason) reasons.push(ratioReason)
    }

    if (inferredMotions.has(skeleton.motion)) {
      score += 28
      const r = motionReasons.get(skeleton.motion)
      if (r) reasons.push(r)
    }

    if (wantsLowKey && !wantsHighKey) {
      if (keyTone === 'low-key') {
        score += 18
        reasons.push('暗调低反差氛围匹配')
      } else if (keyTone === 'high-key') {
        score += 4
        adj.invert = true
      }
    } else if (wantsHighKey && !wantsLowKey) {
      if (keyTone === 'high-key') {
        score += 18
        reasons.push('高调亮底呼吸感匹配')
      }
    }

    if (wantsSoftDepth) {
      adj.blur = Math.min(44, skeleton.defaultBlur + 6)
      reasons.push('已适度增强背景柔焦景深')
    }

    // Tag & description lexical overlaps
    const hay = `${skeleton.title} ${skeleton.titleEn} ${skeleton.description} ${skeleton.tags.join(' ')}`.toLowerCase()
    let keywordHits = 0
    for (const tag of skeleton.tags) {
      if (lower.includes(tag.toLowerCase())) {
        score += 14
        keywordHits++
      }
    }
    for (const token of tokens) {
      if (hay.includes(token)) {
        score += 7
        keywordHits++
      }
    }
    if (keywordHits > 0) {
      reasons.push(`关键词标签命中 (${skeleton.tags.slice(0, 2).join(' / ')})`)
    }

    if (reasons.length === 0) {
      reasons.push(`${skeleton.aspectRatio} · ${MOTION_META[skeleton.motion].label}`)
    }

    return {
      skeleton,
      score,
      keyTone,
      matchReasons: Array.from(new Set(reasons)).slice(0, 3),
      suggestedAdjustments: adj,
    }
  })

  scored.sort((a, b) => b.score - a.score || Number(a.skeleton.code) - Number(b.skeleton.code))
  return scored.slice(0, Math.max(1, count))
}

export interface DeepLinkParams {
  baseUrl?: string
  tab?: 'gallery' | 'wash' | 'ai-hub'
  aspectRatio?: AspectRatio | 'all'
  motion?: CompositionMotion | 'all'
  query?: string
  skeletonIdOrCode?: string
  adjustments?: Partial<SkeletonAdjustments>
  language?: PromptLanguage
  model?: PromptTargetModel
}

export const DEFAULT_SITE_URL = 'https://lwj2006101.github.io/notandeck'

export function buildDeepLinkUrl(params: DeepLinkParams): string {
  const base = (params.baseUrl || DEFAULT_SITE_URL).replace(/\/+$/, '')
  const search = new URLSearchParams()

  if (params.tab && params.tab !== 'gallery') search.set('tab', params.tab)
  if (params.aspectRatio && params.aspectRatio !== 'all') {
    search.set('ratio', params.aspectRatio)
  }
  if (params.motion && params.motion !== 'all') {
    search.set('motion', params.motion)
  }
  if (params.query?.trim()) search.set('q', params.query.trim())
  if (params.skeletonIdOrCode) search.set('skeleton', params.skeletonIdOrCode)

  if (params.adjustments) {
    if (params.adjustments.flipX) search.set('flipX', '1')
    if (params.adjustments.flipY) search.set('flipY', '1')
    if (params.adjustments.invert) search.set('invert', '1')
    if (typeof params.adjustments.blur === 'number') {
      search.set('blur', String(Math.round(params.adjustments.blur)))
    }
    if (
      typeof params.adjustments.contrast === 'number' &&
      Math.abs(params.adjustments.contrast - 1) > 0.01
    ) {
      search.set('contrast', params.adjustments.contrast.toFixed(2))
    }
  }

  if (params.language && params.language !== 'zh') search.set('lang', params.language)
  if (params.model && params.model !== 'universal') search.set('model', params.model)

  const qs = search.toString()
  return qs ? `${base}/?${qs}` : `${base}/`
}
