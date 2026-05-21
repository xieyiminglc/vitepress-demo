import { defineConfig } from 'vitepress'
import llmstxt from 'vitepress-plugin-llms'

// 站点配置参考：https://vitepress.dev/reference/site-config
export default defineConfig({
  // 部署到 GitHub Pages 项目站点：https://xieyiminglc.github.io/vitepress-demo/
  base: '/vitepress-demo/',
  lang: 'zh-CN',
  title: 'VitePress Demo',
  description: '基于 VitePress + TypeScript 的文档站脚手架',
  lastUpdated: true,
  cleanUrls: true,

  // 通过 Vite 插件生成 llms.txt / llms-full.txt（构建产物在 dist 根目录）
  vite: {
    plugins: [llmstxt()],
  },

  themeConfig: {
    // 顶部导航栏
    nav: [
      { text: '指南', link: '/guide/getting-started' },
      { text: '示例', link: '/examples/markdown' },
    ],

    // 侧边栏：按路径前缀分组
    sidebar: {
      '/guide/': [
        {
          text: '指南',
          items: [{ text: '快速开始', link: '/guide/getting-started' }],
        },
      ],
      '/examples/': [
        {
          text: '示例',
          items: [
            { text: 'Markdown 能力', link: '/examples/markdown' },
            { text: '在文档中使用 Vue 组件', link: '/examples/components' },
            { text: '运行时 API', link: '/examples/runtime-api' },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' },
    ],

    // 内置本地搜索，无需第三方服务
    search: {
      provider: 'local',
    },

    docFooter: {
      prev: '上一页',
      next: '下一页',
    },

    outline: {
      label: '本页目录',
    },
  },
})
