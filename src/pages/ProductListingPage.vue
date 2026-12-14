<script setup lang="ts">
import { onMounted } from 'vue'
import ProductListing from '../components/ProductListing.vue'
import { useProductStore } from '../stores/productStore.ts'

const productStore = useProductStore()

onMounted(() => {
  productStore.fetchProducts()
})
</script>

<template>
  <main class="product-listing-page">
    <header class="product-listing-header">
      <div class="product-listing-header-copy">
        <p class="product-listing-eyebrow">Catalog</p>
        <h2>All products</h2>
        <p>Browse the collection and add anything you like to your cart.</p>
      </div>
      <div v-if="!productStore.loading && !productStore.error" class="product-listing-count">
        <strong>{{ productStore.products.length }}</strong>
        {{ productStore.products.length === 1 ? 'product' : 'products' }}
      </div>
    </header>

    <div v-if="productStore.loading" class="product-listing-status" role="status">
      <span class="product-listing-spinner" aria-hidden="true" />
      <span>Loading products…</span>
    </div>
    <div
      v-else-if="productStore.error"
      class="product-listing-status product-listing-status--error"
      role="alert"
    >
      <span>{{ productStore.error }}</span>
    </div>
    <ProductListing v-else />
  </main>
</template>
