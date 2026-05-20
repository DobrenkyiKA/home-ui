'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { AuthState, RegisterRequest } from './auth.types'
import * as authService from './auth.service'

type AuthContextType = {
  state: AuthState
  register: (request: RegisterRequest) => Promise<void>
  loginWithToken: (token: string) => void
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    accessToken: null,
    user: null,
    isAuthenticated: false,
    isLoading: true,
  })

  useEffect(() => {
    authService
      .refresh()
      .then((response) => {
        const { accessToken } = response.data
        const user = authService.parseUserFromToken(accessToken)
        setState({
          accessToken,
          user,
          isAuthenticated: true,
          isLoading: false,
        })
      })
      .catch(() => {
        setState((prev) => ({
          ...prev,
          isLoading: false,
        }))
      })
  }, [])

  async function register(request: RegisterRequest) {
    const response = await authService.register(request)
    const { accessToken, user } = response.data

    setState({
      accessToken,
      user,
      isAuthenticated: true,
      isLoading: false,
    })
  }

  function loginWithToken(token: string) {
    const user = authService.parseUserFromToken(token)
    setState({
      accessToken: token,
      user,
      isAuthenticated: true,
      isLoading: false,
    })
  }

  async function logout() {
    await authService.logout()
    setState({
      accessToken: null,
      user: null,
      isAuthenticated: false,
      isLoading: false,
    })
  }

  return (
    <AuthContext.Provider value={{ state, register, loginWithToken, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return ctx
}
