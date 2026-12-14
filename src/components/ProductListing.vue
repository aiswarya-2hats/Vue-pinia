<script setup lang="ts">
import ProductCard from './ProductCard.vue'
import { useProductStore } from '../stores/productStore'

const productStore = useProductStore()
</script>

<template>
  <div class="product-listing">
    <ProductCard v-for="product in productStore.products" :key="product.id" :product="product" />
  </div>
</template>
