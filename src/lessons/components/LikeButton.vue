<!--
  子コンポーネント：いいねボタン
  defineEmits で「親に通知するイベント」を宣言する
  emit('イベント名', 渡す値) で親に知らせる
-->
<script setup>
import { ref } from 'vue'

const props = defineProps({
  label: { type: String, default: 'いいね' }
})
const emit = defineEmits(['like'])

// 子が自分で持つ状態（親からは見えない）
const count = ref(0)

function onClick() {
  count.value++
  emit('like', props.label) // 親に「押されたよ」と、どのボタンかを伝える
}
</script>

<template>
  <button @click="onClick">👍 {{ label }}（{{ count }}）</button>
</template>
