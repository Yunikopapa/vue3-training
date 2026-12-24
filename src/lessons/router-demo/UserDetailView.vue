<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { users } from './users.js'

// router.js で props: true にしているので、URL の :id を props で受け取れる
const props = defineProps({
  id: { type: String, required: true }
})

const router = useRouter()

// URL のパラメータは文字列なので Number() で数値に変換して比較する
// computed にしておくと、/router-demo/1 → /router-demo/2 と移動したときも自動で更新される
const user = computed(() => users.find((u) => u.id === Number(props.id)))
</script>

<template>
  <h1>ユーザー詳細（Router デモ）</h1>

  <dl v-if="user">
    <dt>ID</dt>
    <dd>{{ user.id }}</dd>
    <dt>名前</dt>
    <dd>{{ user.name }}</dd>
    <dt>部署</dt>
    <dd>{{ user.department }}</dd>
    <dt>メール</dt>
    <dd>{{ user.email }}</dd>
  </dl>
  <p v-else class="error">ID {{ id }} のユーザーは存在しません。</p>

  <button @click="router.back()">← 戻る</button>
  <RouterLink to="/router-demo">一覧へ</RouterLink>
</template>

<style scoped>
dl {
  display: grid;
  grid-template-columns: 80px 1fr;
  gap: 4px 12px;
}
dt {
  font-weight: bold;
}
dd {
  margin: 0;
}
</style>
