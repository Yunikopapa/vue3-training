<!--
  第4章 条件分岐とリスト描画
  ・v-if / v-else-if / v-else … 条件に合うときだけ要素を作る
  ・v-show                    … 要素は常にあり、CSS(display:none)で隠すだけ
  ・v-for="item in list"      … 配列の数だけ繰り返す。:key には一意な値（id など）を必ず指定
-->
<script setup>
import { ref } from 'vue'

// --- 条件分岐 ---
const score = ref(70)
const showDetail = ref(true)

// --- リスト ---
const fruits = ref(['りんご', 'バナナ', 'みかん'])

const members = ref([
  { id: 1, name: '佐藤', role: 'リーダー' },
  { id: 2, name: '鈴木', role: 'メンバー' },
  { id: 3, name: '高橋', role: 'メンバー' }
])
let nextId = 4

function addMember() {
  members.value.push({ id: nextId, name: `新人${nextId}`, role: 'メンバー' })
  nextId++
}

function removeMember(id) {
  // filter で「id が一致しないもの」だけ残す = 削除
  members.value = members.value.filter((member) => member.id !== id)
}
</script>

<template>
  <h1>第4章 条件分岐とリスト描画</h1>

  <h2>1. v-if / v-else-if / v-else</h2>
  <p>点数：{{ score }}</p>
  <button @click="score -= 10">-10</button>
  <button @click="score += 10">+10</button>
  <p v-if="score >= 80">評価：A（すばらしい！）</p>
  <p v-else-if="score >= 60">評価：B（合格）</p>
  <p v-else>評価：C（もう少し）</p>

  <h2>2. v-show</h2>
  <button @click="showDetail = !showDetail">詳細を{{ showDetail ? '隠す' : '表示' }}</button>
  <p v-show="showDetail">ここが詳細です。開発者ツールで見ると、隠しても要素は残っています。</p>

  <h2>3. v-for（文字列の配列）</h2>
  <ul>
    <!-- 2 つ目の引数 index で番号が取れる -->
    <li v-for="(fruit, index) in fruits" :key="fruit">{{ index + 1 }}. {{ fruit }}</li>
  </ul>

  <h2>4. v-for（オブジェクトの配列）</h2>
  <button @click="addMember">メンバー追加</button>
  <table>
    <thead>
      <tr>
        <th>ID</th>
        <th>名前</th>
        <th>役割</th>
        <th></th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="member in members" :key="member.id">
        <td>{{ member.id }}</td>
        <td>{{ member.name }}</td>
        <td>
          <!-- v-for の中で v-if も使える -->
          <strong v-if="member.role === 'リーダー'">★ {{ member.role }}</strong>
          <span v-else>{{ member.role }}</span>
        </td>
        <td><button @click="removeMember(member.id)">削除</button></td>
      </tr>
    </tbody>
  </table>
  <p v-if="members.length === 0">メンバーがいません。</p>

  <h2>やってみよう</h2>
  <ol>
    <li>点数が 100 のときだけ「満点！」と表示してみましょう。</li>
    <li><code>fruits</code> に好きな果物を追加するボタンを作りましょう。</li>
    <li>メンバーの人数を「全 ○ 名」と表示してみましょう。</li>
  </ol>
  <p class="note">
    <code>v-if</code> と <code>v-for</code> を同じ要素に書くのは非推奨です。絞り込みは第6章の <code>computed</code> で行います。
  </p>
</template>

<style scoped>
table {
  border-collapse: collapse;
  margin-top: 8px;
}
th,
td {
  border: 1px solid #cfd8dc;
  padding: 4px 12px;
  text-align: left;
}
th {
  background: #eceff1;
}
</style>
