# vitepress-demo

基于 **VitePress 1.6 + TypeScript** 的文档站脚手架。

## 快速开始

```bash
pnpm install   # 安装依赖
pnpm dev       # 启动开发服务器，默认 http://localhost:5173
pnpm build     # 构建到 docs/.vitepress/dist
pnpm preview   # 预览构建产物
```

## 包含的示例

- `docs/index.md` —— 首页（home 布局）
- `docs/guide/getting-started.md` —— 项目说明与命令
- `docs/examples/markdown.md` —— Markdown 扩展语法
- `docs/examples/components.md` —— 在文档中使用 Vue 组件
- `docs/examples/runtime-api.md` —— 运行时 API（`useData` / `useRoute`）
- `docs/.vitepress/theme/` —— 自定义主题与全局组件
