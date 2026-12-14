import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getProducts } from '../services/productService'
import type { Product } from '../types/product.ts'

export const useProductStore = defineStore('product', () => {
  const products = ref<Product[]>([])
  const loading = ref(false)
  const error = ref('')

  const fetchProducts = async () => {
    loading.value = true
    error.value = '' // clear old error when fetching new products

    try {
      products.value = await getProducts()
    } catch (err) {
      error.value = 'Failed to fetch products'
      console.error(err)
    } finally {
      loading.value = false
    }
  }

  return {
    products,
    loading,
    error,
    fetchProducts,
  }
})
