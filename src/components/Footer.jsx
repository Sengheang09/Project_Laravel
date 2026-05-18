import logo from '../assets/images/logo_shop.webp'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer bg-dark text-light py-5">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-5 col-md-6">
            <div className="d-flex align-items-center mb-3">
              <img
                src={logo}
                alt="Computer Shop"
                width="40"
                height="40"
                className="me-2"
              />
              <h3 className="h5 m-0">Computer Shop</h3>
            </div>

            <p className="text-secondary">
              Your one-stop shop for computers and accessories in Cambodia.
            </p>
          </div>

          <div className="col-lg-3 col-md-6">
            <h4 className="h6 text-primary mb-3">Quick Links</h4>

            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/" className="text-secondary text-decoration-none hover-white">Home</Link>
              </li>
              <li className="mb-2">
                <Link to="/products" className="text-secondary text-decoration-none hover-white">Products</Link>
              </li>
              <li className="mb-2">
                <Link to="/about" className="text-secondary text-decoration-none hover-white">About</Link>
              </li>
              <li className="mb-2">
                <Link to="/contact" className="text-secondary text-decoration-none hover-white">Contact</Link>
              </li>
            </ul>
          </div>

          <div className="col-lg-4 col-md-12">
            <h4 className="h6 text-primary mb-3">Contact Info</h4>
            <p className="mb-2 text-secondary">Tuek Thla, Phnom Penh, Cambodia</p>
            <p className="mb-2 text-secondary">Phone: +855 96 704 7051</p>
            <p className="mb-2 text-secondary">Email: sornuchy@gmail.com</p>
          </div>
        </div>

        <div className="border-top border-secondary mt-4 pt-4 text-center">
          <p className="mb-0 text-secondary small">
            &copy; 2025 Computer Shop. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}