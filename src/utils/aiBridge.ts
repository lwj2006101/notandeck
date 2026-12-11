import { SKELETONS } from '../data/skeletons'
import type {
  AspectRatio,
  CompositionMotion,
  PromptLanguage,
  PromptTargetModel,
  SkeletonAdjustments,
} from '../types/skeleton'
import { buildAntiPollutionPrompt } from './prompts'
import {
  findSkeletonByIdOrCode,
  type RecommendParams,
  type SkeletonRecommendation,
  recommendSkeletons,
  searchSkeletons,
} from './recommender'
import { buildStandaloneSvgString, getDefaultAdjustments } from './svgBuilder'

export type HubTab = 'gallery' | 'wash' | 'ai-hub'

export interface BridgeCallbacks {
  switchTab: (tab: HubTab) => void
  setGalleryFilter: (filter: {
    aspectRatio?: AspectRatio | 'all'
    motion?: CompositionMotion | 'all'
    query?: string
  }) => void
  openSkeleton: (
    idOrCode: string,
    adjustments?: Partial<SkeletonAdjustments>
  ) => boolean
}

export interface LayoutSkeletonHubRuntimeApi {
  version: string
  count: number
  listSkeletons: typeof searchSkeletons
  recommend: (
    brief: string,
    opts?: Omit<RecommendParams, 'brief'>
  ) => SkeletonRecommendation[]
  getPrompt: (opts: {
    idOrCode?: string
    aspectRatio?: AspectRatio
    language?: PromptLanguage
    model?: PromptTargetModel
    subject?: string
    style?: string
    colorPalette?: string
    invert?: boolean
  }) => string
  getSvg: (
    idOrCode: string,
    adjustments?: Partial<SkeletonAdjustments>
  ) => string | null
  openSkeleton: (
    idOrCode: string,
    adjustments?: Partial<SkeletonAdjustments>
  ) => boolean
  setGalleryFilter: BridgeCallbacks['setGalleryFilter']
  switchTab: BridgeCallbacks['switchTab']
}

declare global {
  interface Window {
    __LAYOUT_SKELETON_HUB__?: LayoutSkeletonHubRuntimeApi
  }
}

let webMcpRegistered = false

/**
 * Registers `window.__LAYOUT_SKELETON_HUB__` for browser agents/devtools and
 * optionally exposes WebMCP tools via `navigator.modelContext` when supported.
 */
export function mountAiBridge(callbacks: BridgeCallbacks): () => void {
  const api: LayoutSkeletonHubRuntimeApi = {
    version: '2.0.0',
    count: SKELETONS.length,
    listSkeletons: (filter) => searchSkeletons(filter),
    recommend: (brief, opts) =>
      recommendSkeletons({
        brief,
        aspectRatio: opts?.aspectRatio,
        motion: opts?.motion,
        count: opts?.count,
      }),
    getPrompt: (opts) => {
      const skeleton = opts.idOrCode
        ? findSkeletonByIdOrCode(opts.idOrCode)
        : undefined
      const adj = skeleton
        ? {
            ...getDefaultAdjustments(skeleton),
            invert: Boolean(opts.invert),
          }
        : undefined
      return buildAntiPollutionPrompt({
        language: opts.language ?? 'zh',
        model: opts.model ?? 'universal',
        skeleton,
        adjustments: adj,
        customAspectRatio: opts.aspectRatio,
        subject: opts.subject,
        style: opts.style,
        colorPalette: opts.colorPalette,
      })
    },
    getSvg: (idOrCode, adjustments) => {
      const skeleton = findSkeletonByIdOrCode(idOrCode)
      if (!skeleton) return null
      const merged: SkeletonAdjustments = {
        ...getDefaultAdjustments(skeleton),
        ...adjustments,
      }
      return buildStandaloneSvgString(skeleton, merged, `api-${skeleton.id}`, 1)
    },
    openSkeleton: callbacks.openSkeleton,
    setGalleryFilter: callbacks.setGalleryFilter,
    switchTab: callbacks.switchTab,
  }

  window.__LAYOUT_SKELETON_HUB__ = api

  // Optional WebMCP registration for Chromium / AI browsers supporting navigator.modelContext
  if (!webMcpRegistered && typeof navigator !== 'undefined') {
    const nav = navigator as Navigator & {
      modelContext?: {
        registerTool?: (tool: {
          name: string
          description: string
          inputSchema: Record<string, unknown>
          execute: (args: Record<string, unknown>) => Promise<unknown>
        }) => void
      }
    }

    if (nav.modelContext?.registerTool) {
      webMcpRegistered = true
      try {
        nav.modelContext.registerTool({
          name: 'recommend_layout_skeleton',
          description:
            'Recommend Notan monochrome composition skeletons from a scene brief and optionally open the top result in the UI.',
          inputSchema: {
            type: 'object',
            properties: {
              brief: { type: 'string' },
              aspectRatio: {
                type: 'string',
                enum: ['16:9', '3:4', '9:16', '1:1'],
              },
              openTop: { type: 'boolean' },
            },
            required: ['brief'],
          },
          execute: async (args) => {
            const recs = api.recommend(String(args.brief || ''), {
              aspectRatio: args.aspectRatio as AspectRatio | undefined,
              count: 4,
            })
            if (args.openTop && recs[0]) {
              api.openSkeleton(recs[0].skeleton.id, recs[0].suggestedAdjustments)
            }
            return recs.map((r) => ({
              id: r.skeleton.id,
              code: r.skeleton.code,
              title: r.skeleton.title,
              aspectRatio: r.skeleton.aspectRatio,
              motion: r.skeleton.motion,
              matchReasons: r.matchReasons,
            }))
          },
        })
      } catch {
        // Silently ignore if browser rejects runtime WebMCP registration
      }
    }
  }

  return () => {
    if (window.__LAYOUT_SKELETON_HUB__ === api) {
      delete window.__LAYOUT_SKELETON_HUB__
    }
  }
}
