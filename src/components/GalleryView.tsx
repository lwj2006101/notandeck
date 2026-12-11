import { useEffect, useMemo, useState } from 'react'
import { RotateCcw, Search, X } from 'lucide-react'
import { ASPECT_RATIO_META, MOTION_META, SKELETONS } from '../data/skeletons'
import type {
  AspectRatio,
  CompositionMotion,
  PromptLanguage,
  PromptTargetModel,
  SkeletonAdjustments,
  SkeletonTemplate,
} from '../types/skeleton'
import { searchSkeletons } from '../utils/recommender'
import { InspectorModal } from './InspectorModal'
import { SkeletonCard } from './SkeletonCard'

export interface OpenSkeletonRequest {
  id: string
  adjustments?: Partial<SkeletonAdjustments>
  lang?: PromptLanguage
  model?: PromptTargetModel
  nonce: number
}

interface GalleryViewProps {
  onToast: (message: string) => void
  aspectFilter: AspectRatio | 'all'
  motionFilter: CompositionMotion | 'all'
  searchQuery: string
  onAspectChange: (ratio: AspectRatio | 'all') => void
  onMotionChange: (motion: CompositionMotion | 'all') => void
  onSearchQueryChange: (q: string) => void
  openRequest: OpenSkeletonRequest | null
  onConsumeOpenRequest: () => void
}

const ASPECT_OPTIONS: Array<{ value: AspectRatio | 'all'; label: string }> = [
  { value: 'all', label: '全部画幅' },
  { value: '16:9', label: ASPECT_RATIO_META['16:9'].label },
  { value: '3:4', label: ASPECT_RATIO_META['3:4'].label },
  { value: '9:16', label: ASPECT_RATIO_META['9:16'].label },
  { value: '1:1', label: ASPECT_RATIO_META['1:1'].label },
]

const MOTION_OPTIONS: Array<{ value: CompositionMotion | 'all'; label: string }> = [
  { value: 'all', label: '全部动线' },
  { value: 'diagonal-slice', label: MOTION_META['diagonal-slice'].label },
  { value: 'center-focus', label: MOTION_META['center-focus'].label },
  { value: 'golden-ratio', label: MOTION_META['golden-ratio'].label },
  { value: 'diagonal-axis', label: MOTION_META['diagonal-axis'].label },
  { value: 'layered-collage', label: MOTION_META['layered-collage'].label },
]

