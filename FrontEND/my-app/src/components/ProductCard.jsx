function ProductCard({ product }) {
  const categoryName =
    product?.categoryName || product?.category?.name || product?.category || 'Chưa phân loại'

  const handleImageError = (event) => {
    event.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"%3E%3Crect width="400" height="300" fill="%23e9ecef"/%3E%3Ctext x="50%25" y="50%25" font-family="sans-serif" font-size="16" fill="%239ca3af" text-anchor="middle" dominant-baseline="middle"%3ENo Image%3C/text%3E%3C/svg%3E'
  }

  return (
    <article className="card card-soft h-100">
      <img
        src={product?.imageUrl}
        className="card-img-top"
        alt={product?.name || 'Product image'}
        onError={handleImageError}
        style={{ height: '210px', objectFit: 'cover', borderTopLeftRadius: '14px', borderTopRightRadius: '14px' }}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title fw-bold">{product?.name}</h5>
        <p className="text-muted mb-2 line-clamp-2">{product?.description || 'Chưa có mô tả.'}</p>
        <p className="mb-1">
          <strong>Danh mục:</strong> {categoryName}
        </p>
        <p className="mb-1">
          <strong>Số lượng:</strong> {product?.quantity ?? 0}
        </p>
        <p className="mb-0 mt-auto text-success fw-bold">{Number(product?.price || 0).toLocaleString('vi-VN')} VND</p>
      </div>
    </article>
  )
}

export default ProductCard