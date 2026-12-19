# Design System Docs Site (Docusaurus v3)

本目录是与 `design-system/` 平级的 Docusaurus v3 文档预览站，直接读取 `../design-system/tokens/primitive/primitive.json` 实时渲染所有 Design Tokens，保持 `design-system/` 自身干净独立。

## 本地预览

```bash
cd docs-site
npm install
npm start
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
