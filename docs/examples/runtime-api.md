---
title: 运行时 API
---

# 运行时 API

VitePress 暴露了一组运行时 API，可在页面中读取站点与页面数据。

<script setup>
import { useData } from 'vitepress'

const { page, frontmatter, site, lang } = useData()
</script>

## useData()

- 当前语言：**{{ lang }}**
- 站点标题：**{{ site.title }}**
- 页面路径：**{{ page.relativePath }}**

### 当前页面的 frontmatter

<pre>{{ JSON.stringify(frontmatter, null, 2) }}</pre>

## useRoute()

`useRoute` 返回当前路由信息：

```ts
import { useRoute } from 'vitepress'

const route = useRoute()
console.log(route.path)
```

## 在 setup 中订阅路由变化

```ts
import { watch } from 'vue'
import { useRoute } from 'vitepress'

const route = useRoute()
watch(
  () => route.path,
  (path) => console.log('当前路径：', path),
)
```
