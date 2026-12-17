<script setup>
defineProps({
  toasts: { type: Array, required: true },
});
defineEmits(["dismiss"]);
</script>

<template>
  <div class="toasts" aria-live="polite">
    <button
      v-for="toast in toasts"
      :key="toast.id"
      class="toast"
      type="button"
      @click="$emit('dismiss', toast.id)"
    >
      {{ toast.message }}
    </button>
  </div>
</template>
