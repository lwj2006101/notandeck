import type { SkeletonAdjustments, SkeletonTemplate } from '../types/skeleton'

export function getDefaultAdjustments(
  skeleton: SkeletonTemplate
): SkeletonAdjustments {
  return {
    flipX: false,
    flipY: false,
    invert: false,
    blur: skeleton.defaultBlur,
    contrast: 1,
  }
}

export function getExportDimensions(skeleton: SkeletonTemplate): {
  width: number
  height: number
} {
  return {
    width: skeleton.width * 2,
    height: skeleton.height * 2,
  }
}

/**
 * Generates a completely self-contained, halo-free SVG string with dynamic
 * depth-of-field Gaussian blur, flip transforms, contrast, and Notan inversion.
 * Safe for both inline rendering and standalone Blob -> Canvas 2x PNG export.
 */
export function buildStandaloneSvgString(
  skeleton: SkeletonTemplate,
  adjustments: SkeletonAdjustments,
  uid: string,
  scale = 2
): string {
  const { width: w, height: h } = skeleton
  const exportW = Math.round(w * scale)
  const exportH = Math.round(h * scale)

  const blur = Math.max(0, adjustments.blur)
  const midBlur = Number((blur * 0.42).toFixed(2))
  const contrast = Math.max(0.4, Math.min(2.2, adjustments.contrast))
  const needsToneFilter = adjustments.invert || Math.abs(contrast - 1) > 0.005

  const slope = adjustments.invert ? -contrast : contrast
  const intercept = adjustments.invert
    ? 0.5 + 0.5 * contrast
    : 0.5 - 0.5 * contrast

  const scaleX = adjustments.flipX ? -1 : 1
  const tx = adjustments.flipX ? w : 0
  const scaleY = adjustments.flipY ? -1 : 1
  const ty = adjustments.flipY ? h : 0
  const hasFlip = adjustments.flipX || adjustments.flipY
  const flipTransform = hasFlip
    ? ` transform="translate(${tx} ${ty}) scale(${scaleX} ${scaleY})"`
    : ''

  const clipId = `clip-${uid}`
  const bgBlurId = `blur-bg-${uid}`
  const midBlurId = `blur-mid-${uid}`
  const toneId = `tone-${uid}`

  const defsParts: string[] = [
    `<clipPath id="${clipId}"><rect x="0" y="0" width="${w}" height="${h}" /></clipPath>`,
  ]

  if (blur > 0.1) {
    defsParts.push(
      `<filter id="${bgBlurId}" filterUnits="userSpaceOnUse" x="-200" y="-200" width="${w + 400}" height="${h + 400}" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${blur.toFixed(1)}" /></filter>`
    )
  }

  if (skeleton.midSvg && midBlur > 0.1) {
    defsParts.push(
      `<filter id="${midBlurId}" filterUnits="userSpaceOnUse" x="-140" y="-140" width="${w + 280}" height="${h + 280}" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${midBlur.toFixed(1)}" /></filter>`
    )
  }

  if (needsToneFilter) {
    defsParts.push(
      `<filter id="${toneId}" filterUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}" color-interpolation-filters="sRGB">` +
        `<feComponentTransfer>` +
        `<feFuncR type="linear" slope="${slope.toFixed(4)}" intercept="${intercept.toFixed(4)}" />` +
        `<feFuncG type="linear" slope="${slope.toFixed(4)}" intercept="${intercept.toFixed(4)}" />` +
        `<feFuncB type="linear" slope="${slope.toFixed(4)}" intercept="${intercept.toFixed(4)}" />` +
        `</feComponentTransfer>` +
        `</filter>`
    )
  }

  const bgLayer = `<g${blur > 0.1 ? ` filter="url(#${bgBlurId})"` : ''}>${skeleton.bgSvg}</g>`
  const midLayer = skeleton.midSvg
    ? `<g${midBlur > 0.1 ? ` filter="url(#${midBlurId})"` : ''}>${skeleton.midSvg}</g>`
    : ''
  const fgLayer = `<g>${skeleton.fgSvg}</g>`

  const artboardInner =
    `<rect x="-12" y="-12" width="${w + 24}" height="${h + 24}" fill="${skeleton.backgroundColor}" />` +
    bgLayer +
    midLayer +
    fgLayer

  const flippedGroup = hasFlip
    ? `<g${flipTransform}>${artboardInner}</g>`
    : artboardInner

  const clippedGroup = `<g clip-path="url(#${clipId})">${flippedGroup}</g>`
  const rootContent = needsToneFilter
    ? `<g filter="url(#${toneId})">${clippedGroup}</g>`
    : clippedGroup

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${exportW}" height="${exportH}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet">` +
    `<defs>${defsParts.join('')}</defs>` +
    rootContent +
    `</svg>`
  )
}

/**
 * Renders the adjusted SVG skeleton to an offscreen HTML5 Canvas at exact 2x
 * resolution (e.g. 1920x1080, 1200x1600) and triggers a clean watermark-free PNG download.
 */
export async function exportSkeletonToPng(
  skeleton: SkeletonTemplate,
  adjustments: SkeletonAdjustments
): Promise<{ width: number; height: number; filename: string }> {
  const { width: exportW, height: exportH } = getExportDimensions(skeleton)
  const uid = `exp-${skeleton.id}-${Date.now()}`
  const svgString = buildStandaloneSvgString(skeleton, adjustments, uid, 2)

  const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' })
  const url = URL.createObjectURL(blob)

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image()
      image.decoding = 'async'
      image.onload = () => resolve(image)
      image.onerror = () => reject(new Error('SVG 渲染失败，请重试'))
      image.src = url
    })

    const canvas = document.createElement('canvas')
    canvas.width = exportW
    canvas.height = exportH
    const ctx = canvas.getContext('2d')
    if (!ctx) {
      throw new Error('浏览器不支持 Canvas 2D 渲染')
    }

    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = 'high'
    ctx.clearRect(0, 0, exportW, exportH)
    ctx.drawImage(img, 0, 0, exportW, exportH)

    const ratioSlug = skeleton.aspectRatio.replace(':', 'x')
    const suffixParts: string[] = []
    if (adjustments.flipX) suffixParts.push('fx')
    if (adjustments.flipY) suffixParts.push('fy')
    if (adjustments.invert) suffixParts.push('inv')
    const suffix = suffixParts.length ? `-${suffixParts.join('_')}` : ''
    const filename = `skeleton-${skeleton.code}-${ratioSlug}-${exportW}x${exportH}${suffix}.png`

    const pngBlob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, 'image/png', 1.0)
    )

    if (pngBlob) {
      const downloadUrl = URL.createObjectURL(pngBlob)
      triggerDownload(downloadUrl, filename)
      setTimeout(() => URL.revokeObjectURL(downloadUrl), 4000)
    } else {
      const dataUrl = canvas.toDataURL('image/png')
      triggerDownload(dataUrl, filename)
    }

    return { width: exportW, height: exportH, filename }
  } finally {
    URL.revokeObjectURL(url)
  }
}

export function triggerDownload(href: string, filename: string): void {
  const link = document.createElement('a')
  link.href = href
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
