<!--
  演習3 用の子コンポーネント【解答例】
-->
<script setup>
// TODO 1
const props = defineProps({
  product: { type: Object, required: true }
})

// TODO 2
const emit = defineEmits(['add-to-cart'])

// TODO 3
// 子は props.product.stock を直接書き換えない。「押された」ことだけを親に伝える
function onAdd() {
  emit('add-to-cart', props.product.id)
}
</script>

<template>
  <!-- TODO 4 -->
  <div class="card">
    <h3>{{ product.name }}</h3>
    <p>{{ product.price.toLocaleString() }} 円</p>
    <p>在庫：{{ product.stock }}</p>
    <button :disabled="product.stock === 0" @click="onAdd">
      {{ product.stock === 0 ? '在庫なし' : 'カートに入れる' }}
    </button>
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
