import { formatCurrency } from '../../utils/formatCurrency'
import Button from '../../components/ui/Button'

// Step 2 of checkout: review items + shipping info before confirming
function OrderReview({ items, shipping, subtotal, onBack, onConfirm }) {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h3 className="mb-3 text-sm font-semibold text-gray-800">Shipping To</h3>
        <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 text-sm text-gray-600">
          <p>{shipping.fullName}</p>
          <p>{shipping.address}</p>
          <p>
            {shipping.city}, {shipping.postalCode}
          </p>
          <p>{shipping.phone}</p>
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-gray-800">Items</h3>
        <div className="divide-y divide-gray-100 rounded-lg border border-gray-100">
          {items.map((item) => (
            <div key={item.id} className="flex items-center gap-3 p-3">
              <img
                src={item.image}
                alt={item.name}
                className="h-14 w-14 rounded-md object-cover"
              />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">{item.name}</p>
                <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
              </div>
              <p className="text-sm font-semibold text-gray-800">
                {formatCurrency(item.price * item.quantity)}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-between border-t border-gray-100 pt-4 text-base font-semibold text-gray-900">
        <span>Total</span>
        <span>{formatCurrency(subtotal)}</span>
      </div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={onBack} className="flex-1">
          Back
        </Button>
        <Button onClick={onConfirm} className="flex-1">
          Place Order
        </Button>
      </div>
    </div>
  )
}

export default OrderReview
