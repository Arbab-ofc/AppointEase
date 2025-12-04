import { createContext, useEffect, useMemo, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../config/firebase'
import {
  checkEmailVerification,
  loginWithEmail,
  loginWithGoogle,
  logout,
  registerWithEmail,
  sendPasswordReset,
  sendVerificationEmail,
} from '../services/authService'
import { getUserProfile } from '../services/userService'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null)
  const [userRole, setUserRole] = useState(null)
  const [isApproved, setIsApproved] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const profile = await getUserProfile(user.uid)
        // Always prefer live auth flags for verification
        const merged = {
          ...profile,
          ...user,
          emailVerified: user.emailVerified,
        }
        setCurrentUser(merged)
        setUserRole(profile?.role || null)
        setIsApproved(profile?.isApproved ?? false)
      } else {
        setCurrentUser(null)
        setUserRole(null)
        setIsApproved(false)
      }
      setLoading(false)
    })
    return () => unsub()
  }, [])

  const value = useMemo(
    () => ({
      currentUser,
      userRole,
      isApproved,
      loading,
      loginWithEmail,
      loginWithGoogle,
      registerWithEmail,
      sendPasswordReset,
      sendVerificationEmail,
      checkEmailVerification,
      logout,
    }),
    [currentUser, userRole, isApproved, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
