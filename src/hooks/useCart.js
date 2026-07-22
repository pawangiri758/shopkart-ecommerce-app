import { useSelector } from 'react-redux'

// Convenience hook that also computes derived cart totals
export function useCart() {
  const items = useSelector((state) => state.cart.items)

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return { items, totalItems, totalPrice }
}
