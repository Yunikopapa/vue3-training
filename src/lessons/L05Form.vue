<!--
  第5章 フォームと v-model
  v-model は「入力欄 ⇔ 変数」を双方向に結びつける。
    入力すると変数が変わる / 変数を変えると入力欄も変わる
  修飾子：.trim（前後の空白を除く） .number（数値に変換）
-->
<script setup>
import { ref } from 'vue'

const name = ref('')
const age = ref(20)
const comment = ref('')
const agree = ref(false)
const languages = ref([]) // チェックボックス複数 → 配列
const gender = ref('')
const prefecture = ref('東京都')
const prefectures = ['北海道', '東京都', '神奈川県', '大阪府', '福岡県']

const submitted = ref(null)

function onSubmit() {
  // @submit.prevent により、ページの再読み込み（ブラウザ標準の送信）は起きない
  submitted.value = {
    name: name.value,
    age: age.value,
    comment: comment.value,
    agree: agree.value,
    languages: languages.value,
    gender: gender.value,
    prefecture: prefecture.value
  }
}

function resetForm() {
  name.value = ''
  age.value = 20
  comment.value = ''
  agree.value = false
  languages.value = []
  gender.value = ''
  prefecture.value = '東京都'
  submitted.value = null
}
</script>

<template>
  <h1>第5章 フォームと v-model</h1>

  <form @submit.prevent="onSubmit" class="form">
    <label>
      名前（.trim）
      <input v-model.trim="name" placeholder="山田 太郎" />
    </label>
    <p>入力中の名前：「{{ name }}」</p>

    <label>
      年齢（.number）
      <input v-model.number="age" type="number" min="0" />
    </label>
    <p>来年は {{ age + 1 }} 歳（.number がないと文字列の連結になります）</p>

    <label>
      コメント
      <textarea v-model="comment" rows="3"></textarea>
    </label>

    <fieldset>
      <legend>使える言語（複数選択）</legend>
      <label><input v-model="languages" type="checkbox" value="JavaScript" /> JavaScript</label>
      <label><input v-model="languages" type="checkbox" value="Java" /> Java</label>
      <label><input v-model="languages" type="checkbox" value="Python" /> Python</label>
    </fieldset>

    <fieldset>
      <legend>性別（1 つ選択）</legend>
      <label><input v-model="gender" type="radio" value="男性" /> 男性</label>
      <label><input v-model="gender" type="radio" value="女性" /> 女性</label>
      <label><input v-model="gender" type="radio" value="回答しない" /> 回答しない</label>
    </fieldset>

    <label>
      都道府県
      <select v-model="prefecture">
        <option v-for="pref in prefectures" :key="pref" :value="pref">{{ pref }}</option>
      </select>
    </label>

    <label class="inline"><input v-model="agree" type="checkbox" /> 利用規約に同意する</label>

    <div>
      <button type="submit" :disabled="!agree">送信</button>
      <button type="button" @click="resetForm">リセット</button>
    </div>
  </form>

  <h2>送信結果</h2>
  <pre v-if="submitted">{{ submitted }}</pre>
  <p v-else>まだ送信されていません。</p>

  <h2>やってみよう</h2>
  <ol>
    <li>「メールアドレス」の入力欄を追加し、送信結果に含めましょう。</li>
    <li>名前が空のときは送信ボタンを押せないようにしましょう。</li>
    <li><code>.number</code> を外して「来年は ○ 歳」がどうなるか確かめましょう。</li>
  </ol>
</template>

<style scoped>
.form {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 480px;
}
.form label {
  display: flex;
  flex-direction: column;
}
.form fieldset label,
.form label.inline {
  flex-direction: row;
  gap: 4px;
  display: inline-flex;
  margin-right: 12px;
}
pre {
  background: #263238;
  color: #eceff1;
  padding: 12px;
  border-radius: 4px;
}
</style>
