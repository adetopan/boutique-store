<script setup>
import CartLine from "./CartLine.vue";
import { formatPrice } from "../data/products.js";

defineProps({
  open: { type: Boolean, default: false },
  lines: { type: Array, required: true },
  totalQuantity: { type: Number, required: true },
  totalPrice: { type: Number, required: true },
});
defineEmits(["close", "change", "set", "remove", "checkout"]);
</script>

<template>
  <aside class="drawer" :class="{ 'drawer--open': open }" aria-label="購物車">
    <header class="drawer__header">
      <div>
        <h2>購物車</h2>
        <p class="drawer__meta">共 {{ totalQuantity }} 件</p>
      </div>
      <button class="icon-btn" type="button" aria-label="關閉購物車" @click="$emit('close')">×</button>
    </header>
    <div class="drawer__body">
      <p v-if="lines.length === 0" class="status">購物車是空的</p>
      <CartLine
        v-for="line in lines"
        :key="line.id"
        :line="line"
        @change="(id, delta) => $emit('change', id, delta)"
        @set="(id, qty) => $emit('set', id, qty)"
        @remove="$emit('remove', $event)"
      />
    </div>
    <footer class="drawer__footer">
      <p class="total">
        <span>總計 {{ totalQuantity }} 件</span>
        <strong>{{ formatPrice(totalPrice) }}</strong>
      </p>
      <button class="btn btn--accent" type="button" @click="$emit('checkout')">結帳</button>
    </footer>
  </aside>
</template>
