import { useState } from 'react'
import API from '../services/api'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Contact() {
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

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
      await API.post('/contact', form)

      alert('Message sent successfully!')

      setForm({
        name: '',
        email: '',
        subject: '',
        message: '',
      })
    } catch (error) {
      console.error('Contact error:', error)
      alert('Message failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Navbar />

      <main className="contact-main py-5 mt-5">
        <div className="container py-5">
          <h1 className="text-center display-5 fw-bold mb-5 text-dark">
            Contact Us
          </h1>

          <div className="row g-5 mb-5">
            <div className="col-lg-5">
              <div className="contact-info h-100 p-4 bg-light rounded-4">
                <h2 className="h3 fw-bold mb-4">Get in Touch</h2>

                <div className="mb-4">
                  <h3 className="h6 fw-bold text-primary mb-2">Address:</h3>
                  <p className="text-secondary">
                    Tuek Thla, Khan Sen Sok, Phnom Penh, Cambodia
                  </p>
                </div>

                <div className="mb-4">
                  <h3 className="h6 fw-bold text-primary mb-2">Phone:</h3>
                  <p className="text-secondary mb-1">+855 23 456 789</p>
                  <p className="text-secondary">+855 81 234 567</p>
                </div>

                <div className="mb-4">
                  <h3 className="h6 fw-bold text-primary mb-2">Email:</h3>
                  <p className="text-secondary mb-1">sornuchy@gmail.com</p>
                  <p className="text-secondary">sorn.uchy.1223@rupp.edu.kh</p>
                </div>
              </div>
            </div>

            <div className="col-lg-7">
              <div className="contact-form bg-white rounded-4 shadow-sm p-4 border">
                <h2 className="h3 fw-bold mb-4">Send us a Message</h2>

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label fw-medium">Full Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-medium">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-medium">Subject</label>
                    <input
                      type="text"
                      className="form-control"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-medium">Message</label>
                    <textarea
                      className="form-control"
                      name="message"
                      rows="5"
                      value={form.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-lg rounded-pill px-5"
                    disabled={loading}
                  >
                    {loading ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}