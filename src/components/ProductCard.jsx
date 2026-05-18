import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <div className="col-sm-6 col-lg-4 col-xl-3">
      <div className="card h-100 border-0 shadow-sm hover-card product-card">
        <div className="position-relative">
          <img
            src={product.image_url}
            className="card-img-top product-img"
            alt={product.name}
            style={{
              height: '200px',
              objectFit: 'contain',
              padding: '1rem',
            }}
          />

          {product.featured && (
            <span className="position-absolute top-0 end-0 badge bg-danger m-2">
              Hot
            </span>
          )}
        </div>

        <div className="card-body d-flex flex-column">
          <h5 className="card-title fw-bold text-dark">{product.name}</h5>

          <p className="card-text small text-secondary mb-2">
            {product.specs}
          </p>

          <div className="mt-auto">
            <div className="mb-3">
              {product.original_price ? (
                <>
                  <span className="text-danger fw-bold">${product.price}</span>{' '}
                  <small className="text-muted text-decoration-line-through">
                    ${product.original_price}
                  </small>
                </>
              ) : (
                <span className="text-success fw-bold">${product.price}</span>
              )}
            </div>

            <button
              className="btn btn-primary w-100 rounded-pill mb-2"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>

            <Link
              to={`/products/${product.id}`}
              className="btn btn-outline-secondary w-100 rounded-pill"
            >
              View Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}