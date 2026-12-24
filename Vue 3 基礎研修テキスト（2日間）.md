# Vue 3 基礎研修テキスト（2日間）

2026年12月20日 · @SHEN

## はじめに

本研修は、Vue 3 を初めて使う開発者が 2 日間で「小さな画面を自分で作れる」状態になることを目指します。講師による講義やグループでの討論はなく、各自がこのテキストに沿って一人で進める自習形式です。テキストを読み、手元の PC でサンプルを動かし、書き換え、演習を解く流れで進めます。

### 対象者

- HTML / CSS / JavaScript の基本（変数、関数、配列、オブジェクト）が分かる方
- Vue や React などのフレームワークは初めての方

### 研修のゴール

1. Vite で作った Vue 3 プロジェクトを VS Code から起動・修正できる
2. `<script setup>` と Composition API（`ref` / `reactive` / `computed` / `watch`）で画面の状態を扱える
3. `v-bind` / `v-on` / `v-if` / `v-for` / `v-model` を使い分けられる
4. 画面をコンポーネントに分割し、`props` と `emit` で親子間のデータをやり取りできる
5. JSON データを取得して一覧・詳細画面を Vue Router で作れる

### 進め方

- 配布された `vue3-training` フォルダを各自の PC にコピーして作業します。
- 各章は「説明 → サンプル（`src/lessons/`）を動かす → 少し書き換えてみる」の順です。
- 演習（`src/exercises/`）はファイル内の `TODO` を埋めます。解答は `solutions` フォルダにあります。
- 詰まったときは、下の「詰まったときの手順」に沿って自分で解決します。

### 詰まったときの手順

1. ブラウザで F12 を押し、Console の赤いエラーメッセージを読む
2. 付録の「よくあるエラーと対処」に同じ症状がないか確認する
3. その章のサンプル（`src/lessons/`）の書き方と自分のコードを見比べる
4. 公式ドキュメント（付録の参考リンク）でエラーメッセージや API 名を調べる
5. 15 分調べても解決しなければ、`solutions` フォルダの解答を見る（付録の「解答の使い方」を参照）

解答を見たあとは、写して終わりにせず、自分のコードとどこが違ったかを振り返りメモに一行書いておきましょう。

### 使用技術

| 項目 | 内容 |
| --- | --- |
| フレームワーク | Vue 3.5 系（Composition API / `<script setup>`） |
| ビルドツール | Vite 6 系 |
| ルーティング | Vue Router 4 系 |
| 言語 | JavaScript（TypeScript は本研修では扱いません） |
| エディタ | VS Code ＋ 拡張機能「Vue - Official」 |

## 2日間の計画表

研修は 12/29（火）と 12/30（水）の 9:30〜18:00、昼休憩は 12:00〜13:00 です。時間割は目安です。各枠の終わりに「到達チェック」を自分で確認し、遅れているときは下の「進度の調整」を参考に予定を組み替えてください。

### Day 1（12/29）：Vue の基本文法

| 時間 | 内容 | 使うファイル | 到達チェック |
| --- | --- | --- | --- |
| 09:30〜10:00 | オリエンテーション・環境確認 | README.md | `npm run dev` で画面が表示される |
| 10:00〜10:45 | 第1章 Vue とは・プロジェクト構成 | L01Hello.vue | SFC の 3 ブロックを説明できる |
| 10:45〜11:30 | 第2章 テンプレート構文 | L02Template.vue | `{{ }}`・`:`・`@` を書ける |
| 11:30〜12:00 | 第3章 リアクティビティ | L03Reactivity.vue | `ref` と `.value` の関係が分かる |
| 12:00〜13:00 | 昼休憩 |  |  |
| 13:00〜13:50 | 第4章 条件分岐とリスト描画 | L04Directives.vue | `v-for` に `key` を付けられる |
| 13:50〜14:40 | 第5章 フォームと v-model | L05Form.vue | 入力値を画面に即時反映できる |
| 14:40〜15:30 | 第6章 computed と watch | L06Computed.vue | 使い分けを一言で説明できる |
| 15:30〜15:45 | 休憩 |  |  |
| 15:45〜16:45 | 演習1 買い物リスト | E01ShoppingList.vue | 追加・削除・残数表示が動く |
| 16:45〜17:30 | 演習2 会員登録フォーム | E02SignupForm.vue | 入力チェックが動く |
| 17:30〜18:00 | 自己チェック | – | Day 1 の振り返りチェックを記入済み |

