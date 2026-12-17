<script setup>
defineProps({
  modelValue: { type: String, default: "" },
});
defineEmits(["update:modelValue"]);
</script>

<template>
  <label class="search">
    <span class="search__label">搜尋商品</span>
    <input
      class="search__input"
      type="search"
      :value="modelValue"
      placeholder="輸入名稱或分類，例如鍵盤、音訊"
      @input="$emit('update:modelValue', $event.target.value)"
    />
  </label>
</template>
