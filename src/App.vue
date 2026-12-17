<script setup>
import SearchBox from "./components/SearchBox.vue";
import ProductGrid from "./components/ProductGrid.vue";
import CartDrawer from "./components/CartDrawer.vue";
import ConfirmDialog from "./components/ConfirmDialog.vue";
import ToastStack from "./components/ToastStack.vue";
import { useProducts } from "./composables/useProducts.js";
import { useCartStore } from "./stores/cart.js";

const { keyword, filtered, loading, error, reload } = useProducts();
const cart = useCartStore();
</script>

<template>
  <div class="page">
    <header class="topbar">
      <h1>精品商店</h1>
      <button class="cart-btn" type="button" @click="cart.toggleDrawer()">
        購物車
        <span class="cart-btn__count">{{ cart.totalQuantity }}</span>
      </button>
    </header>

    <SearchBox v-model="keyword" />

    <ProductGrid
      :products="filtered"
      :loading="loading"
      :error="error"
      :keyword="keyword"
      @add="cart.addItem"
      @retry="reload"
    />
  </div>

  <div v-if="cart.drawerOpen" class="backdrop" @click="cart.closeDrawer()"></div>

  <CartDrawer
    :open="cart.drawerOpen"
    :lines="cart.lines"
    :total-quantity="cart.totalQuantity"
    :total-price="cart.totalPrice"
    @close="cart.closeDrawer()"
    @change="cart.changeQuantity"
    @set="cart.setQuantity"
    @remove="cart.askRemove"
    @checkout="cart.askCheckout"
  />

  <ConfirmDialog
    :dialog="cart.dialog"
    :lines="cart.lines"
    :total-price="cart.totalPrice"
    :total-quantity="cart.totalQuantity"
    :busy="cart.checkingOut"
    @cancel="cart.closeDialog"
    @confirm="cart.confirmDialog"
  />

  <ToastStack :toasts="cart.toasts" @dismiss="cart.dismissToast" />
</template>
