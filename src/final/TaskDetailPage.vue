<!--
  最終課題 タスク管理アプリ（詳細画面）
  URL：/final/tasks/:id   ルーター設定で props: true にしているので、id を props で受け取れます。
-->
<script setup>
import { computed } from 'vue'
import { useTasks } from './useTasks.js'

const props = defineProps({
  id: { type: String, required: true }
})

const { findTask } = useTasks()
const task = computed(() => findTask(props.id))

// ここから実装してください（戻るボタンなど）
</script>

<template>
  <h1>タスク詳細</h1>
  <!-- ここから実装してください：件名・期限・状態・作成日時の表示、存在しない id のときの表示、戻るボタン -->
  <p v-if="task">{{ task.title }}</p>
  <p v-else class="error">タスクが見つかりません。</p>
</template>
