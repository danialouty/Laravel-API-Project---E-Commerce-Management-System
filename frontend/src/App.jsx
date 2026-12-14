import { useEffect, useState } from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import api from './api'
import CategoriesPage from './pages/CategoriesPage'
import ProductForm from './pages/ProductForm'
import CustomersPage from './pages/CustomersPage'

function ProductsPage() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [editingProduct, setEditingProduct] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  async function loadData() {
    try {
      const [productsResponse, categoriesResponse] = await Promise.all([
        api.get('/products'),
        api.get('/categories'),
      ])

      setProducts(productsResponse.data.data)
      setCategories(categoriesResponse.data.data)
      setError('')
    } catch {
      setError('تعذر تحميل المنتجات أو التصنيفات.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  async function deleteProduct(product) {
    if (!window.confirm(`متأكد إنك بدك تحذف "${product.name}"؟`)) return

    try {
      await api.delete(`/products/${product.id}`)
      await loadData()
    } catch {
      setError('تعذر حذف المنتج.')
    }
  }

  if (loading) return <p>جاري تحميل المنتجات...</p>

  return (
    <main style={{ padding: '2rem' }}>
      <h1>المنتجات</h1>

      {error && <p>{error}</p>}

      <ProductForm
        categories={categories}
        product={editingProduct}
        onSaved={() => {
          setEditingProduct(null)
          loadData()
        }}
        onCancel={() => setEditingProduct(null)}
      />

      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.image_url && (
              <img src={product.image_url} alt={product.name} width="80" />
            )}
            {' '}
            <strong>{product.name}</strong>
            {' — '}
            {product.price}
            {product.category?.name && ` — ${product.category.name}`}
            {' '}
            <button onClick={() => setEditingProduct(product)}>
              تعديل
            </button>
            {' '}
            <button onClick={() => deleteProduct(product)}>
              حذف
            </button>
          </li>
        ))}
      </ul>
    </main>
  )
}

function App() {
  return (
    <>
      <nav style={{ display: 'flex', gap: '1rem', padding: '1rem' }}>
        <Link to="/products">المنتجات</Link>
        <Link to="/categories">التصنيفات</Link>
        <Link to="/customers">العملاء والطلبات</Link>
      </nav>

      <Routes>
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="*" element={<ProductsPage />} />
        <Route path="/customers" element={<CustomersPage />} />
      </Routes>
    </>
  )
}

export default App