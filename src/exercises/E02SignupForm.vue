<!--
  演習2 会員登録フォーム（Day 1：第5〜6章の復習）
  TODO 1〜4 を埋めてください。解答は solutions/exercises/ フォルダにあります。
-->
<script setup>
import { ref, computed } from 'vue'

const form = ref({
  name: '',
  email: '',
  password: '',
  plan: 'free',
  agree: false
})

const plans = [
  { value: 'free', label: '無料プラン' },
  { value: 'standard', label: 'スタンダード（月額 500 円）' },
  { value: 'premium', label: 'プレミアム（月額 1,000 円）' }
]

const result = ref(null)

// TODO 1: 入力チェック。エラーがある項目だけメッセージを入れたオブジェクトを返す computed
//   ・name：空なら「名前を入力してください」
//   ・email：「@」を含まなければ「メールアドレスの形式が正しくありません」
//   ・password：8 文字未満なら「パスワードは 8 文字以上にしてください」
//   ・agree：false なら「利用規約に同意してください」
//   例）{ name: '名前を入力してください', agree: '利用規約に同意してください' }
const errors = computed(() => {
  const e = {}
  return e
})

// TODO 2: errors にキーが 1 つもなければ true を返す computed（ヒント：Object.keys(...).length）
const canSubmit = computed(() => false)

function onSubmit() {
  if (!canSubmit.value) return
  // パスワードは表示しない
  result.value = { name: form.value.name, email: form.value.email, plan: form.value.plan }
}
</script>

<template>
  <h1>演習2 会員登録フォーム</h1>
  <ul class="requirements">
    <li>各入力欄の下に、エラーがあるときだけ赤字でメッセージを表示する</li>
    <li>エラーが 1 つでもあれば「登録」ボタンを押せない</li>
    <li>登録すると、入力内容（パスワード以外）が下に表示される</li>
  </ul>

  <!-- TODO 3: 各入力欄に v-model を付けて form の各項目と結びつける（名前は .trim を付ける） -->
  <!-- TODO 4: 各入力欄の下に、errors.〇〇 があるときだけ <p class="error"> で表示する -->
  <form @submit.prevent="onSubmit" class="form">
    <label>
      名前
      <input />
    </label>

    <label>
      メールアドレス
      <input type="email" />
    </label>

    <label>
      パスワード（8 文字以上）
      <input type="password" />
    </label>

    <label>
      プラン
      <select>
        <option v-for="plan in plans" :key="plan.value" :value="plan.value">{{ plan.label }}</option>
      </select>
    </label>

    <label class="inline"><input type="checkbox" /> 利用規約に同意する</label>

    <div><button type="submit" :disabled="!canSubmit">登録</button></div>
  </form>

  <div v-if="result">
    <h2>登録内容</h2>
    <p>名前：{{ result.name }}</p>
    <p>メール：{{ result.email }}</p>
    <p>プラン：{{ plans.find((p) => p.value === result.plan).label }}</p>
  </div>
</template>

<style scoped>
.form {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 420px;
}
.form label {
  display: flex;
  flex-direction: column;
}
.form label.inline {
  flex-direction: row;
  gap: 4px;
}
.error {
  margin: 0;
}
</style>
