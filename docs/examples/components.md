# 在文档中使用 Vue 组件

VitePress 的每个页面本质上都是 Vue 单文件组件，因此可以在 Markdown 中直接使用 Vue 组件、表达式和组合式 API。

## 使用全局注册的组件

`Counter` 已在 `docs/.vitepress/theme/index.ts` 中全局注册，可直接使用：

<Counter />

也可以通过 prop 调整步长（每次 ±5）：

<Counter :step="5" />

## 在页面内联使用组合式 API

通过 `<script setup>` 可以在单个页面里使用 Vue 的响应式能力：

<script setup>
import { ref, computed } from 'vue'

const text = ref('VitePress')
const reversed = computed(() => text.value.split('').reverse().join(''))
</script>

<input v-model="text" style="padding:4px 8px;border:1px solid var(--vp-c-divider);border-radius:6px" />

输入：**{{ text }}** → 反转：**{{ reversed }}**

## 按需局部导入组件

除全局注册外，也可以在某个页面里单独导入组件：

```md
<script setup>
import Counter from '../.vitepress/theme/Counter.vue'
</script>

<Counter />
```
