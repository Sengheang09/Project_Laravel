import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Loader from '../components/Loader'
import ProductCard from '../components/ProductCard'
import API from '../services/api'

export default function Products() {
  const [products, setProducts] = useState([])
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const response = await API.get('/products')
      setProducts(response.data)
    } catch (error) {
      console.error('Product API error:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredProducts =
    filter === 'all'
      ? products
      : products.filter((product) => product.category === filter)

  return (
    <>
      <Navbar />

      <main className="products-main py-5 mt-5">
        <div className="container py-5">
          <h1 className="text-center display-5 fw-bold mb-5 text-dark">
            Our Products
          </h1>

          <div className="row mb-4">
            <div className="col-12 text-center">
              <div className="btn-group" role="group">
                <button
                  className={`btn btn-outline-primary ${
                    filter === 'all' ? 'active' : ''
                  }`}
                  onClick={() => setFilter('all')}
                >
                  All
                </button>

                <button
                  className={`btn btn-outline-primary ${
                    filter === 'laptops' ? 'active' : ''
                  }`}
                  onClick={() => setFilter('laptops')}
                >
                  Laptops
                </button>

                <button
                  className={`btn btn-outline-primary ${
                    filter === 'desktops' ? 'active' : ''
                  }`}
                  onClick={() => setFilter('desktops')}
                >
                  Desktops
                </button>

                <button
                  className={`btn btn-outline-primary ${
                    filter === 'accessories' ? 'active' : ''
                  }`}
                  onClick={() => setFilter('accessories')}
                >
                  Accessories
                </button>
              </div>
            </div>
          </div>

          {loading ? (
            <Loader />
          ) : (
            <div className="row g-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  )
}