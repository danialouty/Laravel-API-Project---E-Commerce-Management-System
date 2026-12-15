import { useEffect, useState } from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import api from './api'
import CategoriesPage from './pages/CategoriesPage'
import ProductForm from './pages/ProductForm'
import CustomersPage from './pages/CustomersPage'
import DashboardPage from './pages/DashboardPage'
import CartWidget from './components/CartWidget'
import { useDispatch } from 'react-redux'
import { addItem } from './features/products/cartitemSlice'

function ProductsPage() {
  const dispatch = useDispatch()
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
    <main className="page">
      <header className="page-header">
        <div>
          <span className="eyebrow">إدارة المتجر</span>
          <h1>المنتجات</h1>
          <p className="page-description">تصفح المنتجات وأدر تفاصيلها.</p>
        </div>
        <span className="count-badge">{products.length} منتجات</span>
      </header>

      {error && <p className="notice notice-error">{error}</p>}

      <ProductForm
        categories={categories}
        product={editingProduct}
        onSaved={() => {
          setEditingProduct(null)
          loadData()
        }}
        onCancel={() => setEditingProduct(null)}
      />

      <ul className="product-list">
        {products.map((product) => (
          <li className="product-card" key={product.id}>
            {product.image_url && (
              <img className="product-image" src={product.image_url} alt={product.name} />
            )}
            <div className="product-info">
              <strong>{product.name}</strong>
              <span className="product-category">{product.category?.name ?? 'بدون تصنيف'}</span>
              <span className="product-price">{product.price} د.أ</span>
            </div>
            <div className="button-row">
            <button className="button button-primary" onClick={() => dispatch(addItem(product))}>
              أضف للسلة
            </button>
            <button className="button button-secondary" onClick={() => setEditingProduct(product)}>
              تعديل
            </button>
            <button className="button button-danger" onClick={() => deleteProduct(product)}>
              حذف
            </button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  )
}

function App() {
  return (
    <>
      <nav className="topbar">
        <Link className="brand" to="/products">متجري</Link>
        <div className="nav-links">
          <Link className="nav-link" to="/dashboard">لوحة التحكم</Link>
          <Link className="nav-link" to="/products">المنتجات</Link>
          <Link className="nav-link" to="/categories">التصنيفات</Link>
          <Link className="nav-link" to="/customers">العملاء والطلبات</Link>
          <CartWidget />
        </div>
      </nav>

      <Routes>
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="*" element={<ProductsPage />} />
        <Route path="/customers" element={<CustomersPage />} />
      </Routes>
    </>
  )
}

export default App
