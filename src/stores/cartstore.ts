import { toast } from 'vue-sonner'
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Product } from '../types/product'

export const useCartStore = defineStore(
  'cart',
  () => {
    const items = ref<number[]>([])

    const count = computed(() => items.value.length)

    const addToCart = (product: Product) => {
      if (items.value.includes(product.id)) toast.error('Product already in cart')
      else {
        items.value.push(product.id)
        toast.success('Product added to cart')
      }

      setTimeout(() => {
        toast.dismiss()
      }, 3000)
    }

    return { items, count, addToCart, toast }
  },
  {
    persist: true,
  },
)
