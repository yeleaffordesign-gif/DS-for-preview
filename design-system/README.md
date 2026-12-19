# Design System

> 克制、高可读性的编辑刊物式视觉与代码基础层。  
> 以 **W3C / DTCG JSON** 为统一交接契约，面向人类设计师、前端工程师与 AI Coding Agent 的设计系统目录。

## 当前阶段（Maturity Status）

| 模块 | 路径 | 状态 | 说明 |
| :--- | :--- | :--- | :--- |
| Primitive Tokens | `tokens/primitive/primitive.json` | ✅ 已落地 | 42 个原子字面值（6 颜色 · 15 尺寸 · 21 字体） |
| Semantic Tokens | `tokens/semantic/semantic.json` | 🚧 待映射 | 空骨架已就位，下一步用 alias 引用 primitive |
| Build Artifacts | `build/` | 🚧 待接入 | 待配置 Style Dictionary 编译输出 `build/tokens.css` |
| Components | `components/` | ⏳ 规划中 | 待 semantic 与 `tokens.css` 就绪后按组件目录落地 |

## 目录结构

本目录独立位于仓库根目录的 `design-system/` 下，与产品代码（`src/`）及预览文档站（`docs-site/`）平级，为将来独立拆分为单独仓库预留清晰边界。

```text
design-system/
├── tokens/                          # DTCG JSON（代码 / AI 侧单一真源；Figma 流程下为只读导出产物）
│   ├── primitive/
│   │   └── primitive.json           # 第一层：原子字面值（color / dimension / font）
│   ├── semantic/
│   │   └── semantic.json            # 第二层：语义别名层（$value 用 alias 引用 primitive，不写死）
│   └── component/
│       └── .gitkeep                 # 第三层（可选）：组件级 token，后续按需添加
├── build/
│   └── .gitkeep                     # Style Dictionary 编译产物（再派生·只读，禁止手改；目标：tokens.css）
├── components/
│   └── .gitkeep                     # 基础组件库，每组件独立文件夹（如 button/），后续填充
└── README.md                        # 本契约说明书
```

## 真源与派生边界

严格遵循三级边界：

1. **设计侧真源：Figma variables**（或其他上游设计工具）— 所有 token 的新增、修改、删除都在设计端发起。
2. **一级派生 / 代码与 AI 侧真源：`tokens/`** — 从 Figma 导出的 DTCG JSON；同时是下游编译器、文档站与 AI Agent 的唯一输入契约。在 Figma 工作流中只读、禁止手改。
3. **二级派生：`build/`** — 由 `tokens/` 经 Style Dictionary 编译产出的 CSS / JS 文件，绝对只读、禁止手改。

> 一句话总结：**Figma（设计真源）→ 导出 → `tokens/`（代码/AI 侧真源·只读）→ 编译 → `build/`（再派生·只读）→ 产品消费**。

## Token 分层模型

```text
┌───────────────────────────────────────────────────────┐
│  Product Code / Components                            │
│  只消费 Semantic Tokens（build/tokens.css）            │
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

- **嵌套结构**：JSON 内严格使用 DTCG 嵌套分组（如 `color` → `gray` → `500`），禁止写入扁平连字符键（如 `"color-gray-500"`）。
- **数字阶规则**：
  - 颜色按明度由浅到深使用 `100 / 200 / 300…` 阶（如 `color.gray.100` → `#ffffff`，`color.gray.500` → `#1a1a1a`）。
  - 尺寸与字体按数值从小到大使用 `1 / 2 / 3…` 顺序阶（如 `dimension.space.1`..`9`、`font.size.1`..`7`）。
- **CSS 变量映射（规划）**：编译阶段统一前缀 `--ds-*`，点分路径映射为连字符，例如 `color.gray.500` → `--ds-color-gray-500`（接入 Style Dictionary 时锁定最终 namespace）。
- **命名即契约**：所有 token 命名遵循 **name-is-contract**，避免随意重命名破坏消费方。

## 改 Token 的正确流程

1. **在 Figma variables 里改**（唯一改动入口）；
2. **用 Token Studio 导出**，覆盖 `design-system/tokens/` 下对应 JSON，并提交 commit（附一句变更说明）；
3. **跑 Style Dictionary 编译**，生成 `design-system/build/tokens.css`；
4. **产品消费 `build/tokens.css`**，组件自动跟着变。

## 禁止事项

- **严禁手改 `tokens/` 与 `build/` 下的任何文件**（在 Figma 工作流中它们均为派生产物）。
- 所有 token 改动只能从 Figma 发起，绝不在仓库侧对着 JSON 或 CSS 盲改。
- 绝不在文档或代码中引用尚未落地的组件包、CSS 变量名或文件路径。

## 消费方式与工程铁律

- **当前阶段（Primitive 已就绪）**：查阅与机器读取请以 `design-system/tokens/primitive/primitive.json` 为准，可视化浏览请查看同级目录 `docs-site/`。
- **产品接入（Build 就绪后）**：产品侧统一引用 `design-system/build/tokens.css`（相对仓库根路径）。
- **组件铁律**：组件样式只接 `var(--token)`，代码里不许出现 hex 色值或硬编码 `px`。
- **单向依赖铁律**：`design-system/` 自成一体，只被产品或 `docs-site/` 引用，**绝不反向 import 产品的任何业务组件、样式或常量**。

## 变更策略（SemVer 治理）

| 变更场景 | 版本等级 | 说明 |
| :--- | :--- | :--- |
| 新增 semantic 别名或 primitive 阶梯 | `minor` | 向前兼容，消费方无感升级 |
| 修改已有 primitive 字面取值 | `major` | 会触发整体视觉变化，消费方无需改代码但需视觉回归 |
| 重命名 / 删除已有 semantic token | `major` + 废弃期 | 破坏性契约变更，需在 changelog 标注迁移路径与过渡期 |

## 给 AI Coding Agent 的接入说明

- 完整提示词模板与反例清单（Anti-Patterns）见预览站 **AI Onboarding** 页面（`docs-site/docs/ai-onboarding.mdx`）。
- 机器可读全量摘要见 `docs-site/static/llms.txt`。
