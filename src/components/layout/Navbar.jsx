import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  FaShoppingCart,
  FaBars,
  FaTimes,
  FaSearch,
  FaMapMarkerAlt,
} from 'react-icons/fa'
import { useDispatch } from 'react-redux'
import { useAuth } from '../../hooks/useAuth'
import { useCart } from '../../hooks/useCart'
import { logout } from '../../redux/slices/authSlice'
import { categories } from '../../data/categories'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const { user, isAuthenticated } = useAuth()
  const { totalItems } = useCart()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  function handleLogout() {
    dispatch(logout())
    setMenuOpen(false)
    navigate('/')
  }

  function handleSearchSubmit(e) {
    e.preventDefault()
    navigate(searchTerm ? `/shop?search=${encodeURIComponent(searchTerm)}` : '/shop')
    setMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-40">
      {/* Top bar */}
      <div className="bg-navy-900 text-white">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
          <Link to="/" className="shrink-0 text-xl font-bold tracking-tight">
            Shop<span className="text-accent-500">Kart</span>
          </Link>

          <div className="hidden items-center gap-1 text-xs leading-tight text-gray-200 hover:border hover:border-white/40 rounded-sm px-1 py-1 md:flex">
            <FaMapMarkerAlt className="text-gray-300" />
            <div>
              <p className="text-[11px] text-gray-400">Deliver to</p>
              <p className="font-semibold text-white">St John's, Canada</p>
            </div>
          </div>

          {/* Search bar */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden flex-1 items-stretch overflow-hidden rounded-md md:flex"
          >
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search ShopKart"
              className="w-full min-w-0 border-none px-3 py-2 text-sm text-gray-900 outline-none"
            />
            <button
              type="submit"
              className="flex items-center justify-center bg-accent-600 px-4 text-navy-950 hover:bg-accent-700"
              aria-label="Search"
            >
              <FaSearch />
            </button>
          </form>

          <div className="ml-auto flex items-center gap-5">
            {isAuthenticated ? (
              <div className="hidden flex-col text-xs leading-tight md:flex">
                <span className="text-gray-300">Hello, {user.name.split(' ')[0]}</span>
                <Link to="/profile" className="font-semibold hover:text-accent-500">
                  Account &amp; Lists
                </Link>
              </div>
            ) : (
              <Link to="/login" className="hidden flex-col text-xs leading-tight md:flex">
                <span className="text-gray-300">Hello, sign in</span>
                <span className="font-semibold hover:text-accent-500">Account &amp; Lists</span>
              </Link>
            )}

            <Link to="/orders" className="hidden flex-col text-xs leading-tight md:flex">
              <span className="text-gray-300">Returns</span>
              <span className="font-semibold hover:text-accent-500">&amp; Orders</span>
            </Link>

            <Link to="/cart" className="relative flex items-end gap-1">
              <FaShoppingCart size={26} />
              <span className="absolute -top-2 left-4 flex h-5 w-5 items-center justify-center rounded-full bg-accent-600 text-[11px] font-bold text-navy-950">
                {totalItems}
              </span>
              <span className="hidden font-semibold sm:inline">Cart</span>
            </Link>

            <button
              className="md:hidden"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile search */}
        <form onSubmit={handleSearchSubmit} className="flex px-4 pb-2.5 md:hidden">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search ShopKart"
            className="w-full rounded-l-md border-none px-3 py-2 text-sm text-gray-900 outline-none"
          />
          <button
            type="submit"
            className="flex items-center justify-center rounded-r-md bg-accent-600 px-4 text-navy-950"
            aria-label="Search"
          >
            <FaSearch />
          </button>
        </form>
      </div>

      {/* Category strip */}
      <div className="hidden bg-navy-800 text-white md:block">
        <div className="mx-auto flex max-w-7xl items-center gap-5 px-4 py-2 text-sm sm:px-6 lg:px-8">
          <span className="flex items-center gap-1.5 font-semibold">
            <FaBars size={13} /> All
          </span>
          <Link to="/shop" className="hover:text-accent-500">
            All Deals
          </Link>
          {categories
            .filter((c) => c.id !== 'all')
            .map((category) => (
              <Link
                key={category.id}
                to={`/shop?category=${category.id}`}
                className="hover:text-accent-500"
              >
                {category.name}
              </Link>
            ))}
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-navy-700 bg-navy-800 px-4 pb-4 text-white md:hidden">
          <nav className="flex flex-col gap-3 pt-3 text-sm">
            <Link to="/shop" onClick={() => setMenuOpen(false)}>
              Shop All
            </Link>
            {categories
              .filter((c) => c.id !== 'all')
              .map((category) => (
                <Link
                  key={category.id}
                  to={`/shop?category=${category.id}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {category.name}
                </Link>
              ))}
            {isAuthenticated ? (
              <>
                <Link to="/profile" onClick={() => setMenuOpen(false)}>
                  Account
                </Link>
                <Link to="/orders" onClick={() => setMenuOpen(false)}>
                  Orders
                </Link>
                <button onClick={handleLogout} className="text-left text-accent-500">
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" onClick={() => setMenuOpen(false)} className="text-accent-500">
                Sign In
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}

export default Navbar
