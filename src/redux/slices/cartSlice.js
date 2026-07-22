import { createSlice } from '@reduxjs/toolkit'
import { STORAGE_KEYS } from '../../utils/constants'

function loadCartFromStorage() {
  const raw = localStorage.getItem(STORAGE_KEYS.CART)
  return raw ? JSON.parse(raw) : []
}

function saveCartToStorage(items) {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(items))
}

const initialState = {
  items: loadCartFromStorage(), // { id, name, price, image, quantity }
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action) {
      const { product, quantity } = action.payload
      const existingItem = state.items.find((item) => item.id === product.id)

      if (existingItem) {
        existingItem.quantity += quantity
      } else {
        state.items.push({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity,
        })
      }
      saveCartToStorage(state.items)
    },
    increaseQuantity(state, action) {
      const item = state.items.find((item) => item.id === action.payload)
      if (item) item.quantity += 1
      saveCartToStorage(state.items)
    },
    decreaseQuantity(state, action) {
      const item = state.items.find((item) => item.id === action.payload)
      if (item && item.quantity > 1) item.quantity -= 1
      saveCartToStorage(state.items)
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload)
      saveCartToStorage(state.items)
    },
    clearCart(state) {
      state.items = []
      saveCartToStorage(state.items)
    },
  },
})

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} = cartSlice.actions

export default cartSlice.reducer
