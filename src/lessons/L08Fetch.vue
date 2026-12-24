<!--
  第8章 ライフサイクルとデータ取得
  コンポーネントには「作られる → 画面に表示される → 消える」という一生（ライフサイクル）がある。
  ・onMounted   … 画面に表示された直後に 1 回実行（データ取得の定番の場所）
  ・onUnmounted … 画面から消える直前に実行（タイマーの停止などの後片付け）
-->
<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// --- データ取得 ---
const posts = ref([])
const loading = ref(false)
const errorMessage = ref('')

// 動きを分かりやすくするため、わざと待つ関数
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function fetchPosts(url = '/data/posts.json') {
  loading.value = true
  errorMessage.value = ''
  try {
    await wait(800) // 実際の API の待ち時間のつもり
    const response = await fetch(url) // public/data/posts.json を取得
    if (!response.ok) {
      throw new Error(`HTTP エラー：${response.status}`)
    }
    posts.value = await response.json()
  } catch (error) {
    errorMessage.value = `データの取得に失敗しました（${error.message}）`
    posts.value = []
  } finally {
    loading.value = false // 成功しても失敗しても最後に必ず実行
  }
}

// --- 時計（後片付けの例） ---
const now = ref(new Date().toLocaleTimeString('ja-JP'))
let timerId = null

onMounted(() => {
  console.log('L08Fetch：onMounted')
  fetchPosts()
  timerId = setInterval(() => {
    now.value = new Date().toLocaleTimeString('ja-JP')
  }, 1000)
})

onUnmounted(() => {
  // 止めないと、別の画面に移動してもタイマーが動き続ける
  console.log('L08Fetch：onUnmounted（タイマー停止）')
  clearInterval(timerId)
})
</script>

<template>
  <h1>第8章 ライフサイクルとデータ取得</h1>

  <h2>1. 時計（onMounted / onUnmounted）</h2>
  <p>現在時刻：{{ now }}</p>
  <p class="note">Console を開いたまま別の章へ移動すると「onUnmounted」が表示されます。</p>

  <h2>2. JSON の取得</h2>
  <button @click="fetchPosts()" :disabled="loading">再読み込み</button>
  <button @click="fetchPosts('/data/not-found.json')" :disabled="loading">わざと失敗させる</button>

  <p v-if="loading">読み込み中…</p>
  <p v-else-if="errorMessage" class="error">{{ errorMessage }}</p>
  <ul v-else>
    <li v-for="post in posts" :key="post.id">
      <strong>{{ post.title }}</strong>（{{ post.author }}）<br />
      <small>{{ post.body }}</small>
    </li>
  </ul>

  <h2>やってみよう</h2>
  <ol>
    <li><code>public/data/posts.json</code> に記事を 1 件追加して、再読み込みしてみましょう。</li>
    <li>記事の件数を「全 ○ 件」と表示しましょう。</li>
    <li><code>onUnmounted</code> の <code>clearInterval</code> をコメントアウトし、何が起きるか Console で確かめましょう。</li>
  </ol>
</template>
