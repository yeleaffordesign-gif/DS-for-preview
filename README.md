# DS-for-preview · Design System & Docs Preview

> 以 **W3C / DTCG Design Tokens** 为核心的设计系统仓库，配套基于 **Docusaurus v3** 的人机双读文档与可视化预览站。

- **在线预览站（GitHub Pages）**：https://yeleaffordesign-gif.github.io/DS-for-preview/
- **AI 机器可读入口**：`docs-site/static/llms.txt`（部署后访问 `/DS-for-preview/llms.txt`）

## 仓库结构

`design-system/` 与 `docs-site/` 平级解耦：`design-system/` 保持绝对纯净与单向依赖，随时可独立拆分；`docs-site/` 直接消费 `design-system/` 中的真源 JSON 与 README。

```text
DS-for-preview/
├── design-system/                  # 设计系统本体（独立可拆分）
│   ├── tokens/
│   │   ├── primitive/
│   │   │   └── primitive.json      # 62 个原子字面值（Color / Dimension / Font / Motion）
│   │   ├── semantic/
│   │   │   └── semantic.json       # 语义别名层骨架（待映射）
│   │   └── component/
│   ├── build/                      # Style Dictionary 编译产物（待接入，只读）
│   ├── components/                 # 组件库（规划中）
│   └── README.md                   # 设计系统契约与治理规范
├── docs-site/                      # Docusaurus v3 可视化文档与预览站（Overview · Tokens · Docs）
│   ├── docs/                       # Tokens（Color/Dimension/Typography/Motion/Raw JSON）+ Docs（Guide/Layout Guidelines/AI Guide）
│   ├── src/components/             # 实时读取 primitive.json 的交互预览组件与 ⌘K 搜索
│   └── static/llms.txt             # 给 AI Agent 读取的机器摘要
└── .github/workflows/
    └── deploy-docs.yml             # 自动校验 DTCG tokens、构建并发布 docs-site 到 GitHub Pages
```

## 当前建设进度

| 阶段 | 状态 | 内容 |
| :--- | :--- | :--- |
| 1. 骨架与规范 | ✅ 已完成 | `design-system/` 目录、真源边界、SemVer 变更策略 |
| 2. Primitive Tokens | ✅ 已完成 | 62 个原子字面值（`color` 13 · `dimension` 16 · `font` 28 · `motion` 5） |
| 3. 文档与 AI 预览站 | ✅ 已完成 | Docusaurus v3 预览站、Editorial 实战标本、Layout Guidelines、AI Guide 与 `llms.txt` |
| 4. Semantic Tokens | 🚧 下一步 | 补齐 `semantic.json` 别名映射 |
| 5. Style Dictionary 编译 | 🚧 规划中 | 生成 `design-system/build/css/index.css`（及 `js/`、`json/` 多端产物）并让预览站直接消费 |
| 6. 基础组件库 | ⏳ 规划中 | 在 `design-system/components/` 按组件目录落地 |

## 本地运行预览站

```bash
cd docs-site
npm install
npm run check:tokens   # 校验 DTCG schema 并同步 CSS 变量
npm start
```

## 延伸阅读

- 设计系统完整契约与改 token 流程：[`design-system/README.md`](./design-system/README.md)
- 文档站开发与构建说明：[`docs-site/README.md`](./docs-site/README.md)
