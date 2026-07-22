import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { FaBoxOpen } from 'react-icons/fa'
import { formatCurrency } from '../../utils/formatCurrency'
import Button from '../../components/ui/Button'

function Orders() {
  const orders = useSelector((state) => state.orders.items)

  if (orders.length === 0) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:px-8">
        <FaBoxOpen size={40} className="text-gray-300" />
        <h1 className="mt-4 text-xl font-semibold text-gray-800">No orders yet</h1>
        <p className="mt-2 text-sm text-gray-500">
          Your past orders will show up here once you check out.
        </p>
        <Link to="/shop" className="mt-6">
          <Button>Start Shopping</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold text-gray-900">Your Orders</h1>

      <div className="mt-8 flex flex-col gap-5">
        {orders.map((order) => (
          <div
            key={order.id}
            className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-4">
              <div>
                <p className="text-sm font-semibold text-gray-800">{order.id}</p>
                <p className="text-xs text-gray-500">
                  {new Date(order.date).toLocaleDateString(undefined, {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
              <span className="rounded-full bg-gray-50 px-3 py-1 text-xs font-medium text-link-600">
                {order.status}
              </span>
            </div>

            <div className="mt-4 divide-y divide-gray-50">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center gap-3 py-2">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-12 w-12 rounded-md object-cover"
                  />
                  <div className="flex-1">
                    <p className="text-sm text-gray-800">{item.name}</p>
                    <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-sm font-medium text-gray-700">
                    {formatCurrency(item.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex justify-between border-t border-gray-100 pt-4 text-sm font-semibold text-gray-900">
              <span>Total</span>
              <span>{formatCurrency(order.total)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Orders
