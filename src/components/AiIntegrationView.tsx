import { useMemo, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  FileCode2,
  SlidersHorizontal,
  Sparkles,
  Terminal,
} from 'lucide-react'
import { MOTION_META } from '../data/skeletons'
import type {
  PromptLanguage,
  PromptTargetModel,
  SkeletonAdjustments,
  SkeletonTemplate,
} from '../types/skeleton'
import { buildAntiPollutionPrompt } from '../utils/prompts'
import { recommendSkeletons } from '../utils/recommender'
import { exportSkeletonToPng } from '../utils/svgBuilder'
import { SkeletonSvg } from './SkeletonSvg'

interface AiIntegrationViewProps {
  onToast: (message: string) => void
  onOpenInInspector: (
    skeleton: SkeletonTemplate,
    adjustments: SkeletonAdjustments,
    lang: PromptLanguage,
    model: PromptTargetModel
  ) => void
}

type ClientPreset = 'antigravity' | 'cursor' | 'claude'

const BRIEF_SAMPLES = [
  '复古酒红胶片与邮票拼贴 16:9 横签视觉排版',
  '冰蓝半透三圆叠层 16:9 潮流平面海报',
  '3:4 小红书高级感多框拼贴画报封面',
  '1:1 极简几何叠层黑胶专辑封套',
]

const MCP_SERVER_PATH =
  'C:/Users/Administrator/.gemini/antigravity/scratch/layout-skeleton-hub/mcp/dist/server.mjs'

const MCP_TOOLS_REFERENCE = [
  {
    name: 'recommend_skeletons',
    params: 'brief, aspectRatio?, motion?, count?',
    desc: '按中文/英文画面意图智能匹配骨架，自动推理画幅、动线与明暗极性',
  },
  {
    name: 'search_skeletons',
    params: 'aspectRatio?, motion?, query?, keyTone?, limit?',
    desc: '按画幅、构图动线、高低调与关键词精确检索全库 60 套骨架',
  },
  {
    name: 'render_skeleton_png',
    params: 'idOrCode, flipX?, flipY?, invert?, blur?, contrast?, outputPath?',
    desc: '将骨架直接光栅化为 2x 无水印 PNG（落盘文件 + MCP Image 返回）',
  },
  {
    name: 'build_anti_pollution_prompt',
    params: 'idOrCode?, subject?, style?, colorPalette?, model?, language?',
    desc: '把用户创意主题注入防色彩污染模板，一键生成 Flux/MJ/多模态提示词',
  },
  {
    name: 'wash_image_to_skeleton',
    params: 'inputPath, detailErase?, toneLevels?, contrast?, edgeSoften?, outputPath?',
    desc: '纯本地读取任意参考图洗成 3~8 阶黑白灰骨架图，彻底抹除文字与色彩干扰',
  },
  {
    name: 'get_skeleton_detail',
    params: 'idOrCode, blur?, invert?, subject?, ...',
    desc: '获取单套骨架完整矢量 SVG、结构参数、Prompt 与网页直达链接',
  },
  {
    name: 'build_web_deeplink',
    params: 'tab?, aspectRatio?, motion?, skeletonIdOrCode?, blur?, invert?',
    desc: '生成可直接点击打开网页并自动加载对应微调状态的 URL Deep-Link',
  },
]

