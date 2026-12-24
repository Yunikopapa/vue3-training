// 最終課題：タスクのデータと操作をまとめたコンポーザブル（このファイルは完成済み。読んで使い方を理解しましょう）
//
// ポイント：tasks を関数の「外」で作っているので、一覧画面と詳細画面のどちらから
// useTasks() を呼んでも同じデータを共有できます（簡易的な状態管理）。
// 本格的なアプリでは Pinia というライブラリを使います。
import { ref, watch } from 'vue'

const STORAGE_KEY = 'vue3-training-tasks'

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

const tasks = ref(loadTasks())

// tasks が変わるたびに localStorage に保存 → 再読み込みしてもデータが残る
watch(
  tasks,
  (value) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
  },
  { deep: true }
)

export function useTasks() {
  /**
   * タスクを追加する
   * @param {string} title 件名（必須）
   * @param {string} dueDate 期限（'2026-12-31' の形式。空文字なら期限なし）
   */
  function addTask(title, dueDate = '') {
    tasks.value.push({
      id: Date.now(),
      title,
      dueDate,
      memo: '',
      done: false,
      createdAt: new Date().toISOString()
    })
  }

  /** id のタスクを削除する */
  function removeTask(id) {
    tasks.value = tasks.value.filter((task) => task.id !== id)
  }

  /** id のタスクの完了 / 未完了を切り替える */
  function toggleTask(id) {
    const task = findTask(id)
    if (task) task.done = !task.done
  }

  /** id のタスクを探す（URL から来た文字列の id でも OK） */
  function findTask(id) {
    return tasks.value.find((task) => task.id === Number(id))
  }

  return { tasks, addTask, removeTask, toggleTask, findTask }
}
