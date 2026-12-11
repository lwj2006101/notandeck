import type {
  AspectRatio,
  CompositionMotion,
  SkeletonTemplate,
} from '../types/skeleton'
import { EXTENDED_SKELETONS } from './skeletonsExtended'

/**
 * 6-Step Notan Monochrome Palette (#0f0f0f -> #f5f5f5)
 * Used consistently across all curated graphic skeletons for silky depth + crisp figure-ground contrast.
 */
export const NOTAN_PALETTE = {
  ink: '#0f0f0f',
  charcoal: '#2b2b2b',
  slate: '#595959',
  stone: '#949494',
  mist: '#cfcfcf',
  paper: '#f5f5f5',
} as const

export const ASPECT_RATIO_META: Record<
  AspectRatio,
  { label: string; shortLabel: string; usage: string; exportSize: string }
> = {
  '16:9': {
    label: '16:9 横版封面/横签',
    shortLabel: '16:9',
    usage: '横签排版 · 视觉封面 · 宽幅构成',
    exportSize: '1920 × 1080',
  },
  '3:4': {
    label: '3:4 小红书/海报',
    shortLabel: '3:4',
    usage: '小红书排版 · 杂志画报 · 视觉海报',
    exportSize: '1200 × 1600',
  },
  '9:16': {
    label: '9:16 竖版海报/壁纸',
    shortLabel: '9:16',
    usage: '竖版海报 · 主视觉 KV · 手机壁纸',
    exportSize: '1080 × 1920',
  },
  '1:1': {
    label: '1:1 专辑/方图',
    shortLabel: '1:1',
    usage: '唱片封套 · 社媒方图 · 几何构成',
    exportSize: '1600 × 1600',
  },
}

export const MOTION_META: Record<
  CompositionMotion,
  { label: string; labelEn: string }
> = {
  'diagonal-slice': { label: '斜切穿插', labelEn: 'Diagonal Intersect' },
  'center-focus': { label: '中心聚焦', labelEn: 'Center Focus' },
  'golden-ratio': { label: '黄金分割', labelEn: 'Golden Ratio' },
  'diagonal-axis': { label: '对角线', labelEn: 'Diagonal Axis' },
  'layered-collage': { label: '叠层拼贴', labelEn: 'Layered Collage' },
}

/**
 * ============================================================================
 * LAYOUT SKELETON ARCHIVE DATA (60 Pure Abstract Graphic-Layout Originals)
 * ============================================================================
 * Strictly pure Notan graphic-design abstractions:
 * - Silky airbrushed blurred tonal fields (`bgSvg` / `midSvg`)
 * - Crisp foreground translucent overlays, tilted cutout bands, overlapping rings,
 *   and asymmetric focal blocks (`fgSvg`).
 * - Zero figurative objects, zero landscapes, zero fake UI text bars.
 * ============================================================================
 */
