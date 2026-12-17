import { ref, watch } from "vue";

export function useDebouncedRef(source, delay = 250) {
  const debounced = ref(source.value);
  let timer = 0;

  watch(source, (value) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      debounced.value = value;
    }, delay);
  });

  return debounced;
}
