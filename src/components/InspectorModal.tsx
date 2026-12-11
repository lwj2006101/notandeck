import { useEffect, useMemo, useState } from 'react'
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Contrast,
  Copy,
  Download,
  FileCode2,
  FlipHorizontal2,
  FlipVertical2,
  Link2,
  Moon,
  RotateCcw,
  Sun,
  X,
} from 'lucide-react'
import { ASPECT_RATIO_META, MOTION_META } from '../data/skeletons'
import type {
  PromptLanguage,
  PromptTargetModel,
  SkeletonAdjustments,
  SkeletonTemplate,
} from '../types/skeleton'
import { buildAntiPollutionPrompt } from '../utils/prompts'
import { buildDeepLinkUrl } from '../utils/recommender'
import {
  buildStandaloneSvgString,
  exportSkeletonToPng,
  getDefaultAdjustments,
  getExportDimensions,
  triggerDownload,
} from '../utils/svgBuilder'
import { SkeletonSvg } from './SkeletonSvg'

interface InspectorModalProps {
  skeleton: SkeletonTemplate
  initialAdjustments?: Partial<SkeletonAdjustments>
  initialLang?: PromptLanguage
  initialModel?: PromptTargetModel
  onClose: () => void
  onNavigate?: (direction: -1 | 1) => void
  canNavigate?: boolean
  onToast: (message: string) => void
}

