<!--
  第6章 computed と watch
  ・computed … 他の値から「計算して作る値」。依存する値が変わったときだけ再計算（キャッシュされる）
  ・watch    … 値の変化を「きっかけに処理を実行」する（ログ、保存、API 呼び出しなど）
  使い分けの目安：画面に表示する値を作る → computed ／ 何かを実行する → watch
-->
<script setup>
import { ref, computed, watch } from 'vue'

const items = ref([
  { id: 1, name: 'ノート', price: 150, quantity: 2 },
  { id: 2, name: 'ボールペン', price: 100, quantity: 3 },
  { id: 3, name: '付箋', price: 300, quantity: 1 }
])
const taxRate = 0.1

// --- computed ---
const subtotal = computed(() => {
  return items.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
})
const tax = computed(() => Math.floor(subtotal.value * taxRate))
const total = computed(() => subtotal.value + tax.value)

// 検索キーワードで絞り込む（v-for + v-if の代わりにこちらを使う）
const keyword = ref('')
const filteredItems = computed(() => {
  return items.value.filter((item) => item.name.includes(keyword.value))
})

// --- watch ---
const history = ref([])
watch(keyword, (newValue, oldValue) => {
  history.value.unshift(`「${oldValue}」→「${newValue}」`)
})

// 合計金額が 1,000 円を超えたら一度だけお知らせ
const notice = ref('')
watch(total, (value) => {
  notice.value = value > 1000 ? '合計が 1,000 円を超えました！' : ''
})

// 数値を「1,234」の形にする関数（ふつうの関数）
function yen(value) {
  return value.toLocaleString('ja-JP') + ' 円'
}
</script>

<template>
  <h1>第6章 computed と watch</h1>

  <h2>1. computed：合計金額の計算</h2>
  <table>
    <thead>
      <tr>
        <th>商品</th>
        <th>単価</th>
        <th>数量</th>
        <th>小計</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="item in items" :key="item.id">
        <td>{{ item.name }}</td>
        <td>{{ yen(item.price) }}</td>
        <td><input v-model.number="item.quantity" type="number" min="0" class="qty" /></td>
        <td>{{ yen(item.price * item.quantity) }}</td>
      </tr>
    </tbody>
  </table>
  <p>小計：{{ yen(subtotal) }} ／ 消費税：{{ yen(tax) }} ／ <strong>合計：{{ yen(total) }}</strong></p>
  <p v-if="notice" class="error">{{ notice }}</p>

  <h2>2. computed：絞り込み</h2>
  <input v-model="keyword" placeholder="商品名で検索" />
  <ul>
    <li v-for="item in filteredItems" :key="item.id">{{ item.name }}</li>
  </ul>
  <p v-if="filteredItems.length === 0">該当する商品がありません。</p>

  <h2>3. watch：変更履歴</h2>
  <ul>
    <li v-for="(log, index) in history" :key="index">{{ log }}</li>
  </ul>

  <h2>やってみよう</h2>
  <ol>
    <li>商品の「合計点数」（数量の合計）を computed で表示しましょう。</li>
    <li>合計が 2,000 円以上なら 10% 割引した金額を表示しましょう。</li>
    <li>履歴が 5 件を超えたら古いものを消すように watch を直しましょう。</li>
  </ol>
</template>

<style scoped>
table {
  border-collapse: collapse;
}
th,
td {
  border: 1px solid #cfd8dc;
  padding: 4px 12px;
}
th {
  background: #eceff1;
}
.qty {
  width: 64px;
}
</style>
