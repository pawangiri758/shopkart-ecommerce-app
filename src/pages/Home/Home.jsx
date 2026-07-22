import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loadProducts } from '../../redux/slices/productSlice'
import ProductGrid from '../../components/product/ProductGrid'
import SectionHeading from '../../components/common/SectionHeading'
import Spinner from '../../components/ui/Spinner'
import { categories } from '../../data/categories'

function Home() {
  const dispatch = useDispatch()
  const { items, status } = useSelector((state) => state.products)

  useEffect(() => {
    if (status === 'idle') {
      dispatch(loadProducts())
    }
  }, [status, dispatch])

  const featuredProducts = items.slice(0, 8)
  const dealsOfTheDay = items.filter((p) => p.oldPrice).slice(0, 4)

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative bg-navy-800">
        <img
          src="/banner.jpg"
          alt=""
          className="h-56 w-full object-cover opacity-70 sm:h-90"
        />
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h1 className="max-w-md text-2xl font-bold text-white sm:text-3xl">
              Everyday essentials, delivered fast.
            </h1>
            <Link
              to="/shop"
              className="mt-4 inline-block rounded-md bg-accent-400 px-5 py-2.5 text-sm font-semibold text-navy-950 hover:bg-accent-500"
            >
              Shop Deals
            </Link>
          </div>
        </div>
      </section>

      {/* Category cards, overlapping the hero like a familiar marketplace layout */}
      <section className="relative z-10 mx-auto -mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories
            .filter((c) => c.id !== 'all')
            .map((category) => (
              <Link
                key={category.id}
                to={`/shop?category=${category.id}`}
                className="flex flex-col items-center gap-2 rounded-md border border-gray-200 bg-white p-4 text-center shadow-sm transition-shadow hover:shadow-md"
              >
                <span className="text-2xl">{category.icon}</span>
                <span className="text-xs font-medium text-gray-700">{category.name}</span>
              </Link>
            ))}
        </div>
      </section>

      {/* Deals of the Day */}
      {dealsOfTheDay.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
          <SectionHeading
            title="Today's Deals"
            subtitle="Limited-time price drops"
            action={
              <Link to="/shop" className="text-sm font-medium text-link-600 hover:underline">
                See all deals
              </Link>
            }
          />
          {status === 'loading' ? (
            <Spinner label="Loading deals..." />
          ) : (
            <ProductGrid products={dealsOfTheDay} />
          )}
        </section>
      )}

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeading
          title="Recommended for You"
          action={
            <Link to="/shop" className="text-sm font-medium text-link-600 hover:underline">
              View All
            </Link>
          }
        />
        {status === 'loading' ? (
          <Spinner label="Loading products..." />
        ) : (
          <ProductGrid products={featuredProducts} />
        )}
      </section>
    </div>
  )
}

export default Home
