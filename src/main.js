// アプリの入り口（エントリーポイント）
import { createApp } from 'vue'
import App from './App.vue'
import router from './router.js'
import './style.css'

// 1. App.vue をルートコンポーネントとしてアプリを作る
// 2. ルーター（画面遷移の仕組み）を登録する
// 3. index.html の <div id="app"> に描画する
createApp(App).use(router).mount('#app')
