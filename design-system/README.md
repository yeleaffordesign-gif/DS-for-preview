# Design System

> 克制、高可读性的编辑刊物式视觉与代码基础层。  
> 以 **W3C / DTCG JSON** 描述设计令牌，规划经 **Style Dictionary** 编译为多平台产物（CSS / JS & TypeScript `d.ts` / JSON / Components），面向人类设计师、前端工程师与 AI Coding Agent 的统一设计契约。

## 当前阶段

| 模块 | 路径 | 状态 | 说明 |
| :--- | :--- | :--- | :--- |
| Primitive Tokens | `tokens/primitive/primitive.json` | ✅ 已落地 | 62 个原子字面值（Color 13 · Dimension 16 · Typography 28 · Motion 5） |
| Semantic Tokens | `tokens/semantic/semantic.json` | 🚧 待映射 | 空骨架已就位，下一步用 alias 引用 primitive |
| Build Artifacts | `build/` | 🚧 待接入 | 目标经 Style Dictionary 编译输出 CSS / JS(`d.ts`) / JSON / Components |
| Components | `components/` | ⏳ 规划中 | 待 semantic 与 `build/` 就绪后按组件目录落地 |

## 目录结构

本目录独立位于仓库根目录的 `design-system/` 下，与产品代码（`src/`）及预览文档站（`docs-site/`）平级，为将来独立拆分为单独仓库预留清晰边界。

```text
design-system/
├── tokens/                          # DTCG JSON（代码 / AI 侧单一真源；Figma 流程下为只读导出产物）
│   ├── primitive/
│   │   └── primitive.json           # 第一层：原子字面值（color / dimension / font / motion）
│   ├── semantic/
│   │   └── semantic.json            # 第二层：语义别名层（$value 用 alias 引用 primitive，不写死）
│   └── component/
│       └── .gitkeep                 # 第三层（可选）：组件级 token，后续按需添加
├── build/                           # Style Dictionary 多平台编译产物目录（再派生·只读，禁止手改）
│   └── .gitkeep                     # 目标产物规划：
│                                    #   css/        → primitive / semantic / component / index.css
│                                    #   js/         → tokens.mjs + tokens.d.ts + vanilla.mjs
│                                    #   json/       → 嵌套 / 扁平 JSON
│                                    #   components/ → React ESM + .d.ts + components.css
├── components/
│   └── .gitkeep                     # 基础组件库，每组件独立文件夹（如 button/），后续填充
└── README.md                        # 本契约说明书
```

## 使用方式

本设计系统支持按产品前端架构**分级渐进接入**（不同方式共享同一份 DTCG Tokens 真源与 CSS 状态契约，互不冲突）：

| 你的产品架构 / 场景 | 接入方式 | 消费内容 | 当前状态 |
| :--- | :--- | :--- | :--- |
| **A. 现代前端工程**（React / Vue / Next.js / Vite） | 分离引入 Tokens CSS + 组件 CSS，Props 驱动内置交互 | 62 条 `--ds-*` 变量 + 组件 ESM / `.d.ts` | Tokens ✅ · Components ⏳ |
| **B. 静态 HTML / 非 React 站点**（无构建工具） | `<link>` 引入 CSS + 骨架类 / `data-*` 状态属性 + 轻量 Vanilla JS | 零框架依赖，与 React 共享同一套 DOM 状态契约 | 规范就绪 · `build/` 🚧 |
| **C. 只用 Tokens 自写样式**（最轻 · 跨框架） | 仅消费 CSS 变量，不引任何组件或脚本 | 62 条 `--ds-*` 变量（含无障碍动效降级） | ✅ 已就绪 |
| **D. 脚本 / 多端工具 / AI Coding Agent** | 直接读取 DTCG JSON 或 `/llms.txt` | 平台无关的结构化 JSON（数组型字族与贝塞尔曲线） | ✅ 已就绪 |

### A. 现代前端工程（React / Vue / Next.js / Vite）

遵循 **「Tokens CSS 与组件 CSS 分离引入」** 和 **「组件交互全内置」** 两大原则：应用入口一次性引入令牌与组件样式，三态 / 展开 / 下拉等交互状态由组件 Props 内部接管，业务侧无需外挂额外交互脚本（当前为组件层标准接入契约；令牌变量格式已由 `docs-site/src/css/primitive-tokens.css` 同步验证）：

