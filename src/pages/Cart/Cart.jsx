import { Link } from 'react-router-dom'
import { FaShoppingBag } from 'react-icons/fa'
import { useCart } from '../../hooks/useCart'
import CartItem from '../../components/cart/CartItem'
import CartSummary from '../../components/cart/CartSummary'
import Button from '../../components/ui/Button'

function Cart() {
  const { items, totalPrice } = useCart()

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:px-8">
        <FaShoppingBag size={40} className="text-gray-300" />
        <h1 className="mt-4 text-xl font-semibold text-gray-800">Your cart is empty</h1>
        <p className="mt-2 text-sm text-gray-500">
          Looks like you haven't added anything yet.
        </p>
        <Link to="/shop" className="mt-6">
          <Button>Continue Shopping</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-gray-900">Your Cart</h1>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm lg:col-span-2">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        <div>
          <CartSummary subtotal={totalPrice} />
        </div>
      </div>
    </div>
  )
}

export default Cart
