<!--
  最終課題 タスク管理アプリ（詳細画面）【解答例】
-->
<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useTasks } from './useTasks.js'

const props = defineProps({
  id: { type: String, required: true }
})

const router = useRouter()
const { findTask, toggleTask } = useTasks()
const task = computed(() => findTask(props.id))

function formatDateTime(iso) {
  return new Date(iso).toLocaleString('ja-JP')
}
</script>

<template>
  <h1>タスク詳細</h1>

  <template v-if="task">
    <dl>
      <dt>件名</dt>
      <dd>{{ task.title }}</dd>
      <dt>期限</dt>
      <dd>{{ task.dueDate || 'なし' }}</dd>
      <dt>状態</dt>
      <dd>
        {{ task.done ? '完了' : '未完了' }}
        <button @click="toggleTask(task.id)">{{ task.done ? '未完了に戻す' : '完了にする' }}</button>
      </dd>
      <dt>作成日時</dt>
      <dd>{{ formatDateTime(task.createdAt) }}</dd>
      <dt>メモ</dt>
      <dd>
        <!-- 発展：useTasks の tasks は localStorage に自動保存されるので、v-model で書き換えるだけで保存される -->
        <textarea v-model="task.memo" rows="4" cols="40" placeholder="メモを入力"></textarea>
      </dd>
    </dl>
  </template>
  <p v-else class="error">ID {{ id }} のタスクが見つかりません。</p>

  <button @click="router.push('/final')">← 一覧へ戻る</button>
</template>

<style scoped>
dl {
  display: grid;
  grid-template-columns: 80px 1fr;
  gap: 8px 12px;
}
dt {
  font-weight: bold;
}
dd {
  margin: 0;
}
</style>
