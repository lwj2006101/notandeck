import type { SkeletonTemplate } from '../types/skeleton'

/**
 * Extended Curated Notan Monochrome Skeletons (NO.29 - NO.60)
 * Balances every (AspectRatio x CompositionMotion) pair to 3 templates each (4 x 5 x 3 = 60).
 */
export const EXTENDED_SKELETONS: SkeletonTemplate[] = [
  // ==========================================================================
  // 16:9 Extended (+8 -> total 15)
  // ==========================================================================
  {
    id: 'sk-169-08',
    code: '29',
    title: '暗锋错切',
    titleEn: 'Obsidian Shear',
    aspectRatio: '16:9',
    motion: 'diagonal-slice',
    width: 960,
    height: 540,
    defaultBlur: 24,
    backgroundColor: '#0f0f0f',
    description: '暗场中两道错位亮灰斜锋交错劈开黑幕，中央亮窗悬停于暗调景深之上。',
    tags: ['暗调斜切', '机甲视觉', '游戏封面'],
    bgSvg: `
      <ellipse cx="470" cy="270" rx="340" ry="200" fill="#595959" opacity="0.55" />
      <circle cx="760" cy="140" r="180" fill="#2b2b2b" />
    `,
    midSvg: `
      <polygon points="120,-40 310,-40 60,580 -80,580" fill="#949494" opacity="0.55" />
      <polygon points="560,-40 840,-40 520,580 280,580" fill="#595959" opacity="0.65" />
    `,
    fgSvg: `
      <polygon points="360,0 525,0 245,540 80,540" fill="#f5f5f5" />
      <polygon points="480,0 596,0 316,540 200,540" fill="#2b2b2b" />
      <polygon points="620,118 872,118 824,394 572,394" fill="#0f0f0f" stroke="#cfcfcf" stroke-width="2" />
      <polygon points="658,154 832,154 798,342 624,342" fill="#cfcfcf" />
      <circle cx="728" cy="248" r="46" fill="#0f0f0f" />
      <line x1="72" y1="448" x2="888" y2="448" stroke="#949494" stroke-width="1.2" />
      <rect x="72" y="62" width="164" height="14" fill="#f5f5f5" />
      <rect x="72" y="88" width="96" height="6" fill="#949494" />
      <rect x="698" y="470" width="190" height="14" fill="#f5f5f5" />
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
    defaultBlur: 26,
    backgroundColor: '#f5f5f5',
    description: '高调画布两侧厚重黑幕向内挤压，中央形成椭圆呼吸透镜，适合产品居中特写。',
    tags: ['产品特写', '左右幕布', '中心高调'],
    bgSvg: `
      <ellipse cx="480" cy="270" rx="260" ry="220" fill="#cfcfcf" />
      <rect x="-40" y="-40" width="240" height="620" fill="#949494" opacity="0.55" />
      <rect x="760" y="-40" width="240" height="620" fill="#949494" opacity="0.55" />
    `,
    midSvg: `
      <rect x="148" y="48" width="664" height="444" fill="#f5f5f5" opacity="0.85" />
    `,
    fgSvg: `
      <rect x="0" y="0" width="152" height="540" fill="#0f0f0f" />
      <rect x="808" y="0" width="152" height="540" fill="#0f0f0f" />
      <circle cx="480" cy="270" r="168" fill="#2b2b2b" />
      <circle cx="480" cy="270" r="118" fill="#f5f5f5" />
      <rect x="434" y="138" width="92" height="264" fill="#0f0f0f" />
      <line x1="152" y1="270" x2="808" y2="270" stroke="#949494" stroke-width="1" />
      <line x1="480" y1="42" x2="480" y2="498" stroke="#949494" stroke-width="1" stroke-dasharray="4 6" />
      <rect x="40" y="46" width="72" height="10" fill="#f5f5f5" />
      <rect x="848" y="484" width="72" height="10" fill="#f5f5f5" />
      <rect x="210" y="466" width="144" height="12" fill="#0f0f0f" />
      <rect x="606" y="466" width="144" height="12" fill="#595959" />
    `,
  },
  {
    id: 'sk-169-10',
    code: '31',
    title: '星环圣坛',
    titleEn: 'Orbital Altar',
    aspectRatio: '16:9',
    motion: 'center-focus',
    width: 960,
    height: 540,
    defaultBlur: 32,
    backgroundColor: '#0f0f0f',
    description: '暗场巨型倾斜星环环绕高亮中央方碑，远景柔焦光带营造宏大太空叙事感。',
    tags: ['科幻横版', '对称神坛', '电影概念'],
    bgSvg: `
      <ellipse cx="480" cy="270" rx="400" ry="150" transform="rotate(-14 480 270)" fill="#949494" opacity="0.6" />
      <circle cx="480" cy="270" r="170" fill="#f5f5f5" opacity="0.82" />
    `,
    midSvg: `
      <ellipse cx="480" cy="270" rx="330" ry="92" transform="rotate(-14 480 270)" fill="none" stroke="#cfcfcf" stroke-width="18" opacity="0.65" />
    `,
    fgSvg: `
      <ellipse cx="480" cy="270" rx="305" ry="74" transform="rotate(-14 480 270)" fill="none" stroke="#f5f5f5" stroke-width="4" />
      <rect x="394" y="92" width="172" height="356" fill="#0f0f0f" stroke="#f5f5f5" stroke-width="2" />
      <rect x="424" y="122" width="112" height="176" fill="#f5f5f5" />
      <polygon points="480,152 518,266 442,266" fill="#0f0f0f" />
      <rect x="0" y="448" width="960" height="92" fill="#0f0f0f" />
      <line x1="60" y1="448" x2="900" y2="448" stroke="#949494" stroke-width="1.5" />
      <rect x="60" y="474" width="190" height="12" fill="#f5f5f5" />
      <rect x="770" y="474" width="130" height="12" fill="#595959" />
    `,
  },
  {
    id: 'sk-169-11',
    code: '32',
    title: '左锚长空',
    titleEn: 'Left Anchor Horizon',
    aspectRatio: '16:9',
    motion: 'golden-ratio',
    width: 960,
    height: 540,
    defaultBlur: 28,
    backgroundColor: '#f5f5f5',
    description: '0.382 左侧黄金锚点稳稳压住视觉，右侧阔大留白承接文字标题或远景天光。',
    tags: ['左锚留白', '横幅Banner', '建筑极简'],
    bgSvg: `
      <circle cx="366" cy="220" r="195" fill="#cfcfcf" />
      <ellipse cx="760" cy="460" rx="280" ry="120" fill="#949494" opacity="0.4" />
    `,
    midSvg: `
      <rect x="110" y="130" width="280" height="340" fill="#949494" opacity="0.5" />
      <rect x="0" y="392" width="960" height="148" fill="#cfcfcf" opacity="0.65" />
    `,
    fgSvg: `
      <rect x="136" y="96" width="230" height="378" fill="#0f0f0f" />
      <circle cx="251" cy="236" r="68" fill="#f5f5f5" />
      <rect x="64" y="294" width="128" height="180" fill="#2b2b2b" />
      <rect x="0" y="430" width="960" height="110" fill="#0f0f0f" />
      <line x1="366" y1="0" x2="366" y2="540" stroke="#949494" stroke-width="1" stroke-dasharray="4 6" />
      <rect x="468" y="156" width="320" height="24" fill="#0f0f0f" />
      <rect x="468" y="196" width="220" height="8" fill="#595959" />
      <rect x="468" y="216" width="264" height="8" fill="#949494" />
      <rect x="752" y="470" width="144" height="14" fill="#f5f5f5" />
    `,
  },
  {
    id: 'sk-169-12',
    code: '33',
    title: '叠浪黄金',
    titleEn: 'Golden Dune Wave',
    aspectRatio: '16:9',
    motion: 'golden-ratio',
    width: 960,
    height: 540,
    defaultBlur: 30,
    backgroundColor: '#cfcfcf',
    description: '柔焦沙丘弧浪自左向右舒展，右侧黄金交点悬置孤圆与锐利水平标尺，富有东方禅意。',
    tags: ['自然地貌', '弧线律动', '意境横版'],
    bgSvg: `
      <circle cx="620" cy="190" r="165" fill="#f5f5f5" />
      <path d="M -40 310 Q 320 210 1000 330 L 1000 580 L -40 580 Z" fill="#595959" opacity="0.65" />
    `,
    midSvg: `
      <path d="M -40 365 Q 380 280 1000 388 L 1000 580 L -40 580 Z" fill="#2b2b2b" opacity="0.72" />
    `,
    fgSvg: `
      <path d="M 0 436 Q 360 330 700 416 Q 850 452 960 404 L 960 540 L 0 540 Z" fill="#0f0f0f" />
      <circle cx="620" cy="190" r="78" fill="#f5f5f5" />
      <circle cx="620" cy="190" r="34" fill="#0f0f0f" />
      <line x1="620" y1="36" x2="620" y2="504" stroke="#f5f5f5" stroke-width="1" opacity="0.55" />
      <line x1="48" y1="190" x2="912" y2="190" stroke="#0f0f0f" stroke-width="1.2" opacity="0.45" />
      <rect x="64" y="64" width="168" height="16" fill="#0f0f0f" />
      <rect x="64" y="92" width="104" height="6" fill="#595959" />
      <rect x="64" y="482" width="210" height="12" fill="#f5f5f5" />
    `,
  },
  {
    id: 'sk-169-13',
    code: '34',
    title: '飞翼斜贯',
    titleEn: 'Swept Wing Axis',
    aspectRatio: '16:9',
    motion: 'diagonal-axis',
    width: 960,
    height: 540,
    defaultBlur: 22,
    backgroundColor: '#f5f5f5',
    description: '高调底面上一组由左下飞掠向右上角的速度羽翼块面，工业产品与运动海报首选骨架。',
    tags: ['工业速度', '汽车海报', '斜向飞掠'],
    bgSvg: `
      <ellipse cx="480" cy="270" rx="410" ry="120" transform="rotate(-18 480 270)" fill="#cfcfcf" />
      <circle cx="760" cy="130" r="150" fill="#949494" opacity="0.45" />
    `,
    midSvg: `
      <polygon points="80,460 720,120 790,190 150,530" fill="#949494" opacity="0.55" />
    `,
    fgSvg: `
      <polygon points="94,404 680,104 748,184 162,484" fill="#0f0f0f" />
      <polygon points="220,398 764,120 792,152 248,430" fill="#f5f5f5" />
      <polygon points="560,294 868,136 894,174 586,332" fill="#2b2b2b" />
      <polygon points="62,472 340,330 356,350 78,492" fill="#595959" />
      <line x1="40" y1="504" x2="920" y2="54" stroke="#0f0f0f" stroke-width="1.5" />
      <circle cx="716" cy="144" r="32" fill="none" stroke="#0f0f0f" stroke-width="2" />
      <rect x="64" y="60" width="184" height="18" fill="#0f0f0f" />
      <rect x="64" y="90" width="112" height="6" fill="#595959" />
      <rect x="712" y="468" width="184" height="14" fill="#0f0f0f" />
    `,
  },
  {
    id: 'sk-169-14',
    code: '35',
    title: '光影折廊',
    titleEn: 'Refracted Corridor',
    aspectRatio: '16:9',
    motion: 'diagonal-axis',
    width: 960,
    height: 540,
    defaultBlur: 28,
    backgroundColor: '#2b2b2b',
    description: '高侧窗斜射下的宽幅白光柱穿透暗室地面，三组阶梯柱影构建极强空间纵深。',
    tags: ['斜射光束', '室内光影', '情绪插画'],
    bgSvg: `
      <polygon points="-40,-40 340,-40 780,580 280,580" fill="#cfcfcf" opacity="0.68" />
      <ellipse cx="640" cy="460" rx="280" ry="110" fill="#f5f5f5" opacity="0.45" />
    `,
    midSvg: `
      <polygon points="0,0 240,0 640,540 330,540" fill="#f5f5f5" opacity="0.5" />
    `,
    fgSvg: `
      <polygon points="36,0 198,0 596,540 398,540" fill="#f5f5f5" />
      <rect x="0" y="0" width="120" height="540" fill="#0f0f0f" />
      <rect x="272" y="138" width="76" height="402" fill="#0f0f0f" />
      <rect x="456" y="232" width="68" height="308" fill="#2b2b2b" />
      <polygon points="560,540 880,190 960,190 960,540" fill="#0f0f0f" />
      <line x1="36" y1="0" x2="398" y2="540" stroke="#0f0f0f" stroke-width="2" />
      <line x1="198" y1="0" x2="596" y2="540" stroke="#0f0f0f" stroke-width="2" />
      <rect x="656" y="72" width="224" height="16" fill="#f5f5f5" />
      <rect x="656" y="100" width="134" height="6" fill="#949494" />
    `,
  },
  {
    id: 'sk-169-15',
    code: '36',
    title: '手札宽幅',
    titleEn: 'Widescreen Dossier',
    aspectRatio: '16:9',
    motion: 'layered-collage',
    width: 960,
    height: 540,
    defaultBlur: 22,
    backgroundColor: '#f5f5f5',
    description: '编辑部案头俯拍拼贴骨架：左大右小多卡面错位压叠，搭配细黑标线清晰划分主次信息区。',
    tags: ['编辑拼贴', 'B站封面', '多图展示'],
    bgSvg: `
      <circle cx="300" cy="280" r="220" fill="#cfcfcf" />
      <ellipse cx="740" cy="300" rx="220" ry="190" fill="#949494" opacity="0.45" />
    `,
    midSvg: `
      <rect x="92" y="88" width="380" height="360" fill="#949494" opacity="0.5" />
      <rect x="448" y="138" width="280" height="290" transform="rotate(-4 588 283)" fill="#595959" opacity="0.45" />
    `,
    fgSvg: `
      <rect x="76" y="72" width="388" height="366" fill="#0f0f0f" />
      <rect x="96" y="92" width="348" height="264" fill="#cfcfcf" />
      <circle cx="270" cy="224" r="76" fill="#2b2b2b" />
      <rect x="96" y="380" width="160" height="14" fill="#f5f5f5" />
      <g transform="rotate(-4 590 278)">
        <rect x="436" y="128" width="290" height="296" fill="#f5f5f5" stroke="#0f0f0f" stroke-width="2" />
        <rect x="454" y="146" width="254" height="202" fill="#2b2b2b" />
        <polygon points="454,348 580,214 708,348" fill="#f5f5f5" />
      </g>
      <rect x="698" y="64" width="196" height="148" fill="#0f0f0f" />
      <rect x="716" y="84" width="160" height="84" fill="#949494" />
      <rect x="704" y="424" width="190" height="54" fill="#0f0f0f" />
      <line x1="76" y1="478" x2="670" y2="478" stroke="#0f0f0f" stroke-width="1.5" />
    `,
  },

  // ==========================================================================
  // 3:4 Extended (+8 -> total 15)
  // ==========================================================================
  {
    id: 'sk-34-08',
    code: '37',
    title: '斜瀑破格',
    titleEn: 'Cascading Slash',
    aspectRatio: '3:4',
    motion: 'diagonal-slice',
    width: 600,
    height: 800,
    defaultBlur: 24,
    backgroundColor: '#cfcfcf',
    description: '从左上倾泻而下的黑灰双阶斜瀑击穿中央白框，造就极强杂志视觉张力。',
    tags: ['斜向破框', '杂志排版', '强对比'],
    bgSvg: `
      <circle cx="170" cy="210" r="210" fill="#f5f5f5" />
      <circle cx="460" cy="610" r="240" fill="#595959" opacity="0.65" />
    `,
    midSvg: `
      <polygon points="-40,140 640,560 640,720 -40,300" fill="#2b2b2b" opacity="0.5" />
    `,
    fgSvg: `
      <rect x="116" y="112" width="368" height="548" fill="#f5f5f5" stroke="#0f0f0f" stroke-width="2" />
      <polygon points="0,164 600,562 600,676 0,278" fill="#0f0f0f" />
      <polygon points="0,92 600,490 600,526 0,128" fill="#595959" />
      <circle cx="300" cy="368" r="78" fill="#f5f5f5" stroke="#0f0f0f" stroke-width="3" />
      <circle cx="300" cy="368" r="28" fill="#0f0f0f" />
      <rect x="52" y="48" width="184" height="18" fill="#0f0f0f" />
      <rect x="358" y="706" width="190" height="22" fill="#0f0f0f" />
      <rect x="52" y="712" width="110" height="8" fill="#595959" />
    `,
  },
  {
    id: 'sk-34-09',
    code: '38',
    title: '静物龛窗',
    titleEn: 'Still-Life Niche',
    aspectRatio: '3:4',
    motion: 'center-focus',
    width: 600,
    height: 800,
    defaultBlur: 26,
    backgroundColor: '#f5f5f5',
    description: '高调建筑墙龛居中呈现：柔焦光影内壁包裹石台静物剪影，香水、美妆、陶瓷海报首选。',
    tags: ['静物香水', '建筑拱龛', '小红书质感'],
    bgSvg: `
      <ellipse cx="300" cy="340" rx="220" ry="270" fill="#cfcfcf" />
      <circle cx="340" cy="240" r="130" fill="#f5f5f5" />
    `,
    midSvg: `
      <path d="M 142 620 L 142 256 C 142 152 458 152 458 256 L 458 620 Z" fill="#949494" opacity="0.55" />
    `,
    fgSvg: `
      <path d="M 164 600 L 164 268 C 164 184 436 184 436 268 L 436 600 Z" fill="#cfcfcf" stroke="#0f0f0f" stroke-width="2" />
      <rect x="242" y="330" width="116" height="176" fill="#0f0f0f" />
      <rect x="274" y="276" width="52" height="54" fill="#2b2b2b" />
      <rect x="112" y="506" width="376" height="94" fill="#0f0f0f" />
      <rect x="164" y="506" width="272" height="14" fill="#f5f5f5" />
      <rect x="190" y="646" width="220" height="20" fill="#0f0f0f" />
      <rect x="234" y="680" width="132" height="7" fill="#595959" />
      <line x1="300" y1="54" x2="300" y2="160" stroke="#0f0f0f" stroke-width="1.2" />
    `,
  },
  {
    id: 'sk-34-10',
    code: '39',
    title: '十字焦心',
    titleEn: 'Crosshair Totem',
    aspectRatio: '3:4',
    motion: 'center-focus',
    width: 600,
    height: 800,
    defaultBlur: 28,
    backgroundColor: '#2b2b2b',
    description: '苏黎世展览海报风：十字交叉巨型构图柱将视觉牢牢锁于几何中枢，正负空间极致克制。',
    tags: ['瑞士海报', '十字构图', '展览视觉'],
    bgSvg: `
      <circle cx="300" cy="390" r="240" fill="#f5f5f5" opacity="0.65" />
      <circle cx="300" cy="390" r="130" fill="#cfcfcf" />
    `,
    midSvg: `
      <rect x="218" y="76" width="164" height="632" fill="#0f0f0f" opacity="0.55" />
    `,
    fgSvg: `
      <rect x="244" y="96" width="112" height="584" fill="#0f0f0f" />
      <rect x="64" y="338" width="472" height="104" fill="#f5f5f5" />
      <rect x="244" y="338" width="112" height="104" fill="#0f0f0f" />
      <circle cx="300" cy="390" r="36" fill="#f5f5f5" />
      <line x1="48" y1="390" x2="552" y2="390" stroke="#949494" stroke-width="1" />
      <rect x="48" y="48" width="132" height="14" fill="#f5f5f5" />
      <rect x="420" y="48" width="132" height="14" fill="#949494" />
      <rect x="48" y="726" width="224" height="16" fill="#f5f5f5" />
      <rect x="444" y="726" width="108" height="16" fill="#595959" />
    `,
  },
  {
    id: 'sk-34-11',
    code: '40',
    title: '云岫留白',
    titleEn: 'Mist & Cliff Void',
    aspectRatio: '3:4',
    motion: 'golden-ratio',
    width: 600,
    height: 800,
    defaultBlur: 32,
    backgroundColor: '#f5f5f5',
    description: '上 0.618 云海留白与下 0.382 重墨山岩形成宋画式竖幅山水构图，气质清冷雅致。',
    tags: ['新中式', '留白意境', '国风海报'],
    bgSvg: `
      <circle cx="195" cy="230" r="145" fill="#cfcfcf" />
      <ellipse cx="300" cy="490" rx="340" ry="120" fill="#949494" opacity="0.55" />
    `,
    midSvg: `
      <path d="M -20 510 Q 190 430 410 495 Q 520 530 620 470 L 620 820 L -20 820 Z" fill="#595959" opacity="0.65" />
    `,
    fgSvg: `
      <path d="M 0 580 L 188 494 L 318 548 L 478 462 L 600 518 L 600 800 L 0 800 Z" fill="#0f0f0f" />
      <circle cx="195" cy="212" r="46" fill="#0f0f0f" />
      <line x1="0" y1="494" x2="600" y2="494" stroke="#0f0f0f" stroke-width="1" stroke-dasharray="4 6" opacity="0.45" />
      <rect x="478" y="74" width="18" height="196" fill="#0f0f0f" />
      <rect x="448" y="74" width="8" height="128" fill="#595959" />
      <rect x="52" y="724" width="196" height="14" fill="#f5f5f5" />
      <rect x="52" y="750" width="112" height="6" fill="#949494" />
    `,
  },
  {
    id: 'sk-34-12',
    code: '41',
    title: '旋螺金点',
    titleEn: 'Spiral Focal Hook',
    aspectRatio: '3:4',
    motion: 'golden-ratio',
    width: 600,
    height: 800,
    defaultBlur: 24,
    backgroundColor: '#f5f5f5',
    description: '黄金矩形嵌套弧线引导视线向右下 0.618 焦眼盘旋收敛，兼具结构秩序与灵动曲线。',
    tags: ['黄金螺旋', '曲线引导', '设计书封'],
    bgSvg: `
      <circle cx="372" cy="494" r="200" fill="#cfcfcf" />
      <circle cx="160" cy="200" r="160" fill="#949494" opacity="0.45" />
    `,
    midSvg: `
      <rect x="0" y="0" width="600" height="494" fill="#f5f5f5" opacity="0.65" />
    `,
    fgSvg: `
      <rect x="0" y="494" width="372" height="306" fill="#0f0f0f" />
      <path d="M 0 494 A 494 494 0 0 1 494 0 L 600 0 L 600 494 Z" fill="#2b2b2b" />
      <circle cx="372" cy="494" r="144" fill="#f5f5f5" stroke="#0f0f0f" stroke-width="2" />
      <circle cx="372" cy="494" r="74" fill="#0f0f0f" />
      <circle cx="372" cy="494" r="22" fill="#f5f5f5" />
      <line x1="372" y1="0" x2="372" y2="800" stroke="#949494" stroke-width="1" />
      <line x1="0" y1="494" x2="600" y2="494" stroke="#949494" stroke-width="1" />
      <rect x="44" y="54" width="154" height="18" fill="#0f0f0f" />
      <rect x="44" y="84" width="94" height="7" fill="#595959" />
      <rect x="44" y="728" width="176" height="14" fill="#f5f5f5" />
    `,
  },
  {
    id: 'sk-34-13',
    code: '42',
    title: '斜光幕影',
    titleEn: 'Skylight Shaft',
    aspectRatio: '3:4',
    motion: 'diagonal-axis',
    width: 600,
    height: 800,
    defaultBlur: 28,
    backgroundColor: '#0f0f0f',
    description: '天窗斜光从右上倾泻至左下深地台，前景人物剪影位置被光柱边缘精准切割提亮。',
    tags: ['戏剧舞台', '丁达尔光', '人物海报'],
    bgSvg: `
      <polygon points="320,-40 660,-40 240,840 -100,840" fill="#cfcfcf" opacity="0.65" />
      <circle cx="290" cy="440" r="180" fill="#f5f5f5" opacity="0.45" />
    `,
    midSvg: `
      <polygon points="368,0 600,0 248,800 28,800" fill="#f5f5f5" opacity="0.5" />
    `,
    fgSvg: `
      <polygon points="396,0 564,0 218,800 54,800" fill="#f5f5f5" />
      <path d="M 218 800 L 244 416 C 244 352 356 352 356 416 L 382 800 Z" fill="#0f0f0f" />
      <circle cx="300" cy="306" r="44" fill="#0f0f0f" />
      <rect x="0" y="676" width="600" height="124" fill="#0f0f0f" />
      <line x1="396" y1="0" x2="54" y2="800" stroke="#0f0f0f" stroke-width="2" />
      <rect x="48" y="54" width="160" height="16" fill="#f5f5f5" />
      <rect x="48" y="724" width="224" height="16" fill="#f5f5f5" />
      <rect x="430" y="724" width="122" height="16" fill="#595959" />
    `,
  },
  {
    id: 'sk-34-14',
    code: '43',
    title: '风筝动势',
    titleEn: 'Kite Ascent',
    aspectRatio: '3:4',
    motion: 'diagonal-axis',
    width: 600,
    height: 800,
    defaultBlur: 22,
    backgroundColor: '#f5f5f5',
    description: '由左下向右上攀升的三枚倾斜菱块与长引线形成轻盈升腾势能，适合潮牌与生活方式封面。',
    tags: ['轻盈动势', '潮流排版', '斜向攀升'],
    bgSvg: `
      <circle cx="430" cy="210" r="200" fill="#cfcfcf" />
      <circle cx="150" cy="610" r="190" fill="#949494" opacity="0.45" />
    `,
    midSvg: `
      <polygon points="74,640 460,120 536,190 150,710" fill="#cfcfcf" opacity="0.7" />
    `,
    fgSvg: `
      <polygon points="366,94 522,190 424,352 268,256" fill="#0f0f0f" />
      <polygon points="212,306 378,408 274,578 108,476" fill="#2b2b2b" />
      <polygon points="296,358 378,408 326,494 244,444" fill="#f5f5f5" />
      <polygon points="88,538 206,610 136,724 18,652" fill="#595959" />
      <line x1="48" y1="742" x2="546" y2="66" stroke="#0f0f0f" stroke-width="1.8" />
      <circle cx="426" cy="222" r="34" fill="#f5f5f5" />
      <rect x="48" y="54" width="160" height="16" fill="#0f0f0f" />
      <rect x="358" y="722" width="194" height="18" fill="#0f0f0f" />
    `,
  },
  {
    id: 'sk-34-15',
    code: '44',
    title: '画册折页',
    titleEn: 'Editorial Folio',
    aspectRatio: '3:4',
    motion: 'layered-collage',
    width: 600,
    height: 800,
    defaultBlur: 22,
    backgroundColor: '#f5f5f5',
    description: '小红书高点击拼贴风：居中主图卡片配右上小标签图与左下重黑注释卡，信息层级一目了然。',
    tags: ['小红书爆款', 'Lookbook', '信息拼贴'],
    bgSvg: `
      <circle cx="290" cy="370" r="240" fill="#cfcfcf" />
      <rect x="320" y="70" width="240" height="240" fill="#949494" opacity="0.45" />
    `,
    midSvg: `
      <rect x="74" y="136" width="386" height="474" fill="#949494" opacity="0.5" />
    `,
    fgSvg: `
      <rect x="56" y="118" width="382" height="470" fill="#2b2b2b" />
      <rect x="78" y="140" width="338" height="364" fill="#cfcfcf" />
      <circle cx="247" cy="306" r="88" fill="#0f0f0f" />
      <rect x="332" y="72" width="212" height="244" fill="#f5f5f5" stroke="#0f0f0f" stroke-width="2" />
      <rect x="348" y="88" width="180" height="172" fill="#0f0f0f" />
      <polygon points="348,260 438,144 528,260" fill="#949494" />
      <rect x="132" y="532" width="372" height="162" fill="#0f0f0f" />
      <rect x="158" y="560" width="218" height="16" fill="#f5f5f5" />
      <rect x="158" y="592" width="296" height="6" fill="#949494" />
      <rect x="158" y="610" width="240" height="6" fill="#595959" />
      <rect x="56" y="54" width="188" height="20" fill="#0f0f0f" />
      <line x1="56" y1="744" x2="544" y2="744" stroke="#0f0f0f" stroke-width="1.5" />
    `,
  },

  // ==========================================================================
  // 9:16 Extended (+8 -> total 15)
  // ==========================================================================
  {
    id: 'sk-916-08',
    code: '45',
    title: '双刃穿行',
    titleEn: 'Twin Blade Traverse',
    aspectRatio: '9:16',
    motion: 'diagonal-slice',
    width: 540,
    height: 960,
    defaultBlur: 24,
    backgroundColor: '#f5f5f5',
    description: '高调纸面上两道反方向斜锋在黄金高度相交成 X 形节点，锋芒毕露的潮酷竖海报骨架。',
    tags: ['交叉张力', '先锋海报', '手机锁屏'],
    bgSvg: `
      <circle cx="270" cy="400" r="240" fill="#cfcfcf" />
      <ellipse cx="270" cy="780" rx="280" ry="180" fill="#949494" opacity="0.45" />
    `,
    midSvg: `
      <polygon points="-40,160 580,580 580,710 -40,290" fill="#949494" opacity="0.55" />
    `,
    fgSvg: `
      <polygon points="0,588 540,144 540,264 0,708" fill="#0f0f0f" />
      <polygon points="0,206 540,624 540,702 0,284" fill="#2b2b2b" />
      <circle cx="268" cy="436" r="78" fill="#f5f5f5" stroke="#0f0f0f" stroke-width="3" />
      <circle cx="268" cy="436" r="30" fill="#0f0f0f" />
      <rect x="44" y="56" width="186" height="22" fill="#0f0f0f" />
      <rect x="44" y="92" width="114" height="7" fill="#595959" />
      <rect x="276" y="846" width="220" height="24" fill="#0f0f0f" />
      <line x1="44" y1="858" x2="254" y2="858" stroke="#0f0f0f" stroke-width="1.5" />
    `,
  },
  {
    id: 'sk-916-09',
    code: '46',
    title: '折幕斜切',
    titleEn: 'Folded Curtain Slash',
    aspectRatio: '9:16',
    motion: 'diagonal-slice',
    width: 540,
    height: 960,
    defaultBlur: 26,
    backgroundColor: '#2b2b2b',
    description: '深焦暗幕竖幅被中腰一道大尺度白灰折带斜向切分，上下形成强戏剧明暗对比。',
    tags: ['剧场幕布', '腰线斜切', '时尚大片'],
    bgSvg: `
      <circle cx="270" cy="300" r="220" fill="#0f0f0f" />
      <ellipse cx="270" cy="700" rx="260" ry="240" fill="#595959" opacity="0.65" />
    `,
    midSvg: `
      <polygon points="0,330 540,190 540,560 0,700" fill="#949494" opacity="0.55" />
    `,
    fgSvg: `
      <polygon points="0,368 540,224 540,520 0,664" fill="#f5f5f5" />
      <polygon points="154,284 378,224 378,742 154,802" fill="#0f0f0f" />
      <circle cx="266" cy="462" r="68" fill="#f5f5f5" />
      <rect x="46" y="64" width="176" height="20" fill="#f5f5f5" />
      <rect x="46" y="96" width="108" height="7" fill="#949494" />
      <rect x="46" y="866" width="448" height="16" fill="#cfcfcf" />
      <rect x="46" y="894" width="210" height="7" fill="#949494" />
    `,
  },
  {
    id: 'sk-916-10',
    code: '47',
    title: '圣光穹拱',
    titleEn: 'Cathedral Spire',
    aspectRatio: '9:16',
    motion: 'center-focus',
    width: 540,
    height: 960,
    defaultBlur: 32,
    backgroundColor: '#0f0f0f',
    description: '高耸哥特对称拱门直冲天顶，强柔焦圣光在拱顶汇聚，底部居中剪影凸显神圣仪式感。',
    tags: ['建筑穹顶', '圣光对称', '奇幻KV'],
    bgSvg: `
      <ellipse cx="270" cy="360" rx="220" ry="300" fill="#cfcfcf" opacity="0.72" />
      <circle cx="270" cy="270" r="140" fill="#f5f5f5" opacity="0.9" />
    `,
    midSvg: `
      <path d="M 88 810 L 88 300 C 88 124 452 124 452 300 L 452 810 Z" fill="#595959" opacity="0.55" />
    `,
    fgSvg: `
      <path d="M 0 0 L 540 0 L 540 960 L 0 960 Z M 126 786 L 126 312 C 126 164 414 164 414 312 L 414 786 Z" fill="#0f0f0f" fill-rule="evenodd" />
      <path d="M 156 786 L 156 322 C 156 206 384 206 384 322 L 384 786 Z" fill="#f5f5f5" />
      <polygon points="270,382 326,786 214,786" fill="#0f0f0f" />
      <circle cx="270" cy="296" r="44" fill="#0f0f0f" />
      <circle cx="270" cy="296" r="18" fill="#f5f5f5" />
      <line x1="270" y1="48" x2="270" y2="912" stroke="#949494" stroke-width="1" stroke-dasharray="4 6" opacity="0.6" />
      <rect x="136" y="844" width="268" height="22" fill="#f5f5f5" />
      <rect x="194" y="878" width="152" height="7" fill="#949494" />
    `,
  },
  {
    id: 'sk-916-11',
    code: '48',
    title: '孤岛长夜',
    titleEn: 'Nocturne Island',
    aspectRatio: '9:16',
    motion: 'golden-ratio',
    width: 540,
    height: 960,
    defaultBlur: 30,
    backgroundColor: '#0f0f0f',
    description: '上 0.618 夜空留白与微光冷月，下方左侧孤岛剪影及水中倒影形成静谧孤独叙事感。',
    tags: ['夜色情绪', '孤岛壁纸', '暗调留白'],
    bgSvg: `
      <circle cx="348" cy="264" r="145" fill="#949494" opacity="0.65" />
      <ellipse cx="270" cy="610" rx="300" ry="90" fill="#595959" opacity="0.55" />
    `,
    midSvg: `
      <rect x="0" y="592" width="540" height="368" fill="#2b2b2b" opacity="0.7" />
    `,
    fgSvg: `
      <circle cx="348" cy="264" r="56" fill="#f5f5f5" />
      <rect x="0" y="596" width="540" height="364" fill="#2b2b2b" />
      <polygon points="0,596 94,488 214,458 296,596" fill="#0f0f0f" />
      <rect x="138" y="388" width="26" height="84" fill="#0f0f0f" />
      <rect x="342" y="618" width="14" height="190" fill="#cfcfcf" opacity="0.8" />
      <line x1="0" y1="596" x2="540" y2="596" stroke="#cfcfcf" stroke-width="1.5" />
      <rect x="46" y="64" width="166" height="16" fill="#f5f5f5" />
      <rect x="46" y="92" width="96" height="6" fill="#949494" />
      <rect x="46" y="868" width="214" height="18" fill="#f5f5f5" />
    `,
  },
  {
    id: 'sk-916-12',
    code: '49',
    title: '悬崖金律',
    titleEn: 'Vertical Cantilever',
    aspectRatio: '9:16',
    motion: 'golden-ratio',
    width: 540,
    height: 960,
    defaultBlur: 28,
    backgroundColor: '#f5f5f5',
    description: '高调画布左侧 0.382 垂直悬崖探出硬朗悬挑平台，右侧大片云雾虚空烘托惊险纵深。',
    tags: ['悬崖构图', '高调极简', '奇幻场景'],
    bgSvg: `
      <circle cx="378" cy="360" r="180" fill="#cfcfcf" />
      <ellipse cx="320" cy="760" rx="280" ry="200" fill="#949494" opacity="0.55" />
    `,
    midSvg: `
      <rect x="-20" y="180" width="270" height="800" fill="#949494" opacity="0.45" />
    `,
    fgSvg: `
      <path d="M 0 198 L 326 198 L 326 276 L 204 276 L 204 960 L 0 960 Z" fill="#0f0f0f" />
      <rect x="270" y="128" width="38" height="70" fill="#2b2b2b" />
      <circle cx="388" cy="378" r="58" fill="#0f0f0f" />
      <line x1="0" y1="366" x2="540" y2="366" stroke="#0f0f0f" stroke-width="1" stroke-dasharray="4 6" opacity="0.45" />
      <line x1="204" y1="48" x2="204" y2="912" stroke="#949494" stroke-width="1" opacity="0.5" />
      <rect x="336" y="56" width="160" height="18" fill="#0f0f0f" />
      <rect x="380" y="86" width="116" height="6" fill="#595959" />
      <rect x="260" y="868" width="236" height="22" fill="#0f0f0f" />
    `,
  },
  {
    id: 'sk-916-13',
    code: '50',
    title: '斜阶登顶',
    titleEn: 'Ascending Stair Axis',
    aspectRatio: '9:16',
    motion: 'diagonal-axis',
    width: 540,
    height: 960,
    defaultBlur: 24,
    backgroundColor: '#cfcfcf',
    description: '四级深黑灰梯块沿左下至右上主对角线层层拔高，末端高光圆盘点睛收尾。',
    tags: ['阶梯攀升', '成长叙事', '竖版KV'],
    bgSvg: `
      <circle cx="400" cy="180" r="185" fill="#f5f5f5" />
      <ellipse cx="140" cy="780" rx="240" ry="220" fill="#2b2b2b" opacity="0.7" />
    `,
    midSvg: `
      <polygon points="-20,860 540,140 580,220 40,940" fill="#949494" opacity="0.55" />
    `,
    fgSvg: `
      <rect x="0" y="706" width="190" height="254" fill="#0f0f0f" />
      <rect x="118" y="544" width="196" height="218" fill="#2b2b2b" />
      <rect x="240" y="384" width="198" height="196" fill="#595959" />
      <rect x="356" y="218" width="184" height="198" fill="#f5f5f5" stroke="#0f0f0f" stroke-width="2" />
      <circle cx="448" cy="148" r="50" fill="#0f0f0f" />
      <line x1="20" y1="884" x2="520" y2="112" stroke="#f5f5f5" stroke-width="1.6" />
      <rect x="44" y="64" width="176" height="20" fill="#0f0f0f" />
      <rect x="44" y="96" width="106" height="7" fill="#595959" />
      <rect x="242" y="868" width="254" height="22" fill="#0f0f0f" />
    `,
  },
  {
    id: 'sk-916-14',
    code: '51',
    title: '逆光飞瀑',
    titleEn: 'Backlit Diagonal Veil',
    aspectRatio: '9:16',
    motion: 'diagonal-axis',
    width: 540,
    height: 960,
    defaultBlur: 32,
    backgroundColor: '#0f0f0f',
    description: '大幅柔焦斜向逆光雾带贯穿竖画幅，前景极锐黑色菱形与细长亮条形成虚实极反差。',
    tags: ['逆光景深', '动漫电影', '虚实反差'],
    bgSvg: `
      <ellipse cx="270" cy="480" rx="140" ry="440" transform="rotate(24 270 480)" fill="#f5f5f5" opacity="0.72" />
      <circle cx="190" cy="240" r="140" fill="#cfcfcf" opacity="0.6" />
    `,
    midSvg: `
      <polygon points="340,-40 500,-40 180,1000 20,1000" fill="#cfcfcf" opacity="0.45" />
    `,
    fgSvg: `
      <polygon points="396,0 444,0 128,960 80,960" fill="#f5f5f5" />
      <polygon points="270,290 426,486 270,682 114,486" fill="#0f0f0f" stroke="#f5f5f5" stroke-width="2" />
      <polygon points="270,352 368,486 270,620 172,486" fill="#2b2b2b" />
      <circle cx="270" cy="486" r="34" fill="#f5f5f5" />
      <line x1="480" y1="40" x2="60" y2="920" stroke="#949494" stroke-width="1.2" />
      <rect x="44" y="60" width="166" height="18" fill="#f5f5f5" />
      <rect x="314" y="868" width="182" height="18" fill="#f5f5f5" />
    `,
  },
  {
    id: 'sk-916-15',
    code: '52',
    title: '竖版胶卷',
    titleEn: 'Vertical Contact Reel',
    aspectRatio: '9:16',
    motion: 'layered-collage',
    width: 540,
    height: 960,
    defaultBlur: 22,
    backgroundColor: '#2b2b2b',
    description: '左侧暗黑齿孔胶片轨搭配右侧三组交错叠压的画框，复刻暗房印相与 Vlog 竖版封面。',
    tags: ['胶片暗房', 'Vlog封面', '竖版拼贴'],
    bgSvg: `
      <circle cx="320" cy="360" r="220" fill="#595959" />
      <circle cx="220" cy="720" r="210" fill="#0f0f0f" />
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
      <rect x="116" y="114" width="368" height="320" fill="#f5f5f5" />
      <rect x="136" y="134" width="328" height="248" fill="#595959" />
      <circle cx="300" cy="258" r="68" fill="#cfcfcf" />
      <rect x="148" y="400" width="352" height="332" fill="#0f0f0f" stroke="#cfcfcf" stroke-width="1.5" />
      <rect x="168" y="420" width="312" height="248" fill="#f5f5f5" />
      <polygon points="168,668 324,492 480,668" fill="#0f0f0f" />
      <rect x="122" y="778" width="362" height="106" fill="#cfcfcf" />
      <rect x="148" y="806" width="194" height="16" fill="#0f0f0f" />
      <rect x="148" y="836" width="132" height="7" fill="#595959" />
    `,
  },

  // ==========================================================================
  // 1:1 Extended (+8 -> total 15)
  // ==========================================================================
  {
    id: 'sk-11-08',
    code: '53',
    title: '楔形弦月',
    titleEn: 'Wedge & Crescent',
    aspectRatio: '1:1',
    motion: 'diagonal-slice',
    width: 800,
    height: 800,
    defaultBlur: 26,
    backgroundColor: '#0f0f0f',
    description: '暗场中纯白同心圆环被右上倾角黑楔精准斜切，几何纯粹度与强光影冲突并存。',
    tags: ['暗调圆环', '斜楔切割', '方图LOGO'],
    bgSvg: `
      <circle cx="400" cy="400" r="280" fill="#949494" opacity="0.55" />
      <circle cx="360" cy="440" r="180" fill="#f5f5f5" opacity="0.45" />
    `,
    midSvg: `
      <circle cx="400" cy="400" r="236" fill="none" stroke="#cfcfcf" stroke-width="34" opacity="0.5" />
    `,
    fgSvg: `
      <circle cx="400" cy="400" r="218" fill="none" stroke="#f5f5f5" stroke-width="44" />
      <polygon points="440,0 800,0 800,490 120,800 0,800 0,680" fill="#0f0f0f" opacity="0.92" />
      <polygon points="0,636 636,0 712,0 0,712" fill="#f5f5f5" />
      <circle cx="310" cy="310" r="56" fill="#cfcfcf" />
      <rect x="58" y="58" width="154" height="16" fill="#f5f5f5" />
      <rect x="562" y="718" width="180" height="18" fill="#f5f5f5" />
    `,
  },
  {
    id: 'sk-11-09',
    code: '54',
    title: '十字光阱',
    titleEn: 'Cruciform Well',
    aspectRatio: '1:1',
    motion: 'center-focus',
    width: 800,
    height: 800,
    defaultBlur: 28,
    backgroundColor: '#f5f5f5',
    description: '四象限柔焦灰墙围合中央旋转菱窗与正交黑柱，中心焦点极度聚拢稳固。',
    tags: ['中心光阱', '建筑天窗', '专辑单曲'],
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
      <rect x="216" y="216" width="368" height="368" fill="#0f0f0f" />
      <rect x="278" y="278" width="244" height="244" transform="rotate(45 400 400)" fill="#f5f5f5" />
      <rect x="336" y="336" width="128" height="128" fill="#0f0f0f" />
      <line x1="400" y1="48" x2="400" y2="752" stroke="#0f0f0f" stroke-width="1.5" />
      <line x1="48" y1="400" x2="752" y2="400" stroke="#0f0f0f" stroke-width="1.5" />
      <rect x="56" y="56" width="144" height="14" fill="#0f0f0f" />
      <rect x="600" y="730" width="144" height="14" fill="#0f0f0f" />
    `,
  },
  {
    id: 'sk-11-10',
    code: '55',
    title: '金隅悬月',
    titleEn: 'Golden Corner Moon',
    aspectRatio: '1:1',
    motion: 'golden-ratio',
    width: 800,
    height: 800,
    defaultBlur: 30,
    backgroundColor: '#0f0f0f',
    description: '暗夜右上黄金点悬置柔焦满月，左下厚重黑台与竖碑稳稳锚定重心。',
    tags: ['暗夜满月', '非对称方图', '黑胶氛围'],
    bgSvg: `
      <circle cx="540" cy="248" r="176" fill="#cfcfcf" opacity="0.72" />
      <ellipse cx="260" cy="640" rx="280" ry="180" fill="#2b2b2b" />
    `,
    midSvg: `
      <rect x="64" y="368" width="318" height="432" fill="#595959" opacity="0.55" />
    `,
    fgSvg: `
      <circle cx="540" cy="248" r="76" fill="#f5f5f5" />
      <rect x="0" y="592" width="800" height="208" fill="#2b2b2b" />
      <rect x="86" y="392" width="246" height="408" fill="#0f0f0f" />
      <rect x="136" y="446" width="146" height="146" fill="#cfcfcf" />
      <line x1="540" y1="48" x2="540" y2="592" stroke="#949494" stroke-width="1" stroke-dasharray="4 6" opacity="0.5" />
      <rect x="64" y="64" width="154" height="16" fill="#f5f5f5" />
      <rect x="540" y="706" width="196" height="16" fill="#f5f5f5" />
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
    defaultBlur: 26,
    backgroundColor: '#f5f5f5',
    description: '瑞士三分网格典范：左 0.382 垂柱统领空间，右区柔焦巨圆与悬空细条构建轻盈平衡。',
    tags: ['瑞士三分', '极简方图', '设计作品集'],
    bgSvg: `
      <circle cx="554" cy="400" r="224" fill="#cfcfcf" />
      <rect x="-40" y="-40" width="340" height="880" fill="#949494" opacity="0.38" />
    `,
    midSvg: `
      <circle cx="554" cy="400" r="168" fill="#949494" opacity="0.55" />
    `,
    fgSvg: `
      <rect x="0" y="0" width="288" height="800" fill="#0f0f0f" />
      <rect x="56" y="274" width="176" height="252" fill="#f5f5f5" />
      <circle cx="554" cy="400" r="126" fill="#2b2b2b" />
      <rect x="348" y="388" width="396" height="24" fill="#f5f5f5" />
      <line x1="288" y1="526" x2="800" y2="526" stroke="#0f0f0f" stroke-width="1.5" />
      <rect x="56" y="64" width="144" height="14" fill="#f5f5f5" />
      <rect x="548" y="718" width="196" height="16" fill="#0f0f0f" />
    `,
  },
  {
    id: 'sk-11-12',
    code: '57',
    title: '对角风暴',
    titleEn: 'Diagonal Shear Square',
    aspectRatio: '1:1',
    motion: 'diagonal-axis',
    width: 800,
    height: 800,
    defaultBlur: 24,
    backgroundColor: '#cfcfcf',
    description: '三条并行高对比斜带以等差宽度斜掠方画幅，左上亮区与右下暗区形成强势能差。',
    tags: ['并行对角', '电子舞曲', '高势能'],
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
      <polygon points="246,356 444,158 518,232 320,430" fill="#f5f5f5" />
      <circle cx="596" cy="596" r="78" fill="#f5f5f5" />
      <rect x="56" y="56" width="156" height="16" fill="#0f0f0f" />
      <rect x="564" y="718" width="180" height="18" fill="#0f0f0f" />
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
    defaultBlur: 22,
    backgroundColor: '#f5f5f5',
    description: '三枚不同明度平行四边形沿着 45 度主对角线依次展开，极具秩序感的现代几何韵律。',
    tags: ['菱形阵列', '几何韵律', '平面构成'],
    bgSvg: `
      <ellipse cx="400" cy="400" rx="340" ry="160" transform="rotate(-45 400 400)" fill="#cfcfcf" />
      <circle cx="600" cy="600" r="170" fill="#949494" opacity="0.45" />
    `,
    midSvg: `
      <polygon points="180,560 560,180 650,270 270,650" fill="#949494" opacity="0.5" />
    `,
    fgSvg: `
      <polygon points="88,434 274,248 394,368 208,554" fill="#949494" />
      <polygon points="264,296 458,102 586,230 392,424" fill="#0f0f0f" />
      <polygon points="396,568 586,378 712,504 522,694" fill="#2b2b2b" />
      <polygon points="348,348 452,348 452,452 348,452" transform="rotate(45 400 400)" fill="#f5f5f5" />
      <line x1="64" y1="736" x2="736" y2="64" stroke="#0f0f0f" stroke-width="1.5" />
      <rect x="64" y="64" width="160" height="16" fill="#0f0f0f" />
      <rect x="576" y="718" width="160" height="16" fill="#0f0f0f" />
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
    defaultBlur: 24,
    backgroundColor: '#f5f5f5',
    description: '左上深墨主框与右下破框亮白内框形成强反差对咬，简洁却极富现代画廊质感。',
    tags: ['双框对咬', '现代画廊', '方图模板'],
    bgSvg: `
      <circle cx="280" cy="280" r="220" fill="#cfcfcf" />
      <circle cx="560" cy="560" r="210" fill="#949494" opacity="0.45" />
    `,
    midSvg: `
      <rect x="110" y="110" width="440" height="440" fill="#949494" opacity="0.5" />
    `,
    fgSvg: `
      <rect x="86" y="86" width="442" height="442" fill="#0f0f0f" />
      <rect x="116" y="116" width="382" height="304" fill="#2b2b2b" />
      <circle cx="307" cy="268" r="88" fill="#cfcfcf" />
      <rect x="334" y="334" width="380" height="380" fill="#f5f5f5" stroke="#0f0f0f" stroke-width="2.5" />
      <rect x="364" y="364" width="320" height="248" fill="#0f0f0f" />
      <polygon points="364,612 524,436 684,612" fill="#949494" />
      <rect x="364" y="642" width="166" height="16" fill="#0f0f0f" />
      <rect x="86" y="676" width="188" height="16" fill="#0f0f0f" />
    `,
  },
  {
    id: 'sk-11-15',
    code: '60',
    title: '拼贴黑胶',
    titleEn: 'Collage Sleeve Study',
    aspectRatio: '1:1',
    motion: 'layered-collage',
    width: 800,
    height: 800,
    defaultBlur: 24,
    backgroundColor: '#2b2b2b',
    description: '斜倾唱片封套探出半枚黑胶圆盘，前景白色索引卡叠压压轴，质感饱满的音乐专辑骨架。',
    tags: ['黑胶拼贴', '音乐视觉', '叠层方图'],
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
        <rect x="88" y="156" width="388" height="428" fill="#f5f5f5" />
        <rect x="110" y="178" width="344" height="316" fill="#2b2b2b" />
        <polygon points="110,494 282,272 454,494" fill="#cfcfcf" />
        <rect x="110" y="520" width="164" height="14" fill="#0f0f0f" />
      </g>
      <rect x="336" y="484" width="368" height="214" fill="#0f0f0f" stroke="#f5f5f5" stroke-width="2" />
      <rect x="364" y="514" width="194" height="18" fill="#f5f5f5" />
      <rect x="364" y="548" width="290" height="6" fill="#949494" />
      <rect x="364" y="566" width="224" height="6" fill="#595959" />
      <rect x="364" y="630" width="96" height="36" fill="#cfcfcf" />
      <rect x="64" y="64" width="170" height="16" fill="#f5f5f5" />
    `,
  },
]
