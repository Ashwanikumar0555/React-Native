import React, { createContext, useEffect, useState } from 'react'
import { getToken, saveToken, removeToken } from '../utils/storage'

interface AuthType {
  user: any
  login: (token: string) => void
  logout: () => void
  loading: boolean
}

export const AuthContext = createContext<AuthType | null>(null)

export const AuthProvider = ({ children }: any) => {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    const token = await getToken()
    if (token) setUser({ token })
    setLoading(false)
  }

  const login = async (token: string) => {
    await saveToken(token)
    setUser({ token })
  }

  const logout = async () => {
    await removeToken()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}