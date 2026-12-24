<script setup>
import { lessons, exercises } from '../router.js'
</script>

<template>
  <h1>Vue 3 基礎研修へようこそ</h1>
  <p>この画面が表示されていれば、環境構築は完了です。</p>
  <p class="note">
    左のメニューから章を選んでください。各章の画面は <code>src/lessons/</code>、演習は
    <code>src/exercises/</code> のファイルに対応しています。ファイルを保存するとブラウザが自動で更新されます。
  </p>

  <h2>章の一覧</h2>
  <ul>
    <li v-for="item in lessons" :key="item.path">
      <RouterLink :to="item.path">{{ item.title }}</RouterLink>
    </li>
  </ul>

  <h2>演習の一覧</h2>
  <ul>
    <li v-for="item in exercises" :key="item.path">
      <RouterLink :to="item.path">{{ item.title }}</RouterLink>
    </li>
    <li><RouterLink to="/final">最終課題 タスク管理アプリ</RouterLink></li>
  </ul>
</template>