export function GalleryView({
  onToast,
  aspectFilter,
  motionFilter,
  searchQuery,
  onAspectChange,
  onMotionChange,
  onSearchQueryChange,
  openRequest,
  onConsumeOpenRequest,
}: GalleryViewProps) {
  const [activeSkeletonId, setActiveSkeletonId] = useState<string | null>(null)
  const [activeOverrides, setActiveOverrides] = useState<{
    adjustments?: Partial<SkeletonAdjustments>
    lang?: PromptLanguage
    model?: PromptTargetModel
  }>({})

  useEffect(() => {
    if (!openRequest) return
    setActiveSkeletonId(openRequest.id)
    setActiveOverrides({
      adjustments: openRequest.adjustments,
      lang: openRequest.lang,
      model: openRequest.model,
    })
    onConsumeOpenRequest()
  }, [openRequest, onConsumeOpenRequest])

  const filteredSkeletons = useMemo(() => {
    return searchSkeletons({
      aspectRatio: aspectFilter === 'all' ? undefined : aspectFilter,
      motion: motionFilter === 'all' ? undefined : motionFilter,
      query: searchQuery,
    })
  }, [aspectFilter, motionFilter, searchQuery])

  const activeIndex = useMemo(() => {
    if (!activeSkeletonId) return -1
    const idx = filteredSkeletons.findIndex((s) => s.id === activeSkeletonId)
    return idx
  }, [activeSkeletonId, filteredSkeletons])

  // Allow deep-link modal to render even if current filters hide that card
  const activeSkeleton: SkeletonTemplate | null = useMemo(() => {
    if (!activeSkeletonId) return null
    return (
      filteredSkeletons[activeIndex] ??
      SKELETONS.find((s) => s.id === activeSkeletonId) ??
      null
    )
  }, [activeSkeletonId, filteredSkeletons, activeIndex])

  const handleNavigate = (direction: -1 | 1) => {
    if (filteredSkeletons.length <= 1 || activeIndex < 0) return
    const nextIdx =
      (activeIndex + direction + filteredSkeletons.length) %
      filteredSkeletons.length
    setActiveOverrides({})
    setActiveSkeletonId(filteredSkeletons[nextIdx].id)
  }

  const handleResetFilters = () => {
    onAspectChange('all')
    onMotionChange('all')
    onSearchQueryChange('')
  }

  const hasActiveFilter =
    aspectFilter !== 'all' ||
    motionFilter !== 'all' ||
    searchQuery.trim().length > 0

  return (
    <div>
      {/* Compact Restrained Swiss Filter Bar */}
      <div className="sticky top-[57px] z-30 bg-[#f5f5f4]/92 backdrop-blur-md border-b border-[#e2e2df]">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-3 space-y-2.5">
          {/* Row 1: Aspect Ratio Filter + Search Input */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7a7a75] mr-1.5">
                画幅
              </span>
              {ASPECT_OPTIONS.map((opt) => {
                const active = aspectFilter === opt.value
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onAspectChange(opt.value)}
                    className={`px-2.5 py-1 text-xs transition-colors cursor-pointer border ${
                      active
                        ? 'bg-[#0f0f0f] text-[#f5f5f5] border-[#0f0f0f] font-medium'
                        : 'bg-white text-[#40403d] border-[#dfdfd9] hover:border-[#0f0f0f] hover:text-[#0f0f0f]'
                    }`}
                  >
                    {opt.label}
                  </button>
                )
              })}
            </div>

            <div className="flex items-center gap-2.5">
              {/* Compact Keyword Search */}
              <div className="relative flex items-center">
                <Search className="w-3.5 h-3.5 text-[#7a7a75] absolute left-2.5 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchQueryChange(e.target.value)}
                  placeholder="搜索编号 / 风格 / 标签..."
                  aria-label="搜索骨架关键词"
                  className="w-44 sm:w-52 bg-white border border-[#dfdfd9] focus:border-[#0f0f0f] pl-8 pr-7 py-1 text-xs text-[#0f0f0f] placeholder:text-[#9a9a94] focus:outline-none transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchQueryChange('')}
                    className="absolute right-2 text-[#7a7a75] hover:text-[#0f0f0f] cursor-pointer"
                    aria-label="清空搜索"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>

              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1 text-[11px] text-[#666662] hover:text-[#0f0f0f] cursor-pointer shrink-0"
                >
                  <RotateCcw className="w-3 h-3" />
                  重置筛选
                </button>
              )}
              <span className="font-mono text-[11px] text-[#666662] shrink-0">
                {String(filteredSkeletons.length).padStart(2, '0')} /{' '}
                {String(SKELETONS.length).padStart(2, '0')} ITEMS
              </span>
            </div>
          </div>

          {/* Row 2: Composition Motion Filter */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7a7a75] mr-1.5">
              动线
            </span>
            {MOTION_OPTIONS.map((opt) => {
              const active = motionFilter === opt.value
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onMotionChange(opt.value)}
                  className={`px-2.5 py-0.5 text-[11px] transition-colors cursor-pointer border ${
                    active
                      ? 'bg-[#2b2b2b] text-[#f5f5f5] border-[#2b2b2b] font-medium'
                      : 'bg-transparent text-[#5c5c58] border-transparent hover:border-[#cfcfca] hover:bg-white/70 hover:text-[#0f0f0f]'
                  }`}
                >
                  {opt.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Main Exhibition Masonry Grid */}
      <main className="max-w-[1600px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {filteredSkeletons.length === 0 ? (
          <div className="border border-dashed border-[#cfcfca] bg-white py-20 text-center space-y-3">
            <p className="text-sm text-[#4a4a46]">
              当前筛选条件组合下暂无匹配骨架
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1.5 bg-[#0f0f0f] text-white px-4 py-2 text-xs font-medium cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              显示全部 {SKELETONS.length} 套骨架
            </button>
          </div>
        ) : (
          <div className="gallery-masonry">
            {filteredSkeletons.map((skeleton) => (
              <SkeletonCard
                key={skeleton.id}
                skeleton={skeleton}
                onSelect={(s) => {
                  setActiveOverrides({})
                  setActiveSkeletonId(s.id)
                }}
                onToast={onToast}
              />
            ))}
          </div>
        )}
      </main>

      {/* Interactive Inspector Modal */}
      {activeSkeleton && (
        <InspectorModal
          skeleton={activeSkeleton}
          initialAdjustments={activeOverrides.adjustments}
          initialLang={activeOverrides.lang}
          initialModel={activeOverrides.model}
          onClose={() => {
            setActiveSkeletonId(null)
            setActiveOverrides({})
          }}
          onNavigate={handleNavigate}
          canNavigate={filteredSkeletons.length > 1 && activeIndex >= 0}
          onToast={onToast}
        />
      )}
    </div>
  )
}
