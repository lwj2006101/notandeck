import { useCallback, useEffect, useRef, useState } from 'react'
import { Check, Cpu, Grid2x2, Wand2 } from 'lucide-react'
import { AiIntegrationView } from './components/AiIntegrationView'
import { GalleryView, type OpenSkeletonRequest } from './components/GalleryView'
import { WashConverterView } from './components/WashConverterView'
import { SKELETONS } from './data/skeletons'
import type {
  AspectRatio,
  CompositionMotion,
  PromptLanguage,
  PromptTargetModel,
  SkeletonAdjustments,
  SkeletonTemplate,
} from './types/skeleton'
import { type HubTab, mountAiBridge } from './utils/aiBridge'
import { findSkeletonByIdOrCode } from './utils/recommender'

function parseInitialUrlState(): {
  tab: HubTab
  aspectFilter: AspectRatio | 'all'
  motionFilter: CompositionMotion | 'all'
  searchQuery: string
  openRequest: OpenSkeletonRequest | null
} {
  if (typeof window === 'undefined') {
    return {
      tab: 'gallery',
      aspectFilter: 'all',
      motionFilter: 'all',
      searchQuery: '',
      openRequest: null,
    }
  }

  const params = new URLSearchParams(window.location.search)
  const rawTab = params.get('tab')
  const tab: HubTab =
    rawTab === 'wash' || rawTab === 'ai-hub' ? rawTab : 'gallery'

  const rawRatio = params.get('ratio')
  const aspectFilter: AspectRatio | 'all' =
    rawRatio === '16:9' ||
    rawRatio === '3:4' ||
    rawRatio === '9:16' ||
    rawRatio === '1:1'
      ? rawRatio
      : 'all'

  const rawMotion = params.get('motion')
  const motionFilter: CompositionMotion | 'all' =
    rawMotion === 'diagonal-slice' ||
    rawMotion === 'center-focus' ||
    rawMotion === 'golden-ratio' ||
    rawMotion === 'diagonal-axis' ||
    rawMotion === 'layered-collage'
      ? rawMotion
      : 'all'

  const searchQuery = params.get('q') ?? ''

  let openRequest: OpenSkeletonRequest | null = null
  const skeletonParam = params.get('skeleton')
  if (skeletonParam) {
    const found = findSkeletonByIdOrCode(skeletonParam)
    if (found) {
      const adj: Partial<SkeletonAdjustments> = {}
      if (params.get('flipX') === '1' || params.get('flipX') === 'true') {
        adj.flipX = true
      }
      if (params.get('flipY') === '1' || params.get('flipY') === 'true') {
        adj.flipY = true
      }
      if (params.get('invert') === '1' || params.get('invert') === 'true') {
        adj.invert = true
      }
      const blurRaw = params.get('blur')
      if (blurRaw !== null && !Number.isNaN(Number(blurRaw))) {
        adj.blur = Math.max(0, Math.min(48, Number(blurRaw)))
      }
      const contrastRaw = params.get('contrast')
      if (contrastRaw !== null && !Number.isNaN(Number(contrastRaw))) {
        adj.contrast = Math.max(0.5, Math.min(2.0, Number(contrastRaw)))
      }

      const rawLang = params.get('lang')
      const lang: PromptLanguage | undefined =
        rawLang === 'en' || rawLang === 'zh' ? rawLang : undefined

      const rawModel = params.get('model')
      const model: PromptTargetModel | undefined =
        rawModel === 'flux' ||
        rawModel === 'midjourney' ||
        rawModel === 'universal'
          ? rawModel
          : undefined

      openRequest = {
        id: found.id,
        adjustments: adj,
        lang,
        model,
        nonce: Date.now(),
      }
    }
  }

  return {
    tab: openRequest ? 'gallery' : tab,
    aspectFilter,
    motionFilter,
    searchQuery,
    openRequest,
  }
}

