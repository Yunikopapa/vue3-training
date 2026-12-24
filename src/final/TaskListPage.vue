<!--
  最終課題 タスク管理アプリ（一覧画面）
  要件はテキストの「最終課題」の章、または下の画面表示を参照してください。

  おすすめの進め方
    1. まずはこのファイル 1 つで動くものを作る（演習1 と同じ要領）
    2. 動いたら、フォーム部分を components/TaskForm.vue に、1 行分を components/TaskItem.vue に切り出す
    3. 詳細画面（TaskDetailPage.vue）を作る
    4. 時間があれば発展課題へ
  データ操作は useTasks.js にある関数（addTask / removeTask / toggleTask / findTask）を使ってください。
  参考解答は solutions/final/ フォルダにあります（まずは見ずに挑戦しましょう）。
-->
<script setup>
import { useTasks } from './useTasks.js'

const { tasks, addTask, removeTask, toggleTask } = useTasks()

// ここから実装してください
</script>

<template>
  <h1>最終課題 タスク管理アプリ</h1>

  <ul class="requirements">
    <li>【必須1】件名（必須）と期限（任意）を入力してタスクを追加できる</li>
    <li>【必須2】タスクを一覧表示し、完了 / 未完了を切り替え、削除できる</li>
    <li>【必須3】「すべて / 未完了 / 完了」で表示を切り替えられる</li>
    <li>【必須4】未完了の件数を表示する</li>
    <li>【必須5】件名をクリックすると詳細画面（/final/tasks/:id）に移動し、戻れる</li>
    <li>【必須6】フォームと 1 行分の表示をコンポーネントに分ける（props / emit を使う）</li>
    <li>【発展】詳細画面でメモを編集できる ／ 期限切れを赤く表示 ／ 期限順の並び替え</li>
  </ul>

  <p>現在のタスク数：{{ tasks.length }}</p>
  <!-- ここから実装してください -->
</template>
