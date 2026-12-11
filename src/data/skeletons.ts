import type {
  AspectRatio,
  CompositionMotion,
  SkeletonTemplate,
} from '../types/skeleton'
import { EXTENDED_SKELETONS } from './skeletonsExtended'

/**
 * 6-Step Notan Monochrome Palette (#0f0f0f → #f5f5f5)
 * Used consistently across all curated skeletons for harmonious figure-ground value rhythm.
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
    usage: '横版封面 · 视频头图 · 横签',
    exportSize: '1920 × 1080',
  },
  '3:4': {
    label: '3:4 小红书/海报',
    shortLabel: '3:4',
    usage: '小红书封面 · 杂志画报 · 展讯海报',
    exportSize: '1200 × 1600',
  },
  '9:16': {
    label: '9:16 竖版海报/壁纸',
    shortLabel: '9:16',
    usage: '电影竖海报 · 主视觉 KV · 手机壁纸',
    exportSize: '1080 × 1920',
  },
  '1:1': {
    label: '1:1 专辑/方图',
    shortLabel: '1:1',
    usage: '唱片封套 · 社媒方图 · 视觉单品',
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
 * LAYOUT SKELETON ARCHIVE DATA (60 Curated Originals)
 * ============================================================================
 * Batch-append guide for automated scripts:
 * Append any object matching `SkeletonTemplate` to CORE_SKELETONS or EXTENDED_SKELETONS.
 * - `width` & `height`: Base viewBox dimensions (PNG export renders cleanly at 2x).
 *   Recommended canonical sizes:
 *     16:9 → 960 x 540   (exports 1920 x 1080)
 *     3:4  → 600 x 800   (exports 1200 x 1600)
 *     9:16 → 540 x 960   (exports 1080 x 1920)
 *     1:1  → 800 x 800   (exports 1600 x 1600)
 * - `bgSvg`:  Atmospheric depth layer — dynamically blurred by `feGaussianBlur`.
 * - `midSvg`: Optional middle-ground plane — gently blurred at 0.42x of `blur`.
 * - `fgSvg`:  Sharp hero silhouette, ribbons, frames, and visual guide lines.
 * ============================================================================
 */
