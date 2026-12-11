import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type DragEvent,
} from 'react'
import {
  Check,
  Columns2,
  Contrast,
  Copy,
  Download,
  FlipHorizontal2,
  ImagePlus,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Upload,
} from 'lucide-react'
import type { AspectRatio, WashSettings } from '../types/skeleton'
import {
  createBuiltInSampleImage,
  DEFAULT_WASH_SETTINGS,
  processImageToSkeleton,
} from '../utils/imageProcessor'
import { buildAntiPollutionPrompt } from '../utils/prompts'
import { triggerDownload } from '../utils/svgBuilder'

interface WashConverterViewProps {
  onToast: (message: string) => void
}

type CompareMode = 'split' | 'slider'

const WASH_PRESETS: Array<{ name: string; desc: string; settings: Partial<WashSettings> }> = [
  {
    name: '标准 Notan 拆解',
    desc: '5阶均衡明暗',
    settings: { detailErase: 14, toneLevels: 5, contrast: 1.35, edgeSoften: 4 },
  },
  {
    name: '强去文字 / 极简块面',
    desc: '4阶大幅抹除细节',
    settings: { detailErase: 20, toneLevels: 4, contrast: 1.55, edgeSoften: 6 },
  },
  {
    name: '柔和景深油画感',
    desc: '6阶丝滑柔焦过渡',
    settings: { detailErase: 24, toneLevels: 6, contrast: 1.25, edgeSoften: 11 },
  },
  {
    name: '高反差三阶剪影',
    desc: '极强黑白灰视觉锚点',
    settings: { detailErase: 12, toneLevels: 3, contrast: 1.85, edgeSoften: 2 },
  },
]

function detectClosestAspectRatio(w: number, h: number): AspectRatio {
  if (!w || !h) return '3:4'
  const r = w / h
  const candidates: Array<{ key: AspectRatio; val: number }> = [
    { key: '16:9', val: 16 / 9 },
    { key: '1:1', val: 1 },
    { key: '3:4', val: 3 / 4 },
    { key: '9:16', val: 9 / 16 },
  ]
  let best = candidates[0]
  for (const c of candidates) {
    if (Math.abs(c.val - r) < Math.abs(best.val - r)) {
      best = c
    }
  }
  return best.key
}

