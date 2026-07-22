import { STORAGE_KEYS } from '../utils/constants'

// Dummy authentication service. There is no real backend —
// credentials are only checked against what was stored at registration time.

function getStoredUsers() {
  const raw = localStorage.getItem('ecommerce_users')
  return raw ? JSON.parse(raw) : []
}

function saveStoredUsers(users) {
  localStorage.setItem('ecommerce_users', JSON.stringify(users))
}

export function login(email, password) {
  const users = getStoredUsers()
  const user = users.find((u) => u.email === email && u.password === password)

  if (!user) {
    return Promise.reject(new Error('Invalid email or password'))
  }

  const { password: _password, ...safeUser } = user
  localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify(safeUser))
  return Promise.resolve(safeUser)
}

export function register(name, email, password) {
  const users = getStoredUsers()

  if (users.some((u) => u.email === email)) {
    return Promise.reject(new Error('An account with this email already exists'))
  }

  const newUser = { id: Date.now(), name, email, password, address: '' }
  saveStoredUsers([...users, newUser])

  const { password: _password, ...safeUser } = newUser
  localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify(safeUser))
  return Promise.resolve(safeUser)
}

export function logout() {
  localStorage.removeItem(STORAGE_KEYS.AUTH)
}

export function getCurrentUser() {
  const raw = localStorage.getItem(STORAGE_KEYS.AUTH)
  return raw ? JSON.parse(raw) : null
}

export function updateProfile(updatedFields) {
  const currentUser = getCurrentUser()
  if (!currentUser) return null

  const updatedUser = { ...currentUser, ...updatedFields }
  localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify(updatedUser))

  // Keep the users list in sync too, so login continues to work correctly
  const users = getStoredUsers()
  const updatedUsers = users.map((u) =>
    u.id === updatedUser.id ? { ...u, ...updatedFields } : u
  )
  saveStoredUsers(updatedUsers)

  return updatedUser
}
