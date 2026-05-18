import { createContext, useContext, useEffect, useState } from 'react'
import API from '../services/api'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkUser()
  }, [])

  const checkUser = async () => {
    const token = localStorage.getItem('token')

    if (!token) {
      setLoading(false)
      return
    }

    try {
      const res = await API.get('/me')
      setUser(res.data)
    } catch (error) {
      localStorage.removeItem('token')
      setUser(null)
    }

    setLoading(false)
  }

  const login = async (email, password) => {
    const res = await API.post('/login', {
      email,
      password,
    })

    localStorage.setItem('token', res.data.token)

    setUser(res.data.user)

    return res.data
  }

  const register = async (data) => {
    const res = await API.post('/register', data)

    localStorage.setItem('token', res.data.token)

    setUser(res.data.user)

    return res.data
  }

  const logout = async () => {
    try {
      await API.post('/logout')
    } catch (error) {}

    localStorage.removeItem('token')
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)