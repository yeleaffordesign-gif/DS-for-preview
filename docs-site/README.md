# Design System Docs Site (Docusaurus v3)

本目录是与 `design-system/` 平级的 Docusaurus v3 文档预览站，采用 `Overview · Tokens · Docs` 三段式信息架构，直接读取 `../design-system/tokens/primitive/primitive.json` 与 `../design-system/README.md` 实时渲染，保持 `design-system/` 自身干净独立。

## 本地预览

```bash
cd docs-site
npm install
npm start
```

> `prestart` 与 `prebuild` 会自动执行令牌同步与校验脚本，无需手动同步 CSS 变量。

## 令牌校验与同步

```bash
cd docs-site
npm run sync:tokens    # 从 ../design-system/tokens/primitive/primitive.json 生成 src/css/primitive-tokens.css
npm run check:tokens   # 校验 DTCG schema、合法值格式，以及 CSS 变量同步完整性
```

## 静态构建

```bash
cd docs-site
npm run build
```

如需部署到 GitHub Pages（项目路径 `/DS-for-preview/`），可通过环境变量指定 `baseUrl`：

```bash
DOCS_BASE_URL=/DS-for-preview/ npm run build
```
