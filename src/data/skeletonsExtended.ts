import type { SkeletonTemplate } from '../types/skeleton'

/**
 * Extended Curated Pure Abstract Notan Graphic Skeletons (NO.29 - NO.60)
 * Balances every (AspectRatio x CompositionMotion) pair to 3 templates each (4 x 5 x 3 = 60).
 * Strictly zero landscapes, zero figurative objects, zero fake text bars.
 */
export const EXTENDED_SKELETONS: SkeletonTemplate[] = [
  // ==========================================================================
  // 16:9 Extended (+8 -> total 15)
  // ==========================================================================
  {
    id: 'sk-169-08',
    code: '29',
    title: '暗锋错切',
    titleEn: 'Obsidian Shear Planes',
    aspectRatio: '16:9',
    motion: 'diagonal-slice',
    width: 960,
    height: 540,
    defaultBlur: 32,
    backgroundColor: '#0f0f0f',
    description: '暗场中两道错位亮灰斜锋交错劈开黑幕，半透梯框悬停于柔焦光晕之上。',
    tags: ['暗调斜切', '半透梯框', '横版构成'],
    bgSvg: `
      <ellipse cx="470" cy="270" rx="340" ry="220" fill="#595959" opacity="0.6" />
      <circle cx="760" cy="140" r="190" fill="#2b2b2b" />
    `,
    midSvg: `
      <polygon points="120,-40 310,-40 60,580 -80,580" fill="#949494" opacity="0.55" />
      <polygon points="560,-40 840,-40 520,580 280,580" fill="#595959" opacity="0.65" />
    `,
    fgSvg: `
      <polygon points="360,0 525,0 245,540 80,540" fill="#f5f5f5" fill-opacity="0.9" />
      <polygon points="480,0 596,0 316,540 200,540" fill="#2b2b2b" fill-opacity="0.9" />
      <polygon points="620,118 872,118 824,394 572,394" fill="#0f0f0f" fill-opacity="0.86" stroke="#cfcfcf" stroke-width="2" />
      <polygon points="658,154 832,154 798,342 624,342" fill="#cfcfcf" fill-opacity="0.72" />
      <circle cx="728" cy="248" r="46" fill="#0f0f0f" />
    `,
  },
  {
    id: 'sk-169-09',
    code: '30',
    title: '双幕聚瞳',
    titleEn: 'Twin Curtain Lens',
    aspectRatio: '16:9',
    motion: 'center-focus',
    width: 960,
    height: 540,
    defaultBlur: 36,
    backgroundColor: '#f5f5f5',
    description: '高调画布两侧厚重黑幕向内挤压，中央浮起同心圆环与半透方窗聚焦核心。',
    tags: ['双幕聚焦', '中心圆环', '高调横版'],
    bgSvg: `
      <ellipse cx="480" cy="270" rx="260" ry="220" fill="#cfcfcf" />
      <rect x="-60" y="-60" width="260" height="660" fill="#949494" opacity="0.55" />
      <rect x="760" y="-60" width="260" height="660" fill="#949494" opacity="0.55" />
    `,
    midSvg: `
      <rect x="148" y="48" width="664" height="444" fill="#f5f5f5" opacity="0.85" />
    `,
    fgSvg: `
      <rect x="0" y="0" width="152" height="540" fill="#0f0f0f" />
      <rect x="808" y="0" width="152" height="540" fill="#0f0f0f" />
      <circle cx="480" cy="270" r="168" fill="#2b2b2b" fill-opacity="0.84" />
      <circle cx="480" cy="270" r="118" fill="#f5f5f5" />
      <rect x="404" y="138" width="152" height="264" fill="#0f0f0f" fill-opacity="0.82" stroke="#f5f5f5" stroke-width="2" />
      <line x1="152" y1="270" x2="808" y2="270" stroke="#949494" stroke-width="1" />
    `,
  },
  {
    id: 'sk-169-10',
    code: '31',
    title: '斜环方碑',
    titleEn: 'Orbital Ring & Slab',
    aspectRatio: '16:9',
    motion: 'center-focus',
    width: 960,
    height: 540,
    defaultBlur: 38,
    backgroundColor: '#0f0f0f',
    description: '暗场巨型倾斜白环穿过中心高亮方碑，远景柔焦椭圆光晕强化立体穿插感。',
    tags: ['斜椭圆环', '中心穿插', '暗调横签'],
    bgSvg: `
      <ellipse cx="480" cy="270" rx="400" ry="160" transform="rotate(-14 480 270)" fill="#949494" opacity="0.6" />
      <circle cx="480" cy="270" r="180" fill="#f5f5f5" opacity="0.82" />
    `,
    midSvg: `
      <ellipse cx="480" cy="270" rx="330" ry="92" transform="rotate(-14 480 270)" fill="none" stroke="#cfcfcf" stroke-width="18" opacity="0.65" />
    `,
    fgSvg: `
      <ellipse cx="480" cy="270" rx="305" ry="74" transform="rotate(-14 480 270)" fill="none" stroke="#f5f5f5" stroke-width="4" />
      <rect x="384" y="92" width="192" height="356" fill="#0f0f0f" fill-opacity="0.9" stroke="#f5f5f5" stroke-width="2" />
      <rect x="418" y="132" width="124" height="276" fill="#cfcfcf" fill-opacity="0.76" />
      <circle cx="480" cy="270" r="48" fill="#0f0f0f" />
    `,
  },
  {
    id: 'sk-169-11',
    code: '32',
    title: '左锚大留白',
    titleEn: 'Left Anchor Void',
    aspectRatio: '16:9',
    motion: 'golden-ratio',
    width: 960,
    height: 540,
    defaultBlur: 36,
    backgroundColor: '#f5f5f5',
    description: '0.382 左侧黄金锚点稳稳压住深灰方柱，右侧阔大白场配以悬浮圆环形成通透留白。',
    tags: ['左锚留白', '黄金比例', '高调横签'],
    bgSvg: `
      <circle cx="366" cy="220" r="200" fill="#cfcfcf" />
      <ellipse cx="760" cy="440" rx="280" ry="140" fill="#949494" opacity="0.4" />
    `,
    midSvg: `
      <rect x="110" y="130" width="280" height="340" fill="#949494" opacity="0.5" />
      <rect x="0" y="392" width="960" height="148" fill="#cfcfcf" opacity="0.6" />
    `,
    fgSvg: `
      <rect x="136" y="86" width="230" height="388" fill="#0f0f0f" />
      <circle cx="251" cy="236" r="70" fill="#f5f5f5" fill-opacity="0.88" />
      <rect x="64" y="294" width="144" height="180" fill="#2b2b2b" fill-opacity="0.82" />
      <rect x="0" y="438" width="960" height="102" fill="#0f0f0f" />
      <circle cx="718" cy="220" r="64" fill="none" stroke="#0f0f0f" stroke-width="2" />
      <line x1="366" y1="0" x2="366" y2="540" stroke="#949494" stroke-width="1" stroke-dasharray="4 6" />
    `,
  },
  {
    id: 'sk-169-12',
    code: '33',
    title: '弧带留白',
    titleEn: 'Curved Ribbon Void',
    aspectRatio: '16:9',
    motion: 'golden-ratio',
    width: 960,
    height: 540,
    defaultBlur: 36,
    backgroundColor: '#cfcfcf',
    description: '柔焦弧形灰带沿下缘舒展，右侧 0.618 焦眼置入双环与半透方卡，纯粹的弧线韵律构成。',
    tags: ['弧带构成', '黄金焦眼', '柔和过渡'],
    bgSvg: `
      <circle cx="620" cy="210" r="190" fill="#f5f5f5" />
      <path d="M -60 320 Q 340 220 1020 340 L 1020 600 L -60 600 Z" fill="#595959" opacity="0.68" />
    `,
    midSvg: `
      <path d="M -40 375 Q 380 285 1000 392 L 1000 580 L -40 580 Z" fill="#2b2b2b" opacity="0.72" />
    `,
    fgSvg: `
      <path d="M 0 438 Q 360 332 700 416 Q 850 452 960 404 L 960 540 L 0 540 Z" fill="#0f0f0f" />
      <circle cx="620" cy="210" r="88" fill="#f5f5f5" fill-opacity="0.88" />
      <circle cx="620" cy="210" r="38" fill="#0f0f0f" />
      <rect x="448" y="138" width="164" height="194" fill="#949494" fill-opacity="0.58" stroke="#f5f5f5" stroke-width="2" />
      <line x1="620" y1="36" x2="620" y2="504" stroke="#f5f5f5" stroke-width="1" opacity="0.55" />
    `,
  },
  {
    id: 'sk-169-13',
    code: '34',
    title: '斜翼透叠',
    titleEn: 'Swept Ribbon Axis',
    aspectRatio: '16:9',
    motion: 'diagonal-axis',
    width: 960,
    height: 540,
    defaultBlur: 32,
    backgroundColor: '#f5f5f5',
    description: '高调柔焦场中多条平行倾斜色带由左下掠向右上，半透方框与圆环稳住对角节奏。',
    tags: ['斜带飞掠', '对角轴线', '速度排版'],
    bgSvg: `
      <ellipse cx="480" cy="270" rx="410" ry="130" transform="rotate(-18 480 270)" fill="#cfcfcf" />
      <circle cx="760" cy="130" r="170" fill="#949494" opacity="0.5" />
    `,
    midSvg: `
      <polygon points="80,460 720,120 790,190 150,530" fill="#949494" opacity="0.55" />
    `,
    fgSvg: `
      <polygon points="94,404 680,104 748,184 162,484" fill="#0f0f0f" />
      <polygon points="220,398 764,120 792,152 248,430" fill="#f5f5f5" />
      <polygon points="560,294 868,136 894,174 586,332" fill="#2b2b2b" />
      <rect x="332" y="156" width="236" height="224" fill="#cfcfcf" fill-opacity="0.72" stroke="#f5f5f5" stroke-width="2" />
      <circle cx="716" cy="144" r="36" fill="none" stroke="#0f0f0f" stroke-width="2.5" />
      <line x1="40" y1="504" x2="920" y2="54" stroke="#0f0f0f" stroke-width="1.5" />
    `,
  },
  {
    id: 'sk-169-14',
    code: '35',
    title: '斜光折带',
    titleEn: 'Diagonal Light Band',
    aspectRatio: '16:9',
    motion: 'diagonal-axis',
    width: 960,
    height: 540,
    defaultBlur: 36,
    backgroundColor: '#2b2b2b',
    description: '宽幅斜穿亮白光带切割暗场柔焦空间，三组错落矩形区块建立强明暗对比。',
    tags: ['斜光条带', '暗调对比', '几何穿插'],
    bgSvg: `
      <polygon points="-40,-40 340,-40 780,580 280,580" fill="#cfcfcf" opacity="0.68" />
      <ellipse cx="640" cy="460" rx="280" ry="120" fill="#f5f5f5" opacity="0.45" />
    `,
    midSvg: `
      <polygon points="0,0 240,0 640,540 330,540" fill="#f5f5f5" opacity="0.5" />
    `,
    fgSvg: `
      <polygon points="36,0 198,0 596,540 398,540" fill="#f5f5f5" fill-opacity="0.9" />
      <rect x="0" y="0" width="126" height="540" fill="#0f0f0f" fill-opacity="0.9" />
      <rect x="272" y="138" width="96" height="264" fill="#0f0f0f" fill-opacity="0.88" />
      <rect x="448" y="218" width="128" height="196" fill="#2b2b2b" fill-opacity="0.82" stroke="#f5f5f5" stroke-width="1.5" />
      <polygon points="620,540 900,190 960,190 960,540" fill="#0f0f0f" />
    `,
  },
  {
    id: 'sk-169-15',
    code: '36',
    title: '多框手札',
    titleEn: 'Asymmetric Frame Deck',
    aspectRatio: '16:9',
    motion: 'layered-collage',
    width: 960,
    height: 540,
    defaultBlur: 30,
    backgroundColor: '#f5f5f5',
    description: '左大右小多组纯几何框面错位叠压，配合半透灰卡与粗黑引线构成高阶拼贴排版。',
    tags: ['多框拼贴', '横版排版', '叠层卡片'],
    bgSvg: `
      <circle cx="300" cy="280" r="230" fill="#cfcfcf" />
      <ellipse cx="740" cy="300" rx="220" ry="190" fill="#949494" opacity="0.45" />
    `,
    midSvg: `
      <rect x="92" y="88" width="380" height="360" fill="#949494" opacity="0.5" />
      <rect x="448" y="138" width="280" height="290" transform="rotate(-4 588 283)" fill="#595959" opacity="0.45" />
    `,
    fgSvg: `
      <rect x="76" y="72" width="388" height="366" fill="#0f0f0f" fill-opacity="0.92" />
      <rect x="102" y="98" width="336" height="314" fill="#cfcfcf" fill-opacity="0.72" />
      <circle cx="270" cy="255" r="76" fill="#2b2b2b" fill-opacity="0.82" />
      <g transform="rotate(-4 590 278)">
        <rect x="436" y="128" width="290" height="296" fill="#f5f5f5" fill-opacity="0.92" stroke="#0f0f0f" stroke-width="2" />
        <rect x="458" y="150" width="246" height="252" fill="#2b2b2b" />
      </g>
      <rect x="698" y="64" width="196" height="160" fill="#0f0f0f" fill-opacity="0.88" />
      <rect x="704" y="346" width="190" height="128" fill="#595959" fill-opacity="0.78" stroke="#f5f5f5" stroke-width="1.5" />
      <line x1="76" y1="478" x2="670" y2="478" stroke="#0f0f0f" stroke-width="1.5" />
    `,
  },

  // ==========================================================================
  // 3:4 Extended (+8 -> total 15)
  // ==========================================================================
  {
    id: 'sk-34-08',
    code: '37',
    title: '斜带破格',
    titleEn: 'Cascading Cutout Band',
    aspectRatio: '3:4',
    motion: 'diagonal-slice',
    width: 600,
    height: 800,
    defaultBlur: 32,
    backgroundColor: '#cfcfcf',
    description: '由左上倾泻而下的黑灰双阶斜带击穿中央白框，半透描边圆环锁定交叉重心。',
    tags: ['斜向破框', '海报排版', '圆环交叉'],
    bgSvg: `
      <circle cx="170" cy="210" r="220" fill="#f5f5f5" />
      <circle cx="460" cy="610" r="240" fill="#595959" opacity="0.68" />
    `,
    midSvg: `
      <polygon points="-40,140 640,560 640,720 -40,300" fill="#2b2b2b" opacity="0.5" />
    `,
    fgSvg: `
      <rect x="116" y="112" width="368" height="548" fill="#f5f5f5" fill-opacity="0.88" stroke="#0f0f0f" stroke-width="2" />
      <polygon points="0,164 600,562 600,676 0,278" fill="#0f0f0f" fill-opacity="0.92" />
      <polygon points="0,92 600,490 600,526 0,128" fill="#595959" />
      <circle cx="300" cy="368" r="84" fill="#f5f5f5" fill-opacity="0.82" stroke="#0f0f0f" stroke-width="3" />
      <circle cx="300" cy="368" r="30" fill="#0f0f0f" />
    `,
  },
  {
    id: 'sk-34-09',
    code: '38',
    title: '拱窗透框',
    titleEn: 'Arch Cutout Frame',
    aspectRatio: '3:4',
    motion: 'center-focus',
    width: 600,
    height: 800,
    defaultBlur: 36,
    backgroundColor: '#f5f5f5',
    description: '高调柔焦场居中置入纯净圆拱框，搭配前景半透悬浮矩形与底台压块，极具建筑几何美感。',
    slotGuide:
      '中央拱形主框承载主题环境或主景，前景悬浮矩形框嵌入核心局部特写子图，顶部小圆窗与底部暗条块做视觉平衡与装饰排字。',
    tags: ['拱门框景', '半透悬卡', '中心聚焦'],
    bgSvg: `
      <ellipse cx="300" cy="340" rx="230" ry="270" fill="#cfcfcf" />
      <circle cx="340" cy="240" r="140" fill="#f5f5f5" />
    `,
    midSvg: `
      <path d="M 142 620 L 142 256 C 142 152 458 152 458 256 L 458 620 Z" fill="#949494" opacity="0.55" />
    `,
    fgSvg: `
      <path d="M 164 612 L 164 268 C 164 184 436 184 436 268 L 436 612 Z" fill="#cfcfcf" fill-opacity="0.8" stroke="#0f0f0f" stroke-width="2" />
      <rect x="206" y="294" width="188" height="236" fill="#2b2b2b" fill-opacity="0.78" stroke="#f5f5f5" stroke-width="2" />
      <rect x="112" y="520" width="376" height="92" fill="#0f0f0f" fill-opacity="0.92" />
      <circle cx="300" cy="244" r="46" fill="#f5f5f5" fill-opacity="0.88" />
    `,
  },
  {
    id: 'sk-34-10',
    code: '39',
    title: '十字焦心',
    titleEn: 'Crosshair Mass',
    aspectRatio: '3:4',
    motion: 'center-focus',
    width: 600,
    height: 800,
    defaultBlur: 36,
    backgroundColor: '#2b2b2b',
    description: '苏黎世展览海报风：十字交叉巨型纯色条带将视觉牢牢锁于中心高光圆环。',
    tags: ['瑞士海报', '十字构图', '展览视觉'],
    bgSvg: `
      <circle cx="300" cy="390" r="245" fill="#f5f5f5" opacity="0.68" />
      <circle cx="300" cy="390" r="140" fill="#cfcfcf" />
    `,
    midSvg: `
      <rect x="218" y="76" width="164" height="632" fill="#0f0f0f" opacity="0.55" />
    `,
    fgSvg: `
      <rect x="244" y="86" width="112" height="614" fill="#0f0f0f" fill-opacity="0.92" />
      <rect x="64" y="338" width="472" height="104" fill="#f5f5f5" fill-opacity="0.88" />
      <rect x="244" y="338" width="112" height="104" fill="#0f0f0f" />
      <circle cx="300" cy="390" r="68" fill="none" stroke="#f5f5f5" stroke-width="3" />
      <circle cx="300" cy="390" r="32" fill="#f5f5f5" />
    `,
  },
  {
    id: 'sk-34-11',
    code: '40',
    title: '上下重块',
    titleEn: 'Horizon Split Mass',
    aspectRatio: '3:4',
    motion: 'golden-ratio',
    width: 600,
    height: 800,
    defaultBlur: 38,
    backgroundColor: '#f5f5f5',
    description: '上 0.618 柔焦明场与下 0.382 重墨色块分割版面，跨缝半透方卡与孤圆构建清冷高级感。',
    tags: ['上下分割', '大留白', '黄金比例'],
    bgSvg: `
      <circle cx="195" cy="230" r="160" fill="#cfcfcf" />
      <rect x="-40" y="470" width="680" height="380" fill="#595959" opacity="0.65" />
    `,
    midSvg: `
      <rect x="0" y="494" width="600" height="306" fill="#2b2b2b" opacity="0.72" />
    `,
    fgSvg: `
      <rect x="0" y="514" width="600" height="286" fill="#0f0f0f" />
      <rect x="308" y="366" width="212" height="264" fill="#cfcfcf" fill-opacity="0.76" stroke="#f5f5f5" stroke-width="2" />
      <circle cx="195" cy="212" r="54" fill="#0f0f0f" fill-opacity="0.88" />
      <line x1="0" y1="494" x2="600" y2="494" stroke="#0f0f0f" stroke-width="1" stroke-dasharray="4 6" opacity="0.45" />
    `,
  },
  {
    id: 'sk-34-12',
    code: '41',
    title: '旋螺金点',
    titleEn: 'Golden Arc Hook',
    aspectRatio: '3:4',
    motion: 'golden-ratio',
    width: 600,
    height: 800,
    defaultBlur: 34,
    backgroundColor: '#f5f5f5',
    description: '黄金矩形大弧线引导视线向右下 0.618 同心焦眼盘旋收敛，兼具秩序与曲线张力。',
    tags: ['黄金螺旋', '曲线构成', '圆环焦眼'],
    bgSvg: `
      <circle cx="372" cy="494" r="210" fill="#cfcfcf" />
      <circle cx="160" cy="200" r="170" fill="#949494" opacity="0.45" />
    `,
    midSvg: `
      <rect x="0" y="0" width="600" height="494" fill="#f5f5f5" opacity="0.65" />
    `,
    fgSvg: `
      <rect x="0" y="494" width="372" height="306" fill="#0f0f0f" />
      <path d="M 0 494 A 494 494 0 0 1 494 0 L 600 0 L 600 494 Z" fill="#2b2b2b" fill-opacity="0.9" />
      <circle cx="372" cy="494" r="144" fill="#f5f5f5" fill-opacity="0.88" stroke="#0f0f0f" stroke-width="2" />
      <circle cx="372" cy="494" r="74" fill="#0f0f0f" />
      <circle cx="372" cy="494" r="24" fill="#f5f5f5" />
      <line x1="372" y1="0" x2="372" y2="800" stroke="#949494" stroke-width="1" />
      <line x1="0" y1="494" x2="600" y2="494" stroke="#949494" stroke-width="1" />
    `,
  },
  {
    id: 'sk-34-13',
    code: '42',
    title: '斜光透带',
    titleEn: 'Diagonal Light Shaft',
    aspectRatio: '3:4',
    motion: 'diagonal-axis',
    width: 600,
    height: 800,
    defaultBlur: 36,
    backgroundColor: '#0f0f0f',
    description: '暗夜斜穿高亮白带从右上倾泻至左下，半透矩形框交叠于光带之上形成强戏剧层次。',
    tags: ['斜光透带', '暗调光影', '框景对比'],
    bgSvg: `
      <polygon points="320,-40 660,-40 240,840 -100,840" fill="#cfcfcf" opacity="0.68" />
      <circle cx="290" cy="440" r="190" fill="#f5f5f5" opacity="0.48" />
    `,
    midSvg: `
      <polygon points="368,0 600,0 248,800 28,800" fill="#f5f5f5" opacity="0.52" />
    `,
    fgSvg: `
      <polygon points="396,0 564,0 218,800 54,800" fill="#f5f5f5" fill-opacity="0.9" />
      <rect x="134" y="256" width="232" height="296" fill="#0f0f0f" fill-opacity="0.86" stroke="#f5f5f5" stroke-width="2" />
      <rect x="284" y="424" width="196" height="196" fill="#595959" fill-opacity="0.72" stroke="#f5f5f5" stroke-width="1.5" />
      <rect x="0" y="694" width="600" height="106" fill="#0f0f0f" fill-opacity="0.92" />
      <line x1="396" y1="0" x2="54" y2="800" stroke="#0f0f0f" stroke-width="2" />
    `,
  },
  {
    id: 'sk-34-14',
    code: '43',
    title: '斜菱升势',
    titleEn: 'Ascending Rhomboids',
    aspectRatio: '3:4',
    motion: 'diagonal-axis',
    width: 600,
    height: 800,
    defaultBlur: 32,
    backgroundColor: '#f5f5f5',
    description: '由左下向右上攀升的三枚倾斜菱块与长引导线形成轻盈升腾势能，极具潮流版式感。',
    tags: ['菱形阵列', '斜向攀升', '潮流构成'],
    bgSvg: `
      <circle cx="430" cy="210" r="210" fill="#cfcfcf" />
      <circle cx="150" cy="610" r="200" fill="#949494" opacity="0.48" />
    `,
    midSvg: `
      <polygon points="74,640 460,120 536,190 150,710" fill="#cfcfcf" opacity="0.7" />
    `,
    fgSvg: `
      <polygon points="366,94 522,190 424,352 268,256" fill="#0f0f0f" fill-opacity="0.92" />
      <polygon points="212,306 378,408 274,578 108,476" fill="#2b2b2b" fill-opacity="0.88" />
      <polygon points="296,358 378,408 326,494 244,444" fill="#f5f5f5" fill-opacity="0.88" />
      <polygon points="88,538 206,610 136,724 18,652" fill="#595959" fill-opacity="0.82" />
      <line x1="48" y1="742" x2="546" y2="66" stroke="#0f0f0f" stroke-width="1.8" />
      <circle cx="426" cy="222" r="36" fill="none" stroke="#f5f5f5" stroke-width="3" />
    `,
  },
  {
    id: 'sk-34-15',
    code: '44',
    title: '多窗拼贴',
    titleEn: 'Multi-Window Collage',
    aspectRatio: '3:4',
    motion: 'layered-collage',
    width: 600,
    height: 800,
    defaultBlur: 32,
    backgroundColor: '#f5f5f5',
    description: '居中主画框配右上镂空角窗与左下厚重压脚方块，小红书与画报拼贴的经典多层骨架。',
    slotGuide:
      '左中大画框展示核心场景，框内圆窗可叠入细节特写，右上悬浮亮白小画框展示第二张独立视角子图，左下重色块做主题质感托底与排版收尾。',
    tags: ['多窗拼贴', '小红书排版', '叠层构图'],
    bgSvg: `
      <circle cx="290" cy="370" r="250" fill="#cfcfcf" />
      <rect x="320" y="60" width="260" height="260" fill="#949494" opacity="0.5" />
    `,
    midSvg: `
      <rect x="74" y="136" width="386" height="474" fill="#949494" opacity="0.5" />
    `,
    fgSvg: `
      <rect x="56" y="118" width="382" height="470" fill="#2b2b2b" fill-opacity="0.9" />
      <rect x="82" y="144" width="330" height="418" fill="#cfcfcf" fill-opacity="0.72" />
      <circle cx="247" cy="336" r="88" fill="#0f0f0f" fill-opacity="0.86" />
      <rect x="332" y="72" width="212" height="244" fill="#f5f5f5" fill-opacity="0.92" stroke="#0f0f0f" stroke-width="2" />
      <rect x="352" y="92" width="172" height="204" fill="#0f0f0f" />
      <rect x="132" y="532" width="372" height="176" fill="#0f0f0f" fill-opacity="0.92" />
      <rect x="164" y="564" width="144" height="112" fill="#f5f5f5" fill-opacity="0.82" />
    `,
  },

  // ==========================================================================
  // 9:16 Extended (+8 -> total 15)
  // ==========================================================================
  {
    id: 'sk-916-08',
    code: '45',
    title: '交叉斜锋',
    titleEn: 'Crossed Blades',
    aspectRatio: '9:16',
    motion: 'diagonal-slice',
    width: 540,
    height: 960,
    defaultBlur: 32,
    backgroundColor: '#f5f5f5',
    description: '高调场中两道反方向斜锋在黄金高度相交成 X 形节点，白环压住交叉中心。',
    tags: ['交叉斜带', '竖版KV', '高对比'],
    bgSvg: `
      <circle cx="270" cy="420" r="250" fill="#cfcfcf" />
      <ellipse cx="270" cy="780" rx="280" ry="180" fill="#949494" opacity="0.45" />
    `,
    midSvg: `
      <polygon points="-40,160 580,580 580,710 -40,290" fill="#949494" opacity="0.55" />
    `,
    fgSvg: `
      <polygon points="0,588 540,144 540,264 0,708" fill="#0f0f0f" />
      <polygon points="0,206 540,624 540,702 0,284" fill="#2b2b2b" fill-opacity="0.88" />
      <circle cx="268" cy="436" r="84" fill="#f5f5f5" fill-opacity="0.88" stroke="#0f0f0f" stroke-width="3" />
      <circle cx="268" cy="436" r="32" fill="#0f0f0f" />
      <rect x="44" y="64" width="128" height="128" fill="#0f0f0f" fill-opacity="0.88" />
    `,
  },
  {
    id: 'sk-916-09',
    code: '46',
    title: '折幕斜带',
    titleEn: 'Folded Curtain Band',
    aspectRatio: '9:16',
    motion: 'diagonal-slice',
    width: 540,
    height: 960,
    defaultBlur: 36,
    backgroundColor: '#2b2b2b',
    description: '深焦暗场竖幅被中腰一道大尺度白灰斜带切分，中心半透圆环叠压竖向黑柱。',
    tags: ['腰线斜带', '暗调竖版', '圆柱穿插'],
    bgSvg: `
      <circle cx="270" cy="300" r="220" fill="#0f0f0f" />
      <ellipse cx="270" cy="700" rx="260" ry="240" fill="#595959" opacity="0.65" />
    `,
    midSvg: `
      <polygon points="0,330 540,190 540,560 0,700" fill="#949494" opacity="0.55" />
    `,
    fgSvg: `
      <polygon points="0,368 540,224 540,520 0,664" fill="#f5f5f5" fill-opacity="0.92" />
      <polygon points="154,244 378,184 378,762 154,822" fill="#0f0f0f" fill-opacity="0.9" />
      <circle cx="266" cy="462" r="76" fill="#cfcfcf" fill-opacity="0.84" stroke="#f5f5f5" stroke-width="3" />
    `,
  },
  {
    id: 'sk-916-10',
    code: '47',
    title: '同心拱门',
    titleEn: 'Concentric Arch Halo',
    aspectRatio: '9:16',
    motion: 'center-focus',
    width: 540,
    height: 960,
    defaultBlur: 38,
    backgroundColor: '#0f0f0f',
    description: '高耸对称拱形镂空框包裹强柔焦白光核心，纯几何圆环与矩形叠出仪式感中心焦点。',
    tags: ['拱门镂空', '同心中心', '暗调KV'],
    bgSvg: `
      <ellipse cx="270" cy="360" rx="220" ry="300" fill="#cfcfcf" opacity="0.72" />
      <circle cx="270" cy="270" r="150" fill="#f5f5f5" opacity="0.9" />
    `,
    midSvg: `
      <path d="M 88 810 L 88 300 C 88 124 452 124 452 300 L 452 810 Z" fill="#595959" opacity="0.55" />
    `,
    fgSvg: `
      <path d="M 0 0 L 540 0 L 540 960 L 0 960 Z M 126 806 L 126 312 C 126 164 414 164 414 312 L 414 806 Z" fill="#0f0f0f" fill-rule="evenodd" />
      <path d="M 156 806 L 156 322 C 156 206 384 206 384 322 L 384 806 Z" fill="#f5f5f5" fill-opacity="0.9" />
      <rect x="212" y="376" width="116" height="360" fill="#0f0f0f" fill-opacity="0.88" />
      <circle cx="270" cy="296" r="54" fill="none" stroke="#0f0f0f" stroke-width="4" />
      <circle cx="270" cy="296" r="22" fill="#0f0f0f" />
    `,
  },
  {
    id: 'sk-916-11',
    code: '48',
    title: '夜幕偏环',
    titleEn: 'Nocturne Offset Ring',
    aspectRatio: '9:16',
    motion: 'golden-ratio',
    width: 540,
    height: 960,
    defaultBlur: 38,
    backgroundColor: '#0f0f0f',
    description: '上 0.618 暗夜柔焦空域悬置高光白环，下方非对称深灰块面压稳底部黄金分割比例。',
    tags: ['暗调留白', '偏心白环', '黄金分割'],
    bgSvg: `
      <circle cx="348" cy="264" r="155" fill="#949494" opacity="0.65" />
      <rect x="-40" y="560" width="620" height="420" fill="#595959" opacity="0.55" />
    `,
    midSvg: `
      <rect x="0" y="592" width="540" height="368" fill="#2b2b2b" opacity="0.7" />
    `,
    fgSvg: `
      <circle cx="348" cy="264" r="62" fill="#f5f5f5" fill-opacity="0.9" />
      <circle cx="348" cy="264" r="28" fill="#0f0f0f" />
      <rect x="0" y="596" width="540" height="364" fill="#2b2b2b" fill-opacity="0.88" />
      <rect x="48" y="492" width="224" height="328" fill="#0f0f0f" fill-opacity="0.92" stroke="#cfcfcf" stroke-width="1.5" />
      <rect x="196" y="618" width="164" height="164" fill="#cfcfcf" fill-opacity="0.72" />
      <line x1="0" y1="596" x2="540" y2="596" stroke="#cfcfcf" stroke-width="1.5" />
    `,
  },
  {
    id: 'sk-916-12',
    code: '49',
    title: '悬臂色块',
    titleEn: 'Cantilever Planes',
    aspectRatio: '9:16',
    motion: 'golden-ratio',
    width: 540,
    height: 960,
    defaultBlur: 36,
    backgroundColor: '#f5f5f5',
    description: '高调画布左侧 0.382 探出硬朗黑色悬臂几何块，右侧大片明场与圆环构成平衡张力。',
    tags: ['悬臂构成', '高调留白', '包豪斯'],
    bgSvg: `
      <circle cx="378" cy="360" r="190" fill="#cfcfcf" />
      <ellipse cx="320" cy="760" rx="280" ry="200" fill="#949494" opacity="0.55" />
    `,
    midSvg: `
      <rect x="-20" y="180" width="270" height="800" fill="#949494" opacity="0.45" />
    `,
    fgSvg: `
      <path d="M 0 198 L 326 198 L 326 286 L 204 286 L 204 960 L 0 960 Z" fill="#0f0f0f" />
      <rect x="226" y="128" width="144" height="144" fill="#cfcfcf" fill-opacity="0.76" stroke="#f5f5f5" stroke-width="2" />
      <circle cx="388" cy="388" r="64" fill="none" stroke="#0f0f0f" stroke-width="3" />
      <circle cx="388" cy="388" r="26" fill="#0f0f0f" />
      <line x1="0" y1="366" x2="540" y2="366" stroke="#0f0f0f" stroke-width="1" stroke-dasharray="4 6" opacity="0.45" />
    `,
  },
  {
    id: 'sk-916-13',
    code: '50',
    title: '斜阶阵列',
    titleEn: 'Stepped Diagonal Axis',
    aspectRatio: '9:16',
    motion: 'diagonal-axis',
    width: 540,
    height: 960,
    defaultBlur: 32,
    backgroundColor: '#cfcfcf',
    description: '四级深黑灰方块沿左下至右上主对角线层层拔高，末端高光圆盘点睛收尾。',
    tags: ['阶梯方块', '对角上升', '明暗递进'],
    bgSvg: `
      <circle cx="400" cy="180" r="195" fill="#f5f5f5" />
      <ellipse cx="140" cy="780" rx="240" ry="220" fill="#2b2b2b" opacity="0.72" />
    `,
    midSvg: `
      <polygon points="-20,860 540,140 580,220 40,940" fill="#949494" opacity="0.55" />
    `,
    fgSvg: `
      <rect x="0" y="706" width="190" height="254" fill="#0f0f0f" />
      <rect x="118" y="544" width="196" height="218" fill="#2b2b2b" fill-opacity="0.9" />
      <rect x="240" y="384" width="198" height="196" fill="#595959" fill-opacity="0.86" />
      <rect x="356" y="218" width="184" height="198" fill="#f5f5f5" fill-opacity="0.9" stroke="#0f0f0f" stroke-width="2" />
      <circle cx="448" cy="148" r="52" fill="#0f0f0f" />
      <line x1="20" y1="884" x2="520" y2="112" stroke="#f5f5f5" stroke-width="1.6" />
    `,
  },
  {
    id: 'sk-916-14',
    code: '51',
    title: '逆光斜幕',
    titleEn: 'Diagonal Mist Veil',
    aspectRatio: '9:16',
    motion: 'diagonal-axis',
    width: 540,
    height: 960,
    defaultBlur: 38,
    backgroundColor: '#0f0f0f',
    description: '大幅柔焦斜向白光雾带贯穿暗场，前景极锐旋转黑菱与细长亮条形成虚实极反差。',
    tags: ['柔焦斜雾', '旋转菱形', '竖版KV'],
    bgSvg: `
      <ellipse cx="270" cy="480" rx="150" ry="440" transform="rotate(24 270 480)" fill="#f5f5f5" opacity="0.74" />
      <circle cx="190" cy="240" r="150" fill="#cfcfcf" opacity="0.6" />
    `,
    midSvg: `
      <polygon points="340,-40 500,-40 180,1000 20,1000" fill="#cfcfcf" opacity="0.45" />
    `,
    fgSvg: `
      <polygon points="396,0 444,0 128,960 80,960" fill="#f5f5f5" />
      <polygon points="270,290 426,486 270,682 114,486" fill="#0f0f0f" fill-opacity="0.9" stroke="#f5f5f5" stroke-width="2" />
      <polygon points="270,352 368,486 270,620 172,486" fill="#595959" fill-opacity="0.75" />
      <circle cx="270" cy="486" r="36" fill="#f5f5f5" />
      <line x1="480" y1="40" x2="60" y2="920" stroke="#949494" stroke-width="1.2" />
    `,
  },
  {
    id: 'sk-916-15',
    code: '52',
    title: '竖版胶卷',
    titleEn: 'Vertical Film Strip',
    aspectRatio: '9:16',
    motion: 'layered-collage',
    width: 540,
    height: 960,
    defaultBlur: 30,
    backgroundColor: '#2b2b2b',
    description: '左侧暗黑齿孔胶片轨搭配右侧交错叠压的半透亮框与暗框，复刻暗房胶片排版美学。',
    slotGuide:
      '左侧保留真实胶片齿孔边框，右侧上下错落两张画框分别放入两张主题子图，正中跨框悬浮圆窗嵌入第三张高光特写子图。',
    tags: ['胶片齿孔', '竖版拼贴', '暗房感'],
    bgSvg: `
      <circle cx="320" cy="360" r="230" fill="#595959" />
      <circle cx="220" cy="720" r="220" fill="#0f0f0f" />
    `,
    midSvg: `
      <rect x="132" y="130" width="350" height="310" fill="#0f0f0f" opacity="0.65" />
      <rect x="148" y="476" width="350" height="310" fill="#0f0f0f" opacity="0.65" />
    `,
    fgSvg: `
      <rect x="0" y="0" width="84" height="960" fill="#0f0f0f" />
      <rect x="26" y="76" width="32" height="44" fill="#595959" />
      <rect x="26" y="176" width="32" height="44" fill="#595959" />
      <rect x="26" y="276" width="32" height="44" fill="#595959" />
      <rect x="26" y="376" width="32" height="44" fill="#595959" />
      <rect x="26" y="476" width="32" height="44" fill="#595959" />
      <rect x="26" y="576" width="32" height="44" fill="#595959" />
      <rect x="26" y="676" width="32" height="44" fill="#595959" />
      <rect x="26" y="776" width="32" height="44" fill="#595959" />
      <rect x="116" y="114" width="368" height="320" fill="#f5f5f5" fill-opacity="0.92" />
      <rect x="140" y="138" width="320" height="272" fill="#595959" fill-opacity="0.58" />
      <rect x="148" y="400" width="352" height="332" fill="#0f0f0f" fill-opacity="0.9" stroke="#cfcfcf" stroke-width="1.5" />
      <rect x="172" y="424" width="304" height="284" fill="#cfcfcf" fill-opacity="0.72" />
      <circle cx="300" cy="400" r="78" fill="#2b2b2b" fill-opacity="0.76" stroke="#f5f5f5" stroke-width="2.5" />
    `,
  },

  // ==========================================================================
  // 1:1 Extended (+8 -> total 15)
  // ==========================================================================
  {
    id: 'sk-11-08',
    code: '53',
    title: '楔形白环',
    titleEn: 'Wedge & Split Ring',
    aspectRatio: '1:1',
    motion: 'diagonal-slice',
    width: 800,
    height: 800,
    defaultBlur: 34,
    backgroundColor: '#0f0f0f',
    description: '暗场中纯白同心圆环被右上倾角黑楔精准斜切，外加一道斜掠白带破开沉寂。',
    tags: ['斜楔切环', '暗调方图', '极简符号'],
    bgSvg: `
      <circle cx="400" cy="400" r="280" fill="#949494" opacity="0.55" />
      <circle cx="360" cy="440" r="190" fill="#f5f5f5" opacity="0.48" />
    `,
    midSvg: `
      <circle cx="400" cy="400" r="236" fill="none" stroke="#cfcfcf" stroke-width="34" opacity="0.5" />
    `,
    fgSvg: `
      <circle cx="400" cy="400" r="218" fill="none" stroke="#f5f5f5" stroke-width="44" />
      <polygon points="440,0 800,0 800,490 120,800 0,800 0,680" fill="#0f0f0f" fill-opacity="0.92" />
      <polygon points="0,636 636,0 712,0 0,712" fill="#f5f5f5" fill-opacity="0.88" />
      <circle cx="310" cy="310" r="58" fill="#cfcfcf" fill-opacity="0.84" />
    `,
  },
  {
    id: 'sk-11-09',
    code: '54',
    title: '十字光阱',
    titleEn: 'Cruciform Square Well',
    aspectRatio: '1:1',
    motion: 'center-focus',
    width: 800,
    height: 800,
    defaultBlur: 36,
    backgroundColor: '#f5f5f5',
    description: '四象限柔焦灰场围合中央旋转菱窗与正交轴线，中心焦点极度聚拢稳固。',
    tags: ['四象限', '旋转菱窗', '中心聚焦'],
    bgSvg: `
      <rect x="-40" y="-40" width="380" height="380" fill="#cfcfcf" />
      <rect x="460" y="-40" width="380" height="380" fill="#949494" opacity="0.5" />
      <rect x="-40" y="460" width="380" height="380" fill="#949494" opacity="0.5" />
      <rect x="460" y="460" width="380" height="380" fill="#cfcfcf" />
    `,
    midSvg: `
      <rect x="190" y="190" width="420" height="420" fill="#595959" opacity="0.45" />
    `,
    fgSvg: `
      <rect x="216" y="216" width="368" height="368" fill="#0f0f0f" fill-opacity="0.92" />
      <rect x="278" y="278" width="244" height="244" transform="rotate(45 400 400)" fill="#f5f5f5" fill-opacity="0.88" />
      <rect x="336" y="336" width="128" height="128" fill="#0f0f0f" />
      <line x1="400" y1="48" x2="400" y2="752" stroke="#0f0f0f" stroke-width="1.5" />
      <line x1="48" y1="400" x2="752" y2="400" stroke="#0f0f0f" stroke-width="1.5" />
    `,
  },
  {
    id: 'sk-11-10',
    code: '55',
    title: '金隅偏圆',
    titleEn: 'Golden Corner Disc',
    aspectRatio: '1:1',
    motion: 'golden-ratio',
    width: 800,
    height: 800,
    defaultBlur: 38,
    backgroundColor: '#0f0f0f',
    description: '暗夜右上黄金点悬置柔焦圆环，左下厚重黑台与半透白卡稳稳锚定重心。',
    tags: ['暗调留白', '右上焦圆', '非对称方图'],
    bgSvg: `
      <circle cx="540" cy="248" r="185" fill="#cfcfcf" opacity="0.72" />
      <ellipse cx="260" cy="640" rx="280" ry="180" fill="#2b2b2b" />
    `,
    midSvg: `
      <rect x="64" y="368" width="318" height="432" fill="#595959" opacity="0.55" />
    `,
    fgSvg: `
      <circle cx="540" cy="248" r="78" fill="#f5f5f5" fill-opacity="0.9" />
      <rect x="0" y="592" width="800" height="208" fill="#2b2b2b" />
      <rect x="86" y="392" width="246" height="408" fill="#0f0f0f" fill-opacity="0.92" />
      <rect x="136" y="446" width="196" height="196" fill="#cfcfcf" fill-opacity="0.78" stroke="#f5f5f5" stroke-width="2" />
      <line x1="540" y1="48" x2="540" y2="592" stroke="#949494" stroke-width="1" stroke-dasharray="4 6" opacity="0.5" />
    `,
  },
  {
    id: 'sk-11-11',
    code: '56',
    title: '三分律动',
    titleEn: 'Harmonic Thirds',
    aspectRatio: '1:1',
    motion: 'golden-ratio',
    width: 800,
    height: 800,
    defaultBlur: 34,
    backgroundColor: '#f5f5f5',
    description: '瑞士三分网格典范：左 0.382 垂柱统领空间，右区柔焦巨圆与悬空细条构建轻盈平衡。',
    tags: ['瑞士三分', '极简方图', '圆方咬合'],
    bgSvg: `
      <circle cx="554" cy="400" r="230" fill="#cfcfcf" />
      <rect x="-40" y="-40" width="340" height="880" fill="#949494" opacity="0.38" />
    `,
    midSvg: `
      <circle cx="554" cy="400" r="172" fill="#949494" opacity="0.55" />
    `,
    fgSvg: `
      <rect x="0" y="0" width="288" height="800" fill="#0f0f0f" />
      <rect x="56" y="274" width="176" height="252" fill="#f5f5f5" fill-opacity="0.9" />
      <circle cx="554" cy="400" r="130" fill="#2b2b2b" fill-opacity="0.88" />
      <rect x="348" y="384" width="396" height="32" fill="#f5f5f5" fill-opacity="0.88" />
      <line x1="288" y1="526" x2="800" y2="526" stroke="#0f0f0f" stroke-width="1.5" />
    `,
  },
  {
    id: 'sk-11-12',
    code: '57',
    title: '并行斜带',
    titleEn: 'Parallel Shear Bands',
    aspectRatio: '1:1',
    motion: 'diagonal-axis',
    width: 800,
    height: 800,
    defaultBlur: 32,
    backgroundColor: '#cfcfcf',
    description: '三条并行高对比斜带以等差宽度斜掠方画幅，半透方框与圆环穿插其间形成强动势。',
    tags: ['并行斜带', '高势能', '方图节奏'],
    bgSvg: `
      <circle cx="200" cy="200" r="230" fill="#f5f5f5" />
      <circle cx="620" cy="620" r="240" fill="#2b2b2b" opacity="0.72" />
    `,
    midSvg: `
      <polygon points="110,800 800,110 800,290 290,800" fill="#595959" opacity="0.55" />
    `,
    fgSvg: `
      <polygon points="0,420 420,0 486,0 0,486" fill="#0f0f0f" />
      <polygon points="0,570 570,0 684,0 0,684" fill="#2b2b2b" />
      <polygon points="154,800 800,154 800,320 320,800" fill="#0f0f0f" />
      <polygon points="246,356 444,158 518,232 320,430" fill="#f5f5f5" fill-opacity="0.88" />
      <circle cx="596" cy="596" r="82" fill="#f5f5f5" fill-opacity="0.84" stroke="#0f0f0f" stroke-width="3" />
    `,
  },
  {
    id: 'sk-11-13',
    code: '58',
    title: '棱镜斜阵',
    titleEn: 'Prism Matrix Axis',
    aspectRatio: '1:1',
    motion: 'diagonal-axis',
    width: 800,
    height: 800,
    defaultBlur: 30,
    backgroundColor: '#f5f5f5',
    description: '三枚不同明度平行四边形沿着 45 度主对角线依次展开，中央半透白菱点亮秩序。',
    tags: ['菱形阵列', '几何韵律', '对角方图'],
    bgSvg: `
      <ellipse cx="400" cy="400" rx="340" ry="170" transform="rotate(-45 400 400)" fill="#cfcfcf" />
      <circle cx="600" cy="600" r="180" fill="#949494" opacity="0.45" />
    `,
    midSvg: `
      <polygon points="180,560 560,180 650,270 270,650" fill="#949494" opacity="0.5" />
    `,
    fgSvg: `
      <polygon points="88,434 274,248 394,368 208,554" fill="#949494" fill-opacity="0.86" />
      <polygon points="264,296 458,102 586,230 392,424" fill="#0f0f0f" fill-opacity="0.92" />
      <polygon points="396,568 586,378 712,504 522,694" fill="#2b2b2b" fill-opacity="0.9" />
      <polygon points="348,348 452,348 452,452 348,452" transform="rotate(45 400 400)" fill="#f5f5f5" fill-opacity="0.88" />
      <line x1="64" y1="736" x2="736" y2="64" stroke="#0f0f0f" stroke-width="1.5" />
    `,
  },
  {
    id: 'sk-11-14',
    code: '59',
    title: '双帧错位',
    titleEn: 'Offset Twin Frames',
    aspectRatio: '1:1',
    motion: 'layered-collage',
    width: 800,
    height: 800,
    defaultBlur: 32,
    backgroundColor: '#f5f5f5',
    description: '左上深墨主框与右下破框亮白内框形成强反差对咬，叠加中央柔圆产生精致画廊感。',
    slotGuide:
      '左上深色方框与右下白边破框方窗分别放置两组对比视角的主题子图，框内圆形蒙版嵌套第三张特写细节。',
    tags: ['双框对咬', '现代画廊', '方图拼贴'],
    bgSvg: `
      <circle cx="280" cy="280" r="230" fill="#cfcfcf" />
      <circle cx="560" cy="560" r="220" fill="#949494" opacity="0.45" />
    `,
    midSvg: `
      <rect x="110" y="110" width="440" height="440" fill="#949494" opacity="0.5" />
    `,
    fgSvg: `
      <rect x="86" y="86" width="442" height="442" fill="#0f0f0f" fill-opacity="0.92" />
      <rect x="116" y="116" width="382" height="382" fill="#2b2b2b" />
      <circle cx="307" cy="288" r="96" fill="#cfcfcf" fill-opacity="0.76" />
      <rect x="334" y="334" width="380" height="380" fill="#f5f5f5" fill-opacity="0.9" stroke="#0f0f0f" stroke-width="2.5" />
      <rect x="372" y="372" width="304" height="304" fill="#0f0f0f" fill-opacity="0.88" />
      <circle cx="524" cy="524" r="76" fill="#f5f5f5" fill-opacity="0.82" />
    `,
  },
  {
    id: 'sk-11-15',
    code: '60',
    title: '斜框黑胶',
    titleEn: 'Tilted Sleeve & Disc',
    aspectRatio: '1:1',
    motion: 'layered-collage',
    width: 800,
    height: 800,
    defaultBlur: 34,
    backgroundColor: '#2b2b2b',
    description: '斜倾唱片封套探出半枚黑色圆盘，前景半透亮白卡片压轴，纯几何质感饱满。',
    slotGuide:
      '倾斜方框承载主题主视觉封套，右上探出的大圆盘做圆形蒙版副图或唱片纹理，右下悬浮横卡置入细节特写与克制英文排字。',
    tags: ['黑胶拼贴', '斜框圆盘', '专辑封套'],
    bgSvg: `
      <circle cx="460" cy="360" r="260" fill="#595959" opacity="0.65" />
      <circle cx="240" cy="540" r="220" fill="#0f0f0f" />
    `,
    midSvg: `
      <circle cx="520" cy="360" r="196" fill="#0f0f0f" opacity="0.7" />
    `,
    fgSvg: `
      <circle cx="514" cy="356" r="186" fill="#0f0f0f" stroke="#949494" stroke-width="2" />
      <circle cx="514" cy="356" r="56" fill="#cfcfcf" />
      <circle cx="514" cy="356" r="14" fill="#0f0f0f" />
      <g transform="rotate(-4 282 372)">
        <rect x="88" y="156" width="388" height="428" fill="#f5f5f5" fill-opacity="0.92" />
        <rect x="116" y="184" width="332" height="372" fill="#2b2b2b" />
      </g>
      <rect x="336" y="484" width="368" height="214" fill="#0f0f0f" fill-opacity="0.88" stroke="#f5f5f5" stroke-width="2" />
      <rect x="364" y="516" width="164" height="150" fill="#cfcfcf" fill-opacity="0.74" />
    `,
  },
]
