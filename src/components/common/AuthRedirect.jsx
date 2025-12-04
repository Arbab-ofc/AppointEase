import { Navigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

const AuthRedirect = ({ children }) => {
  const { currentUser, userRole, isApproved } = useAuth()
  if (!currentUser) return children

  let path = '/'
  if (userRole === 'admin') path = '/admin'
  if (userRole === 'teacher') path = '/teacher'
  if (userRole === 'student') path = isApproved ? '/student' : '/verify-email'
  return <Navigate to={path} replace />
}

export default AuthRedirect