export function AiIntegrationView({
  onToast,
  onOpenInInspector,
}: AiIntegrationViewProps) {
  const [brief, setBrief] = useState(BRIEF_SAMPLES[0])
  const [targetModel, setTargetModel] = useState<PromptTargetModel>('flux')
  const [targetLang, setTargetLang] = useState<PromptLanguage>('zh')
  const [clientTab, setClientTab] = useState<ClientPreset>('antigravity')
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [skillPreview, setSkillPreview] = useState<string>('')
  const [skillLoaded, setSkillLoaded] = useState(false)

  const recommendations = useMemo(
    () => recommendSkeletons({ brief, count: 4 }),
    [brief]
  )

  const mcpConfigJson = useMemo(() => {
    if (clientTab === 'cursor') {
      return JSON.stringify(
        {
          mcpServers: {
            'layout-skeleton-hub': {
              command: 'node',
              args: [MCP_SERVER_PATH],
            },
          },
        },
        null,
        2
      )
    }
    if (clientTab === 'claude') {
      return JSON.stringify(
        {
          mcpServers: {
            'layout-skeleton-hub': {
              command: 'node',
              args: [MCP_SERVER_PATH],
            },
          },
        },
        null,
        2
      )
    }
    return JSON.stringify(
      {
        mcpServers: {
          'layout-skeleton-hub': {
            command: 'node',
            args: [MCP_SERVER_PATH],
          },
        },
      },
      null,
      2
    )
  }, [clientTab])

  const copyText = async (text: string, id: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(id)
      onToast(`已复制 ${label}`)
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1600)
    } catch {
      onToast('剪贴板写入受限，请手动选中复制')
    }
  }

  const assetBase = import.meta.env.BASE_URL
  const siteBaseUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '')}`
      : 'https://lwj2006101.github.io/notandeck'

  const handleLoadSkillPreview = async () => {
    if (skillLoaded) return
    try {
      const res = await fetch(`${assetBase}skill/SKILL.md`)
      if (res.ok) {
        setSkillPreview(await res.text())
        setSkillLoaded(true)
      }
    } catch {
      // Ignore fetch failure in preview toggle
    }
  }

  const handleCopySkill = async () => {
    try {
      let text = skillPreview
      if (!text) {
        const res = await fetch(`${assetBase}skill/SKILL.md`)
        text = res.ok ? await res.text() : ''
        if (text) {
          setSkillPreview(text)
          setSkillLoaded(true)
        }
      }
      if (!text) {
        onToast('未能读取 SKILL.md，请确认静态资源已生成')
        return
      }
      await copyText(text, 'skill-md', 'Agent SKILL.md')
    } catch {
      onToast('读取 SKILL.md 失败')
    }
  }

  const handleCopyAgentBrief = () => {
    const cleanBrief = brief.trim() || BRIEF_SAMPLES[0]
    const topIds = recommendations.map((r) => `${r.skeleton.id} (${r.skeleton.title})`).join('、')
    const agentPrompt = `请使用「素构 NotanDeck」(${siteBaseUrl}/ ，索引 ${siteBaseUrl}/api/skeletons.json ；如已连接 layout-skeleton-hub MCP 可直接调用)，按「多图创意排版海报」方式为我直接生成真实全彩成品图（不要停在黑白骨架图，也不要压成普通单景实拍图！）：

创作主题与要求：${cleanBrief}
可参考候选骨架：${topIds}

