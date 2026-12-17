<script setup>
import { formatPrice } from "../data/products.js";

defineProps({
  line: { type: Object, required: true },
});
defineEmits(["change", "set", "remove"]);
</script>

<template>
  <article class="line">
    <div class="line__media" aria-hidden="true">圖</div>
    <div class="line__body">
      <h3 class="line__title">{{ line.name }}</h3>
      <p class="line__price">{{ formatPrice(line.price) }}</p>
      <div class="qty">
        <button class="qty__btn" type="button" aria-label="減少數量" @click="$emit('change', line.id, -1)">−</button>
        <input
          class="qty__input"
          type="number"
          min="1"
          step="1"
          :value="line.quantity"
          :aria-label="`${line.name} 數量`"
          @change="$emit('set', line.id, $event.target.value)"
        />
        <button class="qty__btn" type="button" aria-label="增加數量" @click="$emit('change', line.id, 1)">+</button>
      </div>
    </div>
    <div class="line__side">
      <strong>{{ formatPrice(line.price * line.quantity) }}</strong>
      <button class="btn btn--text" type="button" @click="$emit('remove', line.id)">移除</button>
    </div>
  </article>
</template>
