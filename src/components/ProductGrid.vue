<script setup>
import ProductCard from "./ProductCard.vue";

defineProps({
  products: { type: Array, required: true },
  loading: { type: Boolean, default: false },
  error: { type: String, default: "" },
  keyword: { type: String, default: "" },
});
defineEmits(["add", "retry"]);
</script>

<template>
  <section>
    <p v-if="loading" class="status">載入中...</p>
    <p v-else-if="error" class="status status--error">
      {{ error }}
      <button class="btn btn--ghost" type="button" @click="$emit('retry')">重試</button>
    </p>
    <p v-else-if="products.length === 0" class="status">找不到符合「{{ keyword }}」的商品</p>
    <div v-else class="grid">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
        @add="$emit('add', $event)"
      />
    </div>
  </section>
</template>
