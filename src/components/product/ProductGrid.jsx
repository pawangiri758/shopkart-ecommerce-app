import ProductCard from './ProductCard'

// Renders a responsive grid of ProductCards, or an empty state message
function ProductGrid({ products }) {
  if (products.length === 0) {
    return (
      <div className="py-16 text-center text-gray-500">
        No products match your search. Try a different keyword or filter.
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}

export default ProductGrid
