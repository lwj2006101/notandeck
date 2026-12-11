export type AspectRatio = '16:9' | '3:4' | '9:16' | '1:1'

export type CompositionMotion =
  | 'diagonal-slice'
  | 'center-focus'
  | 'golden-ratio'
  | 'diagonal-axis'
  | 'layered-collage'

export interface SkeletonTemplate {
  /** Unique catalog identifier, e.g. "sk-169-01" */
  id: string
  /** Display catalog number, e.g. "01" */
  code: string
  /** Chinese artistic title */
  title: string
  /** English studio subtitle */
  titleEn: string
  /** Aspect ratio category */
  aspectRatio: AspectRatio
  /** Primary compositional flow / motion category */
  motion: CompositionMotion
  /** Base SVG viewBox width (export PNG is 2x this width) */
  width: number
  /** Base SVG viewBox height (export PNG is 2x this height) */
  height: number
  /** Default depth-of-field blur stdDeviation applied to bgSvg */
  defaultBlur: number
  /** Base canvas fill color from the Notan monochrome ramp (#0f0f0f - #f5f5f5) */
  backgroundColor: string
  /** Brief composition notes for designers & AI artists */
  description: string
  /** Optional multi-image container slot mapping guide for graphic collage posters */
  slotGuide?: string
  /** Short descriptive tags */
  tags: string[]
  /**
   * Background atmospheric shapes (blurred dynamically by stdDeviation = blur).
   * Extend edge-touching shapes slightly past viewBox bounds for halo-free clipping.
   */
  bgSvg: string
  /**
   * Optional midground transition shapes (blurred gently at ~0.42x stdDeviation)
   * for subtle photographic multi-plane depth.
   */
  midSvg?: string
  /**
   * Crisp, razor-sharp foreground focal planes, ribbons, frames, and Swiss guide lines.
   */
  fgSvg: string
}

export interface SkeletonAdjustments {
  flipX: boolean
  flipY: boolean
  invert: boolean
  blur: number
  contrast: number // 0.5 to 2.0, default 1.0
}

export type PromptLanguage = 'zh' | 'en'
export type PromptTargetModel = 'universal' | 'midjourney' | 'flux'

export interface WashSettings {
  /** Detail erasure pre-blur radius (0 - 36 px) */
  detailErase: number
  /** Quantization / posterize tonal steps (3 - 8 levels) */
  toneLevels: number
  /** Contrast enhancement factor (0.6 - 2.4) */
  contrast: number
  /** Edge softening post-blur radius (0 - 20 px) */
  edgeSoften: number
  /** Invert light/dark Notan polarity */
  invert: boolean
  /** Horizontal flip */
  flipX: boolean
}
