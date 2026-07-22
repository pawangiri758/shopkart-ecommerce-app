import { useDispatch } from 'react-redux'
import { FaTrash } from 'react-icons/fa'
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from '../../redux/slices/cartSlice'
import QuantitySelector from '../common/QuantitySelector'
import { formatCurrency } from '../../utils/formatCurrency'

// A single row in the cart, with quantity controls and a remove button
function CartItem({ item }) {
  const dispatch = useDispatch()

  return (
    <div className="flex items-center gap-4 border-b border-gray-100 py-4 last:border-b-0">
      <img
        src={item.image}
        alt={item.name}
        className="h-20 w-20 flex-shrink-0 rounded-lg object-cover"
      />

      <div className="flex flex-1 flex-col gap-1">
        <p className="text-sm font-medium text-gray-800">{item.name}</p>
        <p className="text-sm text-gray-500">{formatCurrency(item.price)}</p>
      </div>

      <QuantitySelector
        quantity={item.quantity}
        onIncrease={() => dispatch(increaseQuantity(item.id))}
        onDecrease={() => dispatch(decreaseQuantity(item.id))}
      />

      <p className="w-20 text-right text-sm font-semibold text-gray-900">
        {formatCurrency(item.price * item.quantity)}
      </p>

      <button
        onClick={() => dispatch(removeFromCart(item.id))}
        className="text-gray-400 transition-colors hover:text-red-500"
        aria-label="Remove item"
      >
        <FaTrash size={14} />
      </button>
    </div>
  )
}

export default CartItem
