<!--
  演習4 ユーザー一覧【解答例】
-->
<script setup>
import { ref, computed, onMounted } from 'vue'

const users = ref([])
const loading = ref(false)
const errorMessage = ref('')
const keyword = ref('')
const onlyActive = ref(false)

// TODO 1
async function fetchUsers() {
  loading.value = true
  errorMessage.value = ''
  try {
    const response = await fetch('/data/users.json')
    if (!response.ok) {
      throw new Error(`HTTP エラー：${response.status}`)
    }
    users.value = await response.json()
  } catch (error) {
    errorMessage.value = `ユーザーの取得に失敗しました（${error.message}）`
  } finally {
    loading.value = false
  }
}

// TODO 2
onMounted(() => {
  fetchUsers()
})

// TODO 3
const filteredUsers = computed(() => {
  const word = keyword.value.trim()
  return users.value.filter((user) => {
    const matchesKeyword = user.name.includes(word) || user.department.includes(word)
    const matchesActive = !onlyActive.value || user.active
    return matchesKeyword && matchesActive
  })
})
</script>

<template>
  <h1>演習4 ユーザー一覧（追加課題）</h1>
  <ul class="requirements">
    <li>画面を開くと users.json を読み込んで表として表示する（読み込み中は「読み込み中…」）</li>
    <li>キーワードで名前・部署を絞り込める</li>
    <li>「有効なユーザーのみ」にチェックすると active が true のユーザーだけ表示する</li>
    <li>表示件数を「○ 件 / 全 ○ 件」と表示する</li>
  </ul>

  <div class="toolbar">
    <!-- TODO 4 -->
    <input v-model="keyword" placeholder="名前・部署で検索" />
    <label><input v-model="onlyActive" type="checkbox" /> 有効なユーザーのみ</label>
  </div>

  <!-- TODO 5・6 -->
  <p v-if="loading">読み込み中…</p>
  <p v-else-if="errorMessage" class="error">{{ errorMessage }}</p>
  <template v-else>
    <p>{{ filteredUsers.length }} 件 / 全 {{ users.length }} 件</p>
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>名前</th>
          <th>部署</th>
          <th>メール</th>
          <th>状態</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in filteredUsers" :key="user.id" :class="{ inactive: !user.active }">
          <td>{{ user.id }}</td>
          <td>{{ user.name }}</td>
          <td>{{ user.department }}</td>
          <td>{{ user.email }}</td>
          <td>{{ user.active ? '有効' : '無効' }}</td>
        </tr>
      </tbody>
    </table>
  </template>
</template>

<style scoped>
.toolbar {
  display: flex;
  gap: 16px;
  align-items: center;
  margin-bottom: 8px;
}
table {
  border-collapse: collapse;
}
th,
td {
  border: 1px solid #cfd8dc;
  padding: 4px 12px;
}
th {
  background: #eceff1;
}
.inactive {
  color: #9e9e9e;
}
</style>
