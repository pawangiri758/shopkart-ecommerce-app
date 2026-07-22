import { Link } from 'react-router-dom'
import Rating from '../ui/Rating'
import { formatCurrency } from '../../utils/formatCurrency'

// Displays a single product preview inside the product grid,
// styled after a familiar marketplace product tile.
function ProductCard({ product }) {
  const hasDiscount = product.oldPrice && product.oldPrice > product.price
  const discountPercent = hasDiscount
    ? Math.round(100 - (product.price / product.oldPrice) * 100)
    : 0

  return (
    <Link
      to={`/product/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-md border border-gray-200 bg-white p-3 transition-shadow duration-200 hover:shadow-lg"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-white">
        {hasDiscount && (
          <span className="absolute left-0 top-0 z-10 rounded-sm bg-link-700 px-1.5 py-0.5 text-[11px] font-bold text-white">
            -{discountPercent}%
          </span>
        )}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col gap-1 pt-3">
        <p className="line-clamp-2 text-sm text-gray-800 group-hover:text-link-700">
          {product.name}
        </p>
        <Rating value={product.rating} reviews={product.reviews} />
        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-lg font-semibold text-gray-900">
            {formatCurrency(product.price)}
          </span>
          {hasDiscount && (
            <span className="text-xs text-gray-400 line-through">
              {formatCurrency(product.oldPrice)}
            </span>
          )}
        </div>
        <p className="text-xs text-gray-500">FREE delivery on eligible orders</p>
      </div>
    </Link>
  )
}

export default ProductCard
