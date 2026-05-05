import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function pathByRole(role) {
  if (role === 'ROLE_ADMIN') {
    return '/admin/products'
  }

  if (role === 'ROLE_USER') {
    return '/products'
  }

  return '/login'
}

function ProtectedRoute({ children, allowedRoles = [] }) {
  const { token, role } = useAuth()

  if (!token) {
    return <Navigate to="/login" replace />
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
    return <Navigate to={pathByRole(role)} replace />
  }

  return children
}

export default ProtectedRoute