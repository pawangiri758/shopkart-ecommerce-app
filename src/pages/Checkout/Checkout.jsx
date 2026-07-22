import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { useCart } from '../../hooks/useCart'
import { placeOrder } from '../../redux/slices/orderSlice'
import { clearCart } from '../../redux/slices/cartSlice'
import ShippingForm from './ShippingForm'
import OrderReview from './OrderReview'
import OrderSuccess from './OrderSuccess'

const STEPS = ['Shipping', 'Review', 'Success']

function StepIndicator({ currentStep }) {
  return (
    <div className="mb-8 flex items-center justify-center gap-3">
      {STEPS.map((step, index) => (
        <div key={step} className="flex items-center gap-3">
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${
              index <= currentStep
                ? 'bg-link-600 text-white'
                : 'bg-gray-100 text-gray-400'
            }`}
          >
            {index + 1}
          </div>
          <span
            className={`text-sm ${
              index <= currentStep ? 'text-gray-800' : 'text-gray-400'
            }`}
          >
            {step}
          </span>
          {index < STEPS.length - 1 && <div className="h-px w-8 bg-gray-200" />}
        </div>
      ))}
    </div>
  )
}

function Checkout() {
  const { items, totalPrice } = useCart()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [step, setStep] = useState(0)
  const [shippingInfo, setShippingInfo] = useState(null)
  const [orderId, setOrderId] = useState(null)

  if (items.length === 0 && step < 2) {
    navigate('/cart', { replace: true })
    return null
  }

  function handleShippingSubmit(data) {
    setShippingInfo(data)
    setStep(1)
  }

  function handleConfirmOrder() {
    const newOrderId = `ORD-${Date.now()}`
    dispatch(
      placeOrder({
        id: newOrderId,
        items,
        shipping: shippingInfo,
        total: totalPrice,
      })
    )
    dispatch(clearCart())
    setOrderId(newOrderId)
    setStep(2)
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <h1 className="mb-8 text-center text-2xl font-bold text-gray-900">Checkout</h1>

      <StepIndicator currentStep={step} />

      <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
        {step === 0 && (
          <ShippingForm defaultValues={shippingInfo} onContinue={handleShippingSubmit} />
        )}

        {step === 1 && shippingInfo && (
          <OrderReview
            items={items}
            shipping={shippingInfo}
            subtotal={totalPrice}
            onBack={() => setStep(0)}
            onConfirm={handleConfirmOrder}
          />
        )}

        {step === 2 && <OrderSuccess orderId={orderId} />}
      </div>
    </div>
  )
}

export default Checkout
