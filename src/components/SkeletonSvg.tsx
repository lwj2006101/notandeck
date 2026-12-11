import { useId, useMemo } from 'react'
import type { SkeletonAdjustments, SkeletonTemplate } from '../types/skeleton'
import { getDefaultAdjustments } from '../utils/svgBuilder'

interface SkeletonSvgProps {
  skeleton: SkeletonTemplate
  adjustments?: SkeletonAdjustments
  className?: string
}

/**
 * Renders a curated Notan SVG skeleton with isolated per-instance filter IDs,
 * dynamic depth-of-field Gaussian blur, flip transforms, contrast, and polarity invert.
 */
export function SkeletonSvg({
  skeleton,
  adjustments,
  className = 'w-full h-full block',
}: SkeletonSvgProps) {
  const rawId = useId()
  const uid = useMemo(() => rawId.replace(/[^a-zA-Z0-9_-]/g, ''), [rawId])

  const adj = adjustments ?? getDefaultAdjustments(skeleton)
  const { width: w, height: h } = skeleton

  const blur = Math.max(0, adj.blur)
  const midBlur = Number((blur * 0.42).toFixed(2))
  const contrast = Math.max(0.4, Math.min(2.2, adj.contrast))
  const needsToneFilter = adj.invert || Math.abs(contrast - 1) > 0.005

  const slope = adj.invert ? -contrast : contrast
  const intercept = adj.invert
    ? 0.5 + 0.5 * contrast
    : 0.5 - 0.5 * contrast

  const scaleX = adj.flipX ? -1 : 1
  const tx = adj.flipX ? w : 0
  const scaleY = adj.flipY ? -1 : 1
  const ty = adj.flipY ? h : 0
  const hasFlip = adj.flipX || adj.flipY
  const flipTransform = hasFlip
    ? `translate(${tx} ${ty}) scale(${scaleX} ${scaleY})`
    : undefined

  const clipId = `clip-${uid}`
  const bgBlurId = `blur-bg-${uid}`
  const midBlurId = `blur-mid-${uid}`
  const toneId = `tone-${uid}`

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="xMidYMid meet"
      className={className}
      role="img"
      aria-label={`${skeleton.title} (${skeleton.aspectRatio})`}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="0" width={w} height={h} />
        </clipPath>

        {blur > 0.1 && (
          <filter
            id={bgBlurId}
            filterUnits="userSpaceOnUse"
            x={-200}
            y={-200}
            width={w + 400}
            height={h + 400}
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation={blur} />
          </filter>
        )}

        {skeleton.midSvg && midBlur > 0.1 && (
          <filter
            id={midBlurId}
            filterUnits="userSpaceOnUse"
            x={-140}
            y={-140}
            width={w + 280}
            height={h + 280}
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation={midBlur} />
          </filter>
        )}

        {needsToneFilter && (
          <filter
            id={toneId}
            filterUnits="userSpaceOnUse"
            x={0}
            y={0}
            width={w}
            height={h}
            colorInterpolationFilters="sRGB"
          >
            <feComponentTransfer>
              <feFuncR type="linear" slope={slope} intercept={intercept} />
              <feFuncG type="linear" slope={slope} intercept={intercept} />
              <feFuncB type="linear" slope={slope} intercept={intercept} />
            </feComponentTransfer>
          </filter>
        )}
      </defs>

      <g filter={needsToneFilter ? `url(#${toneId})` : undefined}>
        <g clipPath={`url(#${clipId})`}>
          <g transform={flipTransform}>
            <rect
              x={-12}
              y={-12}
              width={w + 24}
              height={h + 24}
              fill={skeleton.backgroundColor}
            />
            <g
              filter={blur > 0.1 ? `url(#${bgBlurId})` : undefined}
              dangerouslySetInnerHTML={{ __html: skeleton.bgSvg }}
            />
            {skeleton.midSvg && (
              <g
                filter={midBlur > 0.1 ? `url(#${midBlurId})` : undefined}
                dangerouslySetInnerHTML={{ __html: skeleton.midSvg }}
              />
            )}
            <g dangerouslySetInnerHTML={{ __html: skeleton.fgSvg }} />
          </g>
        </g>
      </g>
    </svg>
  )
}
