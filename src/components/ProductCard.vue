<script setup lang="ts">
import type { Product } from '../types/product.ts'
import { useCartStore } from '../stores/cartStore.ts'

const props = defineProps<{
  product: Product
}>()

const cartStore = useCartStore()
</script>

<template>
  <article class="product-card">
    <div class="product-card-image">
      <img :src="props.product.thumbnail" :alt="props.product.title" />
    </div>
    <div class="product-card-content">
      <h3 class="product-card-title">{{ props.product.title }}</h3>
      <p class="product-card-description">{{ props.product.description }}</p>
      <div class="product-card-footer">
        <p class="product-card-price">${{ props.product.price }}</p>
        <button
          class="product-card-button"
          type="button"
          @click="cartStore.addToCart(props.product)"
        >
          Add to Cart
        </button>
      </div>
    </div>
  </article>
</template>
