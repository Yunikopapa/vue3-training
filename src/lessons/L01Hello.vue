<!--
  第1章 はじめての Vue
  .vue ファイル（SFC：単一ファイルコンポーネント）は次の 3 つのブロックでできています。
    script setup ブロック … JavaScript（データや処理）
    template ブロック     … HTML（画面の見た目）
    style scoped ブロック … CSS（このコンポーネントだけに効くスタイル）
-->
<script setup>
const title = 'はじめての Vue 3'
const name = '研修生'
const today = new Date().toLocaleDateString('ja-JP')
</script>

<template>
  <h1>第1章 はじめての Vue</h1>

  <div class="hello">
    <h2>{{ title }}</h2>
    <p>こんにちは、{{ name }}さん！</p>
    <p>今日は {{ today }} です。</p>
    <!-- {{ }} の中には JavaScript の「式」が書ける -->
    <p>1 + 1 = {{ 1 + 1 }}</p>
    <p>名前を大文字に：{{ 'vue'.toUpperCase() }}</p>
  </div>

  <h2>やってみよう</h2>
  <ol>
    <li><code>name</code> の値を自分の名前に変えて保存してみましょう。</li>
    <li><code>&lt;style scoped&gt;</code> の色を変えてみましょう。</li>
    <li>新しい変数 <code>hobby</code> を作って画面に表示してみましょう。</li>
  </ol>
  <p class="note">
    このファイルは <code>src/lessons/L01Hello.vue</code> です。保存するとブラウザが自動で更新されます（HMR）。
  </p>
</template>

<style scoped>
.hello {
  border: 2px solid #42b883;
  border-radius: 8px;
  padding: 8px 24px;
}
.hello h2 {
  color: #42b883;
  margin-top: 8px;
}
</style>
