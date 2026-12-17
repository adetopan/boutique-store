<script setup>
import { formatPrice } from "../data/products.js";

defineProps({
  product: { type: Object, required: true },
});
defineEmits(["add"]);
</script>

<template>
  <article class="card">
    <div class="card__media" aria-hidden="true">{{ product.category }}</div>
    <h2 class="card__title">{{ product.name }}</h2>
    <p class="card__price">{{ formatPrice(product.price) }}</p>
    <button class="btn btn--primary" type="button" @click="$emit('add', product)">
      加入購物車
    </button>
  </article>
</template>