```tsx
// 1. 应用入口（如 main.tsx / app/layout.tsx）：Tokens 与组件样式分离引入
import '../design-system/build/css/index.css';             // --ds-* CSS 变量（可独立换肤）
import '../design-system/build/components/components.css'; // 组件运行时样式

// 2. 页面内直接使用组件：交互与可访问性内置，Props 驱动状态
import { Card, Badge } from '../design-system/build/components';

export function ArticlePreview() {
  return (
    <Card padding="lg">
      <Badge variant="accent">DESIGN TOKENS</Badge>
      <h2>从原子字面值到人机共读的设计契约</h2>
    </Card>
  );
}
```

### B. 静态 HTML / 非 React / 无构建工具站点

支持两种渐进级别——既可以只靠 `<link>` / `@import` 逐步替换旧硬编码样式，也可以消费 **DS 骨架类 + `data-*` 状态属性 + 轻量 Vanilla JS 绑定**，在无框架环境下与 React 共享完全一致的交互与视觉：

```html
<!-- 方式 1：静态 HTML 消费骨架类 + data-* 状态契约 + 轻量 Vanilla JS -->
<link rel="stylesheet" href="./design-system/build/css/index.css" />
<link rel="stylesheet" href="./design-system/build/components/components.css" />

<div class="ds-shell" data-menu-state="expanded">
  <main class="ds-main">
    <section class="ds-card" data-padding="lg">内容</section>
  </main>
</div>

<script type="module">
  import { bindAll } from './design-system/build/js/vanilla.mjs';
  bindAll(); // 按 data-* 属性自动接管交互状态，无需引入框架
</script>
```

```css
/* 方式 2：在现有 style.css 顶部 @import，渐进式替换硬编码值（零破坏迁移） */
@import "../design-system/build/css/index.css";

.page-container {
  max-width: var(--ds-dimension-layout-1);
  padding-inline: var(--ds-dimension-gutter-1);
  margin-inline: auto;
}
```

### C. 只用 Tokens 编写自己的样式（最轻 · 跨技术栈通用）

只需 62 个 `--ds-*` 变量，不引任何组件或脚本，且自动附带 `@media (prefers-reduced-motion: reduce)` 无障碍动效降级，适合业务样式自造并保持视觉一致：

```css
.my-card {
  background: var(--ds-color-gray-100);
  color: var(--ds-color-gray-500);
  border: 1px solid var(--ds-color-gray-alpha-300);
  border-radius: var(--ds-dimension-radius-3);
  padding: var(--ds-dimension-space-5);
  font-family: var(--ds-font-family-sans);
  font-size: var(--ds-font-size-5);
  line-height: var(--ds-font-line-height-4);
  transition: border-color var(--ds-motion-duration-250) var(--ds-motion-easing-standard);
}

.my-card:hover {
  background: var(--ds-color-gray-alpha-200);
  border-color: var(--ds-color-gray-alpha-400);
}
```

### D. 脚本 / 多端工具 / AI Coding Agent 直接消费

直接读取平台无关的 W3C DTCG JSON 真源（`fontFamily` 与 `cubicBezier` 均保留标准结构化数组，可直接供 JS / iOS / Android / 动效库或 AI 工具解析）：

```js
import tokens from './design-system/tokens/primitive/primitive.json';

const canvasBg = tokens.color.gray['200'].$value;           // "#fafaf7"
const serifStack = tokens.font.family.serif.$value;         // ["Fraunces", "Noto Serif SC", "Georgia", "serif"]
const standardCurve = tokens.motion.easing.standard.$value; // [0.25, 0.1, 0.25, 1]
```

> AI Coding Agent 接入请同时读取预览站 **AI Guide** 与 `/llms.txt`。

## 本地开发

当前预览站与令牌同步命令（`design-system/` 本体无运行时依赖；后续接入 Style Dictionary 与组件层后将补充 `build` 与 `typecheck` 门禁）：

```bash
cd docs-site
npm install               # 安装文档预览站依赖
npm run sync:tokens       # 从 primitive.json 编译生成 62 条 --ds-* CSS 变量
npm start                 # 启动本地 Docusaurus 实时预览
npm run build             # 构建静态预览站并校验全站路由与链接
```

## 真源与派生边界

严格遵循三级边界：

1. **设计侧真源：Figma variables**（或其他上游设计工具）— 所有 token 的新增、修改、删除都在设计端发起。
2. **一级派生 / 代码与 AI 侧真源：`tokens/`** — 从 Figma 导出的 DTCG JSON；同时是下游编译器、文档站与 AI Agent 的唯一输入契约。在 Figma 工作流中只读、禁止手改。
3. **二级派生：`build/`** — 由 `tokens/` 经 Style Dictionary 编译产出的 CSS / JS(`d.ts`) / JSON 文件，绝对只读、禁止手改。

