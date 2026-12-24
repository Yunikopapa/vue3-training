<!--
  演習3 用の子コンポーネント
-->
<script setup>
// TODO 1: defineProps で product（Object 型、必須）を受け取る

// TODO 2: defineEmits で 'add-to-cart' イベントを宣言する

// TODO 3: ボタンが押されたら emit('add-to-cart', 商品の id) で親に通知する関数を作る
</script>

<template>
  <!-- TODO 4: E03ProductCards.vue の div.card の中身をここに移し、props の product を使って表示する -->
  <div class="card">
    <h3>商品名</h3>
  </div>
</template>

<style scoped>
.card {
  border: 1px solid #cfd8dc;
  border-radius: 8px;
  padding: 12px;
}
.card h3 {
  margin: 0 0 8px;
  font-size: 16px;
}
</style>
