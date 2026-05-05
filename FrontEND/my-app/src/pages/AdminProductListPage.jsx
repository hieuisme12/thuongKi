import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { deleteProductApi, getProductsApi } from '../api/productApi'
import Navbar from '../components/Navbar'

function AdminProductListPage() {
  const [products, setProducts] = useState([])
  const [keyword, setKeyword] = useState('')
  const [loading, setLoading] = useState(true)

  const fetchProducts = async (search = '') => {
    try {
      setLoading(true)
      const data = await getProductsApi(search)
      setProducts(Array.isArray(data) ? data : [])
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Không thể tải danh sách sản phẩm.')
      setProducts([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProducts(keyword.trim())
    }, 350)

    return () => clearTimeout(timer)
  }, [keyword])

  const handleDelete = async (id, name) => {
    const accepted = window.confirm(`Bạn có chắc muốn xoá sản phẩm "${name}" không?`)

    if (!accepted) {
      return
    }

    try {
      await deleteProductApi(id)
      toast.success('Xoá sản phẩm thành công.')
      fetchProducts(keyword.trim())
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Xoá sản phẩm thất bại.')
    }
  }

  return (
    <>
      <Navbar />

      <main className="container py-4 app-shell">
        <div className="card-soft p-4">
          <div className="d-flex flex-column flex-lg-row gap-3 justify-content-between align-items-lg-center mb-3">
            <div>
              <h1 className="h3 page-title mb-1">Quản lý sản phẩm</h1>
              <p className="text-muted mb-0">Tạo, chỉnh sửa và xoá sản phẩm trong hệ thống.</p>
            </div>

            <div className="d-flex gap-2 w-100 w-lg-auto">
              <input
                type="text"
                className="form-control"
                placeholder="Tìm kiếm theo tên..."
                value={keyword}
                onChange={(event) => setKeyword(event.target.value)}
              />
              <Link to="/admin/products/create" className="btn btn-success text-nowrap">
                Thêm sản phẩm
              </Link>
            </div>
          </div>

          {loading ? (
            <div className="loading-overlay">
              <div className="spinner-ring" />
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th style={{ width: '70px' }}>STT</th>
                    <th>Tên</th>
                    <th>Giá</th>
                    <th>Số lượng</th>
                    <th>Danh mục</th>
                    <th className="text-end">Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  {products.length === 0 && (
                    <tr>
                      <td colSpan={6} className="text-center text-muted py-4">
                        Không có dữ liệu.
                      </td>
                    </tr>
                  )}

                  {products.map((product, index) => (
                    <tr key={product.id}>
                      <td>{index + 1}</td>
                      <td className="fw-semibold">{product.name}</td>
                      <td>{Number(product.price || 0).toLocaleString('vi-VN')} VND</td>
                      <td>{product.quantity ?? 0}</td>
                      <td>{product.categoryName || product.category?.name || '-'}</td>
                      <td className="text-end">
                        <Link to={`/admin/products/edit/${product.id}`} className="btn btn-sm btn-outline-primary me-2">
                          Sửa
                        </Link>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDelete(product.id, product.name)}
                        >
                          Xoá
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </>
  )
}

export default AdminProductListPage