<!--
  第2章 テンプレート構文
  ・テキスト補間     {{ 式 }}
  ・属性バインディング v-bind:属性名="式"   省略形 :属性名="式"
  ・イベント         v-on:イベント名="処理" 省略形 @イベント名="処理"
  ※ ref は第3章で詳しく説明します。ここでは「画面に反映される変数」と考えてください。
-->
<script setup>
import { ref } from 'vue'

const message = ref('ボタンを押してください')
const docsUrl = 'https://ja.vuejs.org/'
const isActive = ref(true)
const fontSize = ref(16)

function sayHello() {
  message.value = 'こんにちは！'
}

function greet(name) {
  message.value = `${name}さん、こんにちは！`
}
</script>

<template>
  <h1>第2章 テンプレート構文</h1>

  <!-- v-pre を付けた要素の中は Vue が処理しないので {{ }} をそのまま表示できる -->
  <h2>1. テキスト補間 <code v-pre>{{ }}</code></h2>
  <p>メッセージ：{{ message }}</p>
  <p>文字数：{{ message.length }}</p>

  <h2>2. 属性バインディング（:）</h2>
  <p>
    <!-- href に変数 docsUrl の値が入る -->
    <a :href="docsUrl" target="_blank">Vue 公式ドキュメント（日本語）</a>
  </p>
  <!-- :class にオブジェクトを渡すと、値が true のクラスだけ付く -->
  <p :class="{ active: isActive }">isActive が true のとき、この文字は緑色・太字になります。</p>
  <!-- :style でスタイルも動的に変えられる -->
  <p :style="{ fontSize: fontSize + 'px' }">この文字のサイズは {{ fontSize }}px です。</p>
  <button :disabled="!isActive">isActive が false だと押せないボタン</button>

  <h2>3. イベント（@）</h2>
  <button @click="sayHello">挨拶する</button>
  <button @click="greet('田中')">田中さんに挨拶</button>
  <button @click="isActive = !isActive">isActive を切り替え（今：{{ isActive }}）</button>
  <button @click="fontSize += 2">文字を大きく</button>
  <button @click="fontSize -= 2">文字を小さく</button>

  <h2>やってみよう</h2>
  <ol>
    <li>「佐藤さんに挨拶」ボタンを追加してみましょう。</li>
    <li><code>@click</code> を <code>@dblclick</code>（ダブルクリック）に変えて動きを確かめましょう。</li>
    <li>文字サイズが 30px を超えたら「大きすぎ！」と表示してみましょう（ヒント：<code v-pre>{{ 条件 ? A : B }}</code>）。</li>
  </ol>
</template>

<style scoped>
.active {
  color: #42b883;
  font-weight: bold;
}
</style>
