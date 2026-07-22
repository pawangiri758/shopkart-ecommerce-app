import { useSelector } from 'react-redux'

// Small convenience hook for reading auth state in components
export function useAuth() {
  const { user, status, error } = useSelector((state) => state.auth)
  return { user, isAuthenticated: Boolean(user), status, error }
}
