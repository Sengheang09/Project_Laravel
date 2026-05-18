import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import API from '../services/api'
import { useCart } from '../context/CartContext'

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart()

  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    email: '',
    address: '',
    phone: '',
    payment_method: 'cod',
  })

  if (cart.length === 0 && !success) {
    return <Navigate to="/cart" />
  }

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      await API.post('/orders', {
        ...form,
        items: cart.map((item) => ({
          id: item.id,
          quantity: item.quantity,
        })),
      })

      clearCart()
      setSuccess(true)
    } catch (error) {
      console.error('Order failed:', error)
      alert('Order failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Navbar />

      <header className="bg-dark text-white text-center py-5 mt-5">
        <div className="container py-4">
          <h1 className="display-4 fw-bold">Checkout</h1>
          <p className="lead">Complete your purchase</p>
        </div>
      </header>

      <div className="container py-5">
        {success ? (
          <div className="text-center py-5">
            <div className="mb-4">
              <i className="bi bi-check-circle-fill text-success display-1"></i>
            </div>
            <h2 className="display-5 fw-bold text-success">Order Placed!</h2>
            <p className="lead mb-4">
              Thank you for your purchase. We will contact you shortly.
            </p>
            <Link to="/" className="btn btn-primary rounded-pill px-5">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="row g-5">
            <div className="col-md-5 col-lg-4 order-md-last">
              <h4 className="d-flex justify-content-between align-items-center mb-3">
                <span className="text-primary">Your cart</span>
                <span className="badge bg-primary rounded-pill">
                  {cart.length}
                </span>
              </h4>

              <ul className="list-group mb-3 custom-shadow border-0">
                {cart.map((item) => (
                  <li
                    key={item.id}
                    className="list-group-item d-flex justify-content-between lh-sm"
                  >
                    <div>
                      <h6 className="my-0">{item.name}</h6>
                      <small className="text-body-secondary">
                        Qty: {item.quantity}
                      </small>
                    </div>
                    <span className="text-body-secondary">
                      ${item.price * item.quantity}
                    </span>
                  </li>
                ))}

                <li className="list-group-item d-flex justify-content-between bg-light">
                  <div className="text-success">
                    <h6 className="my-0">Shipping</h6>
                    <small>Free Shipping</small>
                  </div>
                  <span className="text-success">$0</span>
                </li>

                <li className="list-group-item d-flex justify-content-between">
                  <span>Total (USD)</span>
                  <strong>${cartTotal}</strong>
                </li>
              </ul>
            </div>

            <div className="col-md-7 col-lg-8">
              <h4 className="mb-3">Billing address</h4>

              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-sm-6">
                    <label className="form-label">First name</label>
                    <input
                      type="text"
                      name="first_name"
                      className="form-control"
                      value={form.first_name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-sm-6">
                    <label className="form-label">Last name</label>
                    <input
                      type="text"
                      name="last_name"
                      className="form-control"
                      value={form.last_name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label">
                      Email <span className="text-body-secondary">(Optional)</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label">Address</label>
                    <input
                      type="text"
                      name="address"
                      className="form-control"
                      placeholder="1234 Main St"
                      value={form.address}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      className="form-control"
                      placeholder="+855 ..."
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <hr className="my-4" />

                <h4 className="mb-3">Payment</h4>

                <div className="my-3">
                  <div className="form-check">
                    <input
                      id="cod"
                      name="payment_method"
                      type="radio"
                      className="form-check-input"
                      value="cod"
                      checked={form.payment_method === 'cod'}
                      onChange={handleChange}
                      required
                    />
                    <label className="form-check-label" htmlFor="cod">
                      Cash on Delivery
                    </label>
                  </div>

                  <div className="form-check">
                    <input
                      id="aba"
                      name="payment_method"
                      type="radio"
                      className="form-check-input"
                      value="aba"
                      checked={form.payment_method === 'aba'}
                      onChange={handleChange}
                      required
                    />
                    <label className="form-check-label" htmlFor="aba">
                      ABA Pay
                    </label>
                  </div>
                </div>

                <hr className="my-4" />

                <button
                  className="w-100 btn btn-primary btn-lg rounded-pill"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? 'Processing...' : 'Place Order'}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </>
  )
}