### Day 2（12/30）：コンポーネントとアプリ作成

| 時間 | 内容 | 使うファイル | 到達チェック |
| --- | --- | --- | --- |
| 09:30〜09:45 | Day 1 の復習・未完了分の補完 | – | Day 1 の振り返りチェックがすべて埋まる |
| 09:45〜11:00 | 第7章 コンポーネント・props・emit・slot | L07Components.vue | 親→子・子→親のデータの流れを書ける |
| 11:00〜11:45 | 第8章 ライフサイクルとデータ取得 | L08Fetch.vue | `onMounted` で JSON を取得できる |
| 11:45〜12:00 | 演習3 商品カードの部品化（前半） | E03ProductCards.vue | – |
| 12:00〜13:00 | 昼休憩 |  |  |
| 13:00〜13:30 | 演習3（後半） | E03ProductCards.vue | props と emit で動く |
| 13:30〜14:20 | 第9章 Vue Router | L09Router.vue | 一覧→詳細の画面遷移を作れる |
| 14:20〜14:50 | 第10章 コンポーザブル | L10Composable.vue | ロジックを関数に切り出せる |
| 14:50〜15:00 | 休憩 |  |  |
| 15:00〜17:00 | 最終課題 タスク管理アプリ | src/final/ | 必須要件がすべて動く |
| 17:00〜17:45 | セルフレビュー・解答との比較 | – | 評価の観点をすべて自己確認 |
| 17:45〜18:00 | 振り返りメモ作成・提出 | – | – |

演習4（ユーザー一覧の取得）は早く終わった人向けの追加課題です。時間が足りない場合は、第10章を自習に回して最終課題の時間を確保してください。

### 進度の調整

遅れているとき（目安：予定より 30 分以上の遅れ）は、次の順に省略して最終課題の時間を確保してください。

1. 各章の「やってみよう」は 1 問だけ解き、残りは研修後に回す
2. 演習で 15 分以上止まったら、`solutions` フォルダの解答を取り込み（付録の「解答の使い方」）、内容を読んで理解してから次へ進む
3. 第10章は読むだけにして、最終課題に進む

予定より早く進んでいるときは、各章の「やってみよう」をすべて解く → 演習4 → 最終課題の発展要件の順に取り組んでください。

### 研修の成果物

2 日目の最後に、`node_modules` フォルダを除いた `vue3-training` フォルダを zip にまとめ、チームリーダーが指定した場所に提出します。zip に次のものが含まれていることを確認してください。

- 演習 1〜3（演習4 は任意）と最終課題のコード（`src/` フォルダ）
- 記入済みの振り返りメモ `REFLECTION.md`（フォルダ直下にひな形があります）

`node_modules` は容量が大きく、`npm install` でいつでも作り直せるため含めません。

## 環境構築

研修開始までに、各自の PC で下の手順を済ませ、トップ画面が表示されることを確認してください。`npm install` はネットワーク環境によって数分かかります。

### 必要なツール

| ツール | バージョン | 確認コマンド |
| --- | --- | --- |
| Node.js | 22 系以上の LTS（20.19 以上なら可） | `node -v` |
| npm | Node.js に同梱 | `npm -v` |
| VS Code | 最新版 | – |
| VS Code 拡張機能 | Vue - Official（ID：Vue.volar） | – |

vue3-training フォルダを VS Code で開くと、右下に「推奨拡張機能をインストールしますか？」と表示されます。「インストール」を押せば Vue - Official が入ります。

### 起動手順

1. 配布された `vue3-training` フォルダを任意の場所（例：`C:\work\vue3-training`）にコピーする
2. VS Code の「ファイル > フォルダーを開く」でそのフォルダを開き、「ターミナル > 新しいターミナル」を開く
3. 次のコマンドを順に実行する

