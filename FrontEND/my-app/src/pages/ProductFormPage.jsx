import { useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { getCategoriesApi } from '../api/categoryApi'
import {
  createProductApi,
  getProductByIdApi,
  updateProductApi,
} from '../api/productApi'
import Navbar from '../components/Navbar'

function ProductFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const isEditMode = useMemo(() => Boolean(id), [id])

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      price: '',
      quantity: '',
      description: '',
      imageUrl: '',
      categoryId: '',
    },
  })

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)

        const categoriesData = await getCategoriesApi()
        setCategories(Array.isArray(categoriesData) ? categoriesData : [])

        if (isEditMode) {
          const product = await getProductByIdApi(id)

          reset({
            name: product?.name || '',
            price: product?.price ?? '',
            quantity: product?.quantity ?? '',
            description: product?.description || '',
            imageUrl: product?.imageUrl || '',
            categoryId: String(product?.categoryId || product?.category?.id || ''),
          })
        }
      } catch (error) {
        toast.error(error?.response?.data?.message || 'Không thể tải dữ liệu form.')
        navigate('/admin/products', { replace: true })
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [id, isEditMode, navigate, reset])

  const onSubmit = async (values) => {
    setSubmitting(true)

    const payload = {
      name: values.name.trim(),
      price: Number(values.price),
      quantity: Number(values.quantity),
      description: values.description?.trim() || '',
      imageUrl: values.imageUrl?.trim() || '',
      categoryId: Number(values.categoryId),
    }

    try {
      if (isEditMode) {
        await updateProductApi(id, payload)
        toast.success('Cập nhật sản phẩm thành công.')
      } else {
        await createProductApi(payload)
        toast.success('Thêm sản phẩm thành công.')
      }

      navigate('/admin/products', { replace: true })
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Lưu sản phẩm thất bại.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <Navbar />

      <main className="container py-4 app-shell">
        <section className="card-soft p-4" style={{ maxWidth: '860px', margin: '0 auto' }}>
          <h1 className="h3 page-title mb-1">{isEditMode ? 'Cập nhật sản phẩm' : 'Thêm sản phẩm mới'}</h1>
          <p className="text-muted mb-4">Điền đầy đủ thông tin trước khi lưu.</p>

          {loading ? (
            <div className="loading-overlay">
              <div className="spinner-ring" />
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              <div className="row g-3">
                <div className="col-12">
                  <label className="form-label">Tên sản phẩm</label>
                  <input
                    type="text"
                    className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                    {...register('name', {
                      required: 'Tên sản phẩm là bắt buộc.',
                    })}
                  />
                  {errors.name && <div className="invalid-feedback">{errors.name.message}</div>}
                </div>

                <div className="col-12 col-md-6">
                  <label className="form-label">Giá</label>
                  <input
                    type="number"
                    step="0.01"
                    className={`form-control ${errors.price ? 'is-invalid' : ''}`}
                    {...register('price', {
                      required: 'Giá là bắt buộc.',
                      min: {
                        value: 0.01,
                        message: 'Giá phải lớn hơn 0.',
                      },
                      valueAsNumber: true,
                    })}
                  />
                  {errors.price && <div className="invalid-feedback">{errors.price.message}</div>}
                </div>

                <div className="col-12 col-md-6">
                  <label className="form-label">Số lượng</label>
                  <input
                    type="number"
                    className={`form-control ${errors.quantity ? 'is-invalid' : ''}`}
                    {...register('quantity', {
                      required: 'Số lượng là bắt buộc.',
                      min: {
                        value: 0,
                        message: 'Số lượng phải lớn hơn hoặc bằng 0.',
                      },
                      valueAsNumber: true,
                    })}
                  />
                  {errors.quantity && <div className="invalid-feedback">{errors.quantity.message}</div>}
                </div>

                <div className="col-12">
                  <label className="form-label">Mô tả</label>
                  <textarea className="form-control" rows="4" {...register('description')} />
                </div>

                <div className="col-12 col-md-6">
                  <label className="form-label">URL ảnh</label>
                  <input
                    type="url"
                    className="form-control"
                    placeholder="https://..."
                    {...register('imageUrl')}
                  />
                </div>

                <div className="col-12 col-md-6">
                  <label className="form-label">Danh mục</label>
                  <select
                    className={`form-select ${errors.categoryId ? 'is-invalid' : ''}`}
                    {...register('categoryId', {
                      required: 'Vui lòng chọn danh mục.',
                    })}
                  >
                    <option value="">-- Chọn danh mục --</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                  {errors.categoryId && <div className="invalid-feedback">{errors.categoryId.message}</div>}
                </div>
              </div>

              <div className="d-flex justify-content-end gap-2 mt-4">
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => navigate('/admin/products')}
                >
                  Huỷ
                </button>
                <button type="submit" className="btn btn-success" disabled={submitting}>
                  {submitting ? 'Đang lưu...' : isEditMode ? 'Cập nhật' : 'Thêm mới'}
                </button>
              </div>
            </form>
          )}
        </section>
      </main>
    </>
  )
}

export default ProductFormPage