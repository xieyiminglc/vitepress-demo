# 快速开始

本项目是一个基于 **VitePress 1.6 + TypeScript** 的文档站脚手架。

## 环境要求

- Node.js 18 及以上（推荐 20 / 22）
- 包管理器：pnpm

## 常用命令

| 命令 | 说明 |
| --- | --- |
| `pnpm install` | 安装依赖 |
| `pnpm dev` | 启动开发服务器（默认 `http://localhost:5173`） |
| `pnpm build` | 构建静态站点到 `docs/.vitepress/dist` |
| `pnpm preview` | 本地预览构建产物 |

## 目录结构

```
vitepress-demo
├─ docs
│  ├─ .vitepress
│  │  ├─ config.mts        # 站点配置（TypeScript）
│  │  └─ theme             # 自定义主题，继承默认主题
│  │     ├─ Counter.vue    # 示例 Vue 组件
│  │     ├─ index.ts       # 注册全局组件
│  │     └─ style.css      # 覆盖主题 CSS 变量
│  ├─ guide                # 指南页面
│  ├─ examples             # 示例页面
│  └─ index.md             # 首页（home 布局）
├─ package.json
└─ tsconfig.json
```

## 新增一个页面

1. 在 `docs` 下新建 `.md` 文件，例如 `docs/guide/faq.md`。
2. 在 `docs/.vitepress/config.mts` 的 `sidebar` 里加入对应链接。
3. 保存后开发服务器会自动热更新。

## 下一步

- [Markdown 能力](/examples/markdown)：代码高亮、容器、代码组等扩展语法。
- [在文档中使用 Vue 组件](/examples/components)：把交互组件嵌进文档。
- [运行时 API](/examples/runtime-api)：在页面中读取站点与页面数据。
