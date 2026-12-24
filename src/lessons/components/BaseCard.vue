<!--
  子コンポーネント：枠だけを提供するカード
  <slot> は「親が中身を差し込む場所」
  name 付きの slot（名前付きスロット）で複数の差し込み口を作れる
-->
<template>
  <div class="base-card">
    <header>
      <!-- 親が #header を渡さなかったときは、slot の中身（既定値）が表示される -->
      <slot name="header">タイトルなし</slot>
    </header>
    <div class="body">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.base-card {
  border: 1px solid #42b883;
  border-radius: 8px;
  margin: 8px 0;
  overflow: hidden;
}
header {
  background: #42b883;
  color: #fff;
  padding: 4px 12px;
  font-weight: bold;
}
.body {
  padding: 8px 12px;
}
</style>
