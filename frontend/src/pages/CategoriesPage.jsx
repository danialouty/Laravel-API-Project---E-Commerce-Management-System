import { useEffect, useState } from 'react'
import api from '../api'

function CategoriesPage() {
  const [categories, setCategories] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/categories')
      .then((response) => setCategories(response.data.data))
      .catch(() => setError('تعذر تحميل التصنيفات.'))
  }, [])

  if (error) return <p>{error}</p>

  return (
    <main className="page">
      <header className="page-header">
        <div>
          <span className="eyebrow">تنظيم المتجر</span>
          <h1>التصنيفات</h1>
          <p className="page-description">تصفح تصنيفات المنتجات المتاحة.</p>
        </div>
        <span className="count-badge">{categories.length} تصنيفات</span>
      </header>

      {categories.length === 0 ? (
        <p className="empty-state">ما في تصنيفات لعرضها.</p>
      ) : (
        <ul className="category-list">
          {categories.map((category) => (
            <li className="category-card" key={category.id}>
              {category.image_url && (
                <img
                  src={category.image_url}
                  alt={category.name}
                  className="category-image"
                />
              )}
              <span>{category.name}</span>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

export default CategoriesPage
