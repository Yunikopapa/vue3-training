<!--
  最終課題【解答例】タスク 1 行分
  データは props で受け取り、操作は emit で親に任せる
-->
<script setup>
import { computed } from 'vue'

const props = defineProps({
  task: { type: Object, required: true }
})

const emit = defineEmits(['toggle', 'remove'])

// 発展：未完了で期限が今日より前なら「期限切れ」
const isOverdue = computed(() => {
  if (!props.task.dueDate || props.task.done) return false
  // 今日の日付を '2026-12-30' の形の文字列にする（文字列のまま大小比較できる）
  const now = new Date()
  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0')
  ].join('-')
  return props.task.dueDate < today
})
</script>

<template>
  <li class="task-item">
    <input type="checkbox" :checked="task.done" @change="emit('toggle', task.id)" />
    <RouterLink :to="`/final/tasks/${task.id}`" :class="{ done: task.done }" class="title">
      {{ task.title }}
    </RouterLink>
    <span v-if="task.dueDate" :class="{ overdue: isOverdue }" class="due">
      期限：{{ task.dueDate }}<template v-if="isOverdue">（期限切れ）</template>
    </span>
    <button @click="emit('remove', task.id)">削除</button>
  </li>
</template>

<style scoped>
.task-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 0;
  border-bottom: 1px solid #eceff1;
  list-style: none;
}
.title {
  flex: 1;
  color: inherit;
}
.due {
  font-size: 13px;
  color: #607d8b;
}
.overdue {
  color: #d32f2f;
  font-weight: bold;
}
</style>
