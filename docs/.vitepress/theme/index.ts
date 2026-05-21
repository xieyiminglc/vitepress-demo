import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import Counter from './Counter.vue'
import './style.css'

// 自定义主题：继承默认主题，并全局注册组件
// 参考：https://vitepress.dev/guide/extending-default-theme
export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    // 注册后可在任意 Markdown 页面直接使用 <Counter />
    app.component('Counter', Counter)
  },
} satisfies Theme
