import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { role, fullName, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    toast.info('Bạn đã đăng xuất.')
    navigate('/login', { replace: true })
  }

  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom sticky-top">
      <div className="container py-2">
        <Link className="navbar-brand fw-bold" to={role === 'ROLE_ADMIN' ? '/admin/products' : '/products'}>
          Ecom Product Hub
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {role === 'ROLE_ADMIN' && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/admin/products">
                    Quản lý sản phẩm
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/products">
                    Xem sản phẩm
                  </Link>
                </li>
              </>
            )}

            {role === 'ROLE_USER' && (
              <li className="nav-item">
                <Link className="nav-link" to="/products">
                  Sản phẩm
                </Link>
              </li>
            )}
          </ul>

          <div className="d-flex align-items-center gap-2">
            <span className="text-secondary">Xin chào, {fullName || 'User'}</span>
            <button type="button" className="btn btn-outline-danger btn-sm" onClick={handleLogout}>
              Đăng xuất
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar