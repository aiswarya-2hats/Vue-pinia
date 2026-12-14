import type { Product } from '../types/product.ts'

const BASE_URL = import.meta.env.VITE_BASE_URL

interface ProductResponse {
  products: Product[]
  total: number
  skip: number
  limit: number
}

export const getProducts = async (): Promise<Product[]> => {
  const response = await fetch(`${BASE_URL}/products`)

  if (!response.ok) {
    throw new Error('Failed to fetch products')
  }

  const data: ProductResponse = await response.json()

  return data.products
}
