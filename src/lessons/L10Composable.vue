<!--
  第10章 コンポーザブル（ロジックの再利用）
  ref や computed を使った処理を「use〇〇」という関数に切り出して、複数のコンポーネントで使い回す。
  ファイル：src/composables/useCounter.js, src/composables/useLocalStorage.js
-->
<script setup>
import { reactive } from 'vue'
import { useCounter } from '../composables/useCounter.js'
import { useLocalStorage } from '../composables/useLocalStorage.js'

// 呼ぶたびに別々の状態ができる
// reactive() で包むと、template で counterA.count と書いても .value なしで値が出る
const counterA = reactive(useCounter(0))
const counterB = reactive(useCounter(100))

// 分割代入で取り出すこともできる
const { count, double, increment, reset } = useCounter(5)

// 再読み込みしても残るメモ
const memo = useLocalStorage('vue3-training-memo', '')
</script>

<template>
  <h1>第10章 コンポーザブル</h1>

  <h2>1. useCounter を 3 回使う</h2>
  <p>
    A：{{ counterA.count }}
    <button @click="counterA.increment()">+1</button>
    <button @click="counterA.reset()">リセット</button>
  </p>
  <p>
    B：{{ counterB.count }}
    <button @click="counterB.decrement()">-1</button>
    <button @click="counterB.reset()">リセット</button>
  </p>
  <p>
    C：{{ count }}（2 倍：{{ double }}）
    <button @click="increment">+1</button>
    <button @click="reset">リセット</button>
  </p>
  <p class="note">A・B・C は同じ関数から作られていますが、状態は別々です。</p>

  <h2>2. useLocalStorage</h2>
  <textarea v-model="memo" rows="4" cols="50" placeholder="ここに書いて、ページを再読み込みしてみてください"></textarea>
  <p>{{ memo.length }} 文字</p>

  <h2>やってみよう</h2>
  <ol>
    <li><code>useCounter</code> に「最大値」を引数で指定できるようにしましょう。</li>
    <li>第5章のフォームの名前欄を <code>useLocalStorage</code> で保存してみましょう。</li>
  </ol>
</template>
