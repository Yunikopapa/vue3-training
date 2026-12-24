<!--
  演習1 買い物リスト（Day 1：第2〜6章の復習）
  TODO 1〜6 を順番に埋めてください。解答は solutions/exercises/ フォルダにあります。
-->
<script setup>
import { ref, computed } from 'vue'

const newItem = ref('')
const items = ref([
  { id: 1, name: '牛乳', done: false },
  { id: 2, name: 'パン', done: true }
])
let nextId = 3

// TODO 1: newItem が空（空白のみも含む）でなければ items に追加し、入力欄を空にする
//         追加する形：{ id: nextId, name: 入力値, done: false }  追加後に nextId を 1 増やす
function addItem() {}

// TODO 2: 引数 id と一致するアイテムを items から削除する（ヒント：filter）
function removeItem(id) {}

// TODO 3: done が false（未購入）のアイテムの数を返す computed にする
const remainingCount = computed(() => 0)
</script>

<template>
  <h1>演習1 買い物リスト</h1>
  <ul class="requirements">
    <li>入力欄に品名を入れて「追加」で一覧に追加される（空欄では追加されない）</li>
    <li>チェックを付けると「購入済み」になり、取り消し線が付く</li>
    <li>「削除」で一覧から消える</li>
    <li>未購入の件数が表示される</li>
    <li>（発展）一覧が空のときは「リストは空です」と表示する</li>
  </ul>

  <form @submit.prevent="addItem">
    <!-- TODO 4: v-model で newItem と結びつける -->
    <input placeholder="例：たまご" />
    <button type="submit">追加</button>
  </form>

  <p>未購入：{{ remainingCount }} 件</p>

  <ul>
    <!--
      TODO 5: v-for で items を表示する（:key には id を指定）
        ・チェックボックスは v-model で item.done と結びつける
        ・品名の span には、done が true のとき class "done" を付ける（:class）
        ・「削除」ボタンで removeItem(item.id) を呼ぶ
    -->
    <li>
      <input type="checkbox" />
      <span>ここに品名</span>
      <button>削除</button>
    </li>
  </ul>

  <!-- TODO 6（発展）: items が空のとき「リストは空です」と表示する -->
</template>