export function WashConverterView({ onToast }: WashConverterViewProps) {
  const [sourceUrl, setSourceUrl] = useState<string | null>(null)
  const [sourceName, setSourceName] = useState<string>('')
  const [sourceDims, setSourceDims] = useState<{ width: number; height: number } | null>(null)
  const [settings, setSettings] = useState<WashSettings>(DEFAULT_WASH_SETTINGS)
  const [compareMode, setCompareMode] = useState<CompareMode>('split')
  const [sliderPos, setSliderPos] = useState(50)
  const [isDraggingOver, setIsDraggingOver] = useState(false)
  const [copiedPrompt, setCopiedPrompt] = useState(false)
  const [downloading, setDownloading] = useState(false)

  const imgRef = useRef<HTMLImageElement | null>(null)
  const outputCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const loadImageUrl = useCallback(
    (url: string, label: string, revokeOld = false) => {
      const img = new Image()
      img.onload = () => {
        if (revokeOld && sourceUrl && sourceUrl.startsWith('blob:')) {
          URL.revokeObjectURL(sourceUrl)
        }
        imgRef.current = img
        setSourceUrl(url)
        setSourceName(label)
        setSourceDims({ width: img.naturalWidth, height: img.naturalHeight })
      }
      img.onerror = () => {
        onToast('图片解码失败，请尝试 PNG / JPG / WebP 格式')
      }
      img.src = url
    },
    [onToast, sourceUrl]
  )

  const handleFile = useCallback(
    (file: File | null | undefined) => {
      if (!file) return
      if (!file.type.startsWith('image/')) {
        onToast('请上传图片文件（PNG / JPG / WebP）')
        return
      }
      const objectUrl = URL.createObjectURL(file)
      loadImageUrl(objectUrl, file.name, true)
    },
    [loadImageUrl, onToast]
  )

  // Support Ctrl+V image pasting directly inside the Wash Lab
  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items
      if (!items) return
      for (const item of items) {
        if (item.type.startsWith('image/')) {
          const file = item.getAsFile()
          if (file) {
            handleFile(file)
            onToast('已从剪贴板导入图片')
            break
          }
        }
      }
    }
    window.addEventListener('paste', onPaste)
    return () => window.removeEventListener('paste', onPaste)
  }, [handleFile, onToast])

  // Real-time local Canvas processing whenever image or settings update
  useEffect(() => {
    if (!sourceUrl || !imgRef.current || !outputCanvasRef.current) return
    const rafId = requestAnimationFrame(() => {
      if (imgRef.current && outputCanvasRef.current) {
        processImageToSkeleton(imgRef.current, outputCanvasRef.current, settings, 960)
      }
    })
    return () => cancelAnimationFrame(rafId)
  }, [sourceUrl, settings, compareMode])

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDraggingOver(false)
    const file = e.dataTransfer.files?.[0]
    handleFile(file)
  }

  const handleLoadSample = (preset: 'poster' | 'cinema' | 'editorial') => {
    const sample = createBuiltInSampleImage(preset)
    if (sample.dataUrl) {
      loadImageUrl(sample.dataUrl, sample.label, true)
      onToast(`已载入「${sample.label}」`)
    }
  }

  const handleDownloadPng = () => {
    if (!imgRef.current || downloading) return
    setDownloading(true)
    try {
      const exportCanvas = document.createElement('canvas')
      const { width, height } = processImageToSkeleton(
        imgRef.current,
        exportCanvas,
        settings,
        2200
      )
      const baseName = sourceName.replace(/\.[^.]+$/, '').replace(/[^a-zA-Z0-9\u4e00-\u9fa5_-]/g, '') || 'custom'
      const filename = `washed-skeleton-${baseName}-${settings.toneLevels}tone-${width}x${height}.png`

      exportCanvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob)
          triggerDownload(url, filename)
          setTimeout(() => URL.revokeObjectURL(url), 4000)
        } else {
          triggerDownload(exportCanvas.toDataURL('image/png'), filename)
        }
        onToast(`已导出洗图结果 PNG (${width}×${height})`)
        setTimeout(() => setDownloading(false), 500)
      }, 'image/png', 1.0)
    } catch {
      onToast('导出失败，请重试')
      setDownloading(false)
    }
  }

  const handleCopyPrompt = async () => {
    const ratio = sourceDims
      ? detectClosestAspectRatio(sourceDims.width, sourceDims.height)
      : '3:4'
    const text = buildAntiPollutionPrompt({
      language: 'zh',
      model: 'universal',
      customAspectRatio: ratio,
    })
    try {
      await navigator.clipboard.writeText(text)
      setCopiedPrompt(true)
      onToast(`已复制防污染构图参考 Prompt (匹配画幅 ${ratio})`)
      setTimeout(() => setCopiedPrompt(false), 1600)
    } catch {
      onToast('复制失败，请检查浏览器剪贴板权限')
    }
  }

  // Preview tonal ramp swatches for current quantization level
  const toneSwatches = useMemo(() => {
    const levels = Math.max(3, Math.min(8, settings.toneLevels))
    return Array.from({ length: levels }, (_, i) => {
      const v = Math.round(15 + (i / (levels - 1)) * (245 - 15))
      const hex = `#${v.toString(16).padStart(2, '0').repeat(3)}`
      return hex
    })
  }, [settings.toneLevels])

  return (
    <main className="max-w-[1600px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
      {/* Compact Header Strip */}
      <div className="flex flex-wrap items-end justify-between gap-4 pb-5 mb-6 border-b border-[#e2e2df]">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7a7a75]">
            LOCAL IMAGE-TO-SKELETON WASH LAB
          </p>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#0f0f0f] mt-1">
            在线构图洗图器
          </h2>
          <p className="text-xs sm:text-[13px] text-[#5c5c58] mt-1">
            拖入任意喜欢的海报、插画或剧照，一键抹除文字与繁杂纹理，提炼纯净的 Notan 黑白灰版式骨架用于 AI 垫图。
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 bg-white border border-[#dfdfd9] px-3 py-1.5 text-[11px] text-[#40403d]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#0f0f0f]" />
          <span>纯前端本地浏览器运算 · 你的图片绝不会上传或出现在公共图库中</span>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start select-none">
        {/* Left/Center Comparison Canvas Stage (8 cols) */}
        <section className="lg:col-span-8 bg-white border border-[#dfdfd9] flex flex-col">
          {/* Stage Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-[#e5e5e1] bg-[#fafaf9]">
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-mono text-[11px] text-[#0f0f0f] font-medium truncate max-w-[220px]">
                {sourceName || '等待载入参考图'}
              </span>
              {sourceDims && (
                <span className="font-mono text-[10px] text-[#7a7a75] bg-[#efefec] px-1.5 py-0.5">
                  {sourceDims.width} × {sourceDims.height}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {sourceUrl && (
                <>
                  <div className="inline-flex border border-[#d6d6d2] bg-white p-0.5 text-[11px]">
                    <button
                      type="button"
                      onClick={() => setCompareMode('split')}
                      className={`inline-flex items-center gap-1 px-2 py-0.5 cursor-pointer transition-colors ${
                        compareMode === 'split'
                          ? 'bg-[#0f0f0f] text-white'
                          : 'text-[#666662] hover:text-[#0f0f0f]'
                      }`}
                    >
                      <Columns2 className="w-3 h-3" />
                      左右对照
                    </button>
                    <button
                      type="button"
                      onClick={() => setCompareMode('slider')}
                      className={`inline-flex items-center gap-1 px-2 py-0.5 cursor-pointer transition-colors ${
                        compareMode === 'slider'
                          ? 'bg-[#0f0f0f] text-white'
                          : 'text-[#666662] hover:text-[#0f0f0f]'
                      }`}
                    >
                      <SlidersHorizontal className="w-3 h-3" />
                      拉帘对比
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] border border-[#d6d6d2] bg-white hover:border-[#0f0f0f] text-[#0f0f0f] cursor-pointer transition-colors"
                  >
                    <Upload className="w-3 h-3" />
                    更换图片
                  </button>
                </>
              )}
            </div>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              handleFile(e.target.files?.[0])
              e.target.value = ''
            }}
          />

          {/* Stage Body */}
          {!sourceUrl ? (
            <div
              onDragOver={(e) => {
                e.preventDefault()
                setIsDraggingOver(true)
              }}
              onDragLeave={() => setIsDraggingOver(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`min-h-[470px] flex flex-col items-center justify-center p-8 text-center transition-colors cursor-pointer studio-canvas-grid ${
                isDraggingOver ? 'ring-2 ring-inset ring-[#0f0f0f] bg-[#e9e9e6]' : ''
              }`}
            >
              <div className="bg-white border border-[#d6d6d2] p-8 max-w-md w-full shadow-xs space-y-5">
                <div className="w-12 h-12 mx-auto bg-[#0f0f0f] text-[#f5f5f5] flex items-center justify-center">
                  <ImagePlus className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <p className="text-sm font-semibold text-[#0f0f0f]">
                    拖拽图片到此处，或点击选择本地文件
                  </p>
                  <p className="text-xs text-[#666662]">
                    支持 PNG / JPG / WebP，也支持直接 <span className="font-mono bg-[#f2f2ef] px-1 py-0.5 text-[#0f0f0f]">Ctrl+V</span> 粘贴截图
                  </p>
                </div>

                <div
                  className="pt-4 border-t border-[#ecece8] space-y-2.5"
                  onClick={(e) => e.stopPropagation()}
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7a7a75]">
                    或者直接体验内置样图
                  </p>
                  <div className="grid grid-cols-3 gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleLoadSample('poster')}
                      className="py-1.5 px-2 text-[11px] border border-[#dfdfd9] hover:border-[#0f0f0f] bg-[#fafaf9] text-[#2b2b2b] transition-colors cursor-pointer"
                    >
                      拼贴海报 3:4
                    </button>
                    <button
                      type="button"
                      onClick={() => handleLoadSample('cinema')}
                      className="py-1.5 px-2 text-[11px] border border-[#dfdfd9] hover:border-[#0f0f0f] bg-[#fafaf9] text-[#2b2b2b] transition-colors cursor-pointer"
                    >
                      横签版式 16:9
                    </button>
                    <button
                      type="button"
                      onClick={() => handleLoadSample('editorial')}
                      className="py-1.5 px-2 text-[11px] border border-[#dfdfd9] hover:border-[#0f0f0f] bg-[#fafaf9] text-[#2b2b2b] transition-colors cursor-pointer"
                    >
                      唱片封套 1:1
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div
              onDragOver={(e) => {
                e.preventDefault()
                setIsDraggingOver(true)
              }}
              onDragLeave={() => setIsDraggingOver(false)}
              onDrop={handleDrop}
              className={`min-h-[470px] p-4 sm:p-6 studio-canvas-grid flex items-center justify-center relative ${
                isDraggingOver ? 'ring-2 ring-inset ring-[#0f0f0f]' : ''
              }`}
            >
              {compareMode === 'split' ? (
                <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                  {/* Original Image Panel */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-mono uppercase tracking-wider text-[#52524e]">
                        BEFORE / 原图参考
                      </span>
                    </div>
                    <div className="bg-white border border-black/15 p-2 shadow-xs flex items-center justify-center select-none">
                      <img
                        src={sourceUrl}
                        alt="原图"
                        draggable={false}
                        className="max-h-[500px] w-auto max-w-full object-contain block pointer-events-none"
                        style={{
                          transform: settings.flipX ? 'scaleX(-1)' : undefined,
                        }}
                      />
                    </div>
                  </div>

                  {/* Washed Notan Skeleton Panel */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-mono uppercase tracking-wider text-[#0f0f0f] font-semibold">
                        AFTER / 黑白灰构图骨架 ({settings.toneLevels}阶)
                      </span>
                    </div>
                    <div className="bg-white border border-[#0f0f0f] p-2 shadow-sm flex items-center justify-center">
                      <canvas
                        ref={outputCanvasRef}
                        className="max-h-[500px] w-auto max-w-full object-contain block"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                /* Interactive Swipe Curtain Compare */
                <div className="w-full flex flex-col items-center gap-3">
                  <div className="relative inline-block bg-white border border-[#0f0f0f] p-2 shadow-sm max-w-full">
                    <div className="relative overflow-hidden select-none">
                      <canvas
                        ref={outputCanvasRef}
                        className="max-h-[520px] w-auto max-w-full block"
                      />
                      <div
                        className="absolute inset-0 overflow-hidden"
                        style={{
                          clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                        }}
                      >
                        <img
                          src={sourceUrl}
                          alt="原图对比"
                          className="w-full h-full object-contain block"
                          style={{
                            transform: settings.flipX ? 'scaleX(-1)' : undefined,
                          }}
                        />
                      </div>
                      {/* Divider Hairline */}
                      <div
                        className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-[#0f0f0f] shadow-[0_0_0_1px_#ffffff]"
                        style={{ left: `${sliderPos}%` }}
                      />
                      {/* Corner labels */}
                      <span className="pointer-events-none absolute top-2 left-2 bg-[#0f0f0f]/80 text-white px-2 py-0.5 text-[10px] font-mono">
                        原图
                      </span>
                      <span className="pointer-events-none absolute top-2 right-2 bg-white/90 text-[#0f0f0f] border border-black/15 px-2 py-0.5 text-[10px] font-mono">
                        骨架 ({settings.toneLevels}阶)
                      </span>
                    </div>
                  </div>

                  <div className="w-full max-w-md flex items-center gap-3 bg-white border border-[#dfdfd9] px-3 py-2">
                    <span className="font-mono text-[10px] text-[#666662] shrink-0">
                      原图
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={sliderPos}
                      onChange={(e) => setSliderPos(Number(e.target.value))}
                      className="swiss-slider"
                      aria-label="原图与洗图结果对比滑块"
                    />
                    <span className="font-mono text-[10px] text-[#0f0f0f] shrink-0">
                      骨架
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Right Controls Panel (4 cols) */}
        <aside className="lg:col-span-4 bg-white border border-[#dfdfd9] p-5 space-y-5">
          {/* Quick Presets */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#0f0f0f] font-semibold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                洗图风格预设
              </h3>
              <button
                type="button"
                onClick={() => setSettings(DEFAULT_WASH_SETTINGS)}
                className="inline-flex items-center gap-1 text-[11px] text-[#666662] hover:text-[#0f0f0f] cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                重置
              </button>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {WASH_PRESETS.map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() =>
                    setSettings((prev) => ({ ...prev, ...preset.settings }))
                  }
                  className="text-left p-2 border border-[#e3e3df] hover:border-[#0f0f0f] bg-[#fafaf9] hover:bg-white transition-colors cursor-pointer"
                >
                  <div className="text-xs font-medium text-[#0f0f0f]">
                    {preset.name}
                  </div>
                  <div className="text-[10px] text-[#7a7a75] mt-0.5">
                    {preset.desc}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Real-Time Algorithm Sliders */}
          <div className="space-y-4 pt-4 border-t border-[#ecece8]">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#0f0f0f] font-semibold">
              像素构图提炼参数
            </h3>

            {/* 1. Detail Erasure */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="wash-detail" className="font-medium text-[#2b2b2b]">
                  细节抹除强度（去文字/纹理）
                </label>
                <span className="font-mono text-[11px] text-[#666662]">
                  {settings.detailErase} px
                </span>
              </div>
              <input
                id="wash-detail"
                type="range"
                min={0}
                max={36}
                step={1}
                value={settings.detailErase}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    detailErase: Number(e.target.value),
                  }))
                }
                className="swiss-slider"
              />
            </div>

            {/* 2. Posterize Grayscale Levels (3-8) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="wash-levels" className="font-medium text-[#2b2b2b]">
                  灰阶压缩层级（Posterize）
                </label>
                <span className="font-mono text-[11px] text-[#0f0f0f] font-medium">
                  {settings.toneLevels} 阶黑白灰
                </span>
              </div>
              <input
                id="wash-levels"
                type="range"
                min={3}
                max={8}
                step={1}
                value={settings.toneLevels}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    toneLevels: Number(e.target.value),
                  }))
                }
                className="swiss-slider"
              />
              {/* Live Notan Swatch Bar */}
              <div className="flex h-3 border border-[#d4d4d0] overflow-hidden">
                {toneSwatches.map((hex, idx) => (
                  <div
                    key={`${hex}-${idx}`}
                    className="flex-1"
                    style={{ backgroundColor: hex }}
                    title={hex}
                  />
                ))}
              </div>
            </div>

            {/* 3. Contrast Enhancement */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="wash-contrast" className="font-medium text-[#2b2b2b]">
                  明暗对比度增强
                </label>
                <span className="font-mono text-[11px] text-[#666662]">
                  {Math.round(settings.contrast * 100)}%
                </span>
              </div>
              <input
                id="wash-contrast"
                type="range"
                min={0.6}
                max={2.4}
                step={0.05}
                value={settings.contrast}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    contrast: Number(e.target.value),
                  }))
                }
                className="swiss-slider"
              />
            </div>

            {/* 4. Edge Softening */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="wash-soften" className="font-medium text-[#2b2b2b]">
                  块面边缘柔化
                </label>
                <span className="font-mono text-[11px] text-[#666662]">
                  {settings.edgeSoften} px
                </span>
              </div>
              <input
                id="wash-soften"
                type="range"
                min={0}
                max={20}
                step={1}
                value={settings.edgeSoften}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    edgeSoften: Number(e.target.value),
                  }))
                }
                className="swiss-slider"
              />
            </div>

            {/* Flip & Invert Toggles */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() =>
                  setSettings((prev) => ({ ...prev, flipX: !prev.flipX }))
                }
                className={`inline-flex items-center justify-center gap-1.5 py-2 text-xs border transition-colors cursor-pointer ${
                  settings.flipX
                    ? 'bg-[#0f0f0f] text-white border-[#0f0f0f]'
                    : 'bg-[#fafaf9] text-[#2b2b2b] border-[#e2e2de] hover:border-[#0f0f0f]'
                }`}
              >
                <FlipHorizontal2 className="w-3.5 h-3.5" />
                水平镜像
              </button>

              <button
                type="button"
                onClick={() =>
                  setSettings((prev) => ({ ...prev, invert: !prev.invert }))
                }
                className={`inline-flex items-center justify-center gap-1.5 py-2 text-xs border transition-colors cursor-pointer ${
                  settings.invert
                    ? 'bg-[#0f0f0f] text-white border-[#0f0f0f]'
                    : 'bg-[#fafaf9] text-[#2b2b2b] border-[#e2e2de] hover:border-[#0f0f0f]'
                }`}
              >
                <Contrast className="w-3.5 h-3.5" />
                明暗反转
              </button>
            </div>
          </div>

          {/* Export & Prompt Actions */}
          <div className="pt-4 border-t border-[#ecece8] space-y-2">
            <button
              type="button"
              disabled={!sourceUrl}
              onClick={handleDownloadPng}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#0f0f0f] hover:bg-[#262626] disabled:bg-[#cfcfca] disabled:text-[#7a7a75] text-[#f5f5f5] py-2.5 px-4 text-xs font-medium tracking-wide transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              {downloading ? (
                <Check className="w-4 h-4" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              <span>
                {!sourceUrl
                  ? '请先载入图片'
                  : downloading
                    ? '已下载 PNG'
                    : '一键下载无水印骨架 PNG'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleCopyPrompt}
              className="w-full inline-flex items-center justify-center gap-2 border border-[#0f0f0f] bg-white hover:bg-[#0f0f0f] hover:text-white text-[#0f0f0f] py-2 px-4 text-xs font-medium transition-colors cursor-pointer"
            >
              {copiedPrompt ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>
                {copiedPrompt ? '已复制防污染 Prompt' : '复制配套防污染参考 Prompt'}
              </span>
            </button>
          </div>
        </aside>
      </div>
    </main>
  )
}
