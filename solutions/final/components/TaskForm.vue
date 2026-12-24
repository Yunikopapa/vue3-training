<!--
  最終課題【解答例】タスク追加フォーム
  入力値はこのコンポーネント内で持ち、追加ボタンで親に emit('add', { title, dueDate }) する
-->
<script setup>
import { ref } from 'vue'

const emit = defineEmits(['add'])

const title = ref('')
const dueDate = ref('')
const errorMessage = ref('')

function onSubmit() {
  if (title.value.trim() === '') {
    errorMessage.value = '件名を入力してください'
    return
  }
  emit('add', { title: title.value.trim(), dueDate: dueDate.value })
  title.value = ''
  dueDate.value = ''
  errorMessage.value = ''
}
</script>

<template>
  <form class="task-form" @submit.prevent="onSubmit">
    <input v-model="title" placeholder="タスクの件名（必須）" class="title" />
    <input v-model="dueDate" type="date" />
    <button type="submit">追加</button>
  </form>
  <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
</template>

<style scoped>
.task-form {
  display: flex;
  gap: 8px;
}
.title {
  flex: 1;
}
</style>
