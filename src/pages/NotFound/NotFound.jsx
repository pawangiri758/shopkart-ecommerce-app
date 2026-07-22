import { Link } from 'react-router-dom'
import Button from '../../components/ui/Button'

function NotFound() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:px-8">
      <p className="text-6xl font-bold text-link-600">404</p>
      <h1 className="mt-4 text-xl font-semibold text-gray-800">Page not found</h1>
      <p className="mt-2 text-sm text-gray-500">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className="mt-6">
        <Button>Back to Home</Button>
      </Link>
    </div>
  )
}

export default NotFound
