<!--
  最終課題 タスク管理アプリ（一覧画面）【解答例】
-->
<script setup>
import { ref, computed } from 'vue'
import { useTasks } from './useTasks.js'
import TaskForm from './components/TaskForm.vue'
import TaskItem from './components/TaskItem.vue'
import TaskFilter from './components/TaskFilter.vue'

const { tasks, addTask, removeTask, toggleTask } = useTasks()

const filter = ref('all') // 'all' | 'active' | 'done'
const sortByDue = ref(false)

const remainingCount = computed(() => tasks.value.filter((task) => !task.done).length)

const visibleTasks = computed(() => {
  let list = tasks.value
  if (filter.value === 'active') list = list.filter((task) => !task.done)
  if (filter.value === 'done') list = list.filter((task) => task.done)

  if (sortByDue.value) {
    // 元の配列を壊さないよう、コピーしてから並び替える。期限なしは最後
    list = [...list].sort((a, b) => (a.dueDate || '9999-12-31').localeCompare(b.dueDate || '9999-12-31'))
  }
  return list
})

function onAdd({ title, dueDate }) {
  addTask(title, dueDate)
}

function onRemove(id) {
  if (confirm('削除してよろしいですか？')) {
    removeTask(id)
  }
}
</script>

<template>
  <h1>最終課題 タスク管理アプリ</h1>

  <TaskForm @add="onAdd" />

  <TaskFilter v-model="filter" />
  <label><input v-model="sortByDue" type="checkbox" /> 期限順に並べる</label>

  <p>未完了：{{ remainingCount }} 件 ／ 全 {{ tasks.length }} 件</p>

  <ul class="task-list">
    <TaskItem v-for="task in visibleTasks" :key="task.id" :task="task" @toggle="toggleTask" @remove="onRemove" />
  </ul>
  <p v-if="visibleTasks.length === 0">表示するタスクはありません。</p>
</template>

<style scoped>
.task-list {
  padding: 0;
}
</style>
