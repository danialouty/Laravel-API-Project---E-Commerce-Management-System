import { useEffect, useState } from 'react'
import api from '../api'

function ProductForm({ categories, product, onSaved, onCancel }) {
  const [form, setForm] = useState({
    category_id: '',
    name: '',
    description: '',
    price: '',
    stock: '',
  })
  const [image, setImage] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (product) {
      setForm({
        category_id: product.category_id ?? '',
        name: product.name ?? '',
        description: product.description ?? '',
        price: product.price ?? '',
        stock: product.stock ?? '',
      })
    }
  }, [product])

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    const data = new FormData()
    Object.entries(form).forEach(([key, value]) => data.append(key, value))
    if (image) data.append('image', image)

    try {
      let response

      if (product) {
        data.append('_method', 'PUT')
        response = await api.post(`/products/${product.id}`, data)
      } else {
        response = await api.post('/products', data)
      }

      onSaved(response.data.data)
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ?? 'تعذر حفظ المنتج.',
      )
    }
  }

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <div>
          <span className="eyebrow">بيانات المنتج</span>
          <h2>{product ? 'تعديل المنتج' : 'إضافة منتج'}</h2>
        </div>
      </div>

      <label className="form-field">
        التصنيف
        <select
          name="category_id"
          value={form.category_id}
          onChange={updateField}
          required
        >
          <option value="">اختر تصنيفًا</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </label>

      <label className="form-field">
        اسم المنتج
        <input
          name="name"
          value={form.name}
          onChange={updateField}
          required
        />
      </label>

      <label className="form-field">
        الوصف
        <textarea
          name="description"
          value={form.description}
          onChange={updateField}
        />
      </label>

      <label className="form-field">
        السعر
        <input
          name="price"
          type="number"
          min="0"
          step="0.01"
          value={form.price}
          onChange={updateField}
          required
        />
      </label>

      <label className="form-field">
        المخزون
        <input
          name="stock"
          type="number"
          min="0"
          value={form.stock}
          onChange={updateField}
          required
        />
      </label>

      <label className="form-field form-field-wide">
        صورة المنتج
        <input
          type="file"
          accept="image/*"
          onChange={(event) => setImage(event.target.files[0] ?? null)}
        />
      </label>

      {error && <p className="notice notice-error form-field-wide">{error}</p>}

      <div className="form-actions form-field-wide">
      <button className="button button-primary" type="submit">{product ? 'حفظ التعديلات' : 'إضافة المنتج'}</button>
      {onCancel && (
        <button className="button button-secondary" type="button" onClick={onCancel}>
          إلغاء
        </button>
      )}
      </div>
    </form>
  )
}

export default ProductForm
