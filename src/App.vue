<script setup>
// 研修用アプリの「外枠」です。左にメニュー、右に各章の画面を表示します。
import { lessons, exercises } from './router.js'
</script>

<template>
  <div class="layout">
    <nav class="sidebar">
      <RouterLink to="/" class="brand">Vue 3 基礎研修</RouterLink>

      <p class="group">Day 1</p>
      <RouterLink v-for="item in lessons.slice(0, 6)" :key="item.path" :to="item.path">
        {{ item.title }}
      </RouterLink>
      <RouterLink v-for="item in exercises.slice(0, 2)" :key="item.path" :to="item.path">
        {{ item.title }}
      </RouterLink>

      <p class="group">Day 2</p>
      <RouterLink v-for="item in lessons.slice(6)" :key="item.path" :to="item.path">
        {{ item.title }}
      </RouterLink>
      <RouterLink v-for="item in exercises.slice(2)" :key="item.path" :to="item.path">
        {{ item.title }}
      </RouterLink>
      <RouterLink to="/final">最終課題 タスク管理アプリ</RouterLink>
    </nav>

    <main class="content">
      <!-- URL に対応するコンポーネントがここに表示される -->
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  min-height: 100vh;
}
.sidebar {
  width: 260px;
  flex-shrink: 0;
  background: #2c3e50;
  padding: 16px 0;
  display: flex;
  flex-direction: column;
}
.sidebar a {
  color: #dfe6ec;
  text-decoration: none;
  padding: 6px 20px;
  font-size: 14px;
}
.sidebar a:hover {
  background: #34495e;
}
/* 現在のページのリンクには RouterLink が自動で router-link-exact-active クラスを付ける */
.sidebar a.router-link-exact-active {
  background: #42b883;
  color: #fff;
}
.sidebar .brand {
  font-weight: bold;
  font-size: 18px;
  margin-bottom: 8px;
}
.group {
  color: #8fa4b8;
  font-size: 12px;
  margin: 16px 20px 4px;
  letter-spacing: 0.1em;
}
.content {
  flex: 1;
  padding: 24px 40px;
  max-width: 960px;
}
</style>
