import { Link } from 'react-router-dom'
import Button from '../ui/Button'
import { formatCurrency } from '../../utils/formatCurrency'

// Shows the order total and a call-to-action to proceed.
// Used in both the Cart page and the Checkout review step.
function CartSummary({ subtotal, shipping = 0, showCheckoutButton = true }) {
  const total = subtotal + shipping

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold text-gray-900">Order Summary</h3>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between text-gray-500">
          <span>Subtotal</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
        <div className="flex justify-between text-gray-500">
          <span>Shipping</span>
          <span>{shipping === 0 ? 'Free' : formatCurrency(shipping)}</span>
        </div>
      </div>

      <div className="mt-4 flex justify-between border-t border-gray-100 pt-4 text-base font-semibold text-gray-900">
        <span>Total</span>
        <span>{formatCurrency(total)}</span>
      </div>

      {showCheckoutButton && (
        <Link to="/checkout" className="mt-6 block">
          <Button className="w-full">Proceed to Checkout</Button>
        </Link>
      )}
    </div>
  )
}

export default CartSummary
