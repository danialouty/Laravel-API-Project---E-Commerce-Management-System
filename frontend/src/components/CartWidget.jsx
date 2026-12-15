import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeItem } from '../features/products/cartitemSlice'

function CartWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const items = useSelector((state) => state.cart.items)
  console.log (items)
  const dispatch = useDispatch()
  const total = items.reduce((sum, item) => sum + Number(item.price), 0)

  return (
    <div className="cart-widget">
      <button
        className="cart-button"
        type="button"
        aria-label={`سلة التسوق، ${items.length} منتجات`}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 4h2l2.1 10.1a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 1.9-1.4L22 8H6" />
          <circle cx="10" cy="20" r="1.4" />
          <circle cx="18" cy="20" r="1.4" />
        </svg>
        <span>السلة</span>
        <span className="cart-badge">{items.length}</span>
      </button>

      {isOpen && (
        <section className="cart-panel" aria-label="محتويات السلة">
          <header className="cart-panel-header">
            <div>
              <h2>سلة التسوق</h2>
              <span>{items.length} منتجات</span>
            </div>
            <button
              className="cart-close"
              type="button"
              aria-label="إغلاق السلة"
              onClick={() => setIsOpen(false)}
            >
              ×
            </button>
          </header>

          {items.length === 0 ? (
            <p className="cart-empty">السلة فارغة حاليًا.</p>
          ) : (
            <>
              <ul className="cart-list">
                {items.map((item, index) => (
                  <li className="cart-item" key={`${item.id}-${index}`}>
                    {item.image_url ? (
                      <img src={item.image_url} alt="" />
                    ) : (
                      <span className="cart-image-placeholder" aria-hidden="true">□</span>
                    )}
                    <div className="cart-item-info">
                      <strong>{item.name}</strong>
                      <span>{item.price} د.أ</span>
                    </div>
                    <button
                      className="cart-remove"
                      type="button"
                      aria-label={`حذف ${item.name} من السلة`}
                      onClick={() => dispatch(removeItem(item.id))}
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
              <footer className="cart-total">
                <span>الإجمالي</span>
                <strong>{total.toFixed(2)} د.أ</strong>
              </footer>
            </>
          )}
        </section>
      )}
    </div>
  )
}

export default CartWidget