```bash
npm install    # 依存パッケージのインストール（初回のみ）
npm run dev    # 開発サーバー起動
```

4. ブラウザで `http://localhost:5173` が開き、「Vue 3 基礎研修へようこそ」と表示されれば完了
5. 止めるときはターミナルで `Ctrl + C`

### フォルダ構成

```text
vue3-training/
├─ index.html          … HTML の入り口（<div id="app"> がある）
├─ package.json        … 依存パッケージと npm スクリプト
├─ vite.config.js      … Vite の設定
├─ REFLECTION.md       … 振り返りメモのひな形（最後に記入して提出）
├─ public/data/        … 第8章・演習4で取得する JSON
├─ src/
│  ├─ main.js          … アプリの起動処理
│  ├─ App.vue          … 左メニュー付きの外枠
│  ├─ router.js        … 画面（URL）の一覧
│  ├─ lessons/         … 各章のサンプル（L01〜L10）
│  ├─ exercises/       … 演習（E01〜E04）。TODO を埋める
│  ├─ composables/     … 第10章のコンポーザブル
│  └─ final/           … 最終課題
└─ solutions/          … 演習と最終課題の解答（画面には表示されない）
```

### 解答フォルダ

| フォルダ | 内容 |
| --- | --- |
| `solutions/exercises/` | 演習 1〜4 の解答（`src/exercises/` と同じファイル名） |
| `solutions/final/` | 最終課題の解答例（`src/final/` と同じファイル名＋ `components/`） |

解答は自分で取り組んだあとに見ましょう。`solutions/` 内のファイルはアプリから読み込まれないため、開いても画面には影響しません。

画面左のメニューは章・演習のファイルと 1 対 1 で対応しています。ファイルを保存するとブラウザが自動で更新されます（HMR）。

## Day 1：Vue の基本文法

Day 1 では 1 つのコンポーネントの中で「データを持ち、画面に出し、操作で変える」までを身につけます。各章のサンプルを開き、最後の「やってみよう」を必ず手を動かして試してください。

### 第1章 Vue とは・プロジェクト構成

Vue は「データが変わると画面が自動で書き換わる」UI フレームワークです。DOM を直接操作する代わりに、データを変更することで画面を更新します。

`.vue` ファイルは SFC（単一ファイルコンポーネント）と呼ばれ、3 つのブロックでできています。

| ブロック | 役割 |
| --- | --- |
| `<script setup>` | JavaScript。データや処理を書く |
| `<template>` | HTML。画面の見た目を書く |
| `<style scoped>` | CSS。このコンポーネントだけに効く |

```vue
<script setup>
const name = '研修生'
</script>

<template>
  <p>こんにちは、{{ name }}さん！</p>
</template>

<style scoped>
p { color: #42b883; }
</style>
```

起動の流れは `index.html` → `src/main.js`（`createApp(App).mount('#app')`）→ `App.vue` です。

**サンプル：** `src/lessons/L01Hello.vue`

### 第2章 テンプレート構文

テンプレートでは 3 つの書き方を覚えれば、ほとんどの画面が作れます。

| 書き方 | 意味 | 例 |
| --- | --- | --- |
| `{{ 式 }}` | テキストを表示 | `{{ message }}` |
| `:属性="式"`（v-bind） | 属性に値を渡す | `:href="url"`、`:disabled="!ok"` |
| `@イベント="処理"`（v-on） | イベントで処理を実行 | `@click="save"` |

```vue
<a :href="docsUrl">公式ドキュメント</a>
<p :class="{ active: isActive }">有効なとき緑色</p>
<button @click="greet('田中')">挨拶</button>
```

`:class` にオブジェクトを渡すと、値が `true` のクラスだけが付きます。

**サンプル：** `src/lessons/L02Template.vue`

### 第3章 リアクティビティ（ref と reactive）

画面に反映したい値は、必ず `ref` か `reactive` で作ります。ただの変数を変更しても画面は変わりません。

```js
import { ref, reactive } from 'vue'

const count = ref(0)
count.value++            // script の中では .value が必要

const user = reactive({ name: '山田', age: 25 })
user.age++               // reactive は .value 不要
```