export const CORE_SKELETONS: SkeletonTemplate[] = [
  // ==========================================================================
  // 16:9 横版封面 / 横签 (960 × 540 → Export 1920 × 1080)
  // ==========================================================================
  {
    id: 'sk-169-01',
    code: '01',
    title: '斜带梯窗',
    titleEn: 'Tilted Film Ladder',
    aspectRatio: '16:9',
    motion: 'diagonal-slice',
    width: 960,
    height: 540,
    defaultBlur: 36,
    backgroundColor: '#f5f5f5',
    description: '斜置胶片梯形镂空穿插过柔焦明暗场，中央半透磨砂矩形与上下错位深灰方锚形成经典横签排版。',
    slotGuide:
      '倾斜胶片梯带各镂空格内嵌多张不同景别的主题子图；中央半透悬浮矩形做邮票锯齿/精致画框并可拼入 1-2 张核心特写子图；左上深色方窗嵌入独立主体胶片小图；右下深色块与柔焦背景铺陈主题氛围纹理、光斑与克制装饰排字。',
    tags: ['横签排版', '胶片梯带', '半透叠框'],
    bgSvg: `
      <rect x="-60" y="-60" width="460" height="460" fill="#595959" />
      <rect x="640" y="210" width="380" height="390" fill="#2b2b2b" />
      <ellipse cx="420" cy="180" rx="340" ry="260" fill="#f5f5f5" opacity="0.92" />
      <ellipse cx="260" cy="460" rx="280" ry="180" fill="#cfcfcf" opacity="0.7" />
    `,
    midSvg: `
      <rect x="44" y="42" width="176" height="196" fill="#2b2b2b" opacity="0.55" />
      <rect x="646" y="346" width="136" height="148" fill="#0f0f0f" opacity="0.45" />
    `,
    fgSvg: `
      <g transform="rotate(-19 480 280)">
        <path
          d="M -120 156 L 1080 156 L 1080 416 L -120 416 Z M -40 198 L -40 374 L 190 374 L 190 198 Z M 242 198 L 242 374 L 478 374 L 478 198 Z M 530 198 L 530 374 L 766 374 L 766 198 Z M 818 198 L 818 374 L 1040 374 L 1040 198 Z"
          fill="#0f0f0f"
          fill-opacity="0.86"
          fill-rule="evenodd"
        />
      </g>
      <rect x="34" y="32" width="176" height="196" fill="#2b2b2b" fill-opacity="0.92" />
      <rect x="644" y="342" width="136" height="148" fill="#2b2b2b" fill-opacity="0.9" />
      <rect x="268" y="138" width="424" height="236" fill="#cfcfcf" fill-opacity="0.76" stroke="#f5f5f5" stroke-width="1.5" />
    `,
  },
  {
    id: 'sk-169-02',
    code: '02',
    title: '胶片叠影',
    titleEn: 'Staggered Film Frames',
    aspectRatio: '16:9',
    motion: 'layered-collage',
    width: 960,
    height: 540,
    defaultBlur: 32,
    backgroundColor: '#0f0f0f',
    description: '暗场丝滑光晕中三组大小悬殊的半透镂空框错位压叠，亮灰主框锁定横幅视觉焦点。',
    slotGuide:
      '左、中、右三组错位胶片画框分别嵌入 3 张不同景别的主题摄影子图，右侧亮白边框主画框放最核心视觉图并可嵌套小特写矩形，左下角小方格点缀细节切面。',
    tags: ['暗调拼贴', '镂空叠框', '半透层'],
    bgSvg: `
      <ellipse cx="620" cy="240" rx="340" ry="250" fill="#949494" opacity="0.6" />
      <ellipse cx="260" cy="370" rx="280" ry="200" fill="#595959" opacity="0.55" />
      <circle cx="710" cy="170" r="150" fill="#f5f5f5" opacity="0.45" />
    `,
    midSvg: `
      <rect x="86" y="72" width="352" height="224" fill="#2b2b2b" opacity="0.7" />
      <rect x="256" y="166" width="396" height="244" fill="#0f0f0f" opacity="0.75" />
    `,
    fgSvg: `
      <rect x="74" y="64" width="356" height="222" fill="#2b2b2b" fill-opacity="0.88" stroke="#949494" stroke-width="1.5" />
      <rect x="96" y="86" width="312" height="178" fill="#595959" fill-opacity="0.65" />
      <rect x="240" y="156" width="396" height="246" fill="#0f0f0f" fill-opacity="0.82" stroke="#cfcfcf" stroke-width="1.5" />
      <rect x="262" y="178" width="352" height="202" fill="#cfcfcf" fill-opacity="0.72" />
      <rect x="518" y="62" width="368" height="270" fill="#f5f5f5" fill-opacity="0.92" />
      <rect x="542" y="86" width="320" height="222" fill="#0f0f0f" />
      <rect x="646" y="138" width="154" height="120" fill="#cfcfcf" fill-opacity="0.78" />
      <rect x="96" y="394" width="112" height="86" fill="#949494" fill-opacity="0.65" />
    `,
  },
  {
    id: 'sk-169-03',
    code: '03',
    title: '金律偏框',
    titleEn: 'Golden Asymmetric Slab',
    aspectRatio: '16:9',
    motion: 'golden-ratio',
    width: 960,
    height: 540,
    defaultBlur: 36,
    backgroundColor: '#f5f5f5',
    description: '0.618 右侧黄金锚点立起沉稳深墨竖块，背后巨幅柔焦灰圆与左侧大片白场形成高级留白对比。',
    tags: ['黄金分割', '大留白', '非对称块面'],
    bgSvg: `
      <circle cx="595" cy="245" r="230" fill="#949494" opacity="0.72" />
      <ellipse cx="180" cy="140" rx="220" ry="180" fill="#cfcfcf" opacity="0.6" />
      <rect x="460" y="340" width="560" height="260" fill="#595959" opacity="0.45" />
    `,
    midSvg: `
      <rect x="498" y="102" width="214" height="338" fill="#2b2b2b" opacity="0.55" />
    `,
    fgSvg: `
      <rect x="524" y="86" width="196" height="394" fill="#0f0f0f" fill-opacity="0.92" />
      <rect x="652" y="216" width="194" height="214" fill="#2b2b2b" fill-opacity="0.78" />
      <rect x="436" y="176" width="176" height="148" fill="#cfcfcf" fill-opacity="0.74" stroke="#f5f5f5" stroke-width="1.5" />
      <circle cx="594" cy="245" r="56" fill="none" stroke="#f5f5f5" stroke-width="3" />
      <rect x="74" y="366" width="234" height="88" fill="#0f0f0f" fill-opacity="0.88" />
    `,
  },
  {
    id: 'sk-169-04',
    code: '04',
    title: '三圆叠透',
    titleEn: 'Triple Translucent Orbs',
    aspectRatio: '16:9',
    motion: 'center-focus',
    width: 960,
    height: 540,
    defaultBlur: 40,
    backgroundColor: '#f5f5f5',
    description: '丝滑柔焦方场衬托三枚半透深灰正圆横向叠透咬合，末圆施以极锐纯白描边环锁住核心焦点。',
    slotGuide:
      '左/中/右三枚横向交叠的圆形蒙版分别嵌入 3 张不同景别与材质的主题子图（叠交区域自然通透过渡），最右侧主圆保留锐利纯白外描边；柔焦角部块面铺陈渐变氛围、细腻半调网点、微弱光效与极简图形点缀。',
    tags: ['三圆叠透', '白描边环', '中心聚焦'],
    bgSvg: `
      <rect x="-60" y="-60" width="440" height="470" fill="#2b2b2b" />
      <rect x="560" y="240" width="460" height="360" fill="#595959" />
      <ellipse cx="480" cy="240" rx="280" ry="260" fill="#f5f5f5" opacity="0.92" />
    `,
    midSvg: `
      <rect x="68" y="48" width="244" height="316" fill="#2b2b2b" opacity="0.45" />
      <circle cx="465" cy="275" r="144" fill="#949494" opacity="0.4" />
    `,
    fgSvg: `
      <circle cx="348" cy="276" r="134" fill="#2b2b2b" fill-opacity="0.72" />
      <circle cx="496" cy="276" r="134" fill="#2b2b2b" fill-opacity="0.72" />
      <circle cx="644" cy="276" r="134" fill="#595959" fill-opacity="0.68" stroke="#f5f5f5" stroke-width="5" />
      <rect x="34" y="42" width="128" height="128" fill="#0f0f0f" fill-opacity="0.78" />
      <rect x="780" y="388" width="116" height="92" fill="#cfcfcf" fill-opacity="0.72" />
    `,
  },
  {
    id: 'sk-169-05',
    code: '05',
    title: '斜角交锋',
    titleEn: 'Diagonal Shear Blocks',
    aspectRatio: '16:9',
    motion: 'diagonal-axis',
    width: 960,
    height: 540,
    defaultBlur: 32,
    backgroundColor: '#cfcfcf',
    description: '对角深黑三角域夹出斜向亮光带，多组倾斜平行灰块与半透白片沿对角轴高速推进。',
    tags: ['对角动线', '斜切块面', '高张力'],
    bgSvg: `
      <polygon points="-80,-80 760,-80 -80,480" fill="#2b2b2b" opacity="0.78" />
      <polygon points="1040,620 200,620 1040,60" fill="#0f0f0f" opacity="0.82" />
      <ellipse cx="480" cy="270" rx="360" ry="130" transform="rotate(-25 480 270)" fill="#f5f5f5" />
    `,
    midSvg: `
      <polygon points="0,0 420,0 0,300" fill="#0f0f0f" opacity="0.6" />
      <polygon points="960,540 540,540 960,230" fill="#0f0f0f" opacity="0.6" />
    `,
    fgSvg: `
      <polygon points="184,352 406,240 462,310 240,422" fill="#2b2b2b" fill-opacity="0.88" />
      <polygon points="410,214 670,84 724,154 464,284" fill="#0f0f0f" fill-opacity="0.92" />
      <polygon points="344,186 584,186 544,344 304,344" fill="#f5f5f5" fill-opacity="0.74" stroke="#0f0f0f" stroke-width="1.5" />
      <polygon points="698,118 824,56 846,86 720,148" fill="#595959" />
      <line x1="56" y1="496" x2="904" y2="48" stroke="#0f0f0f" stroke-width="1.8" />
    `,
  },
  {
    id: 'sk-169-06',
    code: '06',
    title: '分屏叠卡',
    titleEn: 'Split Stage Cards',
    aspectRatio: '16:9',
    motion: 'layered-collage',
    width: 960,
    height: 540,
    defaultBlur: 30,
    backgroundColor: '#f5f5f5',
    description: '高反差双色舞台以柔焦过渡衔接，跨界浮动的亮白卡面与半透暗框制造清晰层次感。',
    slotGuide:
      '左侧深底区做主题氛围与细小正方形缩略窗，中央跨界大白框嵌入主视觉画面及内部圆形特写蒙版，右侧上下错落两张小方框各放一组主题细节切面子图。',
    tags: ['分屏构图', '跨缝卡片', '画报横版'],
    bgSvg: `
      <rect x="-60" y="-60" width="440" height="660" fill="#0f0f0f" />
      <circle cx="390" cy="300" r="220" fill="#949494" opacity="0.6" />
      <circle cx="800" cy="140" r="180" fill="#cfcfcf" />
    `,
    midSvg: `
      <rect x="280" y="88" width="316" height="378" fill="#2b2b2b" opacity="0.55" />
      <rect x="640" y="216" width="236" height="236" fill="#595959" opacity="0.4" />
    `,
    fgSvg: `
      <rect x="0" y="0" width="366" height="540" fill="#0f0f0f" fill-opacity="0.88" />
      <rect x="256" y="72" width="312" height="378" fill="#f5f5f5" fill-opacity="0.92" stroke="#0f0f0f" stroke-width="2" />
      <rect x="282" y="98" width="260" height="260" fill="#2b2b2b" />
      <circle cx="412" cy="228" r="78" fill="#cfcfcf" fill-opacity="0.78" />
      <rect x="604" y="128" width="278" height="172" fill="#0f0f0f" fill-opacity="0.9" />
      <rect x="652" y="268" width="228" height="178" fill="#cfcfcf" fill-opacity="0.76" stroke="#f5f5f5" stroke-width="1.5" />
      <rect x="54" y="54" width="112" height="112" fill="#f5f5f5" fill-opacity="0.85" />
    `,
  },
  {
    id: 'sk-169-07',
    code: '07',
    title: '斜锋汇聚',
    titleEn: 'Converging Ribbons',
    aspectRatio: '16:9',
    motion: 'diagonal-slice',
    width: 960,
    height: 540,
    defaultBlur: 32,
    backgroundColor: '#2b2b2b',
    description: '多道锥形亮灰条带向偏心白环强力汇聚，背景深浅光晕拉出极强透视张力。',
    tags: ['透视条带', '同心圆环', '动感横版'],
    bgSvg: `
      <circle cx="640" cy="280" r="260" fill="#0f0f0f" />
      <ellipse cx="240" cy="220" rx="300" ry="220" fill="#949494" opacity="0.65" />
      <circle cx="640" cy="280" r="140" fill="#f5f5f5" opacity="0.65" />
    `,
    midSvg: `
      <polygon points="-40,40 640,280 -40,220" fill="#cfcfcf" opacity="0.55" />
      <polygon points="1000,40 640,280 1000,190" fill="#949494" opacity="0.55" />
    `,
    fgSvg: `
      <polygon points="0,126 640,280 0,276" fill="#f5f5f5" fill-opacity="0.88" />
      <polygon points="160,540 640,280 340,540" fill="#cfcfcf" fill-opacity="0.82" />
      <polygon points="640,280 960,64 960,166" fill="#f5f5f5" />
      <polygon points="336,0 478,0 640,280" fill="#0f0f0f" />
      <circle cx="640" cy="280" r="82" fill="#0f0f0f" fill-opacity="0.86" stroke="#f5f5f5" stroke-width="4" />
      <circle cx="640" cy="280" r="28" fill="#f5f5f5" />
      <rect x="64" y="346" width="176" height="128" fill="#2b2b2b" fill-opacity="0.78" stroke="#f5f5f5" stroke-width="1.5" />
    `,
  },

  // ==========================================================================
  // 3:4 小红书 / 海报 (600 × 800 → Export 1200 × 1600)
  // ==========================================================================
  {
    id: 'sk-34-01',
    code: '08',
    title: '浮框画报',
    titleEn: 'Floating Collage Rects',
    aspectRatio: '3:4',
    motion: 'layered-collage',
    width: 600,
    height: 800,
    defaultBlur: 34,
    backgroundColor: '#f5f5f5',
    description: '高调柔焦场中黑色主画框与倾斜半透磨砂框错落叠加，配以底部压脚锚块，极具画报排版美感。',
    slotGuide:
      '左上角小方窗放局部细节小图，大黑色主画框承载主题远景/主画面（内含圆形聚焦副窗），右下角倾斜半透磨砂框叠加独立特写卡片，底部深色锚条做排版收口与精致英文排字。',
    tags: ['小红书排版', '半透叠框', '斜框拼贴'],
    bgSvg: `
      <rect x="-40" y="-40" width="340" height="360" fill="#949494" opacity="0.55" />
      <circle cx="340" cy="300" r="240" fill="#cfcfcf" />
      <rect x="260" y="480" width="380" height="360" fill="#595959" opacity="0.45" />
    `,
    midSvg: `
      <rect x="96" y="114" width="380" height="440" fill="#2b2b2b" opacity="0.5" />
    `,
    fgSvg: `
      <rect x="78" y="98" width="376" height="446" fill="#0f0f0f" fill-opacity="0.92" />
      <circle cx="266" cy="296" r="112" fill="#595959" fill-opacity="0.65" stroke="#cfcfcf" stroke-width="2" />
      <g transform="rotate(-8 418 470)">
        <rect x="308" y="346" width="220" height="252" fill="#f5f5f5" fill-opacity="0.82" stroke="#0f0f0f" stroke-width="2" />
        <rect x="330" y="370" width="176" height="204" fill="#949494" fill-opacity="0.55" />
      </g>
      <rect x="54" y="628" width="492" height="96" fill="#2b2b2b" fill-opacity="0.9" />
      <rect x="54" y="48" width="128" height="84" fill="#cfcfcf" fill-opacity="0.75" />
    `,
  },
  {
    id: 'sk-34-02',
    code: '09',
    title: '斜带破框',
    titleEn: 'Kinetic Sash Cutout',
    aspectRatio: '3:4',
    motion: 'diagonal-slice',
    width: 600,
    height: 800,
    defaultBlur: 32,
    backgroundColor: '#f5f5f5',
    description: '双道交叉斜带撕裂中央立柱方块，中心高光圆环压住视觉交叉点，张力十足。',
    tags: ['斜切交叉', '竖版构成', '海报排版'],
    bgSvg: `
      <ellipse cx="300" cy="700" rx="360" ry="260" fill="#595959" opacity="0.7" />
      <circle cx="460" cy="180" r="190" fill="#cfcfcf" />
    `,
    midSvg: `
      <polygon points="-40,510 640,150 640,295 -40,655" fill="#949494" opacity="0.55" />
      <rect x="184" y="130" width="232" height="534" fill="#cfcfcf" opacity="0.7" />
    `,
    fgSvg: `
      <rect x="174" y="122" width="240" height="540" fill="#2b2b2b" fill-opacity="0.9" />
      <polygon points="0,468 600,148 600,262 0,582" fill="#0f0f0f" fill-opacity="0.9" />
      <polygon points="0,248 600,564 600,636 0,320" fill="#f5f5f5" fill-opacity="0.82" />
      <circle cx="300" cy="404" r="64" fill="#0f0f0f" fill-opacity="0.78" stroke="#f5f5f5" stroke-width="4" />
      <rect x="48" y="48" width="112" height="112" fill="#0f0f0f" />
    `,
  },
  {
    id: 'sk-34-03',
    code: '10',
    title: '黄金悬圆',
    titleEn: 'Golden Orb & Plinth',
    aspectRatio: '3:4',
    motion: 'golden-ratio',
    width: 600,
    height: 800,
    defaultBlur: 38,
    backgroundColor: '#f5f5f5',
    description: '左上黄金点柔焦灰圆与细锐圆环遥相呼应，右下阶梯黑块压稳四角重心，大面积留白呼吸感强。',
    slotGuide:
      '左上圆环视窗嵌入远景氛围或光影特写子图，右下阶梯色块与前景悬浮矩形各自嵌放 1-2 张核心主体特写子图，周边大片柔和留白保留平面呼吸感。',
    tags: ['黄金分割', '极简留白', '圆方对比'],
    bgSvg: `
      <circle cx="230" cy="296" r="185" fill="#595959" opacity="0.7" />
      <rect x="280" y="460" width="360" height="380" fill="#949494" opacity="0.55" />
    `,
    midSvg: `
      <rect x="292" y="340" width="224" height="460" fill="#cfcfcf" opacity="0.65" />
    `,
    fgSvg: `
      <path d="M 332 800 L 332 392 L 424 392 L 424 306 L 548 306 L 548 800 Z" fill="#0f0f0f" fill-opacity="0.92" />
      <rect x="220" y="514" width="166" height="196" fill="#cfcfcf" fill-opacity="0.74" stroke="#f5f5f5" stroke-width="1.5" />
      <circle cx="230" cy="296" r="76" fill="none" stroke="#0f0f0f" stroke-width="3" />
      <circle cx="230" cy="296" r="24" fill="#0f0f0f" />
      <line x1="230" y1="48" x2="230" y2="752" stroke="#0f0f0f" stroke-width="1" opacity="0.4" />
    `,
  },
  {
    id: 'sk-34-04',
    code: '11',
    title: '暗场柔圆',
    titleEn: 'Dark Field Soft Disc',
    aspectRatio: '3:4',
    motion: 'center-focus',
    width: 600,
    height: 800,
    defaultBlur: 38,
    backgroundColor: '#0f0f0f',
    description: '深墨柔焦底面上居中浮起双层偏心高亮圆与透光横带，适合单品聚焦或强情绪视觉海报。',
    tags: ['暗调聚焦', '偏心双圆', '中心光晕'],
    bgSvg: `
      <ellipse cx="300" cy="360" rx="240" ry="300" fill="#949494" opacity="0.65" />
      <circle cx="300" cy="310" r="150" fill="#f5f5f5" opacity="0.88" />
    `,
    midSvg: `
      <rect x="116" y="170" width="368" height="450" fill="#2b2b2b" opacity="0.55" />
    `,
    fgSvg: `
      <circle cx="300" cy="360" r="176" fill="#f5f5f5" fill-opacity="0.88" />
      <circle cx="332" cy="396" r="134" fill="#0f0f0f" fill-opacity="0.86" stroke="#f5f5f5" stroke-width="3" />
      <rect x="52" y="454" width="496" height="72" fill="#cfcfcf" fill-opacity="0.68" />
      <rect x="210" y="114" width="180" height="180" fill="#2b2b2b" fill-opacity="0.72" />
    `,
  },
  {
    id: 'sk-34-05',
    code: '12',
    title: '折面阶梯',
    titleEn: 'Prism Diagonal Cascade',
    aspectRatio: '3:4',
    motion: 'diagonal-axis',
    width: 600,
    height: 800,
    defaultBlur: 30,
    backgroundColor: '#cfcfcf',
    description: '四组平行四边形由右上亮极向左下暗极逐阶跌落，半透方片交叠其上制造几何节奏。',
    tags: ['阶梯韵律', '对角递进', '几何色块'],
    bgSvg: `
      <circle cx="480" cy="140" r="230" fill="#f5f5f5" />
      <circle cx="110" cy="670" r="250" fill="#2b2b2b" opacity="0.8" />
    `,
    midSvg: `
      <polygon points="180,680 540,180 610,240 250,740" fill="#949494" opacity="0.65" />
    `,
    fgSvg: `
      <polygon points="348,84 548,84 484,244 284,244" fill="#f5f5f5" />
      <polygon points="256,216 472,216 404,394 188,394" fill="#949494" fill-opacity="0.88" />
      <polygon points="154,368 386,368 312,562 80,562" fill="#2b2b2b" fill-opacity="0.9" />
      <polygon points="48,530 296,530 218,732 -20,732" fill="#0f0f0f" />
      <rect x="236" y="294" width="186" height="186" fill="#cfcfcf" fill-opacity="0.7" stroke="#f5f5f5" stroke-width="2" />
      <line x1="564" y1="48" x2="48" y2="758" stroke="#0f0f0f" stroke-width="1.6" />
    `,
  },
  {
    id: 'sk-34-06',
    code: '13',
    title: '双框胶片',
    titleEn: 'Layered Reel Cards',
    aspectRatio: '3:4',
    motion: 'layered-collage',
    width: 600,
    height: 800,
    defaultBlur: 32,
    backgroundColor: '#2b2b2b',
    description: '大小悬殊的斜置镂空画框叠压于暗调柔焦光斑之上，前景半透圆环串联整幅排版动线。',
    slotGuide:
      '左斜大亮框、右下斜置暗框与底部小方框分别嵌入 3 张不同主题子图，正中叠跨两框的半透圆形蒙版做局部特写串联，形成拍立得式多层拼贴。',
    tags: ['拼贴画框', '大小对比', '暗调排版'],
    bgSvg: `
      <ellipse cx="180" cy="240" rx="230" ry="260" fill="#949494" opacity="0.65" />
      <ellipse cx="470" cy="610" rx="240" ry="220" fill="#0f0f0f" />
      <circle cx="380" cy="260" r="150" fill="#cfcfcf" opacity="0.5" />
    `,
    midSvg: `
      <rect x="64" y="96" width="330" height="432" transform="rotate(-3 229 312)" fill="#0f0f0f" opacity="0.7" />
      <rect x="228" y="346" width="318" height="270" transform="rotate(4 387 481)" fill="#0f0f0f" opacity="0.65" />
    `,
    fgSvg: `
      <g transform="rotate(-3 222 300)">
        <rect x="58" y="82" width="328" height="426" fill="#f5f5f5" fill-opacity="0.9" />
        <rect x="82" y="106" width="280" height="378" fill="#595959" fill-opacity="0.45" />
      </g>
      <g transform="rotate(4 380 468)">
        <rect x="220" y="334" width="316" height="266" fill="#0f0f0f" fill-opacity="0.88" stroke="#f5f5f5" stroke-width="1.5" />
        <rect x="244" y="358" width="268" height="218" fill="#949494" fill-opacity="0.55" />
      </g>
      <circle cx="290" cy="410" r="108" fill="#2b2b2b" fill-opacity="0.68" stroke="#f5f5f5" stroke-width="3" />
      <rect x="74" y="588" width="164" height="134" fill="#cfcfcf" fill-opacity="0.82" />
    `,
  },
  {
    id: 'sk-34-07',
    code: '14',
    title: '双弧切面',
    titleEn: 'Twin Arc Intersect',
    aspectRatio: '3:4',
    motion: 'diagonal-slice',
    width: 600,
    height: 800,
    defaultBlur: 32,
    backgroundColor: '#0f0f0f',
    description: '包豪斯黑白图底反转构图：柔焦暗圆背后潜伏，锐利黑楔斜切高亮圆盘与方阵。',
    tags: ['图底反转', '包豪斯', '斜切圆盘'],
    bgSvg: `
      <circle cx="180" cy="430" r="270" fill="#595959" opacity="0.72" />
      <circle cx="480" cy="180" r="200" fill="#2b2b2b" />
    `,
    midSvg: `
      <circle cx="316" cy="378" r="218" fill="#949494" opacity="0.45" />
    `,
    fgSvg: `
      <circle cx="300" cy="368" r="196" fill="#f5f5f5" />
      <polygon points="0,670 600,104 600,296 0,800" fill="#0f0f0f" fill-opacity="0.92" />
      <polygon points="0,588 600,22 600,72 0,638" fill="#cfcfcf" fill-opacity="0.85" />
      <rect x="348" y="456" width="196" height="224" fill="#2b2b2b" fill-opacity="0.84" />
      <circle cx="446" cy="568" r="54" fill="#f5f5f5" fill-opacity="0.85" />
    `,
  },

  // ==========================================================================
  // 9:16 竖版海报 / 壁纸 (540 × 960 → Export 1080 × 1920)
  // ==========================================================================
  {
    id: 'sk-916-01',
    code: '15',
    title: '垂柱光环',
    titleEn: 'Vertical Monolith Ring',
    aspectRatio: '9:16',
    motion: 'center-focus',
    width: 540,
    height: 960,
    defaultBlur: 36,
    backgroundColor: '#cfcfcf',
    description: '上下柔焦暗亮场夹出中央高光圆环，垂直深墨立柱贯穿交界点，构成极稳固的竖版中心秩序。',
    tags: ['竖版KV', '垂柱圆环', '中心秩序'],
    bgSvg: `
      <ellipse cx="270" cy="180" rx="340" ry="230" fill="#f5f5f5" />
      <ellipse cx="270" cy="860" rx="360" ry="250" fill="#2b2b2b" opacity="0.85" />
      <circle cx="270" cy="340" r="200" fill="#949494" opacity="0.55" />
    `,
    midSvg: `
      <circle cx="270" cy="340" r="160" fill="#f5f5f5" opacity="0.72" />
    `,
    fgSvg: `
      <circle cx="270" cy="340" r="134" fill="#f5f5f5" fill-opacity="0.88" stroke="#0f0f0f" stroke-width="2" />
      <rect x="202" y="148" width="136" height="584" fill="#0f0f0f" fill-opacity="0.92" />
      <rect x="114" y="456" width="312" height="164" fill="#cfcfcf" fill-opacity="0.76" stroke="#f5f5f5" stroke-width="2" />
      <circle cx="270" cy="340" r="44" fill="#f5f5f5" />
      <rect x="0" y="790" width="540" height="170" fill="#0f0f0f" fill-opacity="0.92" />
    `,
  },
  {
    id: 'sk-916-02',
    code: '16',
    title: '极速斜裂',
    titleEn: 'Kinetic Diagonal Band',
    aspectRatio: '9:16',
    motion: 'diagonal-slice',
    width: 540,
    height: 960,
    defaultBlur: 32,
    backgroundColor: '#0f0f0f',
    description: '暗场被亮白斜带强势劈开，两组半透梯框横向咬合穿插，展现极高视觉冲击力。',
    tags: ['斜向劈裂', '高能KV', '半透穿插'],
    bgSvg: `
      <ellipse cx="290" cy="460" rx="230" ry="360" transform="rotate(24 290 460)" fill="#949494" opacity="0.65" />
      <circle cx="340" cy="360" r="160" fill="#f5f5f5" opacity="0.55" />
    `,
    midSvg: `
      <polygon points="440,-40 580,-40 120,1000 -20,1000" fill="#595959" opacity="0.65" />
    `,
    fgSvg: `
      <polygon points="424,0 540,0 132,960 0,960" fill="#f5f5f5" />
      <polygon points="452,0 486,0 78,960 44,960" fill="#0f0f0f" />
      <polygon points="36,158 294,284 252,386 0,260" fill="#2b2b2b" fill-opacity="0.88" />
      <polygon points="274,474 540,596 540,722 224,578" fill="#0f0f0f" fill-opacity="0.88" stroke="#cfcfcf" stroke-width="1.5" />
      <rect x="108" y="346" width="320" height="156" fill="#cfcfcf" fill-opacity="0.74" stroke="#f5f5f5" stroke-width="2" />
    `,
  },
  {
    id: 'sk-916-03',
    code: '17',
    title: '黄金偏柱',
    titleEn: 'Golden Asymmetric Column',
    aspectRatio: '9:16',
    motion: 'golden-ratio',
    width: 540,
    height: 960,
    defaultBlur: 36,
    backgroundColor: '#f5f5f5',
    description: '黄金上三分之一悬置柔焦灰圆，下方 0.618 右侧矗立厚重黑柱，左侧留出通透大气口。',
    tags: ['竖版留白', '黄金比例', '偏心方柱'],
    bgSvg: `
      <circle cx="195" cy="272" r="165" fill="#949494" opacity="0.65" />
      <ellipse cx="420" cy="650" rx="230" ry="300" fill="#cfcfcf" />
    `,
    midSvg: `
      <rect x="242" y="348" width="254" height="516" fill="#cfcfcf" opacity="0.7" />
    `,
    fgSvg: `
      <rect x="276" y="366" width="218" height="528" fill="#0f0f0f" />
      <rect x="312" y="408" width="146" height="224" fill="#2b2b2b" />
      <circle cx="385" cy="520" r="56" fill="#f5f5f5" fill-opacity="0.88" />
      <rect x="136" y="656" width="194" height="194" fill="#595959" fill-opacity="0.78" stroke="#f5f5f5" stroke-width="1.5" />
      <line x1="0" y1="366" x2="540" y2="366" stroke="#0f0f0f" stroke-width="1.2" opacity="0.45" />
    `,
  },
  {
    id: 'sk-916-04',
    code: '18',
    title: '三联分镜',
    titleEn: 'Triptych Film Cascade',
    aspectRatio: '9:16',
    motion: 'layered-collage',
    width: 540,
    height: 960,
    defaultBlur: 32,
    backgroundColor: '#0f0f0f',
    description: '三幅宽银幕画框沿中轴交错垂落，明度自暗至亮递进，搭配跨框浮圆制造现代海报节奏。',
    slotGuide:
      '上、中、下三组错位横画框分别嵌入 3 张连贯叙事的主题子图，腰部半透圆形蒙版叠加细节特写，构成电影分镜长条拼贴海报。',
    tags: ['三联画框', '竖版拼贴', '胶片排版'],
    bgSvg: `
      <ellipse cx="270" cy="480" rx="280" ry="380" fill="#2b2b2b" />
      <circle cx="380" cy="700" r="200" fill="#949494" opacity="0.5" />
    `,
    midSvg: `
      <rect x="48" y="140" width="420" height="206" fill="#595959" opacity="0.45" />
      <rect x="86" y="388" width="420" height="210" fill="#0f0f0f" opacity="0.7" />
    `,
    fgSvg: `
      <rect x="36" y="132" width="414" height="204" fill="#2b2b2b" fill-opacity="0.9" stroke="#595959" stroke-width="1.5" />
      <rect x="54" y="150" width="378" height="168" fill="#595959" fill-opacity="0.65" />
      <rect x="88" y="372" width="414" height="210" fill="#0f0f0f" fill-opacity="0.88" stroke="#cfcfcf" stroke-width="1.5" />
      <rect x="106" y="390" width="378" height="174" fill="#949494" fill-opacity="0.62" />
      <rect x="42" y="618" width="436" height="224" fill="#f5f5f5" fill-opacity="0.94" />
      <rect x="62" y="638" width="396" height="184" fill="#0f0f0f" />
      <circle cx="270" cy="476" r="78" fill="#f5f5f5" fill-opacity="0.72" />
    `,
  },
  {
    id: 'sk-916-05',
    code: '19',
    title: '斜轴菱焦',
    titleEn: 'Meteor Axis Diamond',
    aspectRatio: '9:16',
    motion: 'diagonal-axis',
    width: 540,
    height: 960,
    defaultBlur: 32,
    backgroundColor: '#f5f5f5',
    description: '左上至右下倾泻的柔焦斜影轨迹，多道锐利黑条直指下部嵌套菱形焦核。',
    tags: ['斜向轨迹', '菱形焦核', '动感竖版'],
    bgSvg: `
      <ellipse cx="260" cy="450" rx="145" ry="440" transform="rotate(-24 260 450)" fill="#949494" opacity="0.68" />
      <circle cx="385" cy="685" r="185" fill="#cfcfcf" />
    `,
    midSvg: `
      <polygon points="-40,20 120,-40 430,680 310,730" fill="#595959" opacity="0.45" />
    `,
    fgSvg: `
      <polygon points="0,0 132,0 384,652 332,676 0,180" fill="#2b2b2b" fill-opacity="0.9" />
      <polygon points="154,0 202,0 416,594 388,608" fill="#0f0f0f" />
      <polygon points="48,256 92,238 258,644 214,662" fill="#0f0f0f" />
      <polygon points="366,574 470,678 366,782 262,678" fill="#0f0f0f" />
      <polygon points="366,614 430,678 366,742 302,678" fill="#f5f5f5" />
      <polygon points="366,646 398,678 366,710 334,678" fill="#0f0f0f" />
      <line x1="18" y1="0" x2="462" y2="960" stroke="#0f0f0f" stroke-width="1.5" />
    `,
  },
  {
    id: 'sk-916-06',
    code: '20',
    title: '三重透框',
    titleEn: 'Nested Depth Frames',
    aspectRatio: '9:16',
    motion: 'center-focus',
    width: 540,
    height: 960,
    defaultBlur: 38,
    backgroundColor: '#2b2b2b',
    description: '三层递进式同心方框，由强虚化高光核心层层过渡至极锐深黑外框，营造纵深通道感。',
    tags: ['嵌套透视', '三重景深', '中心方框'],
    bgSvg: `
      <rect x="148" y="210" width="244" height="480" fill="#f5f5f5" />
      <circle cx="270" cy="430" r="190" fill="#cfcfcf" opacity="0.8" />
    `,
    midSvg: `
      <path d="M 0 0 L 540 0 L 540 960 L 0 960 Z M 112 164 L 112 774 L 428 774 L 428 164 Z" fill="#595959" fill-rule="evenodd" />
      <rect x="172" y="246" width="196" height="432" fill="#cfcfcf" opacity="0.7" />
    `,
    fgSvg: `
      <path d="M 0 0 L 540 0 L 540 960 L 0 960 Z M 64 96 L 64 844 L 476 844 L 476 96 Z" fill="#0f0f0f" fill-rule="evenodd" />
      <rect x="188" y="276" width="164" height="364" fill="#f5f5f5" fill-opacity="0.9" />
      <circle cx="270" cy="458" r="76" fill="#0f0f0f" fill-opacity="0.86" />
      <line x1="64" y1="96" x2="188" y2="276" stroke="#949494" stroke-width="1" opacity="0.6" />
      <line x1="476" y1="96" x2="352" y2="276" stroke="#949494" stroke-width="1" opacity="0.6" />
    `,
  },
  {
    id: 'sk-916-07',
    code: '21',
    title: '缎带折页',
    titleEn: 'Ribbon & Tilted Card',
    aspectRatio: '9:16',
    motion: 'layered-collage',
    width: 540,
    height: 960,
    defaultBlur: 30,
    backgroundColor: '#f5f5f5',
    description: '贯穿全幅的深黑纵带、倾斜折面块与浮起亮卡穿插咬合，形成极富节奏感的竖版拼贴构成。',
    slotGuide:
      '右侧纵贯黑带做排版轴线与徽标窗口，斜向暗灰折面与前景倾斜亮框各自嵌入不同角度的主题子图，内部圆窗再嵌套一层特写细节。',
    tags: ['竖带穿插', '折面拼贴', '潮流刊物'],
    bgSvg: `
      <circle cx="150" cy="360" r="220" fill="#949494" opacity="0.62" />
      <ellipse cx="420" cy="760" rx="230" ry="200" fill="#cfcfcf" />
    `,
    midSvg: `
      <polygon points="0,190 540,120 540,460 0,530" fill="#cfcfcf" opacity="0.7" />
      <rect x="116" y="436" width="320" height="330" transform="rotate(6 276 601)" fill="#595959" opacity="0.55" />
    `,
    fgSvg: `
      <rect x="386" y="0" width="66" height="960" fill="#0f0f0f" />
      <polygon points="0,236 476,176 476,416 0,476" fill="#2b2b2b" fill-opacity="0.88" />
      <g transform="rotate(5 244 584)">
        <rect x="76" y="410" width="336" height="348" fill="#f5f5f5" fill-opacity="0.92" stroke="#0f0f0f" stroke-width="2.5" />
        <rect x="102" y="436" width="284" height="296" fill="#0f0f0f" />
        <circle cx="244" cy="584" r="78" fill="#cfcfcf" fill-opacity="0.82" />
      </g>
      <rect x="398" y="196" width="42" height="194" fill="#f5f5f5" />
    `,
  },

  // ==========================================================================
  // 1:1 专辑 / 方图 (800 × 800 → Export 1600 × 1600)
  // ==========================================================================
  {
    id: 'sk-11-01',
    code: '22',
    title: '双圆蚀影',
    titleEn: 'Eclipse Dual Discs',
    aspectRatio: '1:1',
    motion: 'center-focus',
    width: 800,
    height: 800,
    defaultBlur: 38,
    backgroundColor: '#0f0f0f',
    description: '柔焦日冕光环托出偏心错位双圆，细横轴线稳稳穿过圆心，打造极简唱片封套感。',
    tags: ['专辑封套', '偏心双圆', '暗调极简'],
    bgSvg: `
      <circle cx="400" cy="400" r="290" fill="#cfcfcf" opacity="0.72" />
      <circle cx="436" cy="368" r="210" fill="#f5f5f5" opacity="0.68" />
    `,
    midSvg: `
      <circle cx="400" cy="400" r="244" fill="#2b2b2b" opacity="0.65" />
    `,
    fgSvg: `
      <circle cx="428" cy="376" r="208" fill="#f5f5f5" />
      <circle cx="384" cy="414" r="210" fill="#0f0f0f" fill-opacity="0.92" stroke="#949494" stroke-width="1.5" />
      <circle cx="384" cy="414" r="52" fill="#2b2b2b" stroke="#f5f5f5" stroke-width="2" />
      <line x1="60" y1="414" x2="740" y2="414" stroke="#f5f5f5" stroke-width="1.2" opacity="0.65" />
    `,
  },
  {
    id: 'sk-11-02',
    code: '23',
    title: '瑞士斜带',
    titleEn: 'Zurich Slash Square',
    aspectRatio: '1:1',
    motion: 'diagonal-slice',
    width: 800,
    height: 800,
    defaultBlur: 30,
    backgroundColor: '#f5f5f5',
    description: '多道渐宽黑白灰斜带以等比节奏横扫方画幅，中央半透方窗与圆环压住重心。',
    tags: ['瑞士学派', '斜带节奏', '方图排版'],
    bgSvg: `
      <circle cx="540" cy="280" r="250" fill="#cfcfcf" />
      <circle cx="240" cy="590" r="210" fill="#949494" opacity="0.55" />
    `,
    midSvg: `
      <polygon points="-40,560 560,-40 650,-40 50,560" fill="#949494" opacity="0.55" />
    `,
    fgSvg: `
      <polygon points="0,330 330,0 388,0 0,388" fill="#949494" />
      <polygon points="0,470 470,0 564,0 0,564" fill="#595959" />
      <polygon points="0,664 664,0 800,0 800,36 36,800 0,800" fill="#0f0f0f" />
      <polygon points="240,800 800,240 800,410 410,800" fill="#2b2b2b" />
      <rect x="210" y="210" width="380" height="380" fill="#f5f5f5" fill-opacity="0.82" stroke="#0f0f0f" stroke-width="2.5" />
      <circle cx="400" cy="400" r="76" fill="#0f0f0f" fill-opacity="0.86" stroke="#f5f5f5" stroke-width="3" />
    `,
  },
  {
    id: 'sk-11-03',
    code: '24',
    title: '黄金方隅',
    titleEn: 'Golden Quadrant Block',
    aspectRatio: '1:1',
    motion: 'golden-ratio',
    width: 800,
    height: 800,
    defaultBlur: 36,
    backgroundColor: '#f5f5f5',
    description: '左上柔焦圆晕与大面积留白对应右下沉稳黑块及嵌套白窗，实现极致平衡的方构图。',
    tags: ['黄金方隅', '大留白', '品牌方图'],
    bgSvg: `
      <circle cx="258" cy="264" r="180" fill="#949494" opacity="0.62" />
      <rect x="460" y="420" width="380" height="420" fill="#cfcfcf" />
    `,
    midSvg: `
      <rect x="372" y="346" width="376" height="398" fill="#949494" opacity="0.45" />
    `,
    fgSvg: `
      <rect x="394" y="394" width="406" height="406" fill="#0f0f0f" />
      <rect x="448" y="448" width="234" height="234" fill="#f5f5f5" />
      <rect x="492" y="492" width="146" height="146" fill="#2b2b2b" />
      <rect x="278" y="582" width="116" height="218" fill="#595959" fill-opacity="0.82" />
      <circle cx="258" cy="264" r="64" fill="#0f0f0f" />
      <line x1="394" y1="0" x2="394" y2="800" stroke="#0f0f0f" stroke-width="1.2" opacity="0.4" />
      <line x1="0" y1="394" x2="800" y2="394" stroke="#0f0f0f" stroke-width="1.2" opacity="0.4" />
    `,
  },
  {
    id: 'sk-11-04',
    code: '25',
    title: '折面对角',
    titleEn: 'Diagonal Split Plane',
    aspectRatio: '1:1',
    motion: 'diagonal-axis',
    width: 800,
    height: 800,
    defaultBlur: 34,
    backgroundColor: '#f5f5f5',
    description: '黑白斜切面对角平分方画幅，跨缝柔焦圆晕与正反锐角三角形成对称张力。',
    tags: ['图底对折', '对角均衡', '几何张力'],
    bgSvg: `
      <circle cx="400" cy="400" r="256" fill="#949494" opacity="0.72" />
      <circle cx="220" cy="220" r="150" fill="#cfcfcf" />
    `,
    midSvg: `
      <polygon points="0,800 800,0 800,800" fill="#2b2b2b" opacity="0.55" />
    `,
    fgSvg: `
      <polygon points="0,800 800,0 800,800" fill="#0f0f0f" />
      <polygon points="122,492 492,122 396,492" fill="#0f0f0f" />
      <polygon points="678,308 308,678 404,308" fill="#f5f5f5" />
      <rect x="336" y="336" width="128" height="128" transform="rotate(45 400 400)" fill="#cfcfcf" fill-opacity="0.78" stroke="#f5f5f5" stroke-width="2" />
      <line x1="68" y1="732" x2="732" y2="68" stroke="#cfcfcf" stroke-width="1.5" />
    `,
  },
  {
    id: 'sk-11-05',
    code: '26',
    title: '叠框封套',
    titleEn: 'Nested Sleeve Squares',
    aspectRatio: '1:1',
    motion: 'layered-collage',
    width: 800,
    height: 800,
    defaultBlur: 32,
    backgroundColor: '#cfcfcf',
    description: '三层错位正方形封套沿对角线逐级放大且由浅入深，偏心半透圆盘点亮核心层次。',
    slotGuide:
      '三层逐级放大的正方形叠框各自展示不同色调或细节切面的主题子图，最前景白色方窗与中心圆盘聚焦核心主体特写。',
    tags: ['封套叠层', '灰阶递进', '方图画册'],
    bgSvg: `
      <circle cx="520" cy="270" r="250" fill="#f5f5f5" />
      <circle cx="240" cy="560" r="250" fill="#595959" opacity="0.65" />
    `,
    midSvg: `
      <rect x="92" y="92" width="460" height="460" fill="#949494" opacity="0.7" />
      <rect x="196" y="196" width="460" height="460" fill="#2b2b2b" opacity="0.55" />
    `,
    fgSvg: `
      <rect x="74" y="74" width="430" height="430" fill="#f5f5f5" fill-opacity="0.9" stroke="#0f0f0f" stroke-width="1.5" />
      <rect x="174" y="174" width="448" height="448" fill="#595959" fill-opacity="0.86" />
      <rect x="278" y="278" width="448" height="448" fill="#0f0f0f" fill-opacity="0.92" />
      <rect x="336" y="336" width="244" height="244" fill="#f5f5f5" fill-opacity="0.84" />
      <circle cx="458" cy="458" r="76" fill="#0f0f0f" />
      <circle cx="458" cy="458" r="24" fill="#cfcfcf" />
    `,
  },
  {
    id: 'sk-11-06',
    code: '27',
    title: '悬梁斜穿',
    titleEn: 'Cantilever Beam & Disc',
    aspectRatio: '1:1',
    motion: 'diagonal-slice',
    width: 800,
    height: 800,
    defaultBlur: 34,
    backgroundColor: '#f5f5f5',
    description: '粗野主义平面构成：柔焦深黑巨块隐于明亮虚空，锐利斜梁压过圆盘制造强结构穿插。',
    tags: ['斜梁穿插', '粗野主义', '圆方对比'],
    bgSvg: `
      <rect x="120" y="-60" width="380" height="540" fill="#2b2b2b" opacity="0.72" />
      <ellipse cx="590" cy="610" rx="260" ry="220" fill="#cfcfcf" />
    `,
    midSvg: `
      <rect x="0" y="510" width="800" height="290" fill="#949494" opacity="0.55" />
    `,
    fgSvg: `
      <rect x="0" y="556" width="800" height="244" fill="#2b2b2b" />
      <circle cx="574" cy="488" r="144" fill="#0f0f0f" fill-opacity="0.9" />
      <polygon points="0,282 800,118 800,226 0,390" fill="#0f0f0f" />
      <polygon points="0,390 800,226 800,256 0,420" fill="#f5f5f5" />
      <rect x="128" y="346" width="128" height="454" fill="#0f0f0f" />
      <rect x="160" y="380" width="196" height="196" fill="#cfcfcf" fill-opacity="0.76" stroke="#f5f5f5" stroke-width="1.5" />
    `,
  },
  {
    id: 'sk-11-07',
    code: '28',
    title: '回响菱框',
    titleEn: 'Resonance Diamond Frame',
    aspectRatio: '1:1',
    motion: 'center-focus',
    width: 800,
    height: 800,
    defaultBlur: 38,
    backgroundColor: '#2b2b2b',
    description: '深邃柔焦暗场向心聚拢，旋转白菱框与直立黑色矩形交叠产生强烈向心共鸣。',
    tags: ['旋转菱框', '同心聚焦', '方图封套'],
    bgSvg: `
      <circle cx="400" cy="400" r="330" fill="#0f0f0f" />
      <circle cx="400" cy="400" r="220" fill="#cfcfcf" opacity="0.72" />
      <circle cx="400" cy="400" r="120" fill="#f5f5f5" opacity="0.88" />
    `,
    midSvg: `
      <rect x="190" y="190" width="420" height="420" transform="rotate(45 400 400)" fill="#595959" opacity="0.6" />
    `,
    fgSvg: `
      <rect x="220" y="220" width="360" height="360" transform="rotate(45 400 400)" fill="none" stroke="#f5f5f5" stroke-width="3" />
      <rect x="256" y="256" width="288" height="288" transform="rotate(45 400 400)" fill="#f5f5f5" fill-opacity="0.88" />
      <rect x="318" y="138" width="164" height="524" fill="#0f0f0f" fill-opacity="0.9" />
      <rect x="358" y="294" width="84" height="212" fill="#f5f5f5" />
      <circle cx="400" cy="400" r="30" fill="#0f0f0f" />
    `,
  },
]

const RATIO_ORDER: Record<AspectRatio, number> = {
  '16:9': 0,
  '3:4': 1,
  '9:16': 2,
  '1:1': 3,
}

/**
 * Combined 60-item curated catalog sorted cleanly by aspect ratio and code.
 */
export const SKELETONS: SkeletonTemplate[] = [
  ...CORE_SKELETONS,
  ...EXTENDED_SKELETONS,
].sort((a, b) => {
  const ratioDiff = RATIO_ORDER[a.aspectRatio] - RATIO_ORDER[b.aspectRatio]
  if (ratioDiff !== 0) return ratioDiff
  return Number(a.code) - Number(b.code)
})
