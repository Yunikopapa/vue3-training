// ルーター設定（第9章で詳しく学びます。Day 1 は「メニューの仕組み」とだけ理解すれば OK）
import { createRouter, createWebHistory } from 'vue-router'
import HomePage from './pages/HomePage.vue'
import NotFoundPage from './pages/NotFoundPage.vue'

// 左メニューに表示する章の一覧
export const lessons = [
  { path: '/lessons/01', title: '第1章 はじめての Vue', component: () => import('./lessons/L01Hello.vue') },
  { path: '/lessons/02', title: '第2章 テンプレート構文', component: () => import('./lessons/L02Template.vue') },
  { path: '/lessons/03', title: '第3章 リアクティビティ', component: () => import('./lessons/L03Reactivity.vue') },
  { path: '/lessons/04', title: '第4章 条件分岐とリスト', component: () => import('./lessons/L04Directives.vue') },
  { path: '/lessons/05', title: '第5章 フォームと v-model', component: () => import('./lessons/L05Form.vue') },
  { path: '/lessons/06', title: '第6章 computed と watch', component: () => import('./lessons/L06Computed.vue') },
  { path: '/lessons/07', title: '第7章 コンポーネント', component: () => import('./lessons/L07Components.vue') },
  { path: '/lessons/08', title: '第8章 ライフサイクルとデータ取得', component: () => import('./lessons/L08Fetch.vue') },
  { path: '/lessons/09', title: '第9章 Vue Router', component: () => import('./lessons/L09Router.vue') },
  { path: '/lessons/10', title: '第10章 コンポーザブル', component: () => import('./lessons/L10Composable.vue') }
]

// 左メニューに表示する演習の一覧
export const exercises = [
  { path: '/exercises/01', title: '演習1 買い物リスト', component: () => import('./exercises/E01ShoppingList.vue') },
  { path: '/exercises/02', title: '演習2 会員登録フォーム', component: () => import('./exercises/E02SignupForm.vue') },
  { path: '/exercises/03', title: '演習3 商品カードの部品化', component: () => import('./exercises/E03ProductCards.vue') },
  { path: '/exercises/04', title: '演習4 ユーザー一覧（追加課題）', component: () => import('./exercises/E04UserList.vue') }
]

const routes = [
  { path: '/', component: HomePage },
  ...lessons.map((item) => ({ path: item.path, component: item.component, meta: { title: item.title } })),
  ...exercises.map((item) => ({ path: item.path, component: item.component, meta: { title: item.title } })),

  // 第9章のデモ：一覧 → 詳細
  { path: '/router-demo', component: () => import('./lessons/router-demo/UserListView.vue') },
  // :id の部分が「ルートパラメータ」。props: true で id をコンポーネントの props として受け取れる
  { path: '/router-demo/:id', component: () => import('./lessons/router-demo/UserDetailView.vue'), props: true },

  // 最終課題
  { path: '/final', component: () => import('./final/TaskListPage.vue'), meta: { title: '最終課題 タスク管理' } },
  { path: '/final/tasks/:id', component: () => import('./final/TaskDetailPage.vue'), props: true },

  // どれにも一致しない URL
  { path: '/:pathMatch(.*)*', component: NotFoundPage }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 画面が切り替わるたびにブラウザのタブ名を変える
router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} | Vue 3 基礎研修` : 'Vue 3 基礎研修'
})

export default router
