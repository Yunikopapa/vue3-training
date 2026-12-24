<script setup>
import { users } from './users.js'
</script>

<template>
  <h1>ユーザー一覧（Router デモ）</h1>
  <ul>
    <li v-for="user in users" :key="user.id">
      <!-- テンプレートリテラルで /router-demo/1 のような URL を作る -->
      <RouterLink :to="`/router-demo/${user.id}`">{{ user.name }}</RouterLink>
      （{{ user.department }}）
    </li>
  </ul>
  <RouterLink to="/lessons/09">← 第9章に戻る</RouterLink>
</template>