- template の中では `ref` も `.value` なしで書けます（`{{ count }}`）。
- 迷ったら `ref` を使えば OK です。現場でも `ref` 中心の書き方が主流です。

**よくあるミス：** script の中で `.value` を付け忘れる。エラーにならず値が変わらないだけのことが多いので、Console を確認しましょう。

**サンプル：** `src/lessons/L03Reactivity.vue`

### 第4章 条件分岐とリスト描画

| ディレクティブ | 動き | 使いどころ |
| --- | --- | --- |
| `v-if` / `v-else-if` / `v-else` | 条件が偽なら要素を作らない | 表示が切り替わる頻度が低い |
| `v-show` | CSS で隠すだけ | 頻繁に表示・非表示を切り替える |
| `v-for` | 配列の数だけ繰り返す | 一覧表示 |

```vue
<p v-if="score >= 80">A</p>
<p v-else-if="score >= 60">B</p>
<p v-else>C</p>

<tr v-for="member in members" :key="member.id">
  <td>{{ member.name }}</td>
</tr>
```

`v-for` には必ず一意な `:key`（id など）を付けます。配列の index を key にすると、削除や並び替えで表示が崩れることがあります。

**サンプル：** `src/lessons/L04Directives.vue`

### 第5章 フォームと v-model

`v-model` は入力欄と変数を双方向に結びつけます。入力すると変数が変わり、変数を変えると入力欄も変わります。

| 入力欄 | 変数の型 |
| --- | --- |
| `input` / `textarea` | 文字列 |
| `input type="checkbox"`（1 つ） | true / false |
| `input type="checkbox"`（複数、同じ変数） | 配列 |
| `input type="radio"` / `select` | 選ばれた value |

```vue
<form @submit.prevent="onSubmit">
  <input v-model.trim="name" />
  <input v-model.number="age" type="number" />
  <button :disabled="!agree">送信</button>
</form>
```

- `.trim`：前後の空白を除く　`.number`：数値に変換する
- `@submit.prevent`：フォーム送信時のページ再読み込みを止める

**サンプル：** `src/lessons/L05Form.vue`

### 第6章 computed と watch

|  | computed | watch |
| --- | --- | --- |
| 目的 | 他の値から計算した値を作る | 値の変化をきっかけに処理を実行する |
| 戻り値 | あり（画面に表示する） | なし |
| 例 | 合計金額、絞り込んだ一覧 | ログ出力、保存、API 呼び出し |

```js
const subtotal = computed(() =>
  items.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
)

watch(keyword, (newValue, oldValue) => {
  console.log(`${oldValue} → ${newValue}`)
})
```

`computed` は依存する値が変わったときだけ再計算され、結果がキャッシュされます。一覧の絞り込みは `v-for` と `v-if` を同じ要素に書かず、`computed` で行います。

**サンプル：** `src/lessons/L06Computed.vue`

### 演習1 買い物リスト（60 分）

**ファイル：** `src/exercises/E01ShoppingList.vue`

- 品名を入力して追加できる（空欄では追加されない）
- チェックで購入済みにし、取り消し線を付ける
- 削除できる
- 未購入の件数を `computed` で表示する
- （発展）一覧が空のとき「リストは空です」と表示する

**ヒント：** 削除は `items.value = items.value.filter(...)`、件数は `filter(...).length` で作れます。

### 演習2 会員登録フォーム（45 分）

**ファイル：** `src/exercises/E02SignupForm.vue`

- 各入力欄を `v-model` で `form` と結びつける
- 入力チェック結果を `errors`（computed）で作り、エラーのある欄の下に赤字で出す
- エラーが 1 つでもあれば「登録」を押せない

**ヒント：** エラーの有無は `Object.keys(errors.value).length === 0` で判定できます。

### Day 1 の振り返りチェック

- [ ] `ref` の値を script で変更するとき `.value` が必要な理由を説明できる
- [ ] `v-if` と `v-show` の違いを説明できる
- [ ] `v-for` に `:key` を付ける理由を説明できる
- [ ] `computed` と `watch` の使い分けを説明できる
- [ ] 演習 1・2 の TODO をすべて埋めて動作を確認した

