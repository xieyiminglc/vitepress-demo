<script setup lang="ts">
import { ref } from 'vue'

// 用 TypeScript 声明 props，带默认值
const props = withDefaults(defineProps<{ step?: number }>(), {
  step: 1,
})

const count = ref(0)
</script>

<template>
  <div class="counter">
    <button class="counter-btn" @click="count -= props.step">−</button>
    <span class="counter-value">{{ count }}</span>
    <button class="counter-btn" @click="count += props.step">+</button>
  </div>
</template>

<style scoped>
.counter {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 0.75rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
}

.counter-btn {
  width: 2rem;
  height: 2rem;
  font-size: 1.1rem;
  border-radius: 6px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  transition: background 0.2s;
}

.counter-btn:hover {
  background: var(--vp-c-brand-1);
  color: #fff;
}

.counter-value {
  min-width: 2.5rem;
  text-align: center;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
</style>