> 一句话总结：**Figma（设计真源）→ 导出 → `tokens/`（代码/AI 侧真源·只读）→ 编译 → `build/`（再派生·只读）→ 产品消费**。

## Token 分层模型

```text
┌───────────────────────────────────────────────────────┐
│  Product Code / Components                            │
│  只消费 Semantic Tokens（build/css/index.css）         │
└──────────────────────────┬────────────────────────────┘
                           │ aliases
                           ▼
┌───────────────────────────────────────────────────────┐
│  Semantic Tokens（tokens/semantic/semantic.json）      │
│  表达「意图」：如 color.bg.primary / color.text.body    │
└──────────────────────────┬────────────────────────────┘
                           │ references
                           ▼
┌───────────────────────────────────────────────────────┐
│  Primitive Tokens（tokens/primitive/primitive.json）   │
│  表达「取值」：color.gray.200 / font.size.5 / space.4  │
└───────────────────────────────────────────────────────┘
```

- **Primitive** 定义「取值」，回答 *什么颜色 / 多大字号*。
- **Semantic** 定义「意图」，回答 *在什么场景下使用*。
- **业务代码** 只引用 Semantic 层，允许品牌方独立调整 Primitive 取值而不破坏消费方代码。

## 命名约定

- **Namespace 前缀**：统一为 `ds`（如 `--ds-color-gray-500`，待 Style Dictionary 接入时锁定最终前缀）。
- **JSON 点分层级**：严格使用 DTCG 嵌套分组（如 `color.gray.500`、`color.grayAlpha.300`、`dimension.space.4`、`font.family.serif`、`motion.duration.250`），禁止扁平连字符键。
- **面向长期的数字阶规则**：
  - 颜色（含 Alpha）按明度 / 透明度由浅到深用 `100 / 200 / 300…` 阶；
  - 尺寸与字体按数值从小到大用 `1 / 2 / 3…` 顺序阶，静态字号（`font.size`）与流体字号（`font.sizeFluid`）分离以兼顾 Figma 兼容；
  - 动效时长以**毫秒值作阶梯键**（`motion.duration.150 / 250 / 300 / 800`），支持未来任意插阶而不破坏旧契约；缓动曲线采用跨平台 W3C DTCG `cubicBezier` 数组。
- **命名即契约**：所有 token 命名遵循 **name-is-contract**，避免随意重命名破坏消费方。

## 改 Token 的正确流程

1. **在 Figma variables 里改**（唯一改动入口）；
2. **用 Token Studio 导出**，覆盖 `design-system/tokens/` 下对应 JSON，并提交 commit（附一句变更说明）；
3. **跑 Style Dictionary 编译**，生成 `design-system/build/` 下多平台产物；
4. **产品消费编译产物**，组件与站点自动跟着变。

## 禁止事项

- **严禁手改 `tokens/` 与 `build/` 下的任何文件**（在 Figma 工作流中它们均为派生产物）。
- 所有 token 改动只能从 Figma 发起，绝不在仓库侧对着 JSON 或 CSS 盲改。

## 工程铁律

- **组件铁律**：组件样式只接 `var(--token)`，代码里不许出现 hex 色值或硬编码 `px`。
- **消费路径**：产品侧统一引用 `design-system/build/` 下的编译产物（相对仓库根路径）。
- **单向依赖铁律**：`design-system/` 自成一体，只被产品或 `docs-site/` 引用，**绝不反向 import 产品的任何业务组件、样式或常量**。

## 变更策略

| 变更场景 | 版本等级 | 说明 |
| :--- | :--- | :--- |
| 新增 semantic 别名或 primitive 阶梯 | `minor` | 向前兼容，消费方无感升级 |
| 修改已有 primitive 字面取值 | `major` | 会触发整体视觉变化，消费方无需改代码但需视觉回归 |
| 重命名 / 删除已有 semantic token | `major` + 废弃期 | 破坏性契约变更，需在 changelog 标注迁移路径与过渡期 |

## 相关文档

- **Tokens 全表**：预览站 `Tokens` 下的 `Color` / `Dimension` / `Typography` / `Motion` / `Raw JSON`（源文件：`design-system/tokens/primitive/primitive.json`）
- **Layout Guidelines**：骨架布局规范、无框架 `data-*` 状态契约与消费方常见 Anti-Patterns（源文件：`docs-site/docs/docs/layout-guidelines.mdx`）
- **AI Guide**：System Prompt 模板与 AI 消费 Anti-Patterns（源文件：`docs-site/docs/docs/ai-guide.mdx`）
- **机器可读摘要**：`docs-site/static/llms.txt`（在线路径：`/llms.txt`）

## License

MIT License · Personal Design System Architecture & Showcase.
