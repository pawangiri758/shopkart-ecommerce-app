import { Link } from 'react-router-dom'
import { FaCheckCircle } from 'react-icons/fa'
import Button from '../../components/ui/Button'

// Step 3 of checkout: confirmation shown after the order is placed
function OrderSuccess({ orderId }) {
  return (
    <div className="flex flex-col items-center py-8 text-center">
      <FaCheckCircle size={48} className="text-green-500" />
      <h2 className="mt-4 text-xl font-bold text-gray-900">Order placed successfully!</h2>
      <p className="mt-2 text-sm text-gray-500">
        Thank you for your purchase. Your order ID is{' '}
        <span className="font-medium text-gray-700">{orderId}</span>.
      </p>

      <div className="mt-8 flex gap-3">
        <Link to="/orders">
          <Button variant="outline">View Orders</Button>
        </Link>
        <Link to="/shop">
          <Button>Continue Shopping</Button>
        </Link>
      </div>
    </div>
  )
}

export default OrderSuccess
