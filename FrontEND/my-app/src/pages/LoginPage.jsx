import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { getDefaultPathByRole, useAuth } from '../context/AuthContext'

function LoginPage() {
  const navigate = useNavigate()
  const { token, role, login } = useAuth()
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      username: '',
      password: '',
    },
  })

  useEffect(() => {
    if (token && role) {
      navigate(getDefaultPathByRole(role), { replace: true })
    }
  }, [token, role, navigate])

  const onSubmit = async (values) => {
    setLoading(true)

    try {
      const authData = await login(values)
      console.log('[Login] Success:', { token: authData.token, role: authData.role })
      toast.success('Đăng nhập thành công!')
      const redirectPath = getDefaultPathByRole(authData.role)
      console.log('[Login] Redirecting to:', redirectPath)
      setTimeout(() => {
        navigate(redirectPath, { replace: true })
      }, 300)
    } catch (error) {
      const message = error?.response?.data?.message || error?.message || 'Đăng nhập thất bại.'
      console.error('[Login] Error:', message)
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-page p-3 p-md-4">
      <section className="auth-shell container">
        <div className="row g-0 auth-frame overflow-hidden">
          <div className="col-lg-5 auth-visual p-4 p-md-5 text-white d-flex flex-column justify-content-between">
            <div>
              <div className="auth-badge mb-4">Spring Boot JWT</div>
              <h1 className="display-6 fw-bold mb-3">Quản lý sản phẩm nhanh, gọn và an toàn.</h1>
              <p className="auth-copy mb-0">
                Đăng nhập để truy cập hệ thống quản lý sản phẩm thương mại điện tử, phân quyền
                rõ ràng cho Admin và User.
              </p>
            </div>

            <div className="auth-stats mt-5">
              <div>
                <strong>JWT</strong>
                <span>Secure auth</span>
              </div>
              <div>
                <strong>CRUD</strong>
                <span>Product manager</span>
              </div>
              <div>
                <strong>Role</strong>
                <span>User / Admin</span>
              </div>
            </div>
          </div>

          <div className="col-lg-7 bg-white p-4 p-md-5 d-flex align-items-center">
            <div className="auth-form-wrap w-100">
              <div className="mb-4">
                <h2 className="h3 fw-bold mb-2">Đăng nhập hệ thống</h2>
                <p className="text-muted mb-0">Sử dụng tài khoản được cấp để tiếp tục.</p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className="mb-3">
                  <label htmlFor="username" className="form-label">
                    Username
                  </label>
                  <input
                    id="username"
                    type="text"
                    className={`form-control form-control-lg ${errors.username ? 'is-invalid' : ''}`}
                    placeholder="Nhập username"
                    {...register('username', { required: 'Vui lòng nhập username.' })}
                  />
                  {errors.username && <div className="invalid-feedback">{errors.username.message}</div>}
                </div>

                <div className="mb-4">
                  <label htmlFor="password" className="form-label">
                    Password
                  </label>
                  <input
                    id="password"
                    type="password"
                    className={`form-control form-control-lg ${errors.password ? 'is-invalid' : ''}`}
                    placeholder="Nhập password"
                    {...register('password', { required: 'Vui lòng nhập mật khẩu.' })}
                  />
                  {errors.password && <div className="invalid-feedback">{errors.password.message}</div>}
                </div>

                <button type="submit" className="btn btn-success btn-lg w-100 auth-submit" disabled={loading}>
                  {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default LoginPage