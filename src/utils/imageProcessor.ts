import type { WashSettings } from '../types/skeleton'
import { DEFAULT_WASH_SETTINGS, washRgbaBuffer } from './washCore'

export { DEFAULT_WASH_SETTINGS }

/**
 * Pure local browser pixel pipeline:
 * Source image -> Canvas resize -> washRgbaBuffer (Luminance, Detail Blur,
 * Contrast, Invert, 3-8 level Notan Quantization, Edge Softening Blur).
 */
export function processImageToSkeleton(
  source: HTMLImageElement,
  targetCanvas: HTMLCanvasElement,
  settings: WashSettings,
  maxDimension = 1000
): { width: number; height: number } {
  const natW = source.naturalWidth || source.width
  const natH = source.naturalHeight || source.height
  if (!natW || !natH) return { width: 0, height: 0 }

  const scale = Math.min(1, maxDimension / Math.max(natW, natH))
  const w = Math.max(16, Math.round(natW * scale))
  const h = Math.max(16, Math.round(natH * scale))

  if (targetCanvas.width !== w || targetCanvas.height !== h) {
    targetCanvas.width = w
    targetCanvas.height = h
  }

  const ctx = targetCanvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) return { width: w, height: h }

  ctx.save()
  ctx.clearRect(0, 0, w, h)
  if (settings.flipX) {
    ctx.translate(w, 0)
    ctx.scale(-1, 1)
  }
  ctx.drawImage(source, 0, 0, w, h)
  ctx.restore()

  const imageData = ctx.getImageData(0, 0, w, h)
  washRgbaBuffer(imageData.data, w, h, settings)
  ctx.putImageData(imageData, 0, 0)
  return { width: w, height: h }
}

/**
 * Generates rich, zero-CORS synthetic sample posters locally on Canvas so users can
 * test the Image-to-Skeleton converter instantaneously without uploading a file first.
 */
export function createBuiltInSampleImage(
  preset: 'poster' | 'cinema' | 'editorial'
): { dataUrl: string; label: string } {
  const canvas = document.createElement('canvas')
  if (preset === 'cinema') {
    canvas.width = 960
    canvas.height = 540
  } else if (preset === 'editorial') {
    canvas.width = 720
    canvas.height = 720
  } else {
    canvas.width = 660
    canvas.height = 880
  }

  const ctx = canvas.getContext('2d')
  if (!ctx) return { dataUrl: '', label: '' }
  const { width: w, height: h } = canvas

  if (preset === 'poster') {
    // Editorial graphic collage poster with geometric planes, tilted film strip & typography clutter
    const bg = ctx.createLinearGradient(0, 0, w, h)
    bg.addColorStop(0, '#f4efe6')
    bg.addColorStop(1, '#d8d2c7')
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, w, h)

    // Large circular focal disc
    ctx.fillStyle = '#c84b31'
    ctx.beginPath()
    ctx.arc(w * 0.42, h * 0.34, w * 0.25, 0, Math.PI * 2)
    ctx.fill()

    // Heavy asymmetric graphic blocks
    ctx.fillStyle = '#1d3557'
    ctx.fillRect(w * 0.14, h * 0.44, w * 0.56, h * 0.4)

    // Tilted ribbon sash
    ctx.save()
    ctx.translate(w * 0.5, h * 0.52)
    ctx.rotate(-0.28)
    ctx.fillStyle = '#141414'
    ctx.fillRect(-w * 0.65, -48, w * 1.3, 96)
    ctx.restore()

    // Frosted translucent overlay card
    ctx.fillStyle = 'rgba(255, 250, 242, 0.84)'
    ctx.fillRect(w * 0.34, h * 0.36, w * 0.52, h * 0.32)

    // Fine decorative stripes & clutter typography (to demonstrate erasure)
    ctx.strokeStyle = 'rgba(20, 20, 20, 0.35)'
    ctx.lineWidth = 2
    for (let y = h * 0.72; y < h * 0.92; y += 10) {
      ctx.beginPath()
      ctx.moveTo(w * 0.14, y)
      ctx.lineTo(w * 0.46, y)
      ctx.stroke()
    }

    ctx.fillStyle = '#141414'
    ctx.font = 'bold 52px sans-serif'
    ctx.fillText('GRAPHIC 26', 44, 108)
    ctx.font = '20px sans-serif'
    ctx.fillStyle = '#3d3d3d'
    ctx.fillText('NOTAN COMPOSITION STUDY · VOL.04', 46, 144)
    ctx.fillText('ARCHIVE / SWISS EDITORIAL', 46, h - 42)
    return { dataUrl: canvas.toDataURL('image/png'), label: '拼贴海报样图 (3:4)' }
  }

  if (preset === 'cinema') {
    // Graphic widescreen banner with overlapping translucent circles & tonal blocks
    const bg = ctx.createLinearGradient(0, 0, w, h)
    bg.addColorStop(0, '#102138')
    bg.addColorStop(0.55, '#d6e4f0')
    bg.addColorStop(1, '#3b526b')
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, w, h)

    ctx.fillStyle = '#14233c'
    ctx.fillRect(36, 36, 180, 180)
    ctx.fillRect(w - 220, h - 200, 180, 164)

    const circles = [0.36, 0.5, 0.64]
    circles.forEach((cxRatio, idx) => {
      ctx.fillStyle = 'rgba(20, 32, 52, 0.72)'
      ctx.beginPath()
      ctx.arc(w * cxRatio, h * 0.5, 118, 0, Math.PI * 2)
      ctx.fill()
      if (idx === 2) {
        ctx.strokeStyle = '#ffffff'
        ctx.lineWidth = 5
        ctx.stroke()
      }
    })

    // Typography clutter to wash out
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 38px sans-serif'
    ctx.fillText('TRIPLE ORB BANNER // 04', 48, h - 44)
    return { dataUrl: canvas.toDataURL('image/png'), label: '横签版式样图 (16:9)' }
  }

  // Editorial square album cover
  ctx.fillStyle = '#efe8db'
  ctx.fillRect(0, 0, w, h)

  ctx.fillStyle = '#d9483b'
  ctx.beginPath()
  ctx.arc(w * 0.62, h * 0.38, w * 0.27, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = '#1b4332'
  ctx.fillRect(w * 0.1, h * 0.48, w * 0.54, h * 0.42)

  ctx.fillStyle = '#141414'
  ctx.beginPath()
  ctx.moveTo(w * 0.05, h * 0.85)
  ctx.lineTo(w * 0.76, h * 0.12)
  ctx.lineTo(w * 0.88, h * 0.24)
  ctx.lineTo(w * 0.17, h * 0.96)
  ctx.closePath()
  ctx.fill()

  ctx.fillStyle = '#f8f4ec'
  ctx.fillRect(w * 0.44, h * 0.54, w * 0.38, h * 0.26)
  ctx.fillStyle = '#141414'
  ctx.font = 'bold 34px sans-serif'
  ctx.fillText('MODERN', w * 0.48, h * 0.65)
  ctx.fillText('ARCHIVE', w * 0.48, h * 0.72)

  return { dataUrl: canvas.toDataURL('image/png'), label: '专辑封面样图 (1:1)' }
}
