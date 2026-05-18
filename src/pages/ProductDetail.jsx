import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Loader from '../components/Loader'
import API from '../services/api'
import { useCart } from '../context/CartContext'

export default function ProductDetail() {
  const { id } = useParams()
  const { addToCart } = useCart()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProduct()
  }, [id])

  const fetchProduct = async () => {
    try {
      const response = await API.get(`/products/${id}`)
      setProduct(response.data)
    } catch (error) {
      console.error('Product detail API error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Navbar />

      <main className="product-detail-main py-5 mt-5">
        <div className="container py-5">
          <nav aria-label="breadcrumb" className="mb-4">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/" className="text-decoration-none">Home</Link>
              </li>
              <li className="breadcrumb-item">
                <Link to="/products" className="text-decoration-none">Products</Link>
              </li>
              <li className="breadcrumb-item active">
                {product ? product.name : 'Product Name'}
              </li>
            </ol>
          </nav>

          {loading ? (
            <Loader />
          ) : !product ? (
            <div className="text-center py-5">
              <h2 className="text-danger">Product Not Found</h2>
              <p className="lead">
                We couldn't find the product you're looking for.
              </p>
              <Link to="/products" className="btn btn-primary rounded-pill mt-3">
                Back to Products
              </Link>
            </div>
          ) : (
            <div className="row align-items-center bg-white rounded-4 shadow-sm p-4 border">
              <div className="col-md-6 mb-4 mb-md-0 text-center">
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="img-fluid"
                  style={{
                    maxHeight: '400px',
                    objectFit: 'contain',
                  }}
                />
              </div>

              <div className="col-md-6">
                <div className="mb-3">
                  <span className="badge bg-primary rounded-pill px-3 py-2 text-uppercase">
                    {product.category}
                  </span>

                  {product.featured && (
                    <span className="badge bg-danger rounded-pill px-3 py-2 text-uppercase ms-2">
                      Featured
                    </span>
                  )}
                </div>

                <h1 className="display-5 fw-bold text-dark mb-3">
                  {product.name}
                </h1>

                <div className="d-flex align-items-center mb-4">
                  {product.original_price ? (
                    <>
                      <h2 className="text-danger display-5 fw-bold mb-0 me-3">
                        ${product.price}
                      </h2>
                      <h4 className="text-muted text-decoration-line-through mt-2">
                        ${product.original_price}
                      </h4>
                    </>
                  ) : (
                    <h2 className="text-success display-5 fw-bold mb-0">
                      ${product.price}
                    </h2>
                  )}
                </div>

                <p className="lead text-secondary mb-4">
                  {product.description}
                </p>

                <div className="mb-4">
                  <h5 className="fw-bold text-dark mb-2">Specifications:</h5>

                  <ul className="list-group list-group-flush">
                    {product.specs?.split('•').map((spec, index) => (
                      <li
                        key={index}
                        className="list-group-item bg-transparent px-0"
                      >
                        <i className="bi bi-check2-circle text-primary me-2"></i>
                        {spec.trim()}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="d-grid gap-2 d-md-flex">
                  <button
                    className="btn btn-primary btn-lg rounded-pill px-5 flex-grow-1"
                    onClick={() => addToCart(product)}
                  >
                    Add to Cart
                  </button>

                  <Link
                    to="/products"
                    className="btn btn-outline-secondary btn-lg rounded-pill px-4"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  )
}