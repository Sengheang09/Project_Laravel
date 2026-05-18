import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import logo from '../assets/images/logo_shop.webp'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [form, setForm] = useState({
    email: '',
    password: '',
  })

  const submit = async (e) => {
    e.preventDefault()

    try {
      const res = await login(form.email, form.password)

      if (res.user.role === 'admin') {
        navigate('/admin')
      } else {
        navigate('/')
      }
    } catch (error) {
      alert('Login failed')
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
                  Login to shop laptops, desktops, and accessories with a real ecommerce system.
                </p>
              </div>
            </div>

            <div className="auth-new-right">
              <div className="auth-logo-center">
                <img src={logo} alt="Computer Shop" />
              </div>

              <h2>Hello! Welcome back</h2>

              <div className="auth-subtitle">
                <span></span>
                <p><strong>Sign in</strong> to continue shopping</p>
                <span></span>
              </div>

              <form onSubmit={submit}>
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
                      placeholder="Enter your password"
                      value={form.password}
                      onChange={(e) =>
                        setForm({ ...form, password: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <button className="auth-submit-btn">
                  Login
                </button>
              </form>

              <div className="auth-switch-text">
                Don&apos;t have an account?{' '}
                <Link to="/register">Create Account</Link>
              </div>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}