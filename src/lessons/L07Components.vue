<!--
  第7章 コンポーネント
  ・親 → 子：props でデータを渡す   <UserCard :name="..." />
  ・子 → 親：emit でイベントを通知   <LikeButton @like="..." />
  ・slot   ：親が子の中に HTML を差し込む
  データは「上から下へ（props）」、イベントは「下から上へ（emit）」と覚えましょう。
-->
<script setup>
import { ref } from 'vue'
// 使いたいコンポーネントを import するだけで、template で使える
import UserCard from './components/UserCard.vue'
import LikeButton from './components/LikeButton.vue'
import BaseCard from './components/BaseCard.vue'

const users = ref([
  { id: 1, name: '佐藤', age: 32, isAdmin: true },
  { id: 2, name: '鈴木', age: 26, isAdmin: false },
  { id: 3, name: '高橋', age: 24 } // isAdmin を省略 → default の false
])

const totalLikes = ref(0)
const lastLiked = ref('')

// 子の emit('like', label) を受け取る
function onLike(label) {
  totalLikes.value++
  lastLiked.value = label
}
</script>

<template>
  <h1>第7章 コンポーネント</h1>

  <h2>1. props（親 → 子）</h2>
  <UserCard name="田中" :age="40" is-admin />
  <UserCard v-for="user in users" :key="user.id" :name="user.name" :age="user.age" :is-admin="user.isAdmin" />
  <p class="note">
    文字列をそのまま渡すときは <code>name="田中"</code>、変数や数値を渡すときは <code>:age="40"</code> のように
    <code>:</code> を付けます。props 名は template では kebab-case（<code>is-admin</code>）で書くのが慣例です。
  </p>

  <h2>2. emit（子 → 親）</h2>
  <LikeButton label="Vue" @like="onLike" />
  <LikeButton label="React" @like="onLike" />
  <LikeButton label="Angular" @like="onLike" />
  <p>合計いいね：{{ totalLikes }}（最後に押されたのは「{{ lastLiked || 'まだなし' }}」）</p>

  <h2>3. slot（中身の差し込み）</h2>
  <BaseCard>
    <template #header>お知らせ</template>
    <p>12/29・12/30 は Vue 研修です。</p>
  </BaseCard>
  <BaseCard>
    <p>header を渡さないと「タイトルなし」と表示されます。</p>
  </BaseCard>

  <h2>やってみよう</h2>
  <ol>
    <li><code>UserCard</code> に <code>department</code>（部署）の props を追加しましょう。</li>
    <li><code>LikeButton</code> を押したときに、親側で「いいね数が 5 を超えたら表示」を追加しましょう。</li>
    <li><code>BaseCard</code> に <code>#footer</code> スロットを追加してみましょう。</li>
  </ol>
</template>
