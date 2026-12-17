<script setup>
import { formatPrice } from "../data/products.js";

defineProps({
  dialog: { type: Object, default: null },
  lines: { type: Array, required: true },
  totalPrice: { type: Number, required: true },
  totalQuantity: { type: Number, required: true },
  busy: { type: Boolean, default: false },
});
defineEmits(["cancel", "confirm"]);
</script>

<template>
  <div v-if="dialog" class="modal" role="presentation" @click.self="$emit('cancel')">
    <div class="modal__panel" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
      <h2 id="dialog-title">{{ dialog.type === "checkout" ? "確認結帳" : "移除商品" }}</h2>
      <p v-if="dialog.type === 'remove'">確定要從購物車移除「{{ dialog.name }}」嗎？</p>
      <div v-else>
        <p>即將結帳 {{ totalQuantity }} 件商品。</p>
        <ul class="summary">
          <li v-for="line in lines" :key="line.id">
            <span>{{ line.name }} × {{ line.quantity }}</span>
            <span>{{ formatPrice(line.price * line.quantity) }}</span>
          </li>
        </ul>
        <p class="summary__total">應付 {{ formatPrice(totalPrice) }}</p>
      </div>
      <div class="modal__actions">
        <button class="btn btn--ghost" type="button" :disabled="busy" @click="$emit('cancel')">取消</button>
        <button class="btn btn--accent" type="button" :disabled="busy" @click="$emit('confirm')">
          {{ busy ? "處理中..." : dialog.type === "checkout" ? "確認結帳" : "確認移除" }}
        </button>
      </div>
    </div>
  </div>
</template>
