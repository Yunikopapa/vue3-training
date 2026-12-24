<!--
  演習1 買い物リスト【解答例】
-->
<script setup>
import { ref, computed } from 'vue'

const newItem = ref('')
const items = ref([
  { id: 1, name: '牛乳', done: false },
  { id: 2, name: 'パン', done: true }
])
let nextId = 3

// TODO 1
function addItem() {
  const name = newItem.value.trim()
  if (name === '') return // 空欄なら何もしない
  items.value.push({ id: nextId, name, done: false })
  nextId++
  newItem.value = ''
}

// TODO 2
function removeItem(id) {
  items.value = items.value.filter((item) => item.id !== id)
}

// TODO 3
const remainingCount = computed(() => items.value.filter((item) => !item.done).length)
</script>

<template>
  <h1>演習1 買い物リスト</h1>
  <ul class="requirements">
    <li>入力欄に品名を入れて「追加」で一覧に追加される（空欄では追加されない）</li>
    <li>チェックを付けると「購入済み」になり、取り消し線が付く</li>
    <li>「削除」で一覧から消える</li>
    <li>未購入の件数が表示される</li>
    <li>（発展）一覧が空のときは「リストは空です」と表示する</li>
  </ul>

  <form @submit.prevent="addItem">
    <!-- TODO 4 -->
    <input v-model="newItem" placeholder="例：たまご" />
    <button type="submit">追加</button>
  </form>

  <p>未購入：{{ remainingCount }} 件</p>

  <ul>
    <!-- TODO 5 -->
    <li v-for="item in items" :key="item.id">
      <input v-model="item.done" type="checkbox" />
      <span :class="{ done: item.done }">{{ item.name }}</span>
      <button @click="removeItem(item.id)">削除</button>
    </li>
  </ul>

  <!-- TODO 6 -->
  <p v-if="items.length === 0">リストは空です</p>
</template>