export function App() {
  const initialStateRef = useRef(parseInitialUrlState())
  const [activeTab, setActiveTab] = useState<HubTab>(initialStateRef.current.tab)
  const [aspectFilter, setAspectFilter] = useState<AspectRatio | 'all'>(
    initialStateRef.current.aspectFilter
  )
  const [motionFilter, setMotionFilter] = useState<CompositionMotion | 'all'>(
    initialStateRef.current.motionFilter
  )
  const [searchQuery, setSearchQuery] = useState<string>(
    initialStateRef.current.searchQuery
  )
  const [openRequest, setOpenRequest] = useState<OpenSkeletonRequest | null>(
    initialStateRef.current.openRequest
  )

  const [toast, setToast] = useState<string | null>(null)
  const toastTimerRef = useRef<number | null>(null)

  const showToast = useCallback((message: string) => {
    setToast(message)
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current)
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null)
    }, 2400)
  }, [])

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    }
  }, [])

  const handleConsumeOpenRequest = useCallback(() => {
    setOpenRequest(null)
  }, [])

  const handleOpenInInspector = useCallback(
    (
      skeleton: SkeletonTemplate,
      adjustments: SkeletonAdjustments,
      lang: PromptLanguage,
      model: PromptTargetModel
    ) => {
      setActiveTab('gallery')
      setOpenRequest({
        id: skeleton.id,
        adjustments,
        lang,
        model,
        nonce: Date.now(),
      })
    },
    []
  )

  // Mount global JS AI bridge + WebMCP tool registration
  useEffect(() => {
    return mountAiBridge({
      switchTab: (tab) => setActiveTab(tab),
      setGalleryFilter: (filter) => {
        setActiveTab('gallery')
        if (filter.aspectRatio !== undefined) setAspectFilter(filter.aspectRatio)
        if (filter.motion !== undefined) setMotionFilter(filter.motion)
        if (filter.query !== undefined) setSearchQuery(filter.query)
      },
      openSkeleton: (idOrCode, adjustments) => {
        const found = findSkeletonByIdOrCode(idOrCode)
        if (!found) return false
        setActiveTab('gallery')
        setOpenRequest({
          id: found.id,
          adjustments,
          nonce: Date.now(),
        })
        return true
      },
    })
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f5f4] text-[#0f0f0f]">
      {/* Restrained Swiss Studio Header */}
      <header className="sticky top-0 z-40 h-[57px] bg-white/95 backdrop-blur-md border-b border-[#0f0f0f]/12 select-none">
        <div className="max-w-[1600px] mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Brand Mark */}
          <button
            type="button"
            onClick={() => setActiveTab('gallery')}
            className="flex items-center gap-2.5 text-left group cursor-pointer"
          >
            <span
              className="w-7 h-7 bg-[#0f0f0f] flex items-center justify-center shrink-0 relative overflow-hidden"
              aria-hidden="true"
            >
              <span className="w-3.5 h-3.5 bg-[#f5f5f5] absolute top-1 left-1" />
              <span className="w-4 h-1.5 bg-[#949494] absolute bottom-1 right-0.5 -rotate-45 origin-center" />
            </span>
            <div className="leading-none">
              <div className="flex items-baseline gap-2">
                <span className="text-[15px] sm:text-base font-bold tracking-tight text-[#0f0f0f]">
                  素构
                </span>
                <span className="font-mono text-xs sm:text-[13px] font-medium text-[#2b2b2b]">
                  NotanDeck
                </span>
                <span className="hidden md:inline text-[11px] text-[#7a7a75] font-normal">
                  AI 黑白灰构图库
                </span>
              </div>
              <p className="hidden sm:block font-mono text-[9px] tracking-[0.14em] uppercase text-[#8c8c87] mt-0.5">
                NOTAN COMPOSITION DECK · MCP &amp; SKILL READY
              </p>
            </div>
          </button>

          {/* Primary Navigation Tabs */}
          <nav
            className="inline-flex items-center border border-[#d6d6d2] bg-[#f5f5f4] p-0.5"
            aria-label="主功能切换"
          >
            <button
              type="button"
              onClick={() => setActiveTab('gallery')}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                activeTab === 'gallery'
                  ? 'bg-[#0f0f0f] text-[#f5f5f5]'
                  : 'text-[#52524e] hover:text-[#0f0f0f]'
              }`}
            >
              <Grid2x2 className="w-3.5 h-3.5" />
              <span>骨架图库</span>
              <span
                className={`font-mono text-[10px] px-1 ${
                  activeTab === 'gallery'
                    ? 'bg-white/15 text-[#cfcfcf]'
                    : 'bg-black/6 text-[#7a7a75]'
                }`}
              >
                {SKELETONS.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('wash')}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                activeTab === 'wash'
                  ? 'bg-[#0f0f0f] text-[#f5f5f5]'
                  : 'text-[#52524e] hover:text-[#0f0f0f]'
              }`}
            >
              <Wand2 className="w-3.5 h-3.5" />
              <span>在线洗图器</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('ai-hub')}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                activeTab === 'ai-hub'
                  ? 'bg-[#0f0f0f] text-[#f5f5f5]'
                  : 'text-[#52524e] hover:text-[#0f0f0f]'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>AI 接入</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Active Workspace */}
      <div className="flex-1">
        {activeTab === 'gallery' ? (
          <GalleryView
            onToast={showToast}
            aspectFilter={aspectFilter}
            motionFilter={motionFilter}
            searchQuery={searchQuery}
            onAspectChange={setAspectFilter}
            onMotionChange={setMotionFilter}
            onSearchQueryChange={setSearchQuery}
            openRequest={openRequest}
            onConsumeOpenRequest={handleConsumeOpenRequest}
          />
        ) : activeTab === 'wash' ? (
          <WashConverterView onToast={showToast} />
        ) : (
          <AiIntegrationView
            onToast={showToast}
            onOpenInInspector={handleOpenInInspector}
          />
        )}
      </div>

      {/* Minimalist Colophon Footer */}
      <footer className="border-t border-[#e2e2df] bg-white">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#7a7a75]">
          <div className="flex items-center gap-2 font-mono">
            <span className="text-[#0f0f0f] font-medium">素构 NOTANDECK</span>
            <span>·</span>
            <span>60 NOTAN COMPOSITIONS</span>
          </div>
          <div>
            纯前端零上传 · 2x 无水印 PNG · 支持 MCP Server / Agent Skill / Deep-Link
          </div>
        </div>
      </footer>

      {/* Crisp Studio Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-[60] flex items-center gap-2 bg-[#0f0f0f] text-[#f5f5f5] border border-white/15 px-4 py-2.5 text-xs shadow-xl"
        >
          <Check className="w-3.5 h-3.5 text-[#cfcfcf] shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  )
}

export default App
