import logo from '../assets/images/logo_shop.webp'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { cartCount } = useCart()
  const { user, logout } = useAuth()

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm fixed-top">
      <div className="container">

        <Link className="navbar-brand d-flex align-items-center" to="/">
          <img
            src={logo}
            alt="Computer Shop Logo"
            width="50"
            height="50"
            className="d-inline-block align-text-top me-2"
          />

          <span className="fw-bold text-dark">
            Computer Shop
          </span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">

          <ul className="navbar-nav ms-auto align-items-lg-center">

            <li className="nav-item">
              <NavLink className="nav-link fw-medium" to="/">
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link fw-medium" to="/products">
                Products
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link fw-medium" to="/about">
                About
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link fw-medium" to="/contact">
                Contact
              </NavLink>
            </li>

            <li className="nav-item ms-lg-2">
              <NavLink
                className="nav-link fw-medium position-relative"
                to="/cart"
              >
                <i className="bi bi-cart3"></i> Cart

                <span
                  className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                  style={{
                    display: cartCount > 0
                      ? 'inline-block'
                      : 'none'
                  }}
                >
                  {cartCount}
                </span>
              </NavLink>
            </li>

            {!user ? (
              <li className="nav-item ms-lg-3">
                <Link
                  className="btn btn-primary rounded-pill px-4"
                  to="/login"
                >
                  Login
                </Link>
              </li>
            ) : (
              <>
                {user.role === 'admin' && (
                  <li className="nav-item ms-lg-2">
                    <Link
                      className="btn btn-dark rounded-pill px-4"
                      to="/admin"
                    >
                      Dashboard
                    </Link>
                    <Link
                      className="btn btn-outline-dark rounded-pill px-4 ms-2"
                      to="/admin/products"
                    >
                      Manage Products
                    </Link>
                  </li>
                )}

                <li className="nav-item ms-lg-3 d-flex align-items-center gap-2">

                  <span className="fw-semibold text-dark">
                    {user.name}
                  </span>

                  <button
                    className="btn btn-outline-danger rounded-pill px-3"
                    onClick={logout}
                  >
                    Logout
                  </button>

                </li>
              </>
            )}

          </ul>
        </div>
      </div>
    </nav>
  )
}