export function InspectorModal({
  skeleton,
  initialAdjustments,
  initialLang,
  initialModel,
  onClose,
  onNavigate,
  canNavigate = false,
  onToast,
}: InspectorModalProps) {
  const [adjustments, setAdjustments] = useState<SkeletonAdjustments>(() => ({
    ...getDefaultAdjustments(skeleton),
    ...initialAdjustments,
  }))
  const [darkStage, setDarkStage] = useState(false)
  const [promptLang, setPromptLang] = useState<PromptLanguage>(initialLang ?? 'zh')
  const [promptModel, setPromptModel] = useState<PromptTargetModel>(
    initialModel ?? 'universal'
  )
  const [exporting, setExporting] = useState(false)
  const [copiedPrompt, setCopiedPrompt] = useState(false)

  // Reset adjustments cleanly when navigating to another skeleton
  useEffect(() => {
    setAdjustments({
      ...getDefaultAdjustments(skeleton),
      ...initialAdjustments,
    })
  }, [skeleton, initialAdjustments])

  // Keyboard shortcuts: Escape to close, Left/Right arrows to browse
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (canNavigate && onNavigate) {
        if (e.key === 'ArrowLeft') onNavigate(-1)
        if (e.key === 'ArrowRight') onNavigate(1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose, onNavigate, canNavigate])

  const exportDims = getExportDimensions(skeleton)
  const ratioMeta = ASPECT_RATIO_META[skeleton.aspectRatio]
  const motionMeta = MOTION_META[skeleton.motion]

  const isModified = useMemo(() => {
    const def = getDefaultAdjustments(skeleton)
    return (
      adjustments.flipX !== def.flipX ||
      adjustments.flipY !== def.flipY ||
      adjustments.invert !== def.invert ||
      Math.abs(adjustments.blur - def.blur) > 0.1 ||
      Math.abs(adjustments.contrast - def.contrast) > 0.01
    )
  }, [adjustments, skeleton])

  const promptText = useMemo(
    () =>
      buildAntiPollutionPrompt({
        language: promptLang,
        model: promptModel,
        skeleton,
        adjustments,
      }),
    [promptLang, promptModel, skeleton, adjustments]
  )

  const handleExportPng = async () => {
    if (exporting) return
    setExporting(true)
    try {
      const res = await exportSkeletonToPng(skeleton, adjustments)
      onToast(`已导出高清无水印 PNG (${res.width}×${res.height})`)
    } catch {
      onToast('PNG 导出失败，请重试')
    } finally {
      setTimeout(() => setExporting(false), 450)
    }
  }

  const handleExportSvg = () => {
    const svgString = buildStandaloneSvgString(
      skeleton,
      adjustments,
      `svg-${skeleton.id}-${Date.now()}`,
      1
    )
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    triggerDownload(
      url,
      `skeleton-${skeleton.code}-${skeleton.aspectRatio.replace(':', 'x')}.svg`
    )
    setTimeout(() => URL.revokeObjectURL(url), 4000)
    onToast(`已下载矢量 SVG (${skeleton.title})`)
  }

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(promptText)
      setCopiedPrompt(true)
      onToast(
        promptLang === 'zh'
          ? '已复制中文防污染参考 Prompt'
          : 'Copied EN Anti-Pollution Prompt'
      )
      setTimeout(() => setCopiedPrompt(false), 1800)
    } catch {
      onToast('复制失败，请手动选中文本框内容复制')
    }
  }

  const handleCopyDeepLink = async () => {
    const baseUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '')}`
        : 'https://lwj2006101.github.io/notandeck'
    const url = buildDeepLinkUrl({
      baseUrl,
      skeletonIdOrCode: skeleton.id,
      adjustments,
      language: promptLang,
      model: promptModel,
    })
    try {
      await navigator.clipboard.writeText(url)
      onToast('已复制当前微调状态的直达链接 (Deep-Link)')
    } catch {
      onToast('剪贴板受限，请直接复制浏览器地址栏')
    }
  }

  // Fit preview gracefully inside the stage according to aspect ratio
  const previewMaxWidth =
    skeleton.aspectRatio === '9:16'
      ? '310px'
      : skeleton.aspectRatio === '3:4'
        ? '390px'
        : skeleton.aspectRatio === '1:1'
          ? '460px'
          : '640px'

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f0f0f]/70 backdrop-blur-[3px] p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${skeleton.title} 构图微调器`}
    >
      <div
        className="relative w-full max-w-6xl max-h-[92vh] bg-white border border-[#0f0f0f] shadow-2xl flex flex-col lg:flex-row overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left: Live Interactive Preview Stage */}
        <div
          className={`relative flex-1 min-h-[320px] lg:min-h-[640px] flex flex-col justify-between transition-colors duration-200 ${
            darkStage ? 'studio-canvas-dark text-[#f5f5f5]' : 'studio-canvas-grid text-[#0f0f0f]'
          }`}
        >
          {/* Stage Top Bar */}
          <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-black/10 bg-white/75 backdrop-blur-xs text-[#0f0f0f]">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="font-mono text-[11px] bg-[#0f0f0f] text-[#f5f5f5] px-2 py-0.5">
                NO.{skeleton.code}
              </span>
              <div className="min-w-0">
                <span className="text-sm font-semibold tracking-tight">
                  {skeleton.title}
                </span>
                <span className="hidden sm:inline ml-2 text-xs text-[#666662] font-mono">
                  {skeleton.titleEn}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleCopyDeepLink}
                className="inline-flex items-center gap-1 px-2 py-1 text-[11px] border border-[#d4d4d0] bg-white hover:border-[#0f0f0f] text-[#0f0f0f] transition-colors cursor-pointer"
                title="复制当前构图与参数的 AI 直达链接"
              >
                <Link2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">直达链接</span>
              </button>

              <button
                type="button"
                onClick={() => setDarkStage((v) => !v)}
                className="inline-flex items-center gap-1 px-2 py-1 text-[11px] border border-[#d4d4d0] bg-white hover:border-[#0f0f0f] text-[#0f0f0f] transition-colors cursor-pointer"
                title="切换画板底色"
              >
                {darkStage ? (
                  <>
                    <Sun className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">浅色画台</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">深色画台</span>
                  </>
                )}
              </button>

              {canNavigate && onNavigate && (
                <div className="inline-flex border border-[#d4d4d0] bg-white">
                  <button
                    type="button"
                    onClick={() => onNavigate(-1)}
                    className="p-1 hover:bg-[#0f0f0f] hover:text-white transition-colors cursor-pointer"
                    title="上一张 (←)"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate(1)}
                    className="p-1 border-l border-[#d4d4d0] hover:bg-[#0f0f0f] hover:text-white transition-colors cursor-pointer"
                    title="下一张 (→)"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={onClose}
                className="lg:hidden p-1.5 bg-[#0f0f0f] text-white cursor-pointer"
                aria-label="关闭"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Centered SVG Artwork Preview */}
          <div className="flex-1 flex items-center justify-center p-5 sm:p-8 overflow-hidden">
            <div
              className="w-full shadow-[0_14px_40px_rgba(0,0,0,0.16)] border border-black/15 bg-white transition-all duration-150"
              style={{
                maxWidth: previewMaxWidth,
                aspectRatio: `${skeleton.width} / ${skeleton.height}`,
              }}
            >
              <SkeletonSvg skeleton={skeleton} adjustments={adjustments} />
            </div>
          </div>

          {/* Stage Bottom Technical Specs */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-t border-black/10 bg-white/80 backdrop-blur-xs text-[11px] font-mono text-[#52524e]">
            <div className="flex items-center gap-2.5">
              <span>{ratioMeta.shortLabel}</span>
              <span>·</span>
              <span>{motionMeta.label}</span>
              <span>·</span>
              <span>
                2x 导出 {exportDims.width}×{exportDims.height}px
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              {adjustments.flipX && (
                <span className="px-1.5 py-0.5 bg-[#0f0f0f] text-[#f5f5f5] text-[10px]">
                  水平镜像
                </span>
              )}
              {adjustments.flipY && (
                <span className="px-1.5 py-0.5 bg-[#0f0f0f] text-[#f5f5f5] text-[10px]">
                  垂直翻转
                </span>
              )}
              {adjustments.invert && (
                <span className="px-1.5 py-0.5 bg-[#0f0f0f] text-[#f5f5f5] text-[10px]">
                  明暗反转
                </span>
              )}
              <span>σ={adjustments.blur.toFixed(0)}</span>
              <span>C={Math.round(adjustments.contrast * 100)}%</span>
            </div>
          </div>
        </div>

        {/* Right: Controls, Export & Anti-Pollution Prompts */}
        <aside className="w-full lg:w-[410px] shrink-0 bg-white border-t lg:border-t-0 lg:border-l border-[#e3e3df] flex flex-col max-h-[52vh] lg:max-h-[92vh] select-none">
          {/* Header */}
          <div className="hidden lg:flex items-center justify-between px-5 py-3.5 border-b border-[#e5e5e1]">
            <div>
              <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#7a7a75]">
                INSPECTOR & EXPORT
              </p>
              <p className="text-xs text-[#4a4a46] mt-0.5 line-clamp-1">
                {skeleton.description}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-[#52524e] hover:text-[#0f0f0f] hover:bg-[#f2f2ef] transition-colors cursor-pointer"
              aria-label="关闭编辑面板"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
            {/* 01 Interactive Geometry & Tone Tweaks */}
            <section className="space-y-3.5">
              <div className="flex items-center justify-between">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#0f0f0f] font-semibold">
                  01 / 构图微调
                </h4>
                {isModified && (
                  <button
                    type="button"
                    onClick={() => setAdjustments(getDefaultAdjustments(skeleton))}
                    className="inline-flex items-center gap-1 text-[11px] text-[#666662] hover:text-[#0f0f0f] cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    重置默认
                  </button>
                )}
              </div>

              {/* Flip & Invert Toggles */}
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setAdjustments((prev) => ({ ...prev, flipX: !prev.flipX }))
                  }
                  className={`flex flex-col items-center justify-center gap-1 py-2.5 px-2 border text-[11px] font-medium transition-colors cursor-pointer ${
                    adjustments.flipX
                      ? 'bg-[#0f0f0f] text-[#f5f5f5] border-[#0f0f0f]'
                      : 'bg-[#fafaf9] text-[#2b2b2b] border-[#e2e2de] hover:border-[#0f0f0f]'
                  }`}
                >
                  <FlipHorizontal2 className="w-4 h-4" />
                  <span>水平镜像</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setAdjustments((prev) => ({ ...prev, flipY: !prev.flipY }))
                  }
                  className={`flex flex-col items-center justify-center gap-1 py-2.5 px-2 border text-[11px] font-medium transition-colors cursor-pointer ${
                    adjustments.flipY
                      ? 'bg-[#0f0f0f] text-[#f5f5f5] border-[#0f0f0f]'
                      : 'bg-[#fafaf9] text-[#2b2b2b] border-[#e2e2de] hover:border-[#0f0f0f]'
                  }`}
                >
                  <FlipVertical2 className="w-4 h-4" />
                  <span>垂直翻转</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setAdjustments((prev) => ({ ...prev, invert: !prev.invert }))
                  }
                  className={`flex flex-col items-center justify-center gap-1 py-2.5 px-2 border text-[11px] font-medium transition-colors cursor-pointer ${
                    adjustments.invert
                      ? 'bg-[#0f0f0f] text-[#f5f5f5] border-[#0f0f0f]'
                      : 'bg-[#fafaf9] text-[#2b2b2b] border-[#e2e2de] hover:border-[#0f0f0f]'
                  }`}
                >
                  <Contrast className="w-4 h-4" />
                  <span>明暗反转</span>
                </button>
              </div>

              {/* Background Depth Blur Slider */}
              <div className="space-y-1.5 pt-1">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="blur-slider" className="text-[#2b2b2b] font-medium">
                    背景景深虚化
                  </label>
                  <span className="font-mono text-[11px] text-[#666662]">
                    stdDeviation {adjustments.blur.toFixed(0)} px
                  </span>
                </div>
                <input
                  id="blur-slider"
                  type="range"
                  min={0}
                  max={48}
                  step={1}
                  value={adjustments.blur}
                  onChange={(e) =>
                    setAdjustments((prev) => ({
                      ...prev,
                      blur: Number(e.target.value),
                    }))
                  }
                  className="swiss-slider"
                />
                <div className="flex justify-between font-mono text-[10px] text-[#8c8c87]">
                  <span>0 锐利</span>
                  <span>柔和景深</span>
                  <span>48 强虚化</span>
                </div>
              </div>

              {/* Contrast Slider */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="contrast-slider" className="text-[#2b2b2b] font-medium">
                    黑白灰对比度
                  </label>
                  <span className="font-mono text-[11px] text-[#666662]">
                    {Math.round(adjustments.contrast * 100)}%
                  </span>
                </div>
                <input
                  id="contrast-slider"
                  type="range"
                  min={0.5}
                  max={2.0}
                  step={0.05}
                  value={adjustments.contrast}
                  onChange={(e) =>
                    setAdjustments((prev) => ({
                      ...prev,
                      contrast: Number(e.target.value),
                    }))
                  }
                  className="swiss-slider"
                />
                <div className="flex justify-between font-mono text-[10px] text-[#8c8c87]">
                  <span>50% 柔和灰</span>
                  <span>100% 标准</span>
                  <span>200% 极高反差</span>
                </div>
              </div>
            </section>

            {/* 02 High-Res Watermark-Free Export */}
            <section className="pt-4 border-t border-[#ecece8] space-y-2.5">
              <div className="flex items-center justify-between">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#0f0f0f] font-semibold">
                  02 / 无水印高清导出
                </h4>
                <span className="font-mono text-[10px] text-[#7a7a75]">
                  {exportDims.width} × {exportDims.height} px
                </span>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleExportPng}
                  disabled={exporting}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#0f0f0f] hover:bg-[#262626] disabled:opacity-60 text-[#f5f5f5] py-2.5 px-4 text-xs font-medium tracking-wide transition-colors cursor-pointer"
                >
                  {exporting ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Download className="w-4 h-4" />
                  )}
                  <span>
                    {exporting
                      ? '导出完成'
                      : `导出 2x 高清 PNG (${exportDims.width}×${exportDims.height})`}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleExportSvg}
                  className="inline-flex items-center justify-center gap-1 border border-[#d4d4d0] hover:border-[#0f0f0f] bg-white text-[#0f0f0f] px-3 py-2.5 text-xs font-mono transition-colors cursor-pointer"
                  title="下载可二次编辑的矢量 SVG"
                >
                  <FileCode2 className="w-3.5 h-3.5" />
                  <span>SVG</span>
                </button>
              </div>
            </section>

            {/* 03 Anti-Pollution Reference Prompt */}
            <section className="pt-4 border-t border-[#ecece8] space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#0f0f0f] font-semibold">
                  03 / 防色彩污染参考 Prompt
                </h4>
                <div className="inline-flex border border-[#d4d4d0] bg-[#fafaf9] p-0.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setPromptLang('zh')}
                    className={`px-2 py-0.5 font-medium transition-colors cursor-pointer ${
                      promptLang === 'zh'
                        ? 'bg-[#0f0f0f] text-white'
                        : 'text-[#666662] hover:text-[#0f0f0f]'
                    }`}
                  >
                    中文
                  </button>
                  <button
                    type="button"
                    onClick={() => setPromptLang('en')}
                    className={`px-2 py-0.5 font-medium font-mono transition-colors cursor-pointer ${
                      promptLang === 'en'
                        ? 'bg-[#0f0f0f] text-white'
                        : 'text-[#666662] hover:text-[#0f0f0f]'
                    }`}
                  >
                    EN
                  </button>
                </div>
              </div>

              {/* Model Preset Selector */}
              <div className="grid grid-cols-3 gap-1.5">
                {(
                  [
                    { id: 'universal', label: '多模态通用' },
                    { id: 'flux', label: 'Flux / 垫图' },
                    { id: 'midjourney', label: 'Midjourney' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPromptModel(item.id)}
                    className={`py-1.5 px-2 text-[11px] border transition-colors cursor-pointer ${
                      promptModel === item.id
                        ? 'border-[#0f0f0f] bg-[#0f0f0f] text-white font-medium'
                        : 'border-[#e2e2de] bg-[#fafaf9] text-[#52524e] hover:border-[#0f0f0f]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="relative">
                <textarea
                  readOnly
                  value={promptText}
                  rows={5}
                  className="w-full bg-[#f7f7f5] border border-[#e2e2de] p-3 text-[12px] leading-relaxed text-[#242422] font-sans resize-none focus:outline-none focus:border-[#0f0f0f] select-text"
                />
              </div>

              <button
                type="button"
                onClick={handleCopyPrompt}
                className="w-full inline-flex items-center justify-center gap-2 border border-[#0f0f0f] bg-white hover:bg-[#0f0f0f] hover:text-[#f5f5f5] text-[#0f0f0f] py-2 px-4 text-xs font-medium transition-colors cursor-pointer"
              >
                {copiedPrompt ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>
                  {copiedPrompt
                    ? '已复制到剪贴板'
                    : promptLang === 'zh'
                      ? '一键复制中文防污染 Prompt'
                      : 'Copy EN Anti-Pollution Prompt'}
                </span>
              </button>
            </section>
          </div>
        </aside>
      </div>
    </div>
  )
}
