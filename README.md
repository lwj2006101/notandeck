# 素构 NotanDeck — AI 黑白灰构图库

面向 AI 绘画创作者与平面设计师的纯前端黑白灰版式构图骨架库（Notan Monochrome Composition Deck）与本地在线洗图器。零后端依赖，浏览器本地运行，支持一键导出 2x 高清无水印 PNG 垫图、防色彩污染提示词，以及 MCP Server / Agent Skill 原生接入。

- **在线地址**：https://lwj2006101.github.io/notandeck/
- **结构化目录索引**：https://lwj2006101.github.io/notandeck/api/skeletons.json
- **AI 站点规范 (`llms.txt`)**：https://lwj2006101.github.io/notandeck/llms.txt
- **Agent Skill**：https://lwj2006101.github.io/notandeck/skill/SKILL.md

## 核心特性

1. **60 套原创 Notan 黑白灰 SVG 构图骨架**
   - 均衡覆盖 `16:9`（1920×1080）、`3:4`（1200×1600）、`9:16`（1080×1920）、`1:1`（1600×1600）四种画幅，各 15 套。
   - 覆盖 5 种构图动线：**斜切穿插**、**中心聚焦**、**黄金分割**、**对角线**、**叠层拼贴**，支持关键词实时检索。
2. **交互微调与 2x 无水印 PNG 导出**
   - 支持实时调节水平镜像、垂直翻转、黑白明暗反转（Invert）、背景景深虚化强度（`feGaussianBlur`）与对比度。
   - 一键导出适配 Flux / Midjourney / 多模态生图模型的防色彩污染中英文提示词与直达 Deep-Link。
3. **纯本地 Canvas「在线洗图器」**
   - 拖拽或粘贴任意参考图，纯前端实时执行细节抹除、3~8 阶 Notan 灰阶压缩、对比度增强与边缘柔化，支持左右对照 / 拉帘对比并导出高清 PNG。
4. **AI 原生接入（MCP Server + Skill + WebMCP）**
   - 内置本地 Stdio MCP Server（`mcp/src/server.ts`），暴露 `recommend_skeletons`、`search_skeletons`、`render_skeleton_png`、`wash_image_to_skeleton`、`build_anti_pollution_prompt`、`get_skeleton_detail`、`build_web_deeplink` 共 7 个工具与 2 个资源。

## 本地开发与构建

```bash
npm install
npm run sync:ai     # 同步生成 api/skeletons.json, llms.txt, skill/SKILL.md
npm run dev         # 启动本地开发服务
npm run build       # 构建纯静态 dist/
npm run build:mcp   # 构建本地 Stdio MCP Server (mcp/dist/server.mjs)
```
