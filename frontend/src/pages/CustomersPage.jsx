import { useEffect, useState } from 'react'
import api from '../api'

function CustomersPage() {
  const [customers, setCustomers] = useState([])
  const [selectedCustomer, setSelectedCustomer] = useState(null)
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/users')
      .then((response) => {
        setCustomers(response.data.data.data)
      })
      .catch(() => setError('تعذر تحميل العملاء.'))
  }, [])

  async function selectCustomer(customerId) {
    setSelectedOrder(null)
    try {
      const response = await api.get(`/users/${customerId}`)
      setSelectedCustomer(response.data.data)
      setError('')
    } catch {
      setError('تعذر تحميل طلبات العميل.')
    }
  }

  async function selectOrder(orderId) {
    try {
      const response = await api.get(`/orders/${orderId}`)
      setSelectedOrder(response.data.data)
      setError('')
    } catch {
      setError('تعذر تحميل تفاصيل الطلب.')
    }
  }

  return (
    <main className="page">
      <header className="page-header">
        <div>
          <span className="eyebrow">إدارة المبيعات</span>
          <h1>العملاء والطلبات</h1>
          <p className="page-description">اختر عميلًا لعرض طلباته وتفاصيلها.</p>
        </div>
        <span className="count-badge">{customers.length} عملاء</span>
      </header>
      {error && <p className="notice notice-error">{error}</p>}

      <section className="section-block">
      <h2>قائمة العملاء</h2>
      <ul className="customer-list">
        {customers.map((customer) => (
          <li className="customer-card" key={customer.id}>
            <button className="customer-select" onClick={() => selectCustomer(customer.id)}>
              <span className="avatar">{customer.name?.slice(0, 1)}</span>
              <span><strong>{customer.name}</strong><small>{customer.email}</small></span>
              <span className="chevron">←</span>
            </button>
          </li>
        ))}
      </ul>
      </section>

      {selectedCustomer && (
        <section className="section-block">
          <h2>طلبات {selectedCustomer.name}</h2>
          <ul className="order-list">
            {selectedCustomer.orders.map((order) => (
              <li className="order-card" key={order.id}>
                <button className="order-select" onClick={() => selectOrder(order.id)}>
                  <span><strong>الطلب #{order.id}</strong><small>{order.status}</small></span>
                  <strong>{order.total} د.أ</strong>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {selectedOrder && (
        <section className="section-block order-detail">
          <h2>تفاصيل الطلب #{selectedOrder.id}</h2>
          <ul className="line-items">
            {selectedOrder.order_items.map((item) => (
              <li key={item.id}>
                <span>{item.product?.name}<small>الكمية: {item.quantity}</small></span>
                <strong>{item.price} د.أ</strong>
              </li>
            ))}
          </ul>
          <p className="order-total"><span>الإجمالي</span><strong>{selectedOrder.total} د.أ</strong></p>
        </section>
      )}
    </main>
  )
}

export default CustomersPage
