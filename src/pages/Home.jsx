import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />

      <section className="hero py-5 mt-5">
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <h1 className="display-4 fw-bold mb-3">
                Your Trusted Computer Store in Cambodia
              </h1>
              <p className="lead mb-4">
                Premium laptops, powerful desktops, and essential accessories at unbeatable prices.
              </p>
              <Link to="/products" className="btn btn-primary btn-lg rounded-pill px-4">
                Shop Now
              </Link>
            </div>

            <div className="col-lg-6">
              <div className="bg-white rounded-4 shadow-lg p-5 text-center">
                <i className="bi bi-laptop display-1 text-primary"></i>
                <h3 className="mt-3 fw-bold">Computer Shop</h3>
                <p className="text-secondary mb-0">
                  Products loaded from Laravel API
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features py-5 bg-white">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 border-0 bg-light p-4 text-center hover-card">
                <div className="feature-icon mb-3 mx-auto d-flex align-items-center justify-content-center text-white rounded-circle">
                  <i className="bi bi-truck fs-3"></i>
                </div>
                <h3 className="h4">Fast Delivery</h3>
                <p className="text-muted">
                  Free delivery across Phnom Penh. Nationwide shipping available.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 border-0 bg-light p-4 text-center hover-card">
                <div className="feature-icon mb-3 mx-auto d-flex align-items-center justify-content-center text-white rounded-circle">
                  <i className="bi bi-shield-check fs-3"></i>
                </div>
                <h3 className="h4">Official Warranty</h3>
                <p className="text-muted">
                  1-3 years warranty on all products from authorized brands.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 border-0 bg-light p-4 text-center hover-card">
                <div className="feature-icon mb-3 mx-auto d-flex align-items-center justify-content-center text-white rounded-circle">
                  <i className="bi bi-headset fs-3"></i>
                </div>
                <h3 className="h4">24/7 Support</h3>
                <p className="text-muted">
                  Technical support and after-sales service guaranteed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}