## Day 2：コンポーネントとアプリ作成

Day 2 では画面を部品（コンポーネント）に分け、データ取得と画面遷移を加えて、小さなアプリを組み立てられるようになります。

### 第7章 コンポーネント・props・emit・slot

データは「親から子へ props」、イベントは「子から親へ emit」で流します。子は props を直接書き換えません。

| 方向 | 仕組み | 子の書き方 | 親の書き方 |
| --- | --- | --- | --- |
| 親 → 子 | props | `defineProps({ name: String })` | `<UserCard :name="user.name" />` |
| 子 → 親 | emit | `const emit = defineEmits(['like'])` / `emit('like', 値)` | `<LikeButton @like="onLike" />` |
| 親 → 子（HTML） | slot | `<slot />`、`<slot name="header" />` | `<template #header>…</template>` |

```vue
<!-- 子：LikeButton.vue -->
<script setup>
import { ref } from 'vue'
const props = defineProps({ label: { type: String, default: 'いいね' } })
const emit = defineEmits(['like'])
const count = ref(0)
function onClick() {
  count.value++
  emit('like', props.label)
}
</script>

<template>
  <button @click="onClick">{{ label }}（{{ count }}）</button>
</template>
```

```vue
<!-- 親 -->
<script setup>
import LikeButton from './components/LikeButton.vue'
function onLike(label) { console.log(label + ' が押された') }
</script>

<template>
  <LikeButton label="Vue" @like="onLike" />
</template>
```

`defineProps` と `defineEmits` は import 不要です。文字列はそのまま `label="Vue"`、変数や数値は `:age="40"` のように `:` を付けて渡します。

**サンプル：** `src/lessons/L07Components.vue`（子は `src/lessons/components/`）

### 第8章 ライフサイクルとデータ取得

コンポーネントには「作られる → 表示される → 消える」というライフサイクルがあります。研修ではよく使う 2 つだけ覚えます。

| フック | 実行タイミング | 主な用途 |
| --- | --- | --- |
| `onMounted` | 画面に表示された直後 | データ取得、初期処理 |
| `onUnmounted` | 画面から消える直前 | タイマー停止などの後片付け |

```js
const posts = ref([])
const loading = ref(false)
const errorMessage = ref('')

async function fetchPosts() {
  loading.value = true
  try {
    const response = await fetch('/data/posts.json')
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    posts.value = await response.json()
  } catch (error) {
    errorMessage.value = '取得に失敗しました'
  } finally {
    loading.value = false
  }
}

onMounted(fetchPosts)
```

画面側は「読み込み中」「エラー」「データあり」を `v-if` / `v-else-if` / `v-else` で出し分けます。この 3 状態のパターンは実案件の API 連携でもそのまま使えます。

**サンプル：** `src/lessons/L08Fetch.vue`（データは `public/data/posts.json`）

### 演習3 商品カードの部品化（45 分）

**ファイル：** `src/exercises/E03ProductCards.vue`、`src/exercises/components/ProductCard.vue`

- 1 ファイルに書かれた商品カードを `ProductCard` コンポーネントに切り出す
- `ProductCard` は props で `product` を受け取る
- 「カートに入れる」で `emit('add-to-cart', 商品id)` を親に通知する
- 在庫の減算は親（データを持っている側）が行う

**ヒント：** 親では `<ProductCard v-for="product in products" :key="product.id" :product="product" @add-to-cart="addToCart" />` の形になります。

### 第9章 Vue Router

Vue Router は URL ごとに表示するコンポーネントを切り替えます。研修アプリの左メニューもこの仕組みで動いています（設定は `src/router.js`）。

| 要素 | 役割 |
| --- | --- |
| `routes` 配列 | URL とコンポーネントの対応表 |
| `<RouterLink to="/path">` | 画面遷移するリンク |
| `<RouterView />` | 対応するコンポーネントの表示場所 |
| `useRoute()` | 今の URL の情報を読む |
| `useRouter()` | `router.push('/path')`、`router.back()` で遷移する |

