<!--
  子コンポーネント：ユーザーカード
  defineProps で「親から受け取るデータ」を宣言する（import は不要）
-->
<script setup>
const props = defineProps({
  name: { type: String, required: true },
  age: { type: Number, default: 0 },
  isAdmin: { type: Boolean, default: false }
})

// script の中では props.name のように使う（props は子から書き換えてはいけない）
console.log(`UserCard を作成：${props.name}`)
</script>

<template>
  <div class="card">
    <!-- template の中では props. を省略できる -->
    <strong>{{ name }}</strong>（{{ age }} 歳）
    <span v-if="isAdmin" class="badge">管理者</span>
  </div>
</template>

<style scoped>
.card {
  border: 1px solid #cfd8dc;
  border-radius: 6px;
  padding: 8px 12px;
  margin: 4px 0;
}
.badge {
  background: #e53935;
  color: #fff;
  font-size: 12px;
  padding: 1px 6px;
  border-radius: 10px;
  margin-left: 8px;
}
</style>
