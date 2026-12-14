import { useEffect, useState } from 'react'
import api from '../api'

function DashboardPage() {
  const [dashboard, setDashboard] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/dashboard')
      .then((response) => setDashboard(response.data.data))
      .catch(() => setError('تعذر تحميل بيانات لوحة التحكم.'))
  }, [])

  if (error) return <p>{error}</p>
  if (!dashboard) return <p>جاري تحميل لوحة التحكم...</p>

  return (
    <main className="page">
      <header className="page-header">
        <div>
          <span className="eyebrow">نظرة عامة</span>
          <h1>لوحة التحكم</h1>
          <p className="page-description">ملخص سريع لنشاط متجرك.</p>
        </div>
      </header>

      <section className="stats-grid" aria-label="إحصائيات المتجر">
        <article className="stat-card"><span>المستخدمون</span><strong>{dashboard.total_users}</strong></article>
        <article className="stat-card"><span>التصنيفات</span><strong>{dashboard.total_categories}</strong></article>
        <article className="stat-card"><span>المنتجات</span><strong>{dashboard.total_products}</strong></article>
        <article className="stat-card"><span>الطلبات</span><strong>{dashboard.total_orders}</strong></article>
        <article className="stat-card stat-card-revenue"><span>إجمالي الإيرادات</span><strong>{dashboard.total_revenue} د.أ</strong></article>
      </section>

      <section className="section-block">
      <h2>أحدث الطلبات</h2>
      <ul className="order-list">
        {dashboard.latest_orders.map((order) => (
          <li className="order-card" key={order.id}>
            <div><strong>الطلب #{order.id}</strong><span>{order.user?.name ?? 'عميل'}</span></div>
            <span className="status-badge">{order.status}</span>
            <strong>{order.total} د.أ</strong>
          </li>
        ))}
      </ul>
      </section>
    </main>
  )
}

export default DashboardPage
