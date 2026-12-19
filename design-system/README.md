# Design System

本目录承载设计系统的 Token 产物、编译产物与基础组件库，独立位于仓库根目录的 `design-system/` 下，与产品代码（`src/`）平级。

## 目录结构

```text
design-system/
├── tokens/                  # 从 Figma 导出的 DTCG JSON（导出产物，只读、禁止手改）
│   ├── primitive/           # 原子字面值（color / dimension / typography）
│   ├── semantic/            # 语义层 token（$value 用 alias 引用 primitive，不写死）
│   └── component/           # 组件级 token（后续按需添加）
├── build/                   # Style Dictionary 编译产物（再派生产物，只读、禁止手改）
│                            # 目标产物：design-system/build/tokens.css
├── components/              # 组件库，每组件一个独立目录（如 button/），后续填充
└── README.md                # 本规范说明
```

## 真源与派生边界

严格遵循以下三级边界：

1. **唯一真源：Figma variables** — 所有 token 的新增、修改、删除都在 Figma 中完成。
2. **一级派生：`tokens/`** — 是**从 Figma 导出的 DTCG 产物**，只读，禁止手改。
3. **二级派生：`build/`** — 是**由 `tokens/` 编译出的再派生产物**，只读，禁止手改。

> 一句话总结：**Figma（真源）→ 导出 → `tokens/`（产物·只读）→ 编译 → `build/`（再派生·只读）→ 产品消费**。

## 改 Token 的正确流程

1. **在 Figma variables 里改**（唯一改动入口）；
2. **用 Token Studio 导出**，覆盖 `design-system/tokens/` 下对应 JSON，并提交 commit（附一句变更说明）；
3. **跑 Style Dictionary 编译**，生成 `design-system/build/tokens.css`；
4. **产品消费 `build/tokens.css`**，组件自动跟着变。

## 禁止事项

- **严禁手改 `tokens/` 与 `build/` 下的任何文件**（它们均为派生产物）。
- 所有 token 改动只能从 Figma 发起，绝不在仓库侧直接对着 JSON 或 CSS 盲改。

## 工程铁律

- **组件铁律**：组件样式只接 `var(--token)`，代码里不许出现 hex 色值或硬编码 `px`。
- **命名契约**：所有 token 命名遵循 **name-is-contract**，名称即对外契约，避免随意重命名破坏消费方。
- **消费方式**：产品侧统一引用 `design-system/build/tokens.css`（相对仓库根的路径）。
- **单向依赖铁律**：`design-system/` 自成一体，只被产品引用，**绝不反向 import 产品的任何业务组件或常量**——为将来独立拆分为单独仓库预留边界。
