import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { FaSearch } from 'react-icons/fa'
import { loadProducts } from '../../redux/slices/productSlice'
import ProductGrid from '../../components/product/ProductGrid'
import Spinner from '../../components/ui/Spinner'
import { categories } from '../../data/categories'

const PAGE_SIZE = 8

function Shop() {
  const dispatch = useDispatch()
  const { items, status } = useSelector((state) => state.products)
  const [searchParams, setSearchParams] = useSearchParams()

  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '')
  const [category, setCategory] = useState(searchParams.get('category') || 'all')
  const [sortBy, setSortBy] = useState('default')
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    if (status === 'idle') {
      dispatch(loadProducts())
    }
  }, [status, dispatch])

  // Keep the category dropdown in sync if the user arrives via a category link
  useEffect(() => {
    const paramCategory = searchParams.get('category')
    if (paramCategory) setCategory(paramCategory)

    const paramSearch = searchParams.get('search')
    if (paramSearch) setSearchTerm(paramSearch)
  }, [searchParams])

  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm, category, sortBy])

  const filteredProducts = useMemo(() => {
    let result = [...items]

    if (category !== 'all') {
      result = result.filter((p) => p.category === category)
    }

    if (searchTerm.trim()) {
      const term = searchTerm.trim().toLowerCase()
      result = result.filter((p) => p.name.toLowerCase().includes(term))
    }

    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price)
    }

    return result
  }, [items, category, searchTerm, sortBy])

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE))
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  )

  function handleCategoryChange(newCategory) {
    setCategory(newCategory)
    setSearchParams(newCategory === 'all' ? {} : { category: newCategory })
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-gray-900">Shop All Products</h1>

      {/* Filters */}
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-lg border border-gray-300 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-accent-600 focus:ring-2 focus:ring-accent-100"
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <select
            value={category}
            onChange={(e) => handleCategoryChange(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-accent-600"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-accent-600"
          >
            <option value="default">Sort: Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product grid */}
      <div className="mt-8">
        {status === 'loading' ? (
          <Spinner label="Loading products..." />
        ) : (
          <ProductGrid products={paginatedProducts} />
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-2">
          {Array.from({ length: totalPages }).map((_, index) => {
            const page = index + 1
            return (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`h-9 w-9 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === page
                    ? 'bg-link-600 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {page}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default Shop
