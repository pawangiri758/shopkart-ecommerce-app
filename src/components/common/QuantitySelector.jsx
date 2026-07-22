import { FaMinus, FaPlus } from 'react-icons/fa'

// Small +/- control shared by the Product Details page and the Cart
function QuantitySelector({ quantity, onIncrease, onDecrease, min = 1 }) {
  return (
    <div className="inline-flex items-center rounded-lg border border-gray-200">
      <button
        type="button"
        onClick={onDecrease}
        disabled={quantity <= min}
        className="px-3 py-2 text-gray-500 transition-colors hover:text-link-600 disabled:opacity-40"
        aria-label="Decrease quantity"
      >
        <FaMinus size={12} />
      </button>
      <span className="min-w-[2.5rem] text-center text-sm font-medium text-gray-800">
        {quantity}
      </span>
      <button
        type="button"
        onClick={onIncrease}
        className="px-3 py-2 text-gray-500 transition-colors hover:text-link-600"
        aria-label="Increase quantity"
      >
        <FaPlus size={12} />
      </button>
    </div>
  )
}

export default QuantitySelector
