import { computed, onMounted, ref } from "vue";
import { CATALOG } from "../data/products.js";
import { useDebouncedRef } from "./useDebouncedRef.js";

export function useProducts() {
  const products = ref([]);
  const loading = ref(true);
  const error = ref("");
  const keyword = ref("");
  const debouncedKeyword = useDebouncedRef(keyword, 250);

  const filtered = computed(() => {
    const query = debouncedKeyword.value.trim().toLowerCase();
    if (!query) return products.value;
    return products.value.filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    );
  });

  function load() {
    loading.value = true;
    error.value = "";
    window.setTimeout(() => {
      products.value = CATALOG.map((product) => ({ ...product }));
      loading.value = false;
    }, 600);
  }

  onMounted(load);

  return { products, filtered, loading, error, keyword, reload: load };
}
