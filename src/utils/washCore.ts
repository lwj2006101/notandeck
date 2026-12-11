import type { WashSettings } from '../types/skeleton'

export const DEFAULT_WASH_SETTINGS: WashSettings = {
  detailErase: 14,
  toneLevels: 5,
  contrast: 1.35,
  edgeSoften: 4,
  invert: false,
  flipX: false,
}

/**
 * Fast O(W*H) 1D sliding-window box blur with clamped edges (no dark border halo).
 * Running 3 passes accurately approximates a true Gaussian blur at any radius.
 */
function boxBlurH(
  src: Float32Array,
  dst: Float32Array,
  w: number,
  h: number,
  radius: number
): void {
  const iarr = 1 / (radius + radius + 1)
  for (let y = 0; y < h; y++) {
    const rowOffset = y * w
    let ti = rowOffset
    let li = rowOffset
    let ri = rowOffset + radius
    const fv = src[rowOffset]
    const lv = src[rowOffset + w - 1]
    let val = (radius + 1) * fv

    for (let j = 0; j < radius; j++) {
      val += src[rowOffset + Math.min(j, w - 1)]
    }
    for (let j = 0; j <= radius; j++) {
      val += src[Math.min(ri++, rowOffset + w - 1)] - fv
      dst[ti++] = val * iarr
    }
    for (let j = radius + 1; j < w - radius; j++) {
      val += src[ri++] - src[li++]
      dst[ti++] = val * iarr
    }
    for (let j = w - radius; j < w; j++) {
      val += lv - src[Math.max(li++, rowOffset)]
      dst[ti++] = val * iarr
    }
  }
}

function boxBlurV(
  src: Float32Array,
  dst: Float32Array,
  w: number,
  h: number,
  radius: number
): void {
  const iarr = 1 / (radius + radius + 1)
  for (let x = 0; x < w; x++) {
    let ti = x
    let li = x
    let ri = x + radius * w
    const fv = src[x]
    const lv = src[x + (h - 1) * w]
    let val = (radius + 1) * fv

    for (let j = 0; j < radius; j++) {
      val += src[x + Math.min(j, h - 1) * w]
    }
    for (let j = 0; j <= radius; j++) {
      val += src[Math.min(ri, x + (h - 1) * w)] - fv
      ri += w
      dst[ti] = val * iarr
      ti += w
    }
    for (let j = radius + 1; j < h - radius; j++) {
      val += src[ri] - src[li]
      ri += w
      li += w
      dst[ti] = val * iarr
      ti += w
    }
    for (let j = h - radius; j < h; j++) {
      val += lv - src[Math.max(li, x)]
      li += w
      dst[ti] = val * iarr
      ti += w
    }
  }
}

function gaussianBlurLuminance(
  data: Float32Array,
  scratch: Float32Array,
  w: number,
  h: number,
  sigma: number
): void {
  if (sigma < 0.6 || w < 4 || h < 4) return
  const n = 3
  const wIdeal = Math.sqrt((12 * sigma * sigma) / n + 1)
  let wl = Math.floor(wIdeal)
  if (wl % 2 === 0) wl--
  const wu = wl + 2
  const mIdeal =
    (12 * sigma * sigma - n * wl * wl - 4 * n * wl - 3 * n) / (-4 * wl - 4)
  const m = Math.round(mIdeal)

  for (let i = 0; i < n; i++) {
    const size = i < m ? wl : wu
    const radius = Math.max(
      1,
      Math.min(Math.floor((size - 1) / 2), Math.floor(Math.min(w, h) / 2) - 1)
    )
    boxBlurH(data, scratch, w, h, radius)
    boxBlurV(scratch, data, w, h, radius)
  }
}

/**
 * Pure isomorphic Notan wash pipeline on an RGBA buffer (Browser Canvas & Node Sharp).
 * Luminance -> Detail Erasure Blur -> Contrast & Invert -> Quantization -> Edge Softening.
 */
export function washRgbaBuffer(
  pixels: Uint8ClampedArray | Uint8Array,
  w: number,
  h: number,
  settings: WashSettings
): void {
  const total = w * h
  if (total <= 0) return

  const lum = new Float32Array(total)
  const scratch = new Float32Array(total)

  for (let i = 0; i < total; i++) {
    const p = i * 4
    lum[i] = 0.299 * pixels[p] + 0.587 * pixels[p + 1] + 0.114 * pixels[p + 2]
  }

  const radiusFactor = Math.max(w, h) / 800

  if (settings.detailErase > 0.5) {
    gaussianBlurLuminance(lum, scratch, w, h, settings.detailErase * radiusFactor)
  }

  const levels = Math.max(3, Math.min(8, Math.round(settings.toneLevels)))
  const contrast = settings.contrast
  const invert = settings.invert
  const minOut = 15 // #0f0f0f
  const maxOut = 245 // #f5f5f5
  const outSpan = maxOut - minOut

  for (let i = 0; i < total; i++) {
    let v = (lum[i] - 127.5) * contrast + 127.5
    if (v < 0) v = 0
    else if (v > 255) v = 255
    if (invert) v = 255 - v

    const stepIdx = Math.min(levels - 1, Math.floor((v / 256) * levels))
    lum[i] = minOut + (stepIdx / (levels - 1)) * outSpan
  }

  if (settings.edgeSoften > 0.5) {
    gaussianBlurLuminance(lum, scratch, w, h, settings.edgeSoften * radiusFactor)
  }

  for (let i = 0; i < total; i++) {
    const val = Math.max(0, Math.min(255, Math.round(lum[i])))
    const p = i * 4
    pixels[p] = val
    pixels[p + 1] = val
    pixels[p + 2] = val
    pixels[p + 3] = 255
  }
}
