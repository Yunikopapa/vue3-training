<!--
  最終課題【解答例】表示切り替えボタン
  親の値を props（modelValue）で受け取り、変更を emit('update:modelValue') で返す
  → 親では v-model="filter" と書ける（コンポーネントの v-model）
-->
<script setup>
defineProps({
  modelValue: { type: String, required: true }
})
const emit = defineEmits(['update:modelValue'])

const options = [
  { value: 'all', label: 'すべて' },
  { value: 'active', label: '未完了' },
  { value: 'done', label: '完了' }
]
</script>

<template>
  <div class="filter">
    <button
      v-for="option in options"
      :key="option.value"
      :class="{ selected: modelValue === option.value }"
      @click="emit('update:modelValue', option.value)"
    >
      {{ option.label }}
    </button>
  </div>
</template>

<style scoped>
.filter {
  margin: 12px 0;
}
.selected {
  background: #42b883;
  color: #fff;
}
</style>
