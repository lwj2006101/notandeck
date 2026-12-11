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
    // Sunset coastal poster with bold typography & textured sea details
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.65)
    sky.addColorStop(0, '#1e3a5f')
    sky.addColorStop(0.5, '#d96b43')
    sky.addColorStop(1, '#f4d38c')
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, w, h)

    // Glowing sun
    ctx.fillStyle = '#fff3cf'
    ctx.beginPath()
    ctx.arc(w * 0.36, h * 0.32, w * 0.2, 0, Math.PI * 2)
    ctx.fill()

    // Diagonal mountain range & foreground cliff
    ctx.fillStyle = '#3b2d47'
    ctx.beginPath()
    ctx.moveTo(0, h * 0.62)
    ctx.lineTo(w * 0.55, h * 0.44)
    ctx.lineTo(w, h * 0.58)
    ctx.lineTo(w, h)
    ctx.lineTo(0, h)
    ctx.closePath()
    ctx.fill()

    ctx.fillStyle = '#12131c'
    ctx.beginPath()
    ctx.moveTo(w * 0.45, h)
    ctx.lineTo(w * 0.64, h * 0.38)
    ctx.lineTo(w * 0.88, h * 0.38)
    ctx.lineTo(w, h * 0.52)
    ctx.lineTo(w, h)
    ctx.closePath()
    ctx.fill()

    // Simulated fine waves & clutter text (to showcase detail erasure!)
    ctx.strokeStyle = 'rgba(255,245,220,0.45)'
    ctx.lineWidth = 2
    for (let y = h * 0.65; y < h * 0.94; y += 11) {
      ctx.beginPath()
      ctx.moveTo(w * 0.06, y)
      ctx.lineTo(w * 0.42, y + 3)
      ctx.stroke()
    }

    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 54px sans-serif'
    ctx.fillText('HORIZON 2026', 44, 110)
    ctx.font = '20px sans-serif'
    ctx.fillStyle = 'rgba(255,255,255,0.85)'
    ctx.fillText('AUTUMN EXHIBITION · TOKYO / ZURICH', 46, 146)
    ctx.fillText('09.18 — 11.24 · GALLERY ARCHIVE', 46, h - 42)
    return { dataUrl: canvas.toDataURL('image/png'), label: '日落海报样图 (3:4)' }
  }

  if (preset === 'cinema') {
    // Neon cyberpunk street shot with bright vertical sign & dark silhouette
    const bg = ctx.createLinearGradient(0, 0, w, h)
    bg.addColorStop(0, '#090d1a')
    bg.addColorStop(0.55, '#192a4d')
    bg.addColorStop(1, '#3c1642')
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, w, h)

    // Bright misty center glow
    const glow = ctx.createRadialGradient(w * 0.56, h * 0.46, 15, w * 0.56, h * 0.46, 260)
    glow.addColorStop(0, '#7df9ff')
    glow.addColorStop(0.5, 'rgba(255,80,150,0.45)')
    glow.addColorStop(1, 'rgba(10,12,24,0)')
    ctx.fillStyle = glow
    ctx.fillRect(0, 0, w, h)

    // Perspective buildings
    ctx.fillStyle = '#0d111e'
    ctx.fillRect(0, 0, w * 0.28, h)
    ctx.fillRect(w * 0.78, 0, w * 0.22, h)

    // Diagonal light beam
    ctx.fillStyle = 'rgba(255, 224, 130, 0.78)'
    ctx.beginPath()
    ctx.moveTo(w * 0.34, 0)
    ctx.lineTo(w * 0.48, 0)
    ctx.lineTo(w * 0.72, h)
    ctx.lineTo(w * 0.52, h)
    ctx.closePath()
    ctx.fill()

    // Foreground figure silhouette
    ctx.fillStyle = '#0a0b10'
    ctx.beginPath()
    ctx.arc(w * 0.54, h * 0.43, 38, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillRect(w * 0.48, h * 0.5, w * 0.12, h * 0.5)

    // Fine window lights (clutter to wash out)
    ctx.fillStyle = '#ff6b9d'
    for (let row = 40; row < h - 40; row += 28) {
      ctx.fillRect(36, row, 52, 10)
      ctx.fillRect(108, row, 44, 10)
      ctx.fillRect(w - 140, row, 64, 10)
    }

    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 40px sans-serif'
    ctx.fillText('NEON DRIFT // EP.04', 48, h - 46)
    return { dataUrl: canvas.toDataURL('image/png'), label: '电影场景样图 (16:9)' }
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
