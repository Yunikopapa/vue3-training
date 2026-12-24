// コンポーザブル：ref の値をブラウザの localStorage に自動保存する
// ページを再読み込みしても値が残る
import { ref, watch } from 'vue'

export function useLocalStorage(key, defaultValue) {
  let initialValue = defaultValue
  try {
    const saved = localStorage.getItem(key)
    if (saved !== null) {
      initialValue = JSON.parse(saved)
    }
  } catch {
    // 保存データが壊れていた場合は既定値を使う
  }

  const data = ref(initialValue)

  // 値が変わるたびに保存（配列やオブジェクトの中身の変化も検知するため deep: true）
  watch(
    data,
    (value) => {
      localStorage.setItem(key, JSON.stringify(value))
    },
    { deep: true }
  )

  return data
}
