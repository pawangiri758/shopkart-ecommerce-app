import { createSlice } from '@reduxjs/toolkit'
import { STORAGE_KEYS } from '../../utils/constants'

function loadOrdersFromStorage() {
  const raw = localStorage.getItem(STORAGE_KEYS.ORDERS)
  return raw ? JSON.parse(raw) : []
}

function saveOrdersToStorage(orders) {
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders))
}

const initialState = {
  items: loadOrdersFromStorage(), // { id, date, items, shipping, total, status }
}

const orderSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    placeOrder(state, action) {
      const newOrder = {
        id: `ORD-${Date.now()}`,
        date: new Date().toISOString(),
        status: 'Processing',
        ...action.payload,
      }
      state.items.unshift(newOrder)
      saveOrdersToStorage(state.items)
    },
  },
})

export const { placeOrder } = orderSlice.actions
export default orderSlice.reducer
