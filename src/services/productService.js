import { products } from '../data/products'

// Simulates an async API call using local dummy data.
// Using a small delay keeps the loading states in the UI realistic.
const DELAY_MS = 300

function delay(data) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), DELAY_MS)
  })
}

export function fetchProducts() {
  return delay(products)
}

export function fetchProductById(id) {
  const product = products.find((p) => p.id === Number(id))
  return delay(product || null)
}
