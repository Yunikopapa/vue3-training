<!--
  演習2 会員登録フォーム【解答例】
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

// TODO 1
const errors = computed(() => {
  const e = {}
  if (form.value.name === '') {
    e.name = '名前を入力してください'
  }
  if (!form.value.email.includes('@')) {
    e.email = 'メールアドレスの形式が正しくありません'
  }
  if (form.value.password.length < 8) {
    e.password = 'パスワードは 8 文字以上にしてください'
  }
  if (!form.value.agree) {
    e.agree = '利用規約に同意してください'
  }
  return e
})

// TODO 2
const canSubmit = computed(() => Object.keys(errors.value).length === 0)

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

  <form @submit.prevent="onSubmit" class="form">
    <label>
      名前
      <input v-model.trim="form.name" />
    </label>
    <p v-if="errors.name" class="error">{{ errors.name }}</p>

    <label>
      メールアドレス
      <input v-model="form.email" type="email" />
    </label>
    <p v-if="errors.email" class="error">{{ errors.email }}</p>

    <label>
      パスワード（8 文字以上）
      <input v-model="form.password" type="password" />
    </label>
    <p v-if="errors.password" class="error">{{ errors.password }}</p>

    <label>
      プラン
      <select v-model="form.plan">
        <option v-for="plan in plans" :key="plan.value" :value="plan.value">{{ plan.label }}</option>
      </select>
    </label>

    <label class="inline"><input v-model="form.agree" type="checkbox" /> 利用規約に同意する</label>
    <p v-if="errors.agree" class="error">{{ errors.agree }}</p>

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