请严格按 4 步执行：
1. 调用 recommend_skeletons 选定多框/叠圆/斜带构图骨架（多张系列图请保持统一画风与配色并选用不重复的版式）；
2. 调用 render_skeleton_png 导出 2x 黑白灰参考垫图（它只是多图组合排版蓝图，不是最终成片）；
3. 调用 build_anti_pollution_prompt 合成保留多图画框结构且防黑白污染的提示词（把各个几何窗格填满同主题不同角度的子图，加精致胶片/邮票/网点/描边设计质感）；
4. 立即逐张串行调用 image-generator（每次 1 张避免 429 限流），渲染并交付最终的真实全彩多图排版成品海报。`
    copyText(agentPrompt, 'agent-full-flow', '全流程 AI 生图指令')
  }

  return (
    <main className="max-w-[1600px] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
      {/* Studio Intro Strip */}
      <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-[#e2e2df]">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7a7a75]">
            AI-NATIVE WORKFLOW · MCP SERVER · AGENT SKILL · WEBMCP
          </p>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#0f0f0f] mt-1">
            AI 接入与智能选图工作台
          </h2>
          <p className="text-xs sm:text-[13px] text-[#5c5c58] mt-1">
            让 AI 助手直接通过 MCP 工具或 Agent Skill 检索 60 套构图骨架、导出无水印垫图 PNG、洗图并注入防污染提示词。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[11px]">
          <a
            href={`${assetBase}api/skeletons.json`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 bg-white border border-[#dfdfd9] hover:border-[#0f0f0f] px-2.5 py-1.5 font-mono text-[#0f0f0f] transition-colors"
          >
            <span>api/skeletons.json</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={`${assetBase}llms.txt`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 bg-white border border-[#dfdfd9] hover:border-[#0f0f0f] px-2.5 py-1.5 font-mono text-[#0f0f0f] transition-colors"
          >
            <span>llms.txt</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* 01 Interactive Scene-to-Skeleton AI Matcher */}
      <section className="bg-white border border-[#dfdfd9] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0f0f0f] font-semibold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              01 / AI 意图选图演练台（实时运行同一套推荐引擎）
            </h3>
            <p className="text-xs text-[#666662] mt-1">
              输入你的画面描述（支持中英文画幅、氛围、构图关键词），立即匹配最佳骨架并合成「主题 + 防污染」完整提示词。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyAgentBrief}
              className="inline-flex items-center gap-1.5 bg-[#0f0f0f] hover:bg-[#262626] text-white px-2.5 py-1 text-[11px] font-medium cursor-pointer transition-colors"
              title="一键复制给 AI 助手：选构图 → 导垫图 → 自动生出真实全彩成片"
            >
              {copiedId === 'agent-full-flow' ? (
                <Check className="w-3 h-3" />
              ) : (
                <Copy className="w-3 h-3" />
              )}
              复制全流程 AI 生图指令
            </button>

            <div className="inline-flex border border-[#d6d6d2] bg-[#fafaf9] p-0.5 text-[11px]">
              {(
                [
                  { id: 'universal', label: '多模态' },
                  { id: 'flux', label: 'Flux' },
                  { id: 'midjourney', label: 'Midjourney' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setTargetModel(m.id)}
                  className={`px-2 py-0.5 cursor-pointer transition-colors ${
                    targetModel === m.id
                      ? 'bg-[#0f0f0f] text-white font-medium'
                      : 'text-[#666662] hover:text-[#0f0f0f]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="inline-flex border border-[#d6d6d2] bg-[#fafaf9] p-0.5 text-[11px] font-mono">
              <button
                type="button"
                onClick={() => setTargetLang('zh')}
                className={`px-2 py-0.5 cursor-pointer ${
                  targetLang === 'zh' ? 'bg-[#0f0f0f] text-white' : 'text-[#666662]'
                }`}
              >
                中文
              </button>
              <button
                type="button"
                onClick={() => setTargetLang('en')}
                className={`px-2 py-0.5 cursor-pointer ${
                  targetLang === 'en' ? 'bg-[#0f0f0f] text-white' : 'text-[#666662]'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>

        {/* Brief Input & Scenario Chips */}
        <div className="space-y-2.5">
          <input
            type="text"
            value={brief}
            onChange={(e) => setBrief(e.target.value)}
            placeholder="例如：复古酒红胶片拼贴 16:9 横签，或 3:4 多框排版..."
            className="w-full bg-[#fafaf9] border border-[#d6d6d2] focus:border-[#0f0f0f] px-3.5 py-2.5 text-sm text-[#0f0f0f] focus:outline-none transition-colors"
          />
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[10px] text-[#7a7a75] mr-1">
              示例意图：
            </span>
            {BRIEF_SAMPLES.map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => setBrief(sample)}
                className={`px-2.5 py-1 text-[11px] border transition-colors cursor-pointer ${
                  brief.trim() === sample
                    ? 'bg-[#0f0f0f] text-white border-[#0f0f0f]'
                    : 'bg-white text-[#52524e] border-[#e3e3df] hover:border-[#0f0f0f]'
                }`}
              >
                {sample}
              </button>
            ))}
          </div>
        </div>

        {/* Top 4 Matched Skeleton Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          {recommendations.map((rec, idx) => {
            const { skeleton, matchReasons, suggestedAdjustments } = rec
            const motionLabel = MOTION_META[skeleton.motion].label
            const prompt = buildAntiPollutionPrompt({
              language: targetLang,
              model: targetModel,
              skeleton,
              adjustments: suggestedAdjustments,
              subject: brief.trim() || undefined,
            })

            return (
              <div
                key={skeleton.id}
                className="border border-[#dfdfd9] hover:border-[#0f0f0f] bg-[#fafaf9] flex flex-col justify-between transition-colors"
              >
                <div className="p-3 space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="bg-[#0f0f0f] text-white px-1.5 py-0.5 text-[10px]">
                      TOP {idx + 1} · NO.{skeleton.code}
                    </span>
                    <span className="text-[#666662]">
                      {skeleton.aspectRatio} · {motionLabel}
                    </span>
                  </div>

                  <div className="h-44 bg-[#ececeb] border border-[#e2e2de] flex items-center justify-center p-2 overflow-hidden">
                    <div
                      className="h-full max-w-full shadow-xs"
                      style={{
                        aspectRatio: `${skeleton.width} / ${skeleton.height}`,
                      }}
                    >
                      <SkeletonSvg
                        skeleton={skeleton}
                        adjustments={suggestedAdjustments}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-semibold text-[#0f0f0f]">
                      {skeleton.title}
                      <span className="ml-1.5 font-mono font-normal text-[10px] text-[#7a7a75]">
                        {skeleton.titleEn}
                      </span>
                    </div>
                    <ul className="mt-1.5 space-y-0.5">
                      {matchReasons.map((r) => (
                        <li key={r} className="text-[11px] text-[#52524e]">
                          · {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-2.5 pt-0 grid grid-cols-3 gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenInInspector(
                        skeleton,
                        suggestedAdjustments,
                        targetLang,
                        targetModel
                      )
                    }
                    className="inline-flex items-center justify-center gap-1 bg-white border border-[#d6d6d2] hover:border-[#0f0f0f] py-1.5 text-[11px] text-[#0f0f0f] cursor-pointer"
                    title="带推荐参数打开微调器"
                  >
                    <SlidersHorizontal className="w-3 h-3" />
                    微调
                  </button>

                  <button
                    type="button"
                    onClick={async () => {
                      const res = await exportSkeletonToPng(
                        skeleton,
                        suggestedAdjustments
                      )
                      onToast(`已导出 ${skeleton.title} (${res.width}×${res.height})`)
                    }}
                    className="inline-flex items-center justify-center gap-1 bg-white border border-[#d6d6d2] hover:border-[#0f0f0f] py-1.5 text-[11px] text-[#0f0f0f] cursor-pointer"
                    title="下载 2x 无水印 PNG"
                  >
                    <Download className="w-3 h-3" />
                    PNG
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        prompt,
                        `rec-p-${skeleton.id}`,
                        `「${skeleton.title}」融合 Prompt`
                      )
                    }
                    className="inline-flex items-center justify-center gap-1 bg-[#0f0f0f] hover:bg-[#262626] py-1.5 text-[11px] text-white cursor-pointer"
                    title="复制已融合画面描述的防污染 Prompt"
                  >
                    {copiedId === `rec-p-${skeleton.id}` ? (
                      <Check className="w-3 h-3" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                    Prompt
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* 02 & 03 Two-Column Integration Specs: MCP Server + Agent Skill */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Local Stdio MCP Server (7 cols) */}
        <section className="lg:col-span-7 bg-white border border-[#dfdfd9] p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0f0f0f] font-semibold flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5" />
                02 / 本地 Stdio MCP Server（7 个工具 + 2 个资源）
              </h3>
              <p className="text-xs text-[#666662] mt-1">
                已在本地构建为单文件 Node MCP 服务（集成 <span className="font-mono">resvg-js</span> 与 <span className="font-mono">sharp</span>），AI 可免开浏览器直接渲染 2x PNG 并执行本地洗图。
              </p>
            </div>

            <div className="inline-flex border border-[#d6d6d2] bg-[#fafaf9] p-0.5 text-[11px]">
              {(
                [
                  { id: 'antigravity', label: 'Antigravity' },
                  { id: 'cursor', label: 'Cursor' },
                  { id: 'claude', label: 'Claude Desktop' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setClientTab(tab.id)}
                  className={`px-2.5 py-0.5 cursor-pointer transition-colors ${
                    clientTab === tab.id
                      ? 'bg-[#0f0f0f] text-white font-medium'
                      : 'text-[#666662] hover:text-[#0f0f0f]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="relative bg-[#141414] text-[#f5f5f5] p-4 font-mono text-xs overflow-x-auto border border-[#0f0f0f]">
            <button
              type="button"
              onClick={() => copyText(mcpConfigJson, 'mcp-json', 'MCP Server 配置 JSON')}
              className="absolute top-3 right-3 inline-flex items-center gap-1 bg-white/10 hover:bg-white/20 text-white px-2.5 py-1 text-[11px] cursor-pointer transition-colors"
            >
              {copiedId === 'mcp-json' ? (
                <Check className="w-3 h-3" />
              ) : (
                <Copy className="w-3 h-3" />
              )}
              复制配置
            </button>
            <pre className="leading-relaxed">{mcpConfigJson}</pre>
          </div>

          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7a7a75]">
              暴露给 AI 的 MCP 工具矩阵
            </p>
            <div className="border border-[#e5e5e1] divide-y divide-[#ecece8]">
              {MCP_TOOLS_REFERENCE.map((tool) => (
                <div
                  key={tool.name}
                  className="px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
                >
                  <div className="shrink-0">
                    <span className="font-mono text-xs font-semibold text-[#0f0f0f]">
                      {tool.name}
                    </span>
                    <span className="ml-2 font-mono text-[10px] text-[#7a7a75]">
                      ({tool.params})
                    </span>
                  </div>
                  <p className="text-xs text-[#52524e] sm:text-right">{tool.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Right: Agent Skill & Web Runtime Bridge (5 cols) */}
        <section className="lg:col-span-5 bg-white border border-[#dfdfd9] p-5 sm:p-6 space-y-5">
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0f0f0f] font-semibold flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5" />
              03 / Agent Skill &amp; 浏览器运行时接入
            </h3>
            <p className="text-xs text-[#666662] mt-1">
              已同步注册 Antigravity 插件与工作区 Skill（<span className="font-mono">.agents/skills/layout-skeleton-hub/SKILL.md</span>），教导 AI 标准工作流：先选型、再出图、最后防污染填词。
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleCopySkill}
              className="inline-flex items-center justify-center gap-1.5 bg-[#0f0f0f] hover:bg-[#262626] text-white py-2.5 px-3 text-xs font-medium cursor-pointer transition-colors"
            >
              {copiedId === 'skill-md' ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              复制 SKILL.md
            </button>

            <a
              href={`${assetBase}skill/SKILL.md`}
              download="SKILL.md"
              className="inline-flex items-center justify-center gap-1.5 border border-[#0f0f0f] bg-white hover:bg-[#0f0f0f] hover:text-white text-[#0f0f0f] py-2.5 px-3 text-xs font-medium transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              下载 SKILL.md
            </a>
          </div>

          {/* Optional Collapsible Skill Preview */}
          <div className="border border-[#e5e5e1] bg-[#fafaf9]">
            <button
              type="button"
              onClick={handleLoadSkillPreview}
              className="w-full px-3.5 py-2 flex items-center justify-between text-xs font-medium text-[#0f0f0f] hover:bg-[#f2f2ef] cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
                <FileCode2 className="w-3.5 h-3.5" />
                {skillLoaded ? 'SKILL.md 内容预览' : '点击预览 SKILL.md 规范'}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#7a7a75]" />
            </button>
            {skillLoaded && skillPreview && (
              <pre className="p-3.5 border-t border-[#e5e5e1] text-[11px] font-mono text-[#333330] max-h-52 overflow-y-auto whitespace-pre-wrap leading-relaxed">
                {skillPreview}
              </pre>
            )}
          </div>

          {/* URL Deep-Link & Window Bridge Spec */}
          <div className="space-y-2.5 pt-2 border-t border-[#ecece8]">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7a7a75]">
              URL Deep-Link 参数 &amp; 浏览器 JS Bridge
            </p>
            <div className="bg-[#f7f7f5] border border-[#e5e5e1] p-3 text-[11px] font-mono text-[#2b2b2b] space-y-1.5">
              <div>
                <span className="text-[#7a7a75]"># 直达任意骨架并自动套用参数</span>
                <br />
                {siteBaseUrl}/?skeleton=sk-34-09&amp;invert=1&amp;blur=30&amp;model=flux
              </div>
              <div className="pt-1 border-t border-[#e5e5e1]">
                <span className="text-[#7a7a75]"># 浏览器 Agent 运行时全局变量</span>
                <br />
                window.__LAYOUT_SKELETON_HUB__.recommend(&quot;...&quot;)
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