```js
// src/router.js（抜粋）
{ path: '/router-demo', component: () => import('./lessons/router-demo/UserListView.vue') },
{ path: '/router-demo/:id', component: () => import('./lessons/router-demo/UserDetailView.vue'), props: true },
```

```vue
<!-- 詳細画面：:id を props で受け取る -->
<script setup>
import { computed } from 'vue'
import { users } from './users.js'
const props = defineProps({ id: { type: String, required: true } })
const user = computed(() => users.find((u) => u.id === Number(props.id)))
</script>
```

URL のパラメータは常に文字列です。数値の id と比べるときは `Number()` で変換します。

**サンプル：** `src/lessons/L09Router.vue`、`src/lessons/router-demo/`

### 第10章 コンポーザブル

`ref` や `computed` を使ったロジックを `use〇〇` という関数に切り出すと、複数のコンポーネントで使い回せます。呼ぶたびに別々の状態が作られます。

```js
// src/composables/useCounter.js
import { ref, computed } from 'vue'

export function useCounter(initialValue = 0) {
  const count = ref(initialValue)
  const double = computed(() => count.value * 2)
  const increment = () => count.value++
  return { count, double, increment }
}
```

```js
// 使う側
const { count, double, increment } = useCounter(5)
```

`useLocalStorage` は値を localStorage に自動保存する例です。最終課題の `useTasks.js` も同じ考え方で作られています。

**サンプル：** `src/lessons/L10Composable.vue`、`src/composables/`

### 演習4 ユーザー一覧（追加課題）

**ファイル：** `src/exercises/E04UserList.vue`

早く終わった人向けです。`/data/users.json` を `onMounted` で取得し、キーワードと「有効なユーザーのみ」で絞り込んで表示します。件数を「○ 件 / 全 ○ 件」で表示します。

### Day 2 の振り返りチェック

- [ ] props と emit を使った親子のデータの流れを図に描ける
- [ ] 子が props を直接書き換えてはいけない理由を説明できる
- [ ] `onMounted` でデータを取得し、読み込み中・エラーを出し分けられる
- [ ] ルート定義を追加し、`RouterLink` と `router.push` で遷移できる

## 最終課題：タスク管理アプリ

2 日間の内容を組み合わせて、一覧・詳細の 2 画面を持つタスク管理アプリを 2 時間で作ります。データの保存処理は `src/final/useTasks.js` に用意済みなので、画面とコンポーネントの実装に集中してください。

### 要件

| 区分 | 要件 | 使う知識 |
| --- | --- | --- |
| 必須1 | 件名（必須）と期限（任意）を入力してタスクを追加できる | v-model、@submit.prevent |
| 必須2 | 一覧表示し、完了 / 未完了の切り替えと削除ができる | v-for、:class、@click |
| 必須3 | 「すべて / 未完了 / 完了」で表示を切り替えられる | computed |
| 必須4 | 未完了の件数を表示する | computed |
| 必須5 | 件名をクリックすると詳細画面（`/final/tasks/:id`）に移動し、戻れる | RouterLink、props、useRouter |
| 必須6 | フォームと 1 行分をコンポーネントに分ける | props、emit |
| 発展 | 詳細画面でメモを編集できる | v-model |
| 発展 | 期限切れのタスクを赤く表示する | computed、:class |
| 発展 | 期限順に並び替えられる | computed、sort |

### 用意されているもの

| ファイル | 内容 |
| --- | --- |
| `src/final/useTasks.js` | `tasks`、`addTask(title, dueDate)`、`removeTask(id)`、`toggleTask(id)`、`findTask(id)`。変更は localStorage に自動保存 |
| `src/final/TaskListPage.vue` | 一覧画面の雛形（`/final`） |
| `src/final/TaskDetailPage.vue` | 詳細画面の雛形（`/final/tasks/:id`、id は props で受け取り済み） |

```js
// TaskListPage.vue での使い方
import { useTasks } from './useTasks.js'
const { tasks, addTask, removeTask, toggleTask } = useTasks()
```

