import { useState, type MouseEvent } from 'react'
import { Check, Copy, Download, SlidersHorizontal } from 'lucide-react'
import { ASPECT_RATIO_META, MOTION_META } from '../data/skeletons'
import type { SkeletonTemplate } from '../types/skeleton'
import { buildAntiPollutionPrompt } from '../utils/prompts'
import { exportSkeletonToPng, getDefaultAdjustments } from '../utils/svgBuilder'
import { SkeletonSvg } from './SkeletonSvg'

interface SkeletonCardProps {
  skeleton: SkeletonTemplate
  onSelect: (skeleton: SkeletonTemplate) => void
  onToast: (message: string) => void
}

export function SkeletonCard({
  skeleton,
  onSelect,
  onToast,
}: SkeletonCardProps) {
  const [downloading, setDownloading] = useState(false)
  const [copied, setCopied] = useState(false)

  const ratioMeta = ASPECT_RATIO_META[skeleton.aspectRatio]
  const motionMeta = MOTION_META[skeleton.motion]

  const handleQuickDownload = async (e: MouseEvent) => {
    e.stopPropagation()
    if (downloading) return
    setDownloading(true)
    try {
      const res = await exportSkeletonToPng(
        skeleton,
        getDefaultAdjustments(skeleton)
      )
      onToast(`已导出 ${skeleton.title} · ${res.width}×${res.height} PNG`)
    } catch {
      onToast('PNG 导出失败，请重试')
    } finally {
      setTimeout(() => setDownloading(false), 600)
    }
  }

  const handleQuickCopyPrompt = async (e: MouseEvent) => {
    e.stopPropagation()
    const prompt = buildAntiPollutionPrompt({
      language: 'zh',
      model: 'universal',
      skeleton,
    })
    try {
      await navigator.clipboard.writeText(prompt)
      setCopied(true)
      onToast(`已复制「${skeleton.title}」防污染参考 Prompt`)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      onToast('剪贴板写入受限，请点击卡片进入面板复制')
    }
  }

  return (
    <article
      onClick={() => onSelect(skeleton)}
      className="gallery-masonry-item group relative bg-white border border-[#e3e3df] hover:border-[#0f0f0f] transition-colors duration-200 cursor-pointer select-none"
    >
      {/* Artwork Stage */}
      <div className="p-2.5 pb-2">
        <div
          className="relative w-full overflow-hidden border border-[#e8e8e4] bg-[#efefef]"
          style={{ aspectRatio: `${skeleton.width} / ${skeleton.height}` }}
        >
          <div className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.018]">
            <SkeletonSvg skeleton={skeleton} />
          </div>

          {/* Hover Top Badges */}
          <div className="pointer-events-none absolute inset-x-2.5 top-2.5 flex items-center justify-between opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
            <span className="inline-flex items-center gap-1.5 bg-[#0f0f0f]/90 text-[#f5f5f5] px-2 py-0.5 text-[11px] font-mono tracking-tight backdrop-blur-xs">
              <span>{ratioMeta.shortLabel}</span>
              <span className="text-[#949494]">·</span>
              <span className="text-[#cfcfcf]">{ratioMeta.exportSize}</span>
            </span>
            <span className="inline-flex items-center gap-1 bg-white/95 text-[#0f0f0f] border border-[#0f0f0f]/15 px-1.5 py-0.5 text-[11px] font-medium shadow-xs">
              <SlidersHorizontal className="w-3 h-3" />
              微调
            </span>
          </div>

          {/* Hover Bottom Quick Actions */}
          <div className="absolute inset-x-0 bottom-0 p-2.5 pt-7 bg-gradient-to-t from-[#0f0f0f]/80 via-[#0f0f0f]/35 to-transparent opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleQuickDownload}
              className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#f5f5f5] hover:bg-white text-[#0f0f0f] px-2.5 py-1.5 text-[11px] font-medium tracking-tight transition-colors cursor-pointer"
              title="下载 2x 高清无水印 PNG"
            >
              {downloading ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span>{downloading ? '已导出' : '下载 PNG'}</span>
            </button>

            <button
              type="button"
              onClick={handleQuickCopyPrompt}
              className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#0f0f0f]/90 hover:bg-[#0f0f0f] text-[#f5f5f5] border border-white/20 px-2.5 py-1.5 text-[11px] font-medium tracking-tight transition-colors cursor-pointer"
              title="复制防污染构图参考 Prompt"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copied ? '已复制' : '复制 Prompt'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Minimal Swiss Catalog Footer */}
      <div className="px-2.5 pb-2.5 pt-0.5 flex items-baseline justify-between gap-2">
        <div className="flex items-baseline gap-1.5 min-w-0">
          <span className="font-mono text-[10px] text-[#7a7a75] shrink-0">
            NO.{skeleton.code}
          </span>
          <h3 className="text-[13px] font-medium text-[#0f0f0f] truncate">
            {skeleton.title}
          </h3>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="text-[11px] text-[#666662]">{motionMeta.label}</span>
          <span className="font-mono text-[10px] text-[#8c8c87] bg-[#f2f2ef] px-1.5 py-0.5">
            {skeleton.aspectRatio}
          </span>
        </div>
      </div>
    </article>
  )
}
