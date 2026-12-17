import { defineStore } from "pinia";
import { computed, ref } from "vue";

export const useCartStore = defineStore("cart", () => {
  const lines = ref([]);
  const drawerOpen = ref(false);
  const dialog = ref(null);
  const checkingOut = ref(false);
  const toasts = ref([]);
  let toastSeq = 0;

  const totalQuantity = computed(() =>
    lines.value.reduce((sum, line) => sum + line.quantity, 0)
  );

  const totalPrice = computed(() =>
    lines.value.reduce((sum, line) => sum + line.price * line.quantity, 0)
  );

  function pushToast(message) {
    const id = ++toastSeq;
    toasts.value.push({ id, message });
    window.setTimeout(() => {
      toasts.value = toasts.value.filter((toast) => toast.id !== id);
    }, 2600);
  }

  function findLine(productId) {
    return lines.value.find((line) => line.id === productId);
  }

  function addItem(product) {
    const existing = findLine(product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      lines.value.push({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
      });
    }
    pushToast(`已將「${product.name}」加入購物車`);
  }

  function setQuantity(productId, rawQuantity) {
    const line = findLine(productId);
    if (!line) return;

    const parsed = Number(rawQuantity);
    if (!Number.isFinite(parsed)) return;

    const next = Math.floor(parsed);
    if (next <= 0) {
      dialog.value = { type: "remove", productId, name: line.name };
      return;
    }
    line.quantity = next;
  }

  function changeQuantity(productId, delta) {
    const line = findLine(productId);
    if (!line) return;
    setQuantity(productId, line.quantity + Number(delta));
  }

  function askRemove(productId) {
    const line = findLine(productId);
    if (!line) return;
    dialog.value = { type: "remove", productId, name: line.name };
  }

  function askCheckout() {
    if (lines.value.length === 0) {
      pushToast("購物車是空的");
      return;
    }
    dialog.value = { type: "checkout" };
  }

  function closeDialog() {
    if (checkingOut.value) return;
    dialog.value = null;
  }

  function confirmDialog() {
    if (!dialog.value) return;

    if (dialog.value.type === "remove") {
      const name = dialog.value.name;
      lines.value = lines.value.filter((line) => line.id !== dialog.value.productId);
      dialog.value = null;
      pushToast(`已移除「${name}」`);
      return;
    }

    checkingOut.value = true;
    const spent = totalPrice.value;
    window.setTimeout(() => {
      lines.value = [];
      checkingOut.value = false;
      dialog.value = null;
      drawerOpen.value = false;
      pushToast(`結帳成功，金額 ${spent.toLocaleString("zh-TW")} 元`);
    }, 900);
  }

  function toggleDrawer() {
    drawerOpen.value = !drawerOpen.value;
  }

  function closeDrawer() {
    drawerOpen.value = false;
  }

  function dismissToast(id) {
    toasts.value = toasts.value.filter((toast) => toast.id !== id);
  }

  return {
    lines,
    drawerOpen,
    dialog,
    checkingOut,
    toasts,
    totalQuantity,
    totalPrice,
    addItem,
    setQuantity,
    changeQuantity,
    askRemove,
    askCheckout,
    closeDialog,
    confirmDialog,
    toggleDrawer,
    closeDrawer,
    dismissToast,
  };
});
