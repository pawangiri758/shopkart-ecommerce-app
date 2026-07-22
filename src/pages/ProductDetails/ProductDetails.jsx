import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { FaShoppingCart, FaArrowLeft } from 'react-icons/fa'
import { fetchProductById } from '../../services/productService'
import { addToCart } from '../../redux/slices/cartSlice'
import Rating from '../../components/ui/Rating'
import Button from '../../components/ui/Button'
import Spinner from '../../components/ui/Spinner'
import QuantitySelector from '../../components/common/QuantitySelector'
import { formatCurrency } from '../../utils/formatCurrency'

function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [addedMessage, setAddedMessage] = useState(false)

  useEffect(() => {
    setLoading(true)
    fetchProductById(id).then((data) => {
      setProduct(data)
      setLoading(false)
      setQuantity(1)
    })
  }, [id])

  if (loading) return <Spinner label="Loading product..." />

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <p className="text-gray-600">Product not found.</p>
        <Link to="/shop" className="mt-4 inline-block text-link-600 hover:underline">
          Back to Shop
        </Link>
      </div>
    )
  }

  function handleAddToCart() {
    dispatch(addToCart({ product, quantity }))
    setAddedMessage(true)
    setTimeout(() => setAddedMessage(false), 2000)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-link-600"
      >
        <FaArrowLeft size={12} /> Back
      </button>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div className="aspect-square overflow-hidden rounded-xl bg-gray-50">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col">
          <h1 className="text-2xl font-bold text-gray-900">{product.name}</h1>
          <div className="mt-2">
            <Rating value={product.rating} reviews={product.reviews} />
          </div>

          <div className="mt-4 flex items-center gap-3">
            <span className="text-2xl font-bold text-gray-900">
              {formatCurrency(product.price)}
            </span>
            {product.oldPrice && (
              <span className="text-base text-gray-400 line-through">
                {formatCurrency(product.oldPrice)}
              </span>
            )}
          </div>

          <p className="mt-5 leading-relaxed text-gray-600">{product.description}</p>

          <p className="mt-4 text-sm text-gray-500">
            {product.stock > 0 ? (
              <span className="text-green-600">In Stock ({product.stock} available)</span>
            ) : (
              <span className="text-red-500">Out of Stock</span>
            )}
          </p>

          <div className="mt-6 flex items-center gap-4">
            <span className="text-sm font-medium text-gray-700">Quantity</span>
            <QuantitySelector
              quantity={quantity}
              onIncrease={() => setQuantity((q) => Math.min(q + 1, product.stock))}
              onDecrease={() => setQuantity((q) => Math.max(q - 1, 1))}
            />
          </div>

          <div className="mt-8 flex items-center gap-4">
            <Button onClick={handleAddToCart} disabled={product.stock === 0}>
              <FaShoppingCart size={14} /> Add to Cart
            </Button>
            {addedMessage && (
              <span className="text-sm font-medium text-green-600">Added to cart!</span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
