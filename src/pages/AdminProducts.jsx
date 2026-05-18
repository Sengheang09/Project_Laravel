import { useEffect, useState } from 'react'
import API from '../services/api'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function AdminProducts() {
  const [products, setProducts] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [image, setImage] = useState(null)
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({
    name: '',
    category: 'laptops',
    price: '',
    original_price: '',
    specs: '',
    description: '',
    featured: false,
  })

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = async () => {
    const res = await API.get('/products')
    setProducts(res.data)
  }

  const resetForm = () => {
    setEditingId(null)
    setImage(null)
    setForm({
      name: '',
      category: 'laptops',
      price: '',
      original_price: '',
      specs: '',
      description: '',
      featured: false,
    })
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    setForm({
      ...form,
      [name]: type === 'checkbox' ? checked : value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData()

    formData.append('name', form.name)
    formData.append('category', form.category)
    formData.append('price', form.price)
    formData.append('original_price', form.original_price || '')
    formData.append('specs', form.specs)
    formData.append('description', form.description)
    formData.append('featured', form.featured ? 1 : 0)

    if (image) {
      formData.append('image', image)
    }

    try {
      if (editingId) {
        formData.append('_method', 'PUT')
        await API.post(`/products/${editingId}`, formData)
        alert('Product updated successfully')
      } else {
        await API.post('/products', formData)
        alert('Product created successfully')
      }

      resetForm()
      loadProducts()
    } catch (error) {
      console.error(error)
      alert('Save product failed')
    } finally {
      setLoading(false)
    }
  }

  const editProduct = (product) => {
    setEditingId(product.id)

    setForm({
      name: product.name,
      category: product.category,
      price: product.price,
      original_price: product.original_price || '',
      specs: product.specs,
      description: product.description,
      featured: product.featured,
    })

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const deleteProduct = async (id) => {
    if (!confirm('Are you sure you want to delete this product?')) return

    try {
      await API.delete(`/products/${id}`)
      alert('Product deleted successfully')
      loadProducts()
    } catch (error) {
      console.error(error)
      alert('Delete failed')
    }
  }

  return (
    <>
      <Navbar />

      <main className="py-5 mt-5">
        <div className="container py-5">
          <h1 className="fw-bold mb-4">Manage Products</h1>

          <div className="card border-0 shadow-sm rounded-4 mb-5">
            <div className="card-body p-4">
              <h4 className="fw-bold mb-4">
                {editingId ? 'Update Product' : 'Create New Product'}
              </h4>

              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">Product Name</label>
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Category</label>
                    <select
                      name="category"
                      className="form-select"
                      value={form.category}
                      onChange={handleChange}
                    >
                      <option value="laptops">Laptops</option>
                      <option value="desktops">Desktops</option>
                      <option value="accessories">Accessories</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Price</label>
                    <input
                      type="number"
                      name="price"
                      className="form-control"
                      value={form.price}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Original Price</label>
                    <input
                      type="number"
                      name="original_price"
                      className="form-control"
                      value={form.original_price}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label">Specs</label>
                    <textarea
                      name="specs"
                      className="form-control"
                      rows="2"
                      value={form.specs}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>

                  <div className="col-12">
                    <label className="form-label">Description</label>
                    <textarea
                      name="description"
                      className="form-control"
                      rows="3"
                      value={form.description}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Product Image</label>
                    <input
                      type="file"
                      className="form-control"
                      accept="image/*"
                      onChange={(e) => setImage(e.target.files[0])}
                    />
                  </div>

                  <div className="col-md-6 d-flex align-items-end">
                    <div className="form-check mb-2">
                      <input
                        type="checkbox"
                        name="featured"
                        className="form-check-input"
                        checked={form.featured}
                        onChange={handleChange}
                      />
                      <label className="form-check-label">
                        Featured Product
                      </label>
                    </div>
                  </div>
                </div>

                <div className="mt-4 d-flex gap-2">
                  <button
                    className="btn btn-primary rounded-pill px-5"
                    disabled={loading}
                  >
                    {loading
                      ? 'Saving...'
                      : editingId
                        ? 'Update Product'
                        : 'Create Product'}
                  </button>

                  {editingId && (
                    <button
                      type="button"
                      className="btn btn-outline-secondary rounded-pill px-4"
                      onClick={resetForm}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>

          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body table-responsive p-4">
              <h4 className="fw-bold mb-4">All Products</h4>

              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Featured</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {products.map(product => (
                    <tr key={product.id}>
                      <td>
                        {product.image_url ? (
                          <img
                            src={product.image_url}
                            alt={product.name}
                            style={{
                              width: '70px',
                              height: '70px',
                              objectFit: 'contain',
                            }}
                          />
                        ) : (
                          <span className="text-muted">No image</span>
                        )}
                      </td>

                      <td>{product.name}</td>
                      <td>{product.category}</td>
                      <td>${product.price}</td>
                      <td>
                        {product.featured ? (
                          <span className="badge bg-success">Yes</span>
                        ) : (
                          <span className="badge bg-secondary">No</span>
                        )}
                      </td>

                      <td>
                        <button
                          className="btn btn-sm btn-warning me-2"
                          onClick={() => editProduct(product)}
                        >
                          Edit
                        </button>

                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => deleteProduct(product.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {products.length === 0 && (
                <p className="text-center text-muted">
                  No products found.
                </p>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}