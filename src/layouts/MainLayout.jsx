import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

// Shared layout wrapping every page with the navbar and footer.
// The key on <main> forces a re-mount on route change, which triggers
// the simple CSS page-fade transition defined in index.css.
function MainLayout() {
  const location = useLocation()

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main key={location.pathname} className="page-fade flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default MainLayout