### 進め方

1. まず `TaskListPage.vue` 1 ファイルで必須1〜4 を動かす（演習1 と同じ要領）
2. フォームを `components/TaskForm.vue`、1 行分を `components/TaskItem.vue` に切り出す（必須6）
3. `TaskItem` の件名を `RouterLink` にし、詳細画面を作る（必須5）
4. 時間が余ったら発展課題に進む

推奨するコンポーネント構成です。

```text
TaskListPage.vue（tasks を持つ）
├─ TaskForm.vue   … 入力欄を持ち、emit('add', { title, dueDate })
├─ TaskFilter.vue … （任意）表示切り替えボタン
└─ TaskItem.vue   … props: task ／ emit('toggle', id), emit('remove', id)
```

### セルフレビューと提出（17:00〜）

1. 下の「評価の観点」を自分でチェックし、できていない項目を直す
2. `solutions/final/` の解答例と自分のコードを見比べる（付録の「解答の使い方」）
3. `REFLECTION.md` に振り返りを書く（工夫した点、詰まった点と解決方法、解答との違い、理解が不安な章）
4. 「研修の成果物」の手順で提出する

### 評価の観点

- [ ] 必須1〜6 がすべて動く
- [ ] `v-for` に一意な `:key` が付いている
- [ ] 子コンポーネントが props を直接書き換えていない（変更は emit で親に依頼している）
- [ ] 表示用の値（件数・絞り込み結果）を `computed` で作っている
- [ ] 変数名・関数名から役割が分かる
- [ ] `REFLECTION.md` が記入されている

参考解答は `solutions/final/` フォルダにあります。必須要件を自力で作ってから見るようにしましょう。

## 付録

### 解答の使い方

| やりたいこと | 方法 |
| --- | --- |
| 解答を読む | VS Code で `solutions/exercises/E01ShoppingList.vue` などを開く |
| 自分のコードと解答を比べる | VS Code のエクスプローラーで自分のファイルを右クリック →「比較対象の選択」、解答ファイルを右クリック →「選択項目と比較」 |
| 解答で追いつく（演習） | 自分のファイルを `E01ShoppingList_mine.vue` などに名前を変えて残し、解答ファイルを `src/exercises/` にコピーする |
| 解答で追いつく（最終課題） | `solutions/final/` の `TaskListPage.vue`・`TaskDetailPage.vue` と `components/` フォルダをまとめて `src/final/` にコピーする |

演習3 の解答は `E03ProductCards.vue` と `components/ProductCard.vue` の 2 ファイルで 1 組です。両方コピーしてください。

### よくあるエラーと対処

| 症状 | 原因 | 対処 |
| --- | --- | --- |
| `npm` が見つからない | Node.js 未インストール、またはターミナルが古い | Node.js をインストールし VS Code を再起動 |
| `npm install` が失敗する | 社内プロキシ | `npm config set proxy` 等で社内プロキシを設定する（社内の設定手順を参照） |
| 画面が真っ白 | JavaScript のエラー | F12 → Console の赤いエラーを読む |
| 値を変えても画面が変わらない | `ref` を使っていない、`.value` の付け忘れ | 第3章を見直す |
| `v-for` で警告が出る | `:key` がない、重複している | 一意な id を `:key` に指定 |
| コンポーネントが表示されない | import 忘れ、ファイル名の綴り違い | `import X from './X.vue'` を確認 |
| 子で props を変更すると警告 | props は読み取り専用 | `emit` で親に変更を依頼する |
| `.vue` の色分けや補完が効かない | 拡張機能が未導入 | Vue - Official を入れる |

### 参考リンク

- [Vue.js 公式ドキュメント（日本語）](https://ja.vuejs.org/guide/introduction.html)
- [Vue.js 公式チュートリアル（日本語）](https://ja.vuejs.org/tutorial/)
- [Vue Router 公式ドキュメント（日本語）](https://router.vuejs.org/ja/)
- [Vite 公式ドキュメント（日本語）](https://ja.vite.dev/guide/)
- [Pinia 公式ドキュメント](https://pinia.vuejs.org/)
