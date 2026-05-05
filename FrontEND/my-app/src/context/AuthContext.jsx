import { createContext, useContext, useMemo, useState } from 'react'
import { loginApi } from '../api/authApi'

const AuthContext = createContext(null)

function getRoleFromResponse(data) {
  let role = data?.role ||
    data?.authorities?.[0] ||
    data?.user?.role ||
    data?.data?.role ||
    data?.roles?.[0] ||
    ''

  if (!role) {
    return ''
  }

  role = String(role).toUpperCase().trim()

  if (!role.startsWith('ROLE_')) {
    if (role === 'ADMIN') {
      return 'ROLE_ADMIN'
    }

    if (role === 'USER') {
      return 'ROLE_USER'
    }

    return `ROLE_${role}`
  }

  return role
}

function getTokenFromResponse(data) {
  return data?.token || data?.accessToken || data?.jwt || data?.data?.token || ''
}

function getFullNameFromResponse(data, fallbackUsername = '') {
  return (
    data?.fullName ||
    data?.name ||
    data?.user?.fullName ||
    data?.user?.name ||
    data?.username ||
    fallbackUsername
  )
}

export function getDefaultPathByRole(role) {
  if (role === 'ROLE_ADMIN') {
    return '/admin/products'
  }

  if (role === 'ROLE_USER') {
    return '/products'
  }

  return '/login'
}

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => ({
    token: localStorage.getItem('token') || '',
    role: localStorage.getItem('role') || '',
    fullName: localStorage.getItem('fullName') || '',
  }))

  const login = async ({ username, password }) => {
    const data = await loginApi({ username, password })

    const token = getTokenFromResponse(data)
    const role = getRoleFromResponse(data)
    const fullName = getFullNameFromResponse(data, username)

    if (!token || !role) {
      throw new Error('Dữ liệu đăng nhập không hợp lệ từ server.')
    }

    localStorage.setItem('token', token)
    localStorage.setItem('role', role)
    localStorage.setItem('fullName', fullName)

    setAuth({ token, role, fullName })

    return { token, role, fullName }
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    localStorage.removeItem('fullName')
    setAuth({ token: '', role: '', fullName: '' })
  }

  const value = useMemo(
    () => ({
      ...auth,
      isAuthenticated: Boolean(auth.token),
      login,
      logout,
    }),
    [auth],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth phải được dùng trong AuthProvider')
  }

  return context
}