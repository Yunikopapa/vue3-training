<!--
  第9章 Vue Router
  URL ごとに表示するコンポーネントを切り替える仕組み。設定は src/router.js にあります。
  ・<RouterLink to="/path">  … ページ遷移するリンク（<a> の代わり）
  ・<RouterView />           … URL に対応するコンポーネントの表示場所（App.vue にあります）
  ・useRoute()               … 今の URL の情報（パラメータなど）を読む
  ・useRouter()              … プログラムから画面遷移する（router.push など）
-->
<script setup>
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

function goToUser(id) {
  router.push(`/router-demo/${id}`)
}
</script>

<template>
  <h1>第9章 Vue Router</h1>

  <h2>1. 今の URL の情報</h2>
  <p>route.path：<code>{{ route.path }}</code></p>

  <h2>2. RouterLink で移動</h2>
  <p><RouterLink to="/router-demo">ユーザー一覧デモへ</RouterLink></p>

  <h2>3. router.push で移動</h2>
  <button @click="goToUser(1)">ID 1 の詳細へ</button>
  <button @click="goToUser(2)">ID 2 の詳細へ</button>
  <button @click="router.push('/')">トップへ</button>

  <h2>4. ルート定義（src/router.js より抜粋）</h2>
  <pre v-pre>
{ path: '/router-demo', component: () => import('./lessons/router-demo/UserListView.vue') },
{ path: '/router-demo/:id', component: () => import('./lessons/router-demo/UserDetailView.vue'), props: true },
</pre>
  <p class="note">
    <code>:id</code> は「ルートパラメータ」です。<code>/router-demo/3</code> にアクセスすると id = "3"（文字列）になります。
    <code>props: true</code> を付けると、コンポーネント側で <code>defineProps</code> として受け取れます。
  </p>

  <h2>やってみよう</h2>
  <ol>
    <li>存在しない ID（例：<code>/router-demo/99</code>）にアクセスしたときの表示を確かめましょう。</li>
    <li>詳細画面に「次のユーザーへ」ボタンを追加してみましょう。</li>
    <li><code>src/router.js</code> に新しいページ（例：<code>/about</code>）を追加してみましょう。</li>
  </ol>
</template>

<style scoped>
pre {
  background: #263238;
  color: #eceff1;
  padding: 12px;
  border-radius: 4px;
  font-size: 13px;
  overflow-x: auto;
}
</style>
