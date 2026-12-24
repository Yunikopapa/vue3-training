<!--
  演習3 商品カードの部品化（Day 2：第7章の復習）
  今は 1 つのファイルに全部書かれています。カード部分を components/ProductCard.vue に切り出してください。
    1. components/ProductCard.vue の TODO を埋める（props と emit）
    2. このファイルの TODO A〜C を埋めて、ProductCard を使う形に書き換える
  解答は solutions/exercises/ フォルダにあります。
-->
<script setup>
import { ref, computed } from 'vue'
// TODO A: ProductCard を import する

const products = ref([
  { id: 1, name: 'ワイヤレスマウス', price: 2980, stock: 5 },
  { id: 2, name: 'メカニカルキーボード', price: 12800, stock: 2 },
  { id: 3, name: 'USB-C ハブ', price: 4500, stock: 0 },
  { id: 4, name: 'モニターアーム', price: 7800, stock: 3 }
])

const cart = ref([]) // カートに入れた商品の id を並べた配列

const cartTotal = computed(() => {
  return cart.value.reduce((sum, id) => {
    const product = products.value.find((p) => p.id === id)
    return sum + product.price
  }, 0)
})

function addToCart(id) {
  const product = products.value.find((p) => p.id === id)
  if (product.stock === 0) return
  product.stock--
  cart.value.push(id)
}
</script>

<template>
  <h1>演習3 商品カードの部品化</h1>
  <ul class="requirements">
    <li>カードの見た目と動きは今と同じまま、ProductCard コンポーネントに切り出す</li>
    <li>ProductCard は props で商品（product）を受け取る</li>
    <li>「カートに入れる」を押したら、emit で親に商品 id を通知する（イベント名：add-to-cart）</li>
    <li>在庫 0 の商品はボタンを押せず「在庫なし」と表示する</li>
  </ul>

  <p>カート：{{ cart.length }} 点 ／ 合計 {{ cartTotal.toLocaleString() }} 円</p>

  <div class="grid">
    <!-- TODO B: 下の div.card を丸ごと消し、ProductCard に置き換える -->
    <!-- TODO C: :product で商品を渡し、@add-to-cart で addToCart を呼ぶ -->
    <div v-for="product in products" :key="product.id" class="card">
      <h3>{{ product.name }}</h3>
      <p>{{ product.price.toLocaleString() }} 円</p>
      <p>在庫：{{ product.stock }}</p>
      <button :disabled="product.stock === 0" @click="addToCart(product.id)">
        {{ product.stock === 0 ? '在庫なし' : 'カートに入れる' }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 12px;
}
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
