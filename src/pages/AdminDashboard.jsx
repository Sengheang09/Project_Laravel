import { useEffect, useState } from 'react'
import API from '../services/api'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function AdminDashboard() {
  const [products, setProducts] = useState([])
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const productRes = await API.get('/products')
      const orderRes = await API.get('/orders')

      setProducts(productRes.data)
      setOrders(orderRes.data)
    } catch (error) {
      console.error(error)
      alert('Admin data failed. Please login as admin first.')
    }
  }

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/orders/${id}/status`, { status })
      loadData()
    } catch (error) {
      console.error(error)
      alert('Update status failed')
    }
  }

  return (
    <>
      <Navbar />

      <main className="py-5 mt-5">
        <div className="container py-5">
          <h1 className="fw-bold mb-4">Admin Dashboard</h1>

          <div className="row g-4 mb-5">
            <div className="col-md-4">
              <div className="card border-0 shadow-sm rounded-4">
                <div className="card-body">
                  <h5>Total Products</h5>
                  <h2 className="text-primary">{products.length}</h2>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm rounded-4">
                <div className="card-body">
                  <h5>Total Orders</h5>
                  <h2 className="text-success">{orders.length}</h2>
                </div>
              </div>
            </div>
          </div>

          <h3 className="fw-bold mb-3">Orders</h3>

          <div className="card border-0 shadow-sm rounded-4 mb-5">
            <div className="card-body table-responsive">
              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Customer</th>
                    <th>Phone</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Change Status</th>
                  </tr>
                </thead>

                <tbody>
                  {orders.map(order => (
                    <tr key={order.id}>
                      <td>#{order.id}</td>
                      <td>{order.first_name} {order.last_name}</td>
                      <td>{order.phone}</td>
                      <td>${order.total}</td>
                      <td>
                        <span className="badge bg-primary">
                          {order.status}
                        </span>
                      </td>
                      <td>
                        <select
                          className="form-select"
                          value={order.status}
                          onChange={(e) => updateStatus(order.id, e.target.value)}
                        >
                          <option value="pending">Pending</option>
                          <option value="processing">Processing</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <h3 className="fw-bold mb-3">Products</h3>

          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body table-responsive">
              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Price</th>
                  </tr>
                </thead>

                <tbody>
                  {products.map(product => (
                    <tr key={product.id}>
                      <td>
                        {product.image_url && (
                          <img
                            src={product.image_url}
                            alt={product.name}
                            style={{
                              width: '60px',
                              height: '60px',
                              objectFit: 'contain'
                            }}
                          />
                        )}
                      </td>
                      <td>{product.name}</td>
                      <td>{product.category}</td>
                      <td>${product.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}