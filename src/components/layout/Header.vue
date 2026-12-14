<script setup lang="ts">
import { useCartStore } from '../../stores/cartstore.ts'

const cartStore = useCartStore()
</script>

<template>
  <header class="header">
    <div class="header-inner">
      <div class="header-left">
        <h1>My Store</h1>
      </div>
      <div class="header-right">
        <div class="header-cart" aria-label="Cart items">
          <span>Cart</span>
          <span class="header-cart-count">{{ cartStore.count }}</span>
        </div>
      </div>
    </div>
  </header>
</template>
