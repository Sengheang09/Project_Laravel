import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import logo from '../assets/images/logo_shop.webp'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Register() {
  const navigate = useNavigate()
  const { register } = useAuth()

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  })

  const submit = async (e) => {
    e.preventDefault()

    try {
      await register(form)
      navigate('/')
    } catch (error) {
      alert('Signup failed')
    }
  }

  return (
    <>
      <Navbar />

      <main className="auth-new-page">
        <div className="container">
          <div className="auth-new-card">

            <div className="auth-new-left">
              <div className="auth-circle circle-one"></div>
              <div className="auth-circle circle-two"></div>
              <div className="auth-dots dots-one"></div>
              <div className="auth-dots dots-two"></div>

              <div className="auth-new-left-content">
                <h1>Welcome to Computer Shop</h1>
                <p>
                  Create an account and start shopping the best computers and accessories.
                </p>
              </div>
            </div>

            <div className="auth-new-right">
              <div className="auth-logo-center">
                <img src={logo} alt="Computer Shop" />
              </div>

              <h2>Create Account</h2>

              <div className="auth-subtitle">
                <span></span>
                <p><strong>Join</strong> our community today</p>
                <span></span>
              </div>

              <form onSubmit={submit}>
                <div className="mb-3">
                  <label className="auth-label">Name</label>
                  <div className="auth-control">
                    <i className="bi bi-person"></i>
                    <input
                      type="text"
                      placeholder="Enter your full name"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="auth-label">Email</label>
                  <div className="auth-control">
                    <i className="bi bi-envelope"></i>
                    <input
                      type="email"
                      placeholder="Enter your email address"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="auth-label">Password</label>
                  <div className="auth-control">
                    <i className="bi bi-lock"></i>
                    <input
                      type="password"
                      placeholder="Create a password"
                      value={form.password}
                      onChange={(e) =>
                        setForm({ ...form, password: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <button className="auth-submit-btn">
                  Sign Up
                </button>
              </form>

              <div className="auth-switch-text">
                Already have an account?{' '}
                <Link to="/login">Login</Link>
              </div>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}