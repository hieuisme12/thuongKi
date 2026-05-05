import { useEffect, useState } from 'react'
import { getProductsApi } from '../api/productApi'
import Navbar from '../components/Navbar'
import ProductCard from '../components/ProductCard'

function ProductListPage() {
  const [products, setProducts] = useState([])
  const [keyword, setKeyword] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        setLoading(true)
        const data = await getProductsApi(keyword.trim())
        setProducts(Array.isArray(data) ? data : [])
      } catch {
        setProducts([])
      } finally {
        setLoading(false)
      }
    }, 350)

    return () => clearTimeout(timer)
  }, [keyword])

  return (
    <>
      <Navbar />
      <main className="container py-4 app-shell">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
          <div>
            <h1 className="h3 page-title mb-1">Danh sách sản phẩm</h1>
            <p className="text-muted mb-0">Khám phá các sản phẩm hiện có trong cửa hàng.</p>
          </div>
          <div style={{ minWidth: '280px' }}>
            <input
              type="text"
              className="form-control"
              placeholder="Tìm kiếm theo tên sản phẩm..."
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div className="loading-overlay card-soft">
            <div className="spinner-ring" />
          </div>
        ) : (
          <div className="row g-4">
            {products.length === 0 && (
              <div className="col-12">
                <div className="card-soft p-4 text-center text-muted">Không có sản phẩm phù hợp.</div>
              </div>
            )}

            {products.map((product) => (
              <div className="col-12 col-sm-6 col-lg-4" key={product.id}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </main>
    </>
  )
}

export default ProductListPage