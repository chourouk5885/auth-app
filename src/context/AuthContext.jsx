import { createContext, useEffect, useState, useCallback } from 'react'
import { authService } from '../services/authService.js'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  // auto-login: restore the session from storage on first load
  useEffect(() => {
    setUser(authService.getCurrentUser())
    setIsLoading(false)
  }, [])

  const login = useCallback(async (credentials) => {
    const { user: loggedInUser } = await authService.login(credentials)
    setUser(loggedInUser)
    return loggedInUser
  }, [])

  const register = useCallback(async (details) => {
    const { user: newUser } = await authService.register(details)
    setUser(newUser)
    return newUser
  }, [])

  const socialLogin = useCallback(async (provider) => {
    const { user: socialUser } = await authService.socialLogin(provider)
    setUser(socialUser)
    return socialUser
  }, [])

  const logout = useCallback(() => {
    authService.logout()
    setUser(null)
  }, [])

  const value = {
    user,
    isAuthenticated: Boolean(user),
    isLoading,
    login,
    register,
    socialLogin,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