export const CORE_SKELETONS: SkeletonTemplate[] = [
  // ==========================================================================
  // 16:9 横版封面 / 横签 (960 × 540 → Export 1920 × 1080)
  // ==========================================================================
  {
    id: 'sk-169-01',
    code: '01',
    title: '斜刃破界',
    titleEn: 'Blade Horizon',
    aspectRatio: '16:9',
    motion: 'diagonal-slice',
    width: 960,
    height: 540,
    defaultBlur: 22,
    backgroundColor: '#f5f5f5',
    description: '高调纸面上的重墨斜切条带破开柔焦光晕，左下重锚与右上微弱留白形成强烈张力。',
    tags: ['高对比', '视觉切割', '封面头图'],
    bgSvg: `
      <ellipse cx="640" cy="240" rx="280" ry="210" fill="#cfcfcf" />
      <circle cx="290" cy="430" r="190" fill="#949494" opacity="0.55" />
      <polygon points="560,-60 1020,-60 1020,230 420,160" fill="#cfcfcf" opacity="0.7" />
    `,
    midSvg: `
      <polygon points="-40,510 530,-40 615,-40 45,580" fill="#949494" opacity="0.65" />
      <rect x="640" y="96" width="220" height="290" fill="#cfcfcf" />
    `,
    fgSvg: `
      <polygon points="110,540 575,0 710,0 245,540" fill="#0f0f0f" />
      <polygon points="0,335 235,540 0,540" fill="#2b2b2b" />
      <polygon points="545,0 595,0 130,540 80,540" fill="#f5f5f5" />
      <rect x="676" y="132" width="194" height="224" fill="#2b2b2b" />
      <rect x="652" y="156" width="166" height="174" fill="#f5f5f5" />
      <rect x="672" y="180" width="92" height="14" fill="#0f0f0f" />
      <rect x="672" y="206" width="126" height="5" fill="#595959" />
      <rect x="672" y="219" width="104" height="5" fill="#949494" />
      <line x1="64" y1="68" x2="430" y2="68" stroke="#0f0f0f" stroke-width="1.5" />
      <line x1="64" y1="54" x2="64" y2="82" stroke="#0f0f0f" stroke-width="1.5" />
      <circle cx="888" cy="466" r="24" fill="none" stroke="#0f0f0f" stroke-width="1.5" />
      <circle cx="888" cy="466" r="5" fill="#0f0f0f" />
    `,
  },
  {
    id: 'sk-169-02',
    code: '02',
    title: '胶片叠影',
    titleEn: 'Cinema Contact Strip',
    aspectRatio: '16:9',
    motion: 'layered-collage',
    width: 960,
    height: 540,
    defaultBlur: 26,
    backgroundColor: '#0f0f0f',
    description: '暗调影院氛围中三层错落景深画框叠置，前景高亮主框锁住视觉焦点。',
    tags: ['胶片感', '多层景深', '暗调封面'],
    bgSvg: `
      <ellipse cx="640" cy="250" rx="340" ry="230" fill="#595959" opacity="0.65" />
      <ellipse cx="220" cy="340" rx="240" ry="180" fill="#2b2b2b" />
      <circle cx="710" cy="190" r="145" fill="#949494" opacity="0.45" />
    `,
    midSvg: `
      <rect x="88" y="88" width="370" height="236" fill="#2b2b2b" />
      <rect x="260" y="168" width="420" height="260" fill="#0f0f0f" opacity="0.72" />
    `,
    fgSvg: `
      <g>
        <rect x="74" y="76" width="356" height="220" fill="#2b2b2b" stroke="#595959" stroke-width="1.5" />
        <rect x="92" y="96" width="320" height="168" fill="#595959" />
        <rect x="92" y="274" width="48" height="6" fill="#949494" />
        <rect x="150" y="274" width="24" height="6" fill="#595959" />
      </g>
      <g>
        <rect x="242" y="156" width="402" height="252" fill="#0f0f0f" stroke="#949494" stroke-width="1.5" />
        <rect x="262" y="176" width="362" height="196" fill="#cfcfcf" />
        <polygon points="262,372 440,218 624,372" fill="#595959" opacity="0.45" />
        <rect x="262" y="384" width="16" height="10" fill="#949494" />
        <rect x="288" y="384" width="16" height="10" fill="#949494" />
        <rect x="314" y="384" width="16" height="10" fill="#949494" />
        <rect x="554" y="384" width="70" height="8" fill="#f5f5f5" />
      </g>
      <g>
        <rect x="520" y="64" width="366" height="264" fill="#f5f5f5" />
        <rect x="540" y="84" width="326" height="202" fill="#0f0f0f" />
        <circle cx="704" cy="184" r="62" fill="#f5f5f5" />
        <polygon points="540,286 672,174 800,286" fill="#2b2b2b" />
        <rect x="540" y="298" width="110" height="12" fill="#0f0f0f" />
        <rect x="814" y="298" width="52" height="12" fill="#949494" />
      </g>
      <line x1="74" y1="454" x2="886" y2="454" stroke="#595959" stroke-width="1" />
      <rect x="74" y="468" width="160" height="8" fill="#cfcfcf" />
      <rect x="772" y="468" width="114" height="8" fill="#595959" />
    `,
  },
  {
    id: 'sk-169-03',
    code: '03',
    title: '黄金穹顶',
    titleEn: 'Golden Horizon Monolith',
    aspectRatio: '16:9',
    motion: 'golden-ratio',
    width: 960,
    height: 540,
    defaultBlur: 28,
    backgroundColor: '#f5f5f5',
    description: '0.618 右侧黄金锚点立起雕塑感重黑主体，背后巨幅柔焦日轮与左侧大留白构成呼吸感。',
    tags: ['非对称留白', '主体聚焦', '日系极简'],
    bgSvg: `
      <circle cx="595" cy="245" r="215" fill="#949494" opacity="0.72" />
      <ellipse cx="595" cy="520" rx="420" ry="120" fill="#cfcfcf" />
      <circle cx="160" cy="120" r="120" fill="#cfcfcf" opacity="0.55" />
    `,
    midSvg: `
      <rect x="480" y="138" width="230" height="310" fill="#595959" opacity="0.45" />
      <path d="M -20 408 Q 420 355 980 426 L 980 560 L -20 560 Z" fill="#cfcfcf" />
    `,
    fgSvg: `
      <path d="M 520 540 L 520 156 C 520 96 668 96 668 156 L 668 540 Z" fill="#0f0f0f" />
      <rect x="698" y="240" width="96" height="300" fill="#2b2b2b" />
      <rect x="0" y="438" width="960" height="102" fill="#0f0f0f" />
      <rect x="520" y="438" width="148" height="16" fill="#f5f5f5" />
      <rect x="78" y="112" width="184" height="18" fill="#0f0f0f" />
      <rect x="78" y="146" width="128" height="7" fill="#595959" />
      <rect x="78" y="164" width="152" height="7" fill="#949494" />
      <line x1="594" y1="0" x2="594" y2="540" stroke="#949494" stroke-width="1" stroke-dasharray="4 6" opacity="0.7" />
      <line x1="0" y1="334" x2="960" y2="334" stroke="#595959" stroke-width="1" opacity="0.45" />
      <circle cx="594" cy="334" r="10" fill="#f5f5f5" stroke="#0f0f0f" stroke-width="2" />
      <rect x="78" y="476" width="260" height="10" fill="#f5f5f5" />
      <rect x="810" y="476" width="72" height="10" fill="#595959" />
    `,
  },
  {
    id: 'sk-169-04',
    code: '04',
    title: '光轴聚能',
    titleEn: 'Aperture Core',
    aspectRatio: '16:9',
    motion: 'center-focus',
    width: 960,
    height: 540,
    defaultBlur: 30,
    backgroundColor: '#0f0f0f',
    description: '两侧暗景深幕布将视线强收至中央高亮光门，垂直剪影核心被水平光刃贯穿。',
    tags: ['仪式感', '中心对称', '游戏KV'],
    bgSvg: `
      <ellipse cx="480" cy="270" rx="290" ry="260" fill="#cfcfcf" opacity="0.78" />
      <ellipse cx="480" cy="270" rx="160" ry="220" fill="#f5f5f5" opacity="0.9" />
      <rect x="-40" y="-40" width="260" height="620" fill="#0f0f0f" />
      <rect x="740" y="-40" width="260" height="620" fill="#0f0f0f" />
    `,
    midSvg: `
      <rect x="336" y="44" width="288" height="452" fill="#949494" opacity="0.45" />
      <polygon points="150,270 480,196 810,270 480,344" fill="#f5f5f5" opacity="0.45" />
    `,
    fgSvg: `
      <rect x="382" y="66" width="196" height="408" fill="#f5f5f5" />
      <polygon points="480,104 544,270 480,436 416,270" fill="#0f0f0f" />
      <rect x="466" y="138" width="28" height="264" fill="#2b2b2b" />
      <rect x="116" y="264" width="728" height="12" fill="#f5f5f5" />
      <rect x="382" y="267" width="196" height="6" fill="#0f0f0f" />
      <line x1="480" y1="24" x2="480" y2="516" stroke="#949494" stroke-width="1" />
      <circle cx="480" cy="270" r="88" fill="none" stroke="#0f0f0f" stroke-width="1.8" />
      <rect x="44" y="48" width="90" height="8" fill="#949494" />
      <rect x="826" y="484" width="90" height="8" fill="#949494" />
      <path d="M 358 66 L 358 42 L 382 42 M 602 66 L 602 42 L 578 42 M 358 474 L 358 498 L 382 498 M 602 474 L 602 498 L 578 498" fill="none" stroke="#f5f5f5" stroke-width="1.5" />
    `,
  },
  {
    id: 'sk-169-05',
    code: '05',
    title: '双峰对角',
    titleEn: 'Tension Diagonals',
    aspectRatio: '16:9',
    motion: 'diagonal-axis',
    width: 960,
    height: 540,
    defaultBlur: 24,
    backgroundColor: '#cfcfcf',
    description: '左上与右下重黑三角夹出斜向光河，多组平行四边形碎块沿对角动线高速推进。',
    tags: ['动感张力', '对角动线', '动作场景'],
    bgSvg: `
      <polygon points="-60,-60 720,-60 -60,460" fill="#595959" opacity="0.65" />
      <polygon points="1020,600 240,600 1020,80" fill="#2b2b2b" opacity="0.7" />
      <ellipse cx="480" cy="270" rx="340" ry="110" transform="rotate(-26 480 270)" fill="#f5f5f5" />
    `,
    midSvg: `
      <polygon points="0,0 470,0 0,340" fill="#2b2b2b" opacity="0.65" />
      <polygon points="960,540 500,540 960,200" fill="#0f0f0f" opacity="0.6" />
    `,
    fgSvg: `
      <polygon points="0,0 385,0 0,270" fill="#0f0f0f" />
      <polygon points="960,540 565,540 960,260" fill="#0f0f0f" />
      <polygon points="212,356 410,256 462,318 264,418" fill="#2b2b2b" />
      <polygon points="416,220 658,98 708,158 466,280" fill="#0f0f0f" />
      <polygon points="498,256 644,182 670,214 524,288" fill="#f5f5f5" />
      <polygon points="698,118 814,60 832,84 716,142" fill="#595959" />
      <polygon points="130,432 232,380 250,404 148,456" fill="#f5f5f5" />
      <line x1="60" y1="490" x2="900" y2="54" stroke="#0f0f0f" stroke-width="1.5" />
      <line x1="120" y1="516" x2="880" y2="122" stroke="#f5f5f5" stroke-width="1.2" opacity="0.85" />
      <rect x="44" y="42" width="132" height="12" fill="#f5f5f5" />
      <rect x="760" y="476" width="156" height="12" fill="#f5f5f5" />
    `,
  },
  {
    id: 'sk-169-06',
    code: '06',
    title: '断层展廊',
    titleEn: 'Editorial Split Gallery',
    aspectRatio: '16:9',
    motion: 'layered-collage',
    width: 960,
    height: 540,
    defaultBlur: 20,
    backgroundColor: '#f5f5f5',
    description: '非对称黑白双色舞台以柔焦波浪衔接，跨界浮动的展画卡面制造强烈的空间层次。',
    tags: ['画廊排版', '跨缝叠层', '品牌官网'],
    bgSvg: `
      <rect x="-40" y="-40" width="430" height="620" fill="#2b2b2b" />
      <circle cx="380" cy="310" r="210" fill="#949494" opacity="0.55" />
      <circle cx="800" cy="140" r="170" fill="#cfcfcf" />
    `,
    midSvg: `
      <rect x="278" y="88" width="318" height="390" fill="#595959" opacity="0.55" />
      <rect x="650" y="210" width="230" height="240" fill="#949494" opacity="0.4" />
    `,
    fgSvg: `
      <rect x="0" y="0" width="366" height="540" fill="#0f0f0f" />
      <rect x="256" y="72" width="312" height="378" fill="#f5f5f5" stroke="#0f0f0f" stroke-width="2" />
      <rect x="278" y="94" width="268" height="292" fill="#2b2b2b" />
      <circle cx="412" cy="240" r="82" fill="#cfcfcf" />
      <polygon points="278,386 412,248 546,386" fill="#0f0f0f" />
      <rect x="606" y="136" width="272" height="168" fill="#0f0f0f" />
      <rect x="624" y="154" width="134" height="132" fill="#595959" />
      <rect x="654" y="334" width="224" height="116" fill="#cfcfcf" />
      <rect x="674" y="356" width="110" height="10" fill="#0f0f0f" />
      <rect x="674" y="378" width="164" height="5" fill="#595959" />
      <rect x="52" y="74" width="144" height="16" fill="#f5f5f5" />
      <rect x="52" y="106" width="96" height="6" fill="#949494" />
      <rect x="52" y="446" width="128" height="28" fill="#2b2b2b" />
      <line x1="568" y1="220" x2="606" y2="220" stroke="#0f0f0f" stroke-width="2" />
    `,
  },
  {
    id: 'sk-169-07',
    code: '07',
    title: '锐角风暴',
    titleEn: 'Vortex Slash',
    aspectRatio: '16:9',
    motion: 'diagonal-slice',
    width: 960,
    height: 540,
    defaultBlur: 25,
    backgroundColor: '#2b2b2b',
    description: '多道渐宽锥形白灰光带向右侧黄金汇聚点爆发穿插，深焦阴影云团烘托空间纵深。',
    tags: ['汇聚透视', '速度感', '科幻海报'],
    bgSvg: `
      <circle cx="645" cy="285" r="245" fill="#0f0f0f" />
      <ellipse cx="260" cy="210" rx="300" ry="200" fill="#949494" opacity="0.55" />
      <circle cx="645" cy="285" r="120" fill="#f5f5f5" opacity="0.6" />
    `,
    midSvg: `
      <polygon points="0,50 645,285 0,210" fill="#cfcfcf" opacity="0.5" />
      <polygon points="960,40 645,285 960,175" fill="#949494" opacity="0.5" />
      <polygon points="240,540 645,285 450,540" fill="#0f0f0f" opacity="0.65" />
    `,
    fgSvg: `
      <polygon points="0,120 645,285 0,270" fill="#f5f5f5" />
      <polygon points="150,540 645,285 330,540" fill="#cfcfcf" />
      <polygon points="645,285 960,64 960,160" fill="#f5f5f5" />
      <polygon points="645,285 960,420 960,540 770,540" fill="#0f0f0f" />
      <polygon points="340,0 480,0 645,285" fill="#0f0f0f" />
      <circle cx="645" cy="285" r="76" fill="#0f0f0f" stroke="#f5f5f5" stroke-width="3" />
      <circle cx="645" cy="285" r="28" fill="#f5f5f5" />
      <line x1="0" y1="285" x2="960" y2="285" stroke="#949494" stroke-width="1" stroke-dasharray="6 6" />
      <rect x="48" y="456" width="164" height="14" fill="#f5f5f5" />
      <rect x="48" y="482" width="98" height="6" fill="#949494" />
    `,
  },

  // ==========================================================================
  // 3:4 小红书 / 海报 (600 × 800 → Export 1200 × 1600)
  // ==========================================================================
  {
    id: 'sk-34-01',
    code: '08',
    title: '浮框画报',
    titleEn: 'Floating Editorial Frame',
    aspectRatio: '3:4',
    motion: 'layered-collage',
    width: 600,
    height: 800,
    defaultBlur: 24,
    backgroundColor: '#f5f5f5',
    description: '高定杂志封面骨架：顶部柔焦光晕托举深墨主视觉框，倾斜次画框与底部厚重标题块平衡重心。',
    tags: ['小红书封面', '时尚杂志', '叠层画框'],
    bgSvg: `
      <circle cx="320" cy="260" r="230" fill="#cfcfcf" />
      <ellipse cx="140" cy="580" rx="190" ry="160" fill="#949494" opacity="0.45" />
    `,
    midSvg: `
      <rect x="116" y="132" width="388" height="444" fill="#949494" opacity="0.5" />
      <rect x="330" y="388" width="210" height="230" transform="rotate(-7 435 503)" fill="#595959" opacity="0.5" />
    `,
    fgSvg: `
      <rect x="78" y="110" width="376" height="448" fill="#0f0f0f" />
      <circle cx="266" cy="288" r="108" fill="#2b2b2b" />
      <path d="M 142 558 C 142 390 390 390 390 558 Z" fill="#595959" />
      <g transform="rotate(-7 432 486)">
        <rect x="326" y="366" width="212" height="240" fill="#f5f5f5" stroke="#0f0f0f" stroke-width="2" />
        <rect x="342" y="382" width="180" height="176" fill="#cfcfcf" />
        <polygon points="342,558 432,456 522,558" fill="#2b2b2b" />
      </g>
      <rect x="54" y="48" width="210" height="24" fill="#0f0f0f" />
      <rect x="466" y="48" width="80" height="24" fill="#cfcfcf" />
      <rect x="54" y="648" width="492" height="86" fill="#0f0f0f" />
      <rect x="76" y="672" width="268" height="18" fill="#f5f5f5" />
      <rect x="76" y="702" width="184" height="8" fill="#949494" />
      <line x1="54" y1="756" x2="546" y2="756" stroke="#0f0f0f" stroke-width="1.5" />
    `,
  },
  {
    id: 'sk-34-02',
    code: '09',
    title: '破框斜带',
    titleEn: 'Kinetic Sash Poster',
    aspectRatio: '3:4',
    motion: 'diagonal-slice',
    width: 600,
    height: 800,
    defaultBlur: 26,
    backgroundColor: '#f5f5f5',
    description: '瑞士平面海报构成：底部柔焦山弧托底，双道交叉斜切黑带撕开竖向主视觉柱。',
    tags: ['瑞士构成', '海报排版', '斜切张力'],
    bgSvg: `
      <ellipse cx="320" cy="720" rx="370" ry="260" fill="#949494" opacity="0.7" />
      <circle cx="480" cy="180" r="170" fill="#cfcfcf" />
    `,
    midSvg: `
      <polygon points="-40,510 640,150 640,295 -40,655" fill="#949494" opacity="0.55" />
      <rect x="194" y="134" width="232" height="534" fill="#cfcfcf" opacity="0.7" />
    `,
    fgSvg: `
      <rect x="172" y="120" width="238" height="540" fill="#2b2b2b" />
      <polygon points="0,468 600,148 600,262 0,582" fill="#0f0f0f" />
      <polygon points="0,248 600,564 600,636 0,320" fill="#f5f5f5" />
      <polygon points="0,266 600,582 600,618 0,302" fill="#595959" />
      <circle cx="300" cy="404" r="56" fill="#f5f5f5" />
      <circle cx="300" cy="404" r="22" fill="#0f0f0f" />
      <rect x="46" y="48" width="166" height="22" fill="#0f0f0f" />
      <rect x="46" y="82" width="108" height="7" fill="#595959" />
      <rect x="386" y="704" width="168" height="36" fill="#0f0f0f" />
      <line x1="46" y1="722" x2="360" y2="722" stroke="#0f0f0f" stroke-width="1.5" />
    `,
  },
  {
    id: 'sk-34-03',
    code: '10',
    title: '黄金落日',
    titleEn: 'Golden Orb & Pillar',
    aspectRatio: '3:4',
    motion: 'golden-ratio',
    width: 600,
    height: 800,
    defaultBlur: 32,
    backgroundColor: '#f5f5f5',
    description: '左上黄金点悬挂大幅柔焦灰日轮，右下锐利阶梯建筑剪影破土而出，留白克制高级。',
    tags: ['东方极简', '大留白', '文艺展讯'],
    bgSvg: `
      <circle cx="230" cy="296" r="175" fill="#595959" opacity="0.72" />
      <circle cx="230" cy="296" r="105" fill="#2b2b2b" opacity="0.5" />
      <ellipse cx="440" cy="760" rx="280" ry="150" fill="#cfcfcf" />
    `,
    midSvg: `
      <rect x="292" y="340" width="224" height="460" fill="#cfcfcf" opacity="0.65" />
    `,
    fgSvg: `
      <path d="M 332 800 L 332 392 L 424 392 L 424 306 L 548 306 L 548 800 Z" fill="#0f0f0f" />
      <rect x="242" y="544" width="90" height="256" fill="#2b2b2b" />
      <rect x="0" y="726" width="600" height="74" fill="#0f0f0f" />
      <circle cx="230" cy="296" r="68" fill="none" stroke="#0f0f0f" stroke-width="1.5" />
      <line x1="230" y1="54" x2="230" y2="726" stroke="#0f0f0f" stroke-width="1" opacity="0.45" />
      <line x1="48" y1="296" x2="552" y2="296" stroke="#0f0f0f" stroke-width="1" opacity="0.45" />
      <rect x="48" y="64" width="136" height="14" fill="#0f0f0f" />
      <rect x="48" y="88" width="84" height="6" fill="#595959" />
      <rect x="48" y="756" width="210" height="12" fill="#f5f5f5" />
      <rect x="456" y="756" width="96" height="12" fill="#949494" />
    `,
  },
  {
    id: 'sk-34-04',
    code: '11',
    title: '暗室聚焦',
    titleEn: 'Spotlight Monolith',
    aspectRatio: '3:4',
    motion: 'center-focus',
    width: 600,
    height: 800,
    defaultBlur: 30,
    backgroundColor: '#0f0f0f',
    description: '暗剧场幕景中拱形光窗居正中，前景锐利黑色图腾柱体与横向亮带建立舞台焦距。',
    tags: ['拱门框架', '舞台光感', '角色海报'],
    bgSvg: `
      <ellipse cx="300" cy="340" rx="230" ry="290" fill="#949494" opacity="0.65" />
      <circle cx="300" cy="290" r="140" fill="#f5f5f5" opacity="0.85" />
    `,
    midSvg: `
      <path d="M 116 668 L 116 268 C 116 146 484 146 484 268 L 484 668 Z" fill="#595959" opacity="0.6" />
    `,
    fgSvg: `
      <path d="M 150 644 L 150 282 C 150 184 450 184 450 282 L 450 644 Z" fill="#f5f5f5" />
      <path d="M 224 644 L 246 296 L 300 228 L 354 296 L 376 644 Z" fill="#0f0f0f" />
      <circle cx="300" cy="316" r="34" fill="#f5f5f5" />
      <rect x="52" y="458" width="496" height="16" fill="#0f0f0f" />
      <rect x="150" y="462" width="300" height="8" fill="#cfcfcf" />
      <rect x="150" y="676" width="300" height="18" fill="#f5f5f5" />
      <rect x="210" y="710" width="180" height="7" fill="#949494" />
      <rect x="220" y="66" width="160" height="10" fill="#cfcfcf" />
      <line x1="300" y1="96" x2="300" y2="180" stroke="#949494" stroke-width="1.2" />
    `,
  },
  {
    id: 'sk-34-05',
    code: '12',
    title: '折影对角',
    titleEn: 'Prism Diagonal',
    aspectRatio: '3:4',
    motion: 'diagonal-axis',
    width: 600,
    height: 800,
    defaultBlur: 24,
    backgroundColor: '#cfcfcf',
    description: '由右上亮极向左下暗极逐阶跌落的棱柱色块群，配以细锐张力引线营造节奏坠落感。',
    tags: ['阶梯韵律', '明暗递进', '艺术展海报'],
    bgSvg: `
      <circle cx="480" cy="140" r="220" fill="#f5f5f5" />
      <circle cx="110" cy="670" r="240" fill="#2b2b2b" opacity="0.78" />
    `,
    midSvg: `
      <polygon points="180,680 540,180 610,240 250,740" fill="#949494" opacity="0.65" />
    `,
    fgSvg: `
      <polygon points="348,84 548,84 484,244 284,244" fill="#f5f5f5" />
      <polygon points="256,216 472,216 404,394 188,394" fill="#949494" />
      <polygon points="154,368 386,368 312,562 80,562" fill="#2b2b2b" />
      <polygon points="48,530 296,530 218,732 -20,732" fill="#0f0f0f" />
      <polygon points="318,308 424,308 396,378 290,378" fill="#0f0f0f" />
      <line x1="564" y1="48" x2="48" y2="758" stroke="#0f0f0f" stroke-width="1.6" />
      <line x1="588" y1="98" x2="96" y2="774" stroke="#f5f5f5" stroke-width="1.2" />
      <rect x="48" y="64" width="144" height="16" fill="#0f0f0f" />
      <rect x="48" y="92" width="92" height="6" fill="#595959" />
      <rect x="374" y="704" width="178" height="22" fill="#0f0f0f" />
      <rect x="424" y="738" width="128" height="6" fill="#595959" />
    `,
  },
  {
    id: 'sk-34-06',
    code: '13',
    title: '拍立得拼贴',
    titleEn: 'Layered Archive',
    aspectRatio: '3:4',
    motion: 'layered-collage',
    width: 600,
    height: 800,
    defaultBlur: 22,
    backgroundColor: '#2b2b2b',
    description: '大小悬殊的斜置档案卡面叠压于暗灰柔和肌理之上，极具叙事感的手账拼贴骨架。',
    tags: ['拼贴手账', '大小对比', '小红书图文'],
    bgSvg: `
      <ellipse cx="180" cy="240" rx="220" ry="260" fill="#595959" />
      <ellipse cx="470" cy="610" rx="240" ry="220" fill="#0f0f0f" />
      <circle cx="380" cy="260" r="140" fill="#949494" opacity="0.45" />
    `,
    midSvg: `
      <rect x="64" y="96" width="330" height="432" transform="rotate(-3 229 312)" fill="#0f0f0f" opacity="0.7" />
      <rect x="228" y="346" width="318" height="270" transform="rotate(4 387 481)" fill="#0f0f0f" opacity="0.65" />
    `,
    fgSvg: `
      <g transform="rotate(-3 222 300)">
        <rect x="58" y="82" width="328" height="426" fill="#f5f5f5" />
        <rect x="78" y="102" width="288" height="332" fill="#cfcfcf" />
        <circle cx="222" cy="248" r="78" fill="#595959" />
        <rect x="78" y="454" width="124" height="12" fill="#0f0f0f" />
      </g>
      <g transform="rotate(4 380 468)">
        <rect x="220" y="334" width="316" height="266" fill="#0f0f0f" stroke="#cfcfcf" stroke-width="1.5" />
        <rect x="238" y="352" width="280" height="196" fill="#595959" />
        <polygon points="238,548 394,412 518,548" fill="#f5f5f5" />
        <rect x="238" y="564" width="96" height="10" fill="#cfcfcf" />
      </g>
      <rect x="74" y="576" width="166" height="154" fill="#949494" />
      <rect x="90" y="592" width="134" height="102" fill="#0f0f0f" />
      <line x1="240" y1="652" x2="544" y2="652" stroke="#cfcfcf" stroke-width="1.2" />
      <rect x="352" y="676" width="192" height="16" fill="#f5f5f5" />
      <rect x="412" y="704" width="132" height="7" fill="#949494" />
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
    defaultBlur: 24,
    backgroundColor: '#0f0f0f',
    description: '包豪斯黑白图底反转构图：柔焦弦月背后潜伏，锐利黑楔一刀切开高亮圆盘与方阵。',
    tags: ['图底反转', '包豪斯', '几何张力'],
    bgSvg: `
      <circle cx="180" cy="430" r="270" fill="#595959" opacity="0.72" />
      <circle cx="480" cy="180" r="200" fill="#2b2b2b" />
    `,
    midSvg: `
      <circle cx="316" cy="378" r="218" fill="#949494" opacity="0.45" />
    `,
    fgSvg: `
      <circle cx="300" cy="368" r="196" fill="#f5f5f5" />
      <polygon points="0,670 600,104 600,296 0,800" fill="#0f0f0f" />
      <polygon points="0,588 600,22 600,72 0,638" fill="#cfcfcf" />
      <rect x="348" y="456" width="196" height="248" fill="#2b2b2b" />
      <rect x="372" y="480" width="148" height="148" fill="#f5f5f5" />
      <circle cx="446" cy="554" r="44" fill="#0f0f0f" />
      <rect x="52" y="54" width="184" height="18" fill="#f5f5f5" />
      <rect x="52" y="84" width="110" height="7" fill="#949494" />
      <line x1="52" y1="744" x2="544" y2="744" stroke="#595959" stroke-width="1.2" />
    `,
  },

  // ==========================================================================
  // 9:16 竖版海报 / 壁纸 (540 × 960 → Export 1080 × 1920)
  // ==========================================================================
  {
    id: 'sk-916-01',
    code: '15',
    title: '天际悬柱',
    titleEn: 'Vertical Sky Pillar',
    aspectRatio: '9:16',
    motion: 'center-focus',
    width: 540,
    height: 960,
    defaultBlur: 30,
    backgroundColor: '#cfcfcf',
    description: '电影主视觉竖构图：上下迷雾层次包裹明月圆环，中央高耸黑碑与厚重前景地台拉满史诗感。',
    tags: ['电影海报', '史诗纵深', '手机壁纸'],
    bgSvg: `
      <ellipse cx="270" cy="180" rx="320" ry="220" fill="#f5f5f5" />
      <ellipse cx="270" cy="880" rx="360" ry="240" fill="#2b2b2b" opacity="0.82" />
      <circle cx="270" cy="310" r="190" fill="#949494" opacity="0.55" />
    `,
    midSvg: `
      <circle cx="270" cy="310" r="154" fill="#f5f5f5" opacity="0.72" />
      <path d="M -20 680 Q 270 610 560 695 L 560 980 L -20 980 Z" fill="#595959" opacity="0.65" />
    `,
    fgSvg: `
      <circle cx="270" cy="310" r="124" fill="#f5f5f5" />
      <polygon points="270,132 326,280 356,748 184,748 214,280" fill="#0f0f0f" />
      <rect x="264" y="210" width="12" height="390" fill="#f5f5f5" />
      <polygon points="0,736 540,736 540,960 0,960" fill="#0f0f0f" />
      <polygon points="0,736 168,664 210,736" fill="#2b2b2b" />
      <polygon points="540,736 378,676 330,736" fill="#2b2b2b" />
      <line x1="270" y1="42" x2="270" y2="912" stroke="#949494" stroke-width="1" stroke-dasharray="4 6" opacity="0.7" />
      <rect x="136" y="796" width="268" height="24" fill="#f5f5f5" />
      <rect x="190" y="836" width="160" height="8" fill="#949494" />
      <rect x="184" y="64" width="172" height="10" fill="#0f0f0f" />
    `,
  },
  {
    id: 'sk-916-02',
    code: '16',
    title: '极速斜裂',
    titleEn: 'Kinetic Rift',
    aspectRatio: '9:16',
    motion: 'diagonal-slice',
    width: 540,
    height: 960,
    defaultBlur: 24,
    backgroundColor: '#0f0f0f',
    description: '高能二次元/赛博竖海报：亮白斜裂光带贯通暗场，飞散梯形碎片与反向引线引爆冲击力。',
    tags: ['赛博冲击', '斜向裂痕', '高能KV'],
    bgSvg: `
      <ellipse cx="290" cy="460" rx="220" ry="340" transform="rotate(24 290 460)" fill="#949494" opacity="0.65" />
      <circle cx="340" cy="360" r="150" fill="#f5f5f5" opacity="0.55" />
    `,
    midSvg: `
      <polygon points="440,-40 580,-40 120,1000 -20,1000" fill="#595959" opacity="0.65" />
    `,
    fgSvg: `
      <polygon points="424,0 540,0 132,960 0,960" fill="#f5f5f5" />
      <polygon points="452,0 486,0 78,960 44,960" fill="#0f0f0f" />
      <polygon points="36,158 294,284 252,386 0,260" fill="#2b2b2b" />
      <polygon points="274,474 540,596 540,722 224,578" fill="#0f0f0f" stroke="#cfcfcf" stroke-width="1.5" />
      <polygon points="116,418 358,348 394,452 152,522" fill="#0f0f0f" />
      <polygon points="154,432 332,382 348,430 170,480" fill="#cfcfcf" />
      <line x1="20" y1="840" x2="520" y2="118" stroke="#0f0f0f" stroke-width="2" />
      <rect x="44" y="64" width="168" height="20" fill="#f5f5f5" />
      <rect x="44" y="96" width="102" height="7" fill="#949494" />
      <rect x="308" y="844" width="188" height="22" fill="#f5f5f5" />
      <rect x="356" y="880" width="140" height="8" fill="#949494" />
    `,
  },
  {
    id: 'sk-916-03',
    code: '17',
    title: '黄金纵深',
    titleEn: 'Golden Spiral Tower',
    aspectRatio: '9:16',
    motion: 'golden-ratio',
    width: 540,
    height: 960,
    defaultBlur: 28,
    backgroundColor: '#f5f5f5',
    description: '黄金上三分之一置入柔焦孤月，下方0.618右侧矗立修长主视觉块，左侧留出大面积呼吸气口。',
    tags: ['建筑留白', '黄金比例', '文艺壁纸'],
    bgSvg: `
      <circle cx="195" cy="272" r="150" fill="#949494" opacity="0.65" />
      <ellipse cx="420" cy="650" rx="220" ry="300" fill="#cfcfcf" />
    `,
    midSvg: `
      <rect x="242" y="348" width="254" height="516" fill="#cfcfcf" opacity="0.7" />
    `,
    fgSvg: `
      <rect x="276" y="366" width="218" height="528" fill="#0f0f0f" />
      <rect x="308" y="406" width="154" height="236" fill="#2b2b2b" />
      <circle cx="385" cy="524" r="54" fill="#f5f5f5" />
      <rect x="196" y="690" width="80" height="204" fill="#595959" />
      <rect x="128" y="806" width="68" height="88" fill="#949494" />
      <line x1="0" y1="366" x2="540" y2="366" stroke="#0f0f0f" stroke-width="1.2" opacity="0.45" />
      <line x1="276" y1="48" x2="276" y2="912" stroke="#0f0f0f" stroke-width="1" stroke-dasharray="4 6" opacity="0.45" />
      <rect x="46" y="72" width="162" height="18" fill="#0f0f0f" />
      <rect x="46" y="102" width="112" height="7" fill="#595959" />
      <rect x="46" y="544" width="12" height="168" fill="#0f0f0f" />
      <rect x="46" y="894" width="448" height="12" fill="#0f0f0f" />
    `,
  },
  {
    id: 'sk-916-04',
    code: '18',
    title: '影院三联',
    titleEn: 'Triptych Film Cascade',
    aspectRatio: '9:16',
    motion: 'layered-collage',
    width: 540,
    height: 960,
    defaultBlur: 26,
    backgroundColor: '#0f0f0f',
    description: '三幅宽银幕画框沿中轴交错垂落，明度自暗至亮递进，模拟电影分镜预告海报张力。',
    tags: ['三联分镜', '电影感', '叙事排版'],
    bgSvg: `
      <ellipse cx="270" cy="480" rx="280" ry="380" fill="#2b2b2b" />
      <circle cx="380" cy="700" r="190" fill="#949494" opacity="0.45" />
    `,
    midSvg: `
      <rect x="48" y="160" width="420" height="196" fill="#595959" opacity="0.45" />
      <rect x="86" y="396" width="420" height="202" fill="#0f0f0f" opacity="0.7" />
    `,
    fgSvg: `
      <g>
        <rect x="36" y="144" width="414" height="194" fill="#2b2b2b" stroke="#595959" stroke-width="1.5" />
        <rect x="52" y="160" width="382" height="150" fill="#595959" />
        <circle cx="144" cy="234" r="44" fill="#949494" />
        <rect x="52" y="318" width="64" height="6" fill="#949494" />
      </g>
      <g>
        <rect x="88" y="376" width="414" height="202" fill="#0f0f0f" stroke="#cfcfcf" stroke-width="1.5" />
        <rect x="104" y="392" width="382" height="156" fill="#949494" />
        <polygon points="104,548 295,428 486,548" fill="#2b2b2b" />
        <rect x="412" y="556" width="74" height="8" fill="#cfcfcf" />
      </g>
      <g>
        <rect x="42" y="612" width="436" height="218" fill="#f5f5f5" />
        <rect x="58" y="628" width="404" height="168" fill="#0f0f0f" />
        <rect x="190" y="652" width="140" height="144" fill="#f5f5f5" />
        <circle cx="260" cy="706" r="34" fill="#0f0f0f" />
        <rect x="58" y="806" width="148" height="10" fill="#0f0f0f" />
        <rect x="404" y="806" width="58" height="10" fill="#949494" />
      </g>
      <rect x="36" y="62" width="212" height="20" fill="#f5f5f5" />
      <rect x="36" y="94" width="124" height="7" fill="#595959" />
      <line x1="36" y1="884" x2="504" y2="884" stroke="#595959" stroke-width="1.2" />
      <rect x="36" y="902" width="160" height="8" fill="#949494" />
    `,
  },
  {
    id: 'sk-916-05',
    code: '19',
    title: '陨落对角',
    titleEn: 'Meteor Axis',
    aspectRatio: '9:16',
    motion: 'diagonal-axis',
    width: 540,
    height: 960,
    defaultBlur: 26,
    backgroundColor: '#f5f5f5',
    description: '左上至右下倾泻的柔焦尾焰轨迹，多段高速锐利黑条直指下部黄金菱形焦核。',
    tags: ['动态轨迹', '速度线条', '视觉引导'],
    bgSvg: `
      <ellipse cx="260" cy="450" rx="135" ry="430" transform="rotate(-24 260 450)" fill="#949494" opacity="0.65" />
      <circle cx="385" cy="685" r="175" fill="#cfcfcf" />
    `,
    midSvg: `
      <polygon points="-40,20 120,-40 430,680 310,730" fill="#595959" opacity="0.45" />
    `,
    fgSvg: `
      <polygon points="0,0 132,0 384,652 332,676 0,180" fill="#2b2b2b" />
      <polygon points="154,0 202,0 416,594 388,608" fill="#0f0f0f" />
      <polygon points="48,256 92,238 258,644 214,662" fill="#0f0f0f" />
      <polygon points="366,574 470,678 366,782 262,678" fill="#0f0f0f" />
      <polygon points="366,612 432,678 366,744 300,678" fill="#f5f5f5" />
      <polygon points="366,646 398,678 366,710 334,678" fill="#0f0f0f" />
      <line x1="18" y1="0" x2="462" y2="960" stroke="#0f0f0f" stroke-width="1.5" />
      <line x1="256" y1="0" x2="540" y2="620" stroke="#949494" stroke-width="1" />
      <rect x="44" y="814" width="188" height="22" fill="#0f0f0f" />
      <rect x="44" y="848" width="124" height="8" fill="#595959" />
      <rect x="380" y="64" width="116" height="12" fill="#0f0f0f" />
    `,
  },
  {
    id: 'sk-916-06',
    code: '20',
    title: '门扉景深',
    titleEn: 'Threshold Depth',
    aspectRatio: '9:16',
    motion: 'center-focus',
    width: 540,
    height: 960,
    defaultBlur: 32,
    backgroundColor: '#2b2b2b',
    description: '三层递进式透视门框，由远景强虚化高光核心层层过渡至前景极锐暗框，景深极强。',
    tags: ['透视走廊', '三重景深', '建筑空间'],
    bgSvg: `
      <rect x="148" y="210" width="244" height="460" fill="#f5f5f5" />
      <circle cx="270" cy="400" r="180" fill="#cfcfcf" opacity="0.8" />
    `,
    midSvg: `
      <path d="M 0 0 L 540 0 L 540 960 L 0 960 Z M 112 164 L 112 754 L 428 754 L 428 164 Z" fill="#595959" fill-rule="evenodd" />
      <rect x="172" y="246" width="196" height="402" fill="#cfcfcf" opacity="0.7" />
    `,
    fgSvg: `
      <path d="M 0 0 L 540 0 L 540 960 L 0 960 Z M 64 96 L 64 812 L 476 812 L 476 96 Z" fill="#0f0f0f" fill-rule="evenodd" />
      <rect x="192" y="274" width="156" height="346" fill="#f5f5f5" />
      <polygon points="270,342 308,620 232,620" fill="#0f0f0f" />
      <polygon points="64,812 192,620 348,620 476,812" fill="#2b2b2b" />
      <line x1="64" y1="96" x2="192" y2="274" stroke="#949494" stroke-width="1" opacity="0.6" />
      <line x1="476" y1="96" x2="348" y2="274" stroke="#949494" stroke-width="1" opacity="0.6" />
      <rect x="132" y="860" width="276" height="18" fill="#f5f5f5" />
      <rect x="196" y="892" width="148" height="7" fill="#949494" />
      <rect x="206" y="42" width="128" height="10" fill="#cfcfcf" />
    `,
  },
  {
    id: 'sk-916-07',
    code: '21',
    title: '折叠海报',
    titleEn: 'Folded Zine Collage',
    aspectRatio: '9:16',
    motion: 'layered-collage',
    width: 540,
    height: 960,
    defaultBlur: 22,
    backgroundColor: '#f5f5f5',
    description: '先锋独立刊物风格：贯穿全幅的深黑书签缎带、斜切纸片折面与浮起亮卡形成强烈波普反差。',
    tags: ['先锋刊物', '纸片叠层', '潮流海报'],
    bgSvg: `
      <circle cx="150" cy="360" r="210" fill="#949494" opacity="0.62" />
      <ellipse cx="420" cy="760" rx="230" ry="200" fill="#cfcfcf" />
    `,
    midSvg: `
      <polygon points="0,190 540,120 540,460 0,530" fill="#cfcfcf" opacity="0.7" />
      <rect x="116" y="436" width="320" height="330" transform="rotate(6 276 601)" fill="#595959" opacity="0.55" />
    `,
    fgSvg: `
      <rect x="386" y="0" width="66" height="960" fill="#0f0f0f" />
      <polygon points="0,236 476,176 476,416 0,476" fill="#2b2b2b" />
      <g transform="rotate(5 244 584)">
        <rect x="76" y="410" width="336" height="348" fill="#f5f5f5" stroke="#0f0f0f" stroke-width="2.5" />
        <rect x="98" y="432" width="292" height="240" fill="#0f0f0f" />
        <circle cx="244" cy="552" r="76" fill="#cfcfcf" />
        <polygon points="154,672 244,548 334,672" fill="#2b2b2b" />
        <rect x="98" y="694" width="144" height="14" fill="#0f0f0f" />
        <rect x="98" y="720" width="96" height="6" fill="#595959" />
      </g>
      <rect x="46" y="54" width="224" height="26" fill="#0f0f0f" />
      <rect x="46" y="92" width="136" height="8" fill="#595959" />
      <rect x="398" y="196" width="42" height="194" fill="#f5f5f5" />
      <rect x="46" y="866" width="286" height="18" fill="#0f0f0f" />
      <rect x="46" y="896" width="174" height="7" fill="#595959" />
    `,
  },

  // ==========================================================================
  // 1:1 专辑 / 方图 (800 × 800 → Export 1600 × 1600)
  // ==========================================================================
  {
    id: 'sk-11-01',
    code: '22',
    title: '黑胶蚀日',
    titleEn: 'Vinyl Eclipse',
    aspectRatio: '1:1',
    motion: 'center-focus',
    width: 800,
    height: 800,
    defaultBlur: 30,
    backgroundColor: '#0f0f0f',
    description: '经典唱片封套构成：柔焦日冕光环托出纯粹黑胶日蚀圆盘，偏心亮弧与细标线制造克制高级感。',
    tags: ['专辑封面', '极简聚焦', '唱片设计'],
    bgSvg: `
      <circle cx="400" cy="400" r="286" fill="#cfcfcf" opacity="0.72" />
      <circle cx="436" cy="368" r="210" fill="#f5f5f5" opacity="0.65" />
    `,
    midSvg: `
      <circle cx="400" cy="400" r="244" fill="#2b2b2b" opacity="0.65" />
    `,
    fgSvg: `
      <circle cx="426" cy="378" r="206" fill="#f5f5f5" />
      <circle cx="386" cy="412" r="208" fill="#0f0f0f" />
      <circle cx="386" cy="412" r="46" fill="#2b2b2b" stroke="#949494" stroke-width="1.5" />
      <circle cx="386" cy="412" r="10" fill="#f5f5f5" />
      <line x1="60" y1="412" x2="740" y2="412" stroke="#f5f5f5" stroke-width="1.2" opacity="0.65" />
      <rect x="60" y="60" width="176" height="18" fill="#f5f5f5" />
      <rect x="60" y="90" width="98" height="7" fill="#949494" />
      <rect x="614" y="60" width="126" height="12" fill="#595959" />
      <rect x="572" y="718" width="168" height="14" fill="#cfcfcf" />
      <rect x="60" y="718" width="84" height="14" fill="#595959" />
    `,
  },
  {
    id: 'sk-11-02',
    code: '23',
    title: '瑞士斜切',
    titleEn: 'Zurich Slash',
    aspectRatio: '1:1',
    motion: 'diagonal-slice',
    width: 800,
    height: 800,
    defaultBlur: 22,
    backgroundColor: '#f5f5f5',
    description: '致敬苏黎世学派：四道渐宽黑白灰斜带以等比节奏横扫画面，中央镂空锐利方窗锁住主视觉。',
    tags: ['瑞士学派', '节奏条带', '方图排版'],
    bgSvg: `
      <circle cx="540" cy="280" r="240" fill="#cfcfcf" />
      <circle cx="240" cy="590" r="200" fill="#949494" opacity="0.5" />
    `,
    midSvg: `
      <polygon points="-40,560 560,-40 650,-40 50,560" fill="#949494" opacity="0.55" />
    `,
    fgSvg: `
      <polygon points="0,330 330,0 388,0 0,388" fill="#949494" />
      <polygon points="0,470 470,0 564,0 0,564" fill="#595959" />
      <polygon points="0,664 664,0 800,0 800,36 36,800 0,800" fill="#0f0f0f" />
      <polygon points="240,800 800,240 800,410 410,800" fill="#2b2b2b" />
      <rect x="210" y="210" width="380" height="380" fill="#f5f5f5" stroke="#0f0f0f" stroke-width="2.5" />
      <polygon points="210,590 480,210 590,210 320,590" fill="#0f0f0f" />
      <circle cx="400" cy="400" r="64" fill="#f5f5f5" />
      <rect x="54" y="54" width="144" height="16" fill="#0f0f0f" />
      <rect x="598" y="726" width="148" height="18" fill="#0f0f0f" />
    `,
  },
  {
    id: 'sk-11-03',
    code: '24',
    title: '黄金方隅',
    titleEn: 'Golden Quadrant',
    aspectRatio: '1:1',
    motion: 'golden-ratio',
    width: 800,
    height: 800,
    defaultBlur: 28,
    backgroundColor: '#f5f5f5',
    description: '东方 Notan 方构图：左上阔大静谧留白配柔焦石月，右下沉重黑块与内嵌白窗压稳四角重心。',
    tags: ['非对称平衡', 'Notan构图', '品牌方图'],
    bgSvg: `
      <circle cx="258" cy="264" r="168" fill="#949494" opacity="0.62" />
      <rect x="460" y="420" width="380" height="420" fill="#cfcfcf" />
    `,
    midSvg: `
      <rect x="372" y="346" width="376" height="398" fill="#949494" opacity="0.45" />
    `,
    fgSvg: `
      <rect x="394" y="394" width="406" height="406" fill="#0f0f0f" />
      <rect x="448" y="448" width="234" height="234" fill="#f5f5f5" />
      <rect x="492" y="492" width="146" height="146" fill="#2b2b2b" />
      <rect x="278" y="582" width="116" height="218" fill="#595959" />
      <circle cx="258" cy="264" r="64" fill="#0f0f0f" />
      <line x1="394" y1="0" x2="394" y2="800" stroke="#0f0f0f" stroke-width="1.2" opacity="0.4" />
      <line x1="0" y1="394" x2="800" y2="394" stroke="#0f0f0f" stroke-width="1.2" opacity="0.4" />
      <rect x="64" y="64" width="166" height="18" fill="#0f0f0f" />
      <rect x="64" y="96" width="108" height="7" fill="#595959" />
      <rect x="64" y="716" width="144" height="14" fill="#0f0f0f" />
    `,
  },
  {
    id: 'sk-11-04',
    code: '25',
    title: '折纸对角',
    titleEn: 'Origami Tension',
    aspectRatio: '1:1',
    motion: 'diagonal-axis',
    width: 800,
    height: 800,
    defaultBlur: 26,
    backgroundColor: '#f5f5f5',
    description: '黑白斜折面将方画幅一分为二，跨缝柔焦圆晕柔化锋芒，对向锐利三角互为犄角。',
    tags: ['折面反转', '对角均衡', '视觉单品'],
    bgSvg: `
      <circle cx="400" cy="400" r="248" fill="#949494" opacity="0.72" />
      <circle cx="220" cy="220" r="140" fill="#cfcfcf" />
    `,
    midSvg: `
      <polygon points="0,800 800,0 800,800" fill="#2b2b2b" opacity="0.55" />
    `,
    fgSvg: `
      <polygon points="0,800 800,0 800,800" fill="#0f0f0f" />
      <polygon points="122,492 492,122 396,492" fill="#0f0f0f" />
      <polygon points="678,308 308,678 404,308" fill="#f5f5f5" />
      <polygon points="348,348 452,348 452,452 348,452" transform="rotate(45 400 400)" fill="#595959" />
      <line x1="68" y1="732" x2="732" y2="68" stroke="#cfcfcf" stroke-width="1.5" />
      <line x1="140" y1="140" x2="660" y2="660" stroke="#949494" stroke-width="1" stroke-dasharray="5 6" />
      <rect x="60" y="60" width="160" height="18" fill="#0f0f0f" />
      <rect x="60" y="90" width="102" height="7" fill="#595959" />
      <rect x="576" y="712" width="164" height="18" fill="#f5f5f5" />
      <rect x="634" y="742" width="106" height="7" fill="#949494" />
    `,
  },
  {
    id: 'sk-11-05',
    code: '26',
    title: '叠框唱片',
    titleEn: 'Sleeve Within Sleeve',
    aspectRatio: '1:1',
    motion: 'layered-collage',
    width: 800,
    height: 800,
    defaultBlur: 24,
    backgroundColor: '#cfcfcf',
    description: '三层错位唱片封套逐级放大且由浅入深，偏心高光内窗点亮整幅画面的空间层次。',
    tags: ['封套叠层', '灰阶递进', '画册封面'],
    bgSvg: `
      <circle cx="520" cy="270" r="240" fill="#f5f5f5" />
      <circle cx="240" cy="560" r="250" fill="#595959" opacity="0.65" />
    `,
    midSvg: `
      <rect x="92" y="92" width="460" height="460" fill="#949494" opacity="0.7" />
      <rect x="196" y="196" width="460" height="460" fill="#2b2b2b" opacity="0.55" />
    `,
    fgSvg: `
      <rect x="74" y="74" width="430" height="430" fill="#f5f5f5" stroke="#0f0f0f" stroke-width="1.5" />
      <rect x="174" y="174" width="448" height="448" fill="#595959" />
      <rect x="278" y="278" width="448" height="448" fill="#0f0f0f" />
      <rect x="336" y="336" width="244" height="244" fill="#f5f5f5" />
      <circle cx="458" cy="458" r="76" fill="#0f0f0f" />
      <circle cx="458" cy="458" r="22" fill="#cfcfcf" />
      <line x1="74" y1="74" x2="278" y2="278" stroke="#0f0f0f" stroke-width="1.2" />
      <rect x="102" y="102" width="128" height="14" fill="#0f0f0f" />
      <rect x="336" y="654" width="204" height="14" fill="#cfcfcf" />
      <rect x="336" y="680" width="118" height="6" fill="#949494" />
    `,
  },
  {
    id: 'sk-11-06',
    code: '27',
    title: '悬桥穿插',
    titleEn: 'Bridge & Void',
    aspectRatio: '1:1',
    motion: 'diagonal-slice',
    width: 800,
    height: 800,
    defaultBlur: 26,
    backgroundColor: '#f5f5f5',
    description: '粗野主义建筑方图：柔焦深黑巨构隐于明亮虚空之后，锐利悬臂斜梁压过圆锚制造结构张力。',
    tags: ['粗野主义', '建筑穿插', '雕塑感'],
    bgSvg: `
      <rect x="120" y="-40" width="380" height="520" fill="#2b2b2b" opacity="0.72" />
      <ellipse cx="590" cy="610" rx="260" ry="220" fill="#cfcfcf" />
    `,
    midSvg: `
      <rect x="0" y="510" width="800" height="290" fill="#949494" opacity="0.55" />
    `,
    fgSvg: `
      <rect x="0" y="556" width="800" height="244" fill="#2b2b2b" />
      <circle cx="574" cy="488" r="142" fill="#0f0f0f" />
      <polygon points="0,282 800,118 800,226 0,390" fill="#0f0f0f" />
      <polygon points="0,390 800,226 800,256 0,420" fill="#f5f5f5" />
      <rect x="128" y="346" width="122" height="454" fill="#0f0f0f" />
      <rect x="160" y="380" width="58" height="176" fill="#f5f5f5" />
      <circle cx="574" cy="488" r="44" fill="#f5f5f5" />
      <rect x="56" y="64" width="164" height="18" fill="#0f0f0f" />
      <rect x="540" y="718" width="204" height="16" fill="#f5f5f5" />
    `,
  },
  {
    id: 'sk-11-07',
    code: '28',
    title: '回响同心',
    titleEn: 'Resonance Chamber',
    aspectRatio: '1:1',
    motion: 'center-focus',
    width: 800,
    height: 800,
    defaultBlur: 32,
    backgroundColor: '#2b2b2b',
    description: '电子乐专辑视觉骨架：深邃柔焦暗室向心聚拢，旋转菱框与直立石碑交叠产生强对比共鸣。',
    tags: ['电子专辑', '几何同心', '空间回响'],
    bgSvg: `
      <circle cx="400" cy="400" r="330" fill="#0f0f0f" />
      <circle cx="400" cy="400" r="215" fill="#cfcfcf" opacity="0.72" />
      <circle cx="400" cy="400" r="115" fill="#f5f5f5" opacity="0.85" />
    `,
    midSvg: `
      <rect x="190" y="190" width="420" height="420" transform="rotate(45 400 400)" fill="#595959" opacity="0.6" />
    `,
    fgSvg: `
      <rect x="220" y="220" width="360" height="360" transform="rotate(45 400 400)" fill="none" stroke="#f5f5f5" stroke-width="3" />
      <rect x="256" y="256" width="288" height="288" transform="rotate(45 400 400)" fill="#f5f5f5" />
      <rect x="318" y="138" width="164" height="524" fill="#0f0f0f" />
      <rect x="358" y="294" width="84" height="212" fill="#f5f5f5" />
      <circle cx="400" cy="400" r="28" fill="#0f0f0f" />
      <line x1="64" y1="400" x2="292" y2="400" stroke="#cfcfcf" stroke-width="1.5" />
      <line x1="508" y1="400" x2="736" y2="400" stroke="#cfcfcf" stroke-width="1.5" />
      <rect x="58" y="58" width="144" height="14" fill="#cfcfcf" />
      <rect x="598" y="728" width="144" height="14" fill="#cfcfcf" />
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
