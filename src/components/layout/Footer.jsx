import { Link } from 'react-router-dom'
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa'

function Footer() {
  return (
    <footer className="bg-navy-800 text-gray-200">
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="w-full bg-navy-700 py-3 text-center text-sm font-medium text-white hover:bg-navy-600"
      >
        Back to top
      </button>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div>
            <h3 className="text-sm font-semibold text-white">Get to Know Us</h3>
            <ul className="mt-3 space-y-2 text-sm text-gray-400">
              <li>
                <Link to="/" className="hover:underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:underline">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Shop With Us</h3>
            <ul className="mt-3 space-y-2 text-sm text-gray-400">
              <li>
                <Link to="/shop" className="hover:underline">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:underline">
                  Your Cart
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Let Us Help You</h3>
            <ul className="mt-3 space-y-2 text-sm text-gray-400">
              <li>
                <Link to="/orders" className="hover:underline">
                  Your Orders
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:underline">
                  Your Account
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Follow Us</h3>
            <div className="mt-3 flex gap-3 text-gray-400">
              <a href="#" aria-label="Facebook" className="hover:text-accent-500">
                <FaFacebookF />
              </a>
              <a href="#" aria-label="Twitter" className="hover:text-accent-500">
                <FaTwitter />
              </a>
              <a href="#" aria-label="Instagram" className="hover:text-accent-500">
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center gap-2 border-t border-navy-700 pt-6 text-center">
          <p className="text-lg font-bold text-white">
            Shop<span className="text-accent-500">Kart</span>
          </p>
          <p className="text-xs text-gray-500">
            A fictional demo store, styled after familiar marketplace UI patterns for
            learning purposes only. Not affiliated with any real retailer.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
