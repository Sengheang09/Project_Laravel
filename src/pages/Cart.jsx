import { Link } from 'react-router-dom'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import CartItem from '../components/CartItem'

import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function Cart() {
  const { cart, cartTotal } = useCart()
  const { user } = useAuth()

  return (
    <>
      <Navbar />

      <header className="bg-dark text-white text-center py-5 mt-5">
        <div className="container py-4">
          <h1 className="display-4 fw-bold">Shopping Cart</h1>
          <p className="lead">Review your items before checkout</p>
        </div>
      </header>

      <div className="container py-5">
        {cart.length === 0 ? (
          <div className="text-center py-5">
            <i className="bi bi-cart-x display-1 text-muted mb-4"></i>

            <h2 className="h4">Your cart is empty</h2>

            <p className="text-muted mb-4">
              Looks like you haven't added any products yet.
            </p>

            <Link
              to="/products"
              className="btn btn-primary rounded-pill px-4"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="row">
            <div className="col-lg-8">
              <div className="card border-0 shadow-sm rounded-4 mb-4">
                <div className="card-body p-4">
                  <div className="table-responsive">
                    <table className="table align-middle">
                      <thead className="text-secondary">
                        <tr>
                          <th>Product</th>
                          <th>Price</th>
                          <th>Quantity</th>
                          <th>Total</th>
                          <th></th>
                        </tr>
                      </thead>

                      <tbody>
                        {cart.map((item) => (
                          <CartItem key={item.id} item={item} />
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="card border-0 shadow-sm rounded-4">
                <div className="card-body p-4">
                  <h5 className="fw-bold mb-4">Order Summary</h5>

                  <div className="d-flex justify-content-between mb-3">
                    <span className="text-secondary">Subtotal</span>
                    <span className="fw-bold">${cartTotal}</span>
                  </div>

                  <div className="d-flex justify-content-between mb-3">
                    <span className="text-secondary">Shipping</span>
                    <span className="text-success fw-bold">Free</span>
                  </div>

                  <hr />

                  <div className="d-flex justify-content-between mb-4">
                    <span className="h5 fw-bold">Total</span>
                    <span className="h5 fw-bold text-primary">
                      ${cartTotal}
                    </span>
                  </div>

                  {user ? (
                    <Link
                      to="/checkout"
                      className="btn btn-primary w-100 rounded-pill py-2"
                    >
                      Proceed to Checkout
                    </Link>
                  ) : (
                    <>
                      <Link
                        to="/login"
                        className="btn btn-primary w-100 rounded-pill py-2"
                      >
                        Login to Checkout
                      </Link>

                      <p className="text-muted small text-center mt-3 mb-0">
                        You must login before buying products.
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </>
  